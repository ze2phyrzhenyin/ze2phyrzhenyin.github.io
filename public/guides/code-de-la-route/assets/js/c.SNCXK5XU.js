var nm=0,Ou=1,im=2;var wr=1,sm=2,Aa=3,ji=0,pn=1,rn=2,Ar=0,Ta=1,ku=2,Bu=3,zu=4,rm=5;var Tr=100,am=101,om=102,cm=103,lm=104,hm=200,um=201,dm=202,fm=203,Gu=204,Vu=205,pm=206,mm=207,gm=208,bm=209,xm=210,_m=211,vm=212,ym=213,Mm=214,Zc=0,$c=1,Qc=2,sa=3,el=4,tl=5,nl=6,il=7,Hu=0,Sm=1,wm=2,Ki=0,Wu=1,qu=2,Xu=3,El=4,ju=5,Ku=6,Oo=7,vu="attached",Am="detached",Ju=300,Er=301,Ea=302,Ra=303,Rl=304,Ri=1e3,fi=1001,ra=1002,Yt=1003,Cl=1004;var Rr=1005;var hn=1006,Ca=1007;var gi=1008;var $n=1009,Yu=1010,Zu=1011,Pa=1012,Pl=1013,Ci=1014,ci=1015,Pi=1016,Il=1017,Ll=1018,Cr=1020,$u=35902,Qu=35899,ed=1021,td=1022,bi=1023,ps=1026,As=1027,Dl=1028,Nl=1029,Xs=1030,Fl=1031;var Ul=1033,ko=33776,Bo=33777,zo=33778,Go=33779,Ol=35840,kl=35841,Bl=35842,zl=35843,Gl=36196,Vl=37492,Hl=37496,Wl=37488,ql=37489,Vo=37490,Xl=37491,jl=37808,Kl=37809,Jl=37810,Yl=37811,Zl=37812,$l=37813,Ql=37814,eh=37815,th=37816,nh=37817,ih=37818,sh=37819,rh=37820,ah=37821,oh=36492,ch=36494,lh=36495,hh=36283,uh=36284,Ho=36285,dh=36286;var fr=2300,pr=2301,Jc=2302,yu=2303,Mu=2400,Su=2401,wu=2402,Tm=2500;var nd=0,Wo=1,Ia=2,Em=3200;var fh=0,Rm=1,Ii="",Ot="srgb",zn="srgb-linear",lo="linear",wt="srgb";var Yc=7680;var Cm=519,Pm=512,Im=513,Lm=514,id=515,Dm=516,Nm=517,sd=518,rd=519,ad=35044,od=35048;var cd="300 es",pi=2e3,aa=2001;function Rg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Cg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function oa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Fm(){let s=oa("canvas");return s.style.display="block",s}var cp={},ca=null;function ho(...s){let e="THREE."+s.shift();ca?ca("log",e,...s):console.log(e,...s)}function Um(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Fe(...s){s=Um(s);let e="THREE."+s.shift();if(ca)ca("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Xe(...s){s=Um(s);let e="THREE."+s.shift();if(ca)ca("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function dr(...s){let e=s.join(" ");e in cp||(cp[e]=!0,Fe(...s))}function Om(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var km={[Zc]:Zc,[Qc]:nl,[el]:el,[sa]:tl,[$c]:$c,[nl]:Qc,[il]:il,[tl]:sa},Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lp=1234567,ro=Math.PI/180,mr=180/Math.PI;function Li(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[s&255]+Nn[s>>8&255]+Nn[s>>16&255]+Nn[s>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function st(s,e,t){return Math.max(e,Math.min(t,s))}function ld(s,e){return(s%e+e)%e}function Pg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Ig(s,e,t){return s!==e?(t-s)/(e-s):0}function ao(s,e,t){return(1-t)*s+t*e}function Lg(s,e,t,n){return ao(s,e,1-Math.exp(-t*n))}function Dg(s,e=1){return e-Math.abs(ld(s,e*2)-e)}function Ng(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Fg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Ug(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Og(s,e){return s+Math.random()*(e-s)}function kg(s){return s*(.5-Math.random())}function Bg(s){s!==void 0&&(lp=s);let e=lp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zg(s){return s*ro}function Gg(s){return s*mr}function Vg(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Hg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function hd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Wg(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ph(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ud(s,e){if(e.constructor===Float32Array)return s;let t=ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function dd(s,e){if(e.constructor===Float32Array)return s;let t=ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Vn={DEG2RAD:ro,RAD2DEG:mr,generateUUID:Li,clamp:st,euclideanModulo:ld,mapLinear:Pg,inverseLerp:Ig,lerp:ao,damp:Lg,pingpong:Dg,smoothstep:Ng,smootherstep:Fg,randInt:Ug,randFloat:Og,randFloatSpread:kg,seededRandom:Bg,degToRad:zg,radToDeg:Gg,isPowerOfTwo:Vg,ceilPowerOfTwo:Hg,floorPowerOfTwo:hd,setQuaternionFromProperEuler:Wg,normalize:dd,denormalize:ud},ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],p=r[a+2],b=r[a+3];if(u!==b||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*b;g<0&&(d=-d,f=-f,p=-p,b=-b,g=-g);let m=1-o;if(g<.9995){let x=Math.acos(g),M=Math.sin(x);m=Math.sin(m*x)/M,o=Math.sin(o*x)/M,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+b*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+b*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jh.copy(this).projectOnVector(e),this.sub(jh)}reflect(e){return this.sub(jh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jh=new F,hp=new Cn,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],b=i[0],g=i[3],m=i[6],x=i[1],M=i[4],y=i[7],S=i[2],w=i[5],_=i[8];return r[0]=a*b+o*x+l*S,r[3]=a*g+o*M+l*w,r[6]=a*m+o*y+l*_,r[1]=c*b+h*x+u*S,r[4]=c*g+h*M+u*w,r[7]=c*m+h*y+u*_,r[2]=d*b+f*x+p*S,r[5]=d*g+f*M+p*w,r[8]=d*m+f*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=u*b,e[1]=(i*c-h*n)*b,e[2]=(o*n-i*a)*b,e[3]=d*b,e[4]=(h*t-i*l)*b,e[5]=(i*r-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kh.makeScale(e,t)),this}rotate(e){return dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kh.makeRotation(-e)),this}translate(e,t){return dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kh=new Je,up=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dp=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qg(){let s={enabled:!0,workingColorSpace:zn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(i.r=fs(i.r),i.g=fs(i.g),i.b=fs(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(i.r=ia(i.r),i.g=ia(i.g),i.b=ia(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ii?lo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[zn]:{primaries:e,whitePoint:n,transfer:lo,toXYZ:up,fromXYZ:dp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:up,fromXYZ:dp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),s}var ut=qg();function fs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ia(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Hr,sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hr===void 0&&(Hr=oa("canvas")),Hr.width=e.width,Hr.height=e.height;let i=Hr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Hr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fs(t[n]/255)*255):t[n]=fs(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xg=0,la=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Jh(i[a].image)):r.push(Jh(i[a]))}else r=Jh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Jh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?sl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var jg=0,Yh=new F,un=class s extends Hi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=fi,i=fi,r=hn,a=gi,o=bi,l=$n,c=s.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Li(),this.name="",this.source=new la(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yh).x}get height(){return this.source.getSize(Yh).y}get depth(){return this.source.getSize(Yh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ju)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ri:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ri:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Ju;un.DEFAULT_ANISOTROPY=1;var Ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],b=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(f+1)/2,S=(m+1)/2,w=(h+d)/4,_=(u+b)/4,v=(p+g)/4;return M>y&&M>S?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=w/n,r=_/n):y>S?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=v/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=_/r,i=v/r),this.set(n,i,r,t),this}let x=Math.sqrt((g-p)*(g-p)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-b)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends Hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new un({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new la(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},uo=class extends un{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var al=class extends un{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var We=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,p,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,p,b,g)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,p,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Wr.setFromMatrixColumn(e,0).length(),r=1/Wr.setFromMatrixColumn(e,1).length(),a=1/Wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,b=c*u;t[0]=d+b*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,b=c*u;t[0]=d-b*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+b,t[1]=l*u,t[5]=b*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=b-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kg,e,Jg)}lookAt(e,t,n){let i=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Fs.crossVectors(n,ti),Fs.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Fs.crossVectors(n,ti)),Fs.normalize(),Mc.crossVectors(ti,Fs),i[0]=Fs.x,i[4]=Mc.x,i[8]=ti.x,i[1]=Fs.y,i[5]=Mc.y,i[9]=ti.y,i[2]=Fs.z,i[6]=Mc.z,i[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],b=n[6],g=n[10],m=n[14],x=n[3],M=n[7],y=n[11],S=n[15],w=i[0],_=i[4],v=i[8],R=i[12],P=i[1],A=i[5],I=i[9],D=i[13],E=i[2],N=i[6],O=i[10],B=i[14],K=i[3],V=i[7],H=i[11],j=i[15];return r[0]=a*w+o*P+l*E+c*K,r[4]=a*_+o*A+l*N+c*V,r[8]=a*v+o*I+l*O+c*H,r[12]=a*R+o*D+l*B+c*j,r[1]=h*w+u*P+d*E+f*K,r[5]=h*_+u*A+d*N+f*V,r[9]=h*v+u*I+d*O+f*H,r[13]=h*R+u*D+d*B+f*j,r[2]=p*w+b*P+g*E+m*K,r[6]=p*_+b*A+g*N+m*V,r[10]=p*v+b*I+g*O+m*H,r[14]=p*R+b*D+g*B+m*j,r[3]=x*w+M*P+y*E+S*K,r[7]=x*_+M*A+y*N+S*V,r[11]=x*v+M*I+y*O+S*H,r[15]=x*R+M*D+y*B+S*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],b=e[7],g=e[11],m=e[15],x=l*f-c*d,M=o*f-c*u,y=o*d-l*u,S=a*f-c*h,w=a*d-l*h,_=a*u-o*h;return t*(b*x-g*M+m*y)-n*(p*x-g*S+m*w)+i*(p*M-b*S+m*_)-r*(p*y-b*w+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],b=e[13],g=e[14],m=e[15],x=t*o-n*a,M=t*l-i*a,y=t*c-r*a,S=n*l-i*o,w=n*c-r*o,_=i*c-r*l,v=h*b-u*p,R=h*g-d*p,P=h*m-f*p,A=u*g-d*b,I=u*m-f*b,D=d*m-f*g,E=x*D-M*I+y*A+S*P-w*R+_*v;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/E;return e[0]=(o*D-l*I+c*A)*N,e[1]=(i*I-n*D-r*A)*N,e[2]=(b*_-g*w+m*S)*N,e[3]=(d*w-u*_-f*S)*N,e[4]=(l*P-a*D-c*R)*N,e[5]=(t*D-i*P+r*R)*N,e[6]=(g*y-p*_-m*M)*N,e[7]=(h*_-d*y+f*M)*N,e[8]=(a*I-o*P+c*v)*N,e[9]=(n*P-t*I-r*v)*N,e[10]=(p*w-b*y+m*x)*N,e[11]=(u*y-h*w-f*x)*N,e[12]=(o*R-a*A-l*v)*N,e[13]=(t*A-n*R+i*v)*N,e[14]=(b*M-p*S-g*x)*N,e[15]=(h*S-u*M+d*x)*N,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,b=a*h,g=a*u,m=o*u,x=l*c,M=l*h,y=l*u,S=n.x,w=n.y,_=n.z;return i[0]=(1-(b+m))*S,i[1]=(f+y)*S,i[2]=(p-M)*S,i[3]=0,i[4]=(f-y)*w,i[5]=(1-(d+m))*w,i[6]=(g+x)*w,i[7]=0,i[8]=(p+M)*_,i[9]=(g-x)*_,i[10]=(1-(d+b))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Wr.set(i[0],i[1],i[2]).length(),o=Wr.set(i[4],i[5],i[6]).length(),l=Wr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Ai.copy(this);let c=1/a,h=1/o,u=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=u,Ai.elements[9]*=u,Ai.elements[10]*=u,t.setFromRotationMatrix(Ai),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=pi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,b;if(l)p=r/(a-r),b=a*r/(a-r);else if(o===pi)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===aa)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=pi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,b;if(l)p=1/(a-r),b=a/(a-r);else if(o===pi)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===aa)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wr=new F,Ai=new We,Kg=new F(0,0,0),Jg=new F(1,1,1),Fs=new F,Mc=new F,ti=new F,fp=new We,pp=new Cn,ii=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pp.setFromEuler(this),this.setFromQuaternion(pp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yg=0,mp=new F,qr=new Cn,os=new We,Sc=new F,Ja=new F,Zg=new F,$g=new Cn,gp=new F(1,0,0),bp=new F(0,1,0),xp=new F(0,0,1),_p={type:"added"},Qg={type:"removed"},Xr={type:"childadded",child:null},Zh={type:"childremoved",child:null},It=class s extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new F,t=new ii,n=new Cn,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new We},normalMatrix:{value:new Je}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(gp,e)}rotateY(e){return this.rotateOnAxis(bp,e)}rotateZ(e){return this.rotateOnAxis(xp,e)}translateOnAxis(e,t){return mp.copy(e).applyQuaternion(this.quaternion),this.position.add(mp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gp,e)}translateY(e){return this.translateOnAxis(bp,e)}translateZ(e){return this.translateOnAxis(xp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sc.copy(e):Sc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(Ja,Sc,this.up):os.lookAt(Sc,Ja,this.up),this.quaternion.setFromRotationMatrix(os),i&&(os.extractRotation(i.matrixWorld),qr.setFromRotationMatrix(os),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_p),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qg),Zh.child=e,this.dispatchEvent(Zh),Zh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),os.multiply(e.parent.matrixWorld)),e.applyMatrix4(os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_p),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,e,Zg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,$g,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};It.DEFAULT_UP=new F(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ie=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},eb={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(c,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eb)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Bm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},wc={h:0,s:0,l:0};function $h(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=ld(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=$h(a,r,e+1/3),this.g=$h(a,r,e),this.b=$h(a,r,e-1/3)}return ut.colorSpaceToWorking(this,i),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=Bm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return ut.workingToColorSpace(Fn.copy(this),e),Math.round(st(Fn.r*255,0,255))*65536+Math.round(st(Fn.g*255,0,255))*256+Math.round(st(Fn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,i=Fn.g,r=Fn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Ot){ut.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,i=Fn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Us),this.setHSL(Us.h+e,Us.s+t,Us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Us),e.getHSL(wc);let n=ao(Us.h,wc.h,t),i=ao(Us.s,wc.s,t),r=ao(Us.l,wc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Ue;Ue.NAMES=Bm;var da=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=new F,cs=new F,Qh=new F,ls=new F,jr=new F,Kr=new F,vp=new F,eu=new F,tu=new F,nu=new F,iu=new Ct,su=new Ct,ru=new Ct,Gs=class s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ti.subVectors(e,t),i.cross(Ti);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ti.subVectors(i,t),cs.subVectors(n,t),Qh.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(cs),l=Ti.dot(Qh),c=cs.dot(cs),h=cs.dot(Qh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ls.x),l.addScaledVector(a,ls.y),l.addScaledVector(o,ls.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return iu.setScalar(0),su.setScalar(0),ru.setScalar(0),iu.fromBufferAttribute(e,t),su.fromBufferAttribute(e,n),ru.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(iu,r.x),a.addScaledVector(su,r.y),a.addScaledVector(ru,r.z),a}static isFrontFacing(e,t,n,i){return Ti.subVectors(n,t),cs.subVectors(e,t),Ti.cross(cs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),Ti.cross(cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;jr.subVectors(i,n),Kr.subVectors(r,n),eu.subVectors(e,n);let l=jr.dot(eu),c=Kr.dot(eu);if(l<=0&&c<=0)return t.copy(n);tu.subVectors(e,i);let h=jr.dot(tu),u=Kr.dot(tu);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(jr,a);nu.subVectors(e,r);let f=jr.dot(nu),p=Kr.dot(nu);if(p>=0&&f<=p)return t.copy(r);let b=f*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Kr,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return vp.subVectors(r,i),o=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(vp,o);let m=1/(g+b+d);return a=b*m,o=d*m,t.copy(n).addScaledVector(jr,a).addScaledVector(Kr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},si=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ac.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ac.copy(n.boundingBox)),Ac.applyMatrix4(e.matrixWorld),this.union(Ac)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ya),Tc.subVectors(this.max,Ya),Jr.subVectors(e.a,Ya),Yr.subVectors(e.b,Ya),Zr.subVectors(e.c,Ya),Os.subVectors(Yr,Jr),ks.subVectors(Zr,Yr),cr.subVectors(Jr,Zr);let t=[0,-Os.z,Os.y,0,-ks.z,ks.y,0,-cr.z,cr.y,Os.z,0,-Os.x,ks.z,0,-ks.x,cr.z,0,-cr.x,-Os.y,Os.x,0,-ks.y,ks.x,0,-cr.y,cr.x,0];return!au(t,Jr,Yr,Zr,Tc)||(t=[1,0,0,0,1,0,0,0,1],!au(t,Jr,Yr,Zr,Tc))?!1:(Ec.crossVectors(Os,ks),t=[Ec.x,Ec.y,Ec.z],au(t,Jr,Yr,Zr,Tc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new F,new F,new F,new F,new F,new F,new F,new F],Ei=new F,Ac=new si,Jr=new F,Yr=new F,Zr=new F,Os=new F,ks=new F,cr=new F,Ya=new F,Tc=new F,Ec=new F,lr=new F;function au(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){lr.fromArray(s,r);let o=i.x*Math.abs(lr.x)+i.y*Math.abs(lr.y)+i.z*Math.abs(lr.z),l=e.dot(lr),c=t.dot(lr),h=n.dot(lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var nn=new F,Rc=new ae,tb=0,xt=class extends Hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ad,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=e!==void 0?ph(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rc.fromBufferAttribute(this,t),Rc.applyMatrix3(e),this.setXY(t,Rc.x,Rc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ud(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):dd(e,this.array)}};var gr=class extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fo=class extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},nb=new si,Za=new F,ou=new F,Jn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):nb.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Za.subVectors(e,this.center);let t=Za.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Za,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Za.copy(e.center).add(ou)),this.expandByPoint(Za.copy(e.center).sub(ou))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ib=0,di=new We,cu=new It,$r=new F,ni=new si,$a=new si,yn=new F,gt=class s extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ib++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rg(e)?fo:gr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,n){return di.makeTranslation(e,t,n),this.applyMatrix4(di),this}scale(e,t,n){return di.makeScale(e,t,n),this.applyMatrix4(di),this}lookAt(e){return cu.lookAt(e),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];$a.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(ni.min,$a.min),ni.expandByPoint(yn),yn.addVectors(ni.max,$a.max),ni.expandByPoint(yn)):(ni.expandByPoint($a.min),ni.expandByPoint($a.max))}ni.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)yn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(yn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yn.fromBufferAttribute(o,c),l&&($r.fromBufferAttribute(e,c),yn.add($r)),i=Math.max(i,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new F,l[R]=new F;let h=new F,u=new F,d=new F,f=new ae,p=new ae,b=new ae,g=new F,m=new F;function x(R,P,A){c[R]=c[P]=c[A]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,A),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,P),b.fromBufferAttribute(r,A),u.sub(h),d.sub(h),p.sub(f),b.sub(f);let I=1/(p.x*b.y-b.x*p.y);isFinite(I)&&(g.copy(u).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(I),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-b.x).multiplyScalar(I),o[R].add(g),o[P].add(g),o[A].add(g),l[R].add(m),l[P].add(m),l[A].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,P=M.length;R<P;++R){let A=M[R],I=A.start,D=A.count;for(let E=I,N=I+D;E<N;E+=3)x(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let y=new F,S=new F,w=new F,_=new F;function v(R){w.fromBufferAttribute(i,R),_.copy(w);let P=o[R];y.copy(P),y.sub(w.multiplyScalar(w.dot(P))).normalize(),S.crossVectors(_,P);let I=S.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,I)}for(let R=0,P=n.count;R<P;++R)c[R]&&v(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new xt(d,h,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ad,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Li()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Bn=new F,pa=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?ph(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ho("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ho("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ud(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):dd(e,this.data.array)}},lu=new F,sb=new F,rb=new Je,Kn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=lu.subVectors(n,t).cross(sb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(lu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rb.getNormalMatrix(e),i=this.coplanarPoint(lu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ab=0,Yn=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ab++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Ta,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gu,this.blendDst=Vu,this.blendEquation=Tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yc,this.stencilZFail=Yc,this.stencilZPass=Yc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var us=new F,hu=new F,Cc=new F,Pc=new F,Vs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){hu.copy(e).add(t).multiplyScalar(.5),Cc.copy(t).sub(e).normalize(),Pc.copy(this.origin).sub(hu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Cc),o=Pc.dot(this.direction),l=-Pc.dot(Cc),c=Pc.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(hu).addScaledVector(Cc,d),f}intersectSphere(e,t){if(e.radius<0)return null;us.subVectors(e.center,this.origin);let n=us.dot(this.direction),i=us.dot(us)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,b=t.y-a.y,g=t.z-a.z,m=n.x-a.x,x=n.y-a.y,M=n.z-a.z,y=Math.abs(l),S=Math.abs(c),w=Math.abs(h),_,v,R,P,A,I,D,E,N,O,B,K;if(y>=S&&y>=w?(R=l,I=u,N=p,K=m,l>=0?(_=c,v=h,P=d,A=f,D=b,E=g,O=x,B=M):(_=h,v=c,P=f,A=d,D=g,E=b,O=M,B=x)):S>=w?(R=c,I=d,N=b,K=x,c>=0?(_=h,v=l,P=f,A=u,D=g,E=p,O=M,B=m):(_=l,v=h,P=u,A=f,D=p,E=g,O=m,B=M)):(R=h,I=f,N=g,K=M,h>=0?(_=l,v=c,P=u,A=d,D=p,E=b,O=m,B=x):(_=c,v=l,P=d,A=u,D=b,E=p,O=x,B=m)),R===0)return null;let V=_/R,H=v/R,j=1/R,$=P-V*I,ie=A-H*I,G=D-V*N,se=E-H*N,ge=O-V*K,Pe=B-H*K,le=ge*se-Pe*G,Oe=$*Pe-ie*ge,ct=G*ie-se*$;if(i){if(le<0||Oe<0||ct<0)return null}else if((le<0||Oe<0||ct<0)&&(le>0||Oe>0||ct>0))return null;let Be=le+Oe+ct;if(Be===0)return null;let $e=j*(le*I+Oe*N+ct*K);return(Be>0?$e<0:$e>0)?null:this.at($e/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mp=new We,hr=new Vs,Ic=new Jn,Sp=new F,Lc=new F,Dc=new F,Nc=new F,uu=new F,Fc=new F,wp=new F,Uc=new F,oe=class extends It{constructor(e=new gt,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Fc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(uu.fromBufferAttribute(u,e),a?Fc.addScaledVector(uu,h):Fc.addScaledVector(uu.sub(t),h))}t.add(Fc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(r),hr.copy(e.ray).recast(e.near),!(Ic.containsPoint(hr.origin)===!1&&(hr.intersectSphere(Ic,Sp)===null||hr.origin.distanceToSquared(Sp)>(e.far-e.near)**2))&&(Mp.copy(r).invert(),hr.copy(e.ray).applyMatrix4(Mp),!(n.boundingBox!==null&&hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hr)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,S=M;y<S;y+=3){let w=o.getX(y),_=o.getX(y+1),v=o.getX(y+2);i=Oc(this,m,e,n,c,h,u,w,_,v),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){let x=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);i=Oc(this,a,e,n,c,h,u,x,M,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,S=M;y<S;y+=3){let w=y,_=y+1,v=y+2;i=Oc(this,m,e,n,c,h,u,w,_,v),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){let x=g,M=g+1,y=g+2;i=Oc(this,a,e,n,c,h,u,x,M,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function ob(s,e,t,n,i,r,a,o){let l;if(e.side===pn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===ji,o),l===null)return null;Uc.copy(o),Uc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Uc);return c<t.near||c>t.far?null:{distance:c,point:Uc.clone(),object:s}}function Oc(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Lc),s.getVertexPosition(l,Dc),s.getVertexPosition(c,Nc);let h=ob(s,e,t,n,Lc,Dc,Nc,wp);if(h){let u=new F;Gs.getBarycoord(wp,Lc,Dc,Nc,u),i&&(h.uv=Gs.getInterpolatedAttribute(i,o,l,c,u,new ae)),r&&(h.uv1=Gs.getInterpolatedAttribute(r,o,l,c,u,new ae)),a&&(h.normal=Gs.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Gs.getNormal(Lc,Dc,Nc,d.normal),h.face=d,h.barycoord=u}return h}var Qa=new Ct,Ap=new Ct,Tp=new Ct,cb=new Ct,Ep=new We,kc=new F,du=new Jn,Rp=new We,fu=new Vs,br=class extends oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vu,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,kc),this.boundingBox.expandByPoint(kc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,kc),this.boundingSphere.expandByPoint(kc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),du.copy(this.boundingSphere),du.applyMatrix4(i),e.ray.intersectsSphere(du)!==!1&&(Rp.copy(i).invert(),fu.copy(e.ray).applyMatrix4(Rp),!(this.boundingBox!==null&&fu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,fu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Am?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Ap.fromBufferAttribute(i.attributes.skinIndex,e),Tp.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Qa.copy(t),t.set(0,0,0,0)):(Qa.set(t.x,t.y,t.z,1),t.set(0,0,0)),Qa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Tp.getComponent(r);if(a!==0){let o=Ap.getComponent(r);Ep.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(cb.copy(Qa).applyMatrix4(Ep),a)}}return t.isVector4&&(t.w=Qa.w),t.applyMatrix4(this.bindMatrixInverse)}},Hs=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},ma=class extends un{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Yt,h=Yt,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cp=new We,lb=new We,xr=class s{constructor(e=[],t=[]){this.uuid=Li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:lb;Cp.multiplyMatrices(o,t[r]),Cp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ma(t,e,e,bi,ci);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Fe("Skeleton: No bone found with UUID:",r),a=new Hs),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},ms=class extends xt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qr=new We,Pp=new We,Bc=[],Ip=new si,hb=new We,eo=new oe,to=new Jn,po=class extends oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,hb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),Ip.copy(e.boundingBox).applyMatrix4(Qr),this.boundingBox.union(Ip)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),to.copy(e.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(to)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),e.ray.intersectsSphere(to)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Qr),Pp.multiplyMatrices(n,Qr),eo.matrixWorld=Pp,eo.raycast(e,Bc);for(let a=0,o=Bc.length;a<o;a++){let l=Bc[a];l.instanceId=r,l.object=this,t.push(l)}Bc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ma(new Float32Array(i*this.count),i,this.count,Dl,ci));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ur=new Jn,ub=new ae(.5,.5),zc=new F,Ws=class{constructor(e=new Kn,t=new Kn,n=new Kn,i=new Kn,r=new Kn,a=new Kn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],b=r[9],g=r[10],m=r[11],x=r[12],M=r[13],y=r[14],S=r[15];if(i[0].setComponents(c-a,f-h,m-p,S-x).normalize(),i[1].setComponents(c+a,f+h,m+p,S+x).normalize(),i[2].setComponents(c+o,f+u,m+b,S+M).normalize(),i[3].setComponents(c-o,f-u,m-b,S-M).normalize(),n)i[4].setComponents(l,d,g,y).normalize(),i[5].setComponents(c-l,f-d,m-g,S-y).normalize();else if(i[4].setComponents(c-l,f-d,m-g,S-y).normalize(),t===pi)i[5].setComponents(c+l,f+d,m+g,S+y).normalize();else if(t===aa)i[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);let t=ub.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(zc.x=i.normal.x>0?e.max.x:e.min.x,zc.y=i.normal.y>0?e.max.y:e.min.y,zc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(zc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lp=new We,ol=class s{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Lp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ws),n[i].setFromProjectionMatrix(Lp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ws),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var ga=class extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cl=new F,ll=new F,Dp=new We,no=new Vs,Gc=new Jn,pu=new F,Np=new F,_r=class extends It{constructor(e=new gt,t=new ga){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)cl.fromBufferAttribute(t,i-1),ll.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=cl.distanceTo(ll);e.setAttribute("lineDistance",new tt(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gc.copy(n.boundingSphere),Gc.applyMatrix4(i),Gc.radius+=r,e.ray.intersectsSphere(Gc)===!1)return;Dp.copy(i).invert(),no.copy(e.ray).applyMatrix4(Dp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=f,g=p-1;b<g;b+=c){let m=h.getX(b),x=h.getX(b+1),M=Vc(this,e,no,l,m,x,b);M&&t.push(M)}if(this.isLineLoop){let b=h.getX(p-1),g=h.getX(f),m=Vc(this,e,no,l,b,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let b=f,g=p-1;b<g;b+=c){let m=Vc(this,e,no,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=Vc(this,e,no,l,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vc(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(cl.fromBufferAttribute(o,i),ll.fromBufferAttribute(o,r),t.distanceSqToSegment(cl,ll,pu,Np)>n)return;pu.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(pu);if(!(c<e.near||c>e.far))return{distance:c,point:Np.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Fp=new F,Up=new F,mo=class extends _r{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Fp.fromBufferAttribute(t,i),Up.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Fp.distanceTo(Up);e.setAttribute("lineDistance",new tt(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},go=class extends _r{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ba=class extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Op=new We,Au=new Vs,Hc=new Jn,Wc=new F,bo=class extends It{constructor(e=new gt,t=new ba){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hc.copy(n.boundingSphere),Hc.applyMatrix4(i),Hc.radius+=r,e.ray.intersectsSphere(Hc)===!1)return;Op.copy(i).invert(),Au.copy(e.ray).applyMatrix4(Op);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,b=f;p<b;p++){let g=c.getX(p);Wc.fromBufferAttribute(u,g),kp(Wc,g,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,b=f;p<b;p++)Wc.fromBufferAttribute(u,p),kp(Wc,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kp(s,e,t,n,i,r,a){let o=Au.distanceSqToPoint(s);if(o<t){let l=new F;Au.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var xo=class extends un{constructor(e=[],t=Er,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ri=class extends un{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gs=class extends un{constructor(e,t,n=Ci,i,r,a,o=Yt,l=Yt,c,h=ps,u=1){if(h!==ps&&h!==As)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new la(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_o=class extends gs{constructor(e,t=Ci,n=Er,i,r,a=Yt,o=Yt,l,c=ps){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vo=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wt=class s extends gt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function p(b,g,m,x,M,y,S,w,_,v,R){let P=y/_,A=S/v,I=y/2,D=S/2,E=w/2,N=_+1,O=v+1,B=0,K=0,V=new F;for(let H=0;H<O;H++){let j=H*A-D;for(let $=0;$<N;$++){let ie=$*P-I;V[b]=ie*x,V[g]=j*M,V[m]=E,c.push(V.x,V.y,V.z),V[b]=0,V[g]=0,V[m]=w>0?1:-1,h.push(V.x,V.y,V.z),u.push($/_),u.push(1-H/v),B+=1}}for(let H=0;H<v;H++)for(let j=0;j<_;j++){let $=d+j+N*H,ie=d+j+N*(H+1),G=d+(j+1)+N*(H+1),se=d+(j+1)+N*H;l.push($,ie,se),l.push(ie,G,se),K+=6}o.addGroup(f,K,R),f+=K,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},bs=class s extends gt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,b=i+1,g=new F,m=new F;for(let x=0;x<=p;x++){let M=0,y=0,S=0,w=0;if(x<=n){let R=x/n,P=R*Math.PI/2;y=-h-e*Math.cos(P),S=e*Math.sin(P),w=-e*Math.cos(P),M=R*u}else if(x<=n+r){let R=(x-n)/r;y=-h+R*t,S=e,w=0,M=u+R*d}else{let R=(x-n-r)/n,P=R*Math.PI/2;y=h+e*Math.sin(P),S=e*Math.cos(P),w=e*Math.sin(P),M=u+d+R*u}let _=Math.max(0,Math.min(1,M/f)),v=0;x===0?v=.5/i:x===p&&(v=-.5/i);for(let R=0;R<=i;R++){let P=R/i,A=P*Math.PI*2,I=Math.sin(A),D=Math.cos(A);m.x=-S*D,m.y=y,m.z=S*I,o.push(m.x,m.y,m.z),g.set(-S*D,w,S*I),g.normalize(),l.push(g.x,g.y,g.z),c.push(P+v,_)}if(x>0){let R=(x-1)*b;for(let P=0;P<i;P++){let A=R+P,I=R+P+1,D=x*b+P,E=x*b+P+1;a.push(A,I,D),a.push(I,E,D)}}}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Mt=class s extends gt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,b=[],g=n/2,m=0;x(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function x(){let y=new F,S=new F,w=0,_=(t-e)/n;for(let v=0;v<=r;v++){let R=[],P=v/r,A=P*(t-e)+e;for(let I=0;I<=i;I++){let D=I/i,E=D*l+o,N=Math.sin(E),O=Math.cos(E);S.x=A*N,S.y=-P*n+g,S.z=A*O,u.push(S.x,S.y,S.z),y.set(N,_,O).normalize(),d.push(y.x,y.y,y.z),f.push(D,1-P),R.push(p++)}b.push(R)}for(let v=0;v<i;v++)for(let R=0;R<r;R++){let P=b[R][v],A=b[R+1][v],I=b[R+1][v+1],D=b[R][v+1];(e>0||R!==0)&&(h.push(P,A,D),w+=3),(t>0||R!==r-1)&&(h.push(A,I,D),w+=3)}c.addGroup(m,w,0),m+=w}function M(y){let S=p,w=new ae,_=new F,v=0,R=y===!0?e:t,P=y===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,g*P,0),d.push(0,P,0),f.push(.5,.5),p++;let A=p;for(let I=0;I<=i;I++){let E=I/i*l+o,N=Math.cos(E),O=Math.sin(E);_.x=R*O,_.y=g*P,_.z=R*N,u.push(_.x,_.y,_.z),d.push(0,P,0),w.x=N*.5+.5,w.y=O*.5*P+.5,f.push(w.x,w.y),p++}for(let I=0;I<i;I++){let D=S+I,E=A+I;y===!0?h.push(E,E+1,D):h.push(E+1,E,D),v+=3}c.addGroup(m,v,y===!0?1:2),m+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new ae:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,i=[],r=[],a=[],o=new F,l=new We;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(st(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(st(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xa=class extends ai{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hl=class extends xa{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fd(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Bp=new F,zp=new F,mu=new fd,gu=new fd,bu=new fd,ul=class extends ai{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(zp.subVectors(i[0],i[1]).add(i[0]),c=zp);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Bp.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Bp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),p<1e-4&&(p=b),g<1e-4&&(g=b),mu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,b,g),gu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,b,g),bu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,b,g)}else this.curveType==="catmullrom"&&(mu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),gu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),bu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(mu.calc(l),gu.calc(l),bu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gp(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function db(s,e){let t=1-s;return t*t*e}function fb(s,e){return 2*(1-s)*s*e}function pb(s,e){return s*s*e}function oo(s,e,t,n){return db(s,e)+fb(s,t)+pb(s,n)}function mb(s,e){let t=1-s;return t*t*t*e}function gb(s,e){let t=1-s;return 3*t*t*s*e}function bb(s,e){return 3*(1-s)*s*s*e}function xb(s,e){return s*s*s*e}function co(s,e,t,n,i){return mb(s,e)+gb(s,t)+bb(s,n)+xb(s,i)}var yo=class extends ai{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(co(e,i.x,r.x,a.x,o.x),co(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends ai{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(co(e,i.x,r.x,a.x,o.x),co(e,i.y,r.y,a.y,o.y),co(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mo=class extends ai{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends ai{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends ai{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(oo(e,i.x,r.x,a.x),oo(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends ai{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(oo(e,i.x,r.x,a.x),oo(e,i.y,r.y,a.y),oo(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Gp(o,l.x,c.x,h.x,u.x),Gp(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ae().fromArray(i))}return this}},Tu=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:ul,CubicBezierCurve:yo,CubicBezierCurve3:dl,EllipseCurve:xa,LineCurve:Mo,LineCurve3:fl,QuadraticBezierCurve:So,QuadraticBezierCurve3:pl,SplineCurve:wo}),ml=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Tu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},_a=class extends ml{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Mo(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new So(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new yo(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new xa(e,t,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},oi=class extends _a{constructor(e){super(e),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new _a().fromJSON(i))}return this}};function _b(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=zm(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=wb(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,u=l;for(let d=t;d<i;d+=t){let f=s[d],p=s[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ao(r,a,t,o,l,c,0),a}function zm(s,e,t,n,i){let r;if(i===Fb(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Vp(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Vp(a/n|0,s[a],s[a+1],r);return r&&va(r,r.next)&&(Eo(r),r=r.next),r}function vr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(va(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Eo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ao(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Cb(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?yb(s,n,i,r):vb(s)){e.push(l.i,s.i,c.i),Eo(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Mb(vr(s),e),Ao(s,e,t,n,i,r,2)):a===2&&Sb(s,e,t,n,i,r):Ao(vr(s),e,t,n,i,r,1);break}}}function vb(s){let e=s.prev,t=s,n=s.next;if(Ht(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&io(i,o,r,l,a,c,p.x,p.y)&&Ht(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function yb(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Ht(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),b=Math.max(o,l,c),g=Math.max(h,u,d),m=Eu(f,p,e,t,n),x=Eu(b,g,e,t,n),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=m&&y&&y.z<=x;){if(M.x>=f&&M.x<=b&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&io(o,h,l,u,c,d,M.x,M.y)&&Ht(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=b&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&io(o,h,l,u,c,d,y.x,y.y)&&Ht(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=b&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&io(o,h,l,u,c,d,M.x,M.y)&&Ht(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=b&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&io(o,h,l,u,c,d,y.x,y.y)&&Ht(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Mb(s,e){let t=s;do{let n=t.prev,i=t.next.next;!va(n,i)&&Vm(n,t,t.next,i)&&To(n,i)&&To(i,n)&&(e.push(n.i,t.i,i.i),Eo(t),Eo(t.next),t=s=i),t=t.next}while(t!==s);return vr(t)}function Sb(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Lb(a,o)){let l=Hm(a,o);a=vr(a,a.next),l=vr(l,l.next),Ao(a,e,t,n,i,r,0),Ao(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function wb(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=zm(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Ib(c))}i.sort(Ab);for(let r=0;r<i.length;r++)t=Tb(i[r],t);return t}function Ab(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Tb(s,e){let t=Eb(s,e);if(!t)return e;let n=Hm(t,s);return vr(n,n.next),vr(t,t.next)}function Eb(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(va(s,t))return t;do{if(va(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Gm(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);To(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Rb(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Rb(s,e){return Ht(s.prev,s,e.prev)<0&&Ht(e.next,s,s.next)<0}function Cb(s,e,t,n){let i=s;do i.z===0&&(i.z=Eu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Pb(i)}function Pb(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Eu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Ib(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Gm(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function io(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Gm(s,e,t,n,i,r,a,o)}function Lb(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Db(s,e)&&(To(s,e)&&To(e,s)&&Nb(s,e)&&(Ht(s.prev,s,e.prev)||Ht(s,e.prev,e))||va(s,e)&&Ht(s.prev,s,s.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function va(s,e){return s.x===e.x&&s.y===e.y}function Vm(s,e,t,n){let i=Xc(Ht(s,e,t)),r=Xc(Ht(s,e,n)),a=Xc(Ht(t,n,s)),o=Xc(Ht(t,n,e));return!!(i!==r&&a!==o||i===0&&qc(s,t,e)||r===0&&qc(s,n,e)||a===0&&qc(t,s,n)||o===0&&qc(t,e,n))}function qc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Xc(s){return s>0?1:s<0?-1:0}function Db(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Vm(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function To(s,e){return Ht(s.prev,s,s.next)<0?Ht(s,e,s.next)>=0&&Ht(s,s.prev,e)>=0:Ht(s,e,s.prev)<0||Ht(s,s.next,e)<0}function Nb(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Hm(s,e){let t=Ru(s.i,s.x,s.y),n=Ru(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Vp(s,e,t,n){let i=Ru(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Eo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ru(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fb(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Cu=class{static triangulate(e,t,n=2){return _b(e,t,n)}},Gi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Hp(e),Wp(n,e);let a=e.length;t.forEach(Hp);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Wp(n,t[l]);let o=Cu.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Hp(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Wp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var xs=class s extends gt{constructor(e=new oi([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new tt(i,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Ub,M,y=!1,S,w,_,v;if(m){M=m.getSpacedPoints(h),y=!0,d=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,ne),w=new F,_=new F,v=new F}d||(g=0,f=0,p=0,b=0);let R=o.extractPoints(c),P=R.shape,A=R.holes;if(!Gi.isClockWise(P)){P=P.reverse();for(let ne=0,he=A.length;ne<he;ne++){let pe=A[ne];Gi.isClockWise(pe)&&(A[ne]=pe.reverse())}}function D(ne){let pe=10000000000000001e-36,Te=ne[0];for(let xe=1;xe<=ne.length;xe++){let Ke=xe%ne.length,Le=ne[Ke],et=Le.x-Te.x,Ve=Le.y-Te.y,Ye=et*et+Ve*Ve,k=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(Te.x),Math.abs(Te.y)),lt=pe*k*k;if(Ye<=lt){ne.splice(Ke,1),xe--;continue}Te=Le}}D(P),A.forEach(D);let E=A.length,N=P;for(let ne=0;ne<E;ne++){let he=A[ne];P=P.concat(he)}function O(ne,he,pe){return he||Xe("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(he,pe)}let B=P.length;function K(ne,he,pe){let Te,xe,Ke,Le=ne.x-he.x,et=ne.y-he.y,Ve=pe.x-ne.x,Ye=pe.y-ne.y,k=Le*Le+et*et,lt=Le*Ye-et*Ve;if(Math.abs(lt)>Number.EPSILON){let Ze=Math.sqrt(k),ht=Math.sqrt(Ve*Ve+Ye*Ye),fe=he.x-et/Ze,St=he.y+Le/Ze,De=pe.x-Ye/ht,ze=pe.y+Ve/ht,L=((De-fe)*Ye-(ze-St)*Ve)/(Le*Ye-et*Ve);Te=fe+Le*L-ne.x,xe=St+et*L-ne.y;let T=Te*Te+xe*xe;if(T<=2)return new ae(Te,xe);Ke=Math.sqrt(T/2)}else{let Ze=!1;Le>Number.EPSILON?Ve>Number.EPSILON&&(Ze=!0):Le<-Number.EPSILON?Ve<-Number.EPSILON&&(Ze=!0):Math.sign(et)===Math.sign(Ye)&&(Ze=!0),Ze?(Te=-et,xe=Le,Ke=Math.sqrt(k)):(Te=Le,xe=et,Ke=Math.sqrt(k/2))}return new ae(Te/Ke,xe/Ke)}let V=[];for(let ne=0,he=N.length,pe=he-1,Te=ne+1;ne<he;ne++,pe++,Te++)pe===he&&(pe=0),Te===he&&(Te=0),V[ne]=K(N[ne],N[pe],N[Te]);let H=[],j,$=V.concat();for(let ne=0,he=E;ne<he;ne++){let pe=A[ne];j=[];for(let Te=0,xe=pe.length,Ke=xe-1,Le=Te+1;Te<xe;Te++,Ke++,Le++)Ke===xe&&(Ke=0),Le===xe&&(Le=0),j[Te]=K(pe[Te],pe[Ke],pe[Le]);H.push(j),$=$.concat(j)}let ie;if(g===0)ie=Gi.triangulateShape(N,A);else{let ne=[],he=[];for(let pe=0;pe<g;pe++){let Te=pe/g,xe=f*Math.cos(Te*Math.PI/2),Ke=p*Math.sin(Te*Math.PI/2)+b;for(let Le=0,et=N.length;Le<et;Le++){let Ve=O(N[Le],V[Le],Ke);Oe(Ve.x,Ve.y,-xe),Te===0&&ne.push(Ve)}for(let Le=0,et=E;Le<et;Le++){let Ve=A[Le];j=H[Le];let Ye=[];for(let k=0,lt=Ve.length;k<lt;k++){let Ze=O(Ve[k],j[k],Ke);Oe(Ze.x,Ze.y,-xe),Te===0&&Ye.push(Ze)}Te===0&&he.push(Ye)}}ie=Gi.triangulateShape(ne,he)}let G=ie.length,se=p+b;for(let ne=0;ne<B;ne++){let he=d?O(P[ne],$[ne],se):P[ne];y?(_.copy(S.normals[0]).multiplyScalar(he.x),w.copy(S.binormals[0]).multiplyScalar(he.y),v.copy(M[0]).add(_).add(w),Oe(v.x,v.y,v.z)):Oe(he.x,he.y,0)}for(let ne=1;ne<=h;ne++)for(let he=0;he<B;he++){let pe=d?O(P[he],$[he],se):P[he];y?(_.copy(S.normals[ne]).multiplyScalar(pe.x),w.copy(S.binormals[ne]).multiplyScalar(pe.y),v.copy(M[ne]).add(_).add(w),Oe(v.x,v.y,v.z)):Oe(pe.x,pe.y,u/h*ne)}for(let ne=g-1;ne>=0;ne--){let he=ne/g,pe=f*Math.cos(he*Math.PI/2),Te=p*Math.sin(he*Math.PI/2)+b;for(let xe=0,Ke=N.length;xe<Ke;xe++){let Le=O(N[xe],V[xe],Te);Oe(Le.x,Le.y,u+pe)}for(let xe=0,Ke=A.length;xe<Ke;xe++){let Le=A[xe];j=H[xe];for(let et=0,Ve=Le.length;et<Ve;et++){let Ye=O(Le[et],j[et],Te);y?Oe(Ye.x,Ye.y+M[h-1].y,M[h-1].x+pe):Oe(Ye.x,Ye.y,u+pe)}}}ge(),Pe();function ge(){let ne=i.length/3;if(d){let he=0,pe=B*he;for(let Te=0;Te<G;Te++){let xe=ie[Te];ct(xe[2]+pe,xe[1]+pe,xe[0]+pe)}he=h+g*2,pe=B*he;for(let Te=0;Te<G;Te++){let xe=ie[Te];ct(xe[0]+pe,xe[1]+pe,xe[2]+pe)}}else{for(let he=0;he<G;he++){let pe=ie[he];ct(pe[2],pe[1],pe[0])}for(let he=0;he<G;he++){let pe=ie[he];ct(pe[0]+B*h,pe[1]+B*h,pe[2]+B*h)}}n.addGroup(ne,i.length/3-ne,0)}function Pe(){let ne=i.length/3,he=0;le(N,he),he+=N.length;for(let pe=0,Te=A.length;pe<Te;pe++){let xe=A[pe];le(xe,he),he+=xe.length}n.addGroup(ne,i.length/3-ne,1)}function le(ne,he){let pe=ne.length;for(;--pe>=0;){let Te=pe,xe=pe-1;xe<0&&(xe=ne.length-1);for(let Ke=0,Le=h+g*2;Ke<Le;Ke++){let et=B*Ke,Ve=B*(Ke+1),Ye=he+Te+et,k=he+xe+et,lt=he+xe+Ve,Ze=he+Te+Ve;Be(Ye,k,lt,Ze)}}}function Oe(ne,he,pe){l.push(ne),l.push(he),l.push(pe)}function ct(ne,he,pe){$e(ne),$e(he),$e(pe);let Te=i.length/3,xe=x.generateTopUV(n,i,Te-3,Te-2,Te-1);nt(xe[0]),nt(xe[1]),nt(xe[2])}function Be(ne,he,pe,Te){$e(ne),$e(he),$e(Te),$e(he),$e(pe),$e(Te);let xe=i.length/3,Ke=x.generateSideWallUV(n,i,xe-6,xe-3,xe-2,xe-1);nt(Ke[0]),nt(Ke[1]),nt(Ke[3]),nt(Ke[1]),nt(Ke[2]),nt(Ke[3])}function $e(ne){i.push(l[ne*3+0]),i.push(l[ne*3+1]),i.push(l[ne*3+2])}function nt(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ob(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Tu[i.type]().fromJSON(i)),new s(n,e.options)}},Ub={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ae(r,a),new ae(o,l),new ae(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],b=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ae(a,1-l),new ae(c,1-u),new ae(d,1-p),new ae(b,1-m)]:[new ae(o,1-l),new ae(h,1-u),new ae(f,1-p),new ae(g,1-m)]}};function Ob(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var dn=class s extends gt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],b=[],g=[];for(let m=0;m<h;m++){let x=m*d-a;for(let M=0;M<c;M++){let y=M*u-r;p.push(y,-x,0),b.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let M=x+c*m,y=x+c*(m+1),S=x+1+c*(m+1),w=x+1+c*m;f.push(M,y,w),f.push(y,S,w)}this.setIndex(f),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(b,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ro=class s extends gt{constructor(e=new oi([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new tt(i,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(a,2));function c(h){let u=i.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;Gi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let x=p[g];Gi.isClockWise(x)===!0&&(p[g]=x.reverse())}let b=Gi.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let x=p[g];f=f.concat(x)}for(let g=0,m=f.length;g<m;g++){let x=f[g];i.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let g=0,m=b.length;g<m;g++){let x=b[g],M=x[0]+u,y=x[1]+u,S=x[2]+u;n.push(M,y,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return kb(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function kb(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var fn=class s extends gt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,f=[],p=[],b=[],g=[];for(let m=0;m<=n;m++){let x=[],M=m/n,y=a+M*o,S=e*Math.cos(y),w=Math.sqrt(e*e-S*S),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let v=0;v<=t;v++){let R=v/t,P=i+R*r;u.x=-w*Math.cos(P),u.y=S,u.z=w*Math.sin(P),p.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),g.push(R+_,1-M),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let M=h[m][x+1],y=h[m][x],S=h[m+1][x],w=h[m+1][x+1];(m!==0||a>0)&&f.push(M,y,w),(m!==n-1||l<Math.PI)&&f.push(y,S,w)}this.setIndex(f),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(b,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wi=class s extends gt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new F,f=new F,p=new F;for(let b=0;b<=n;b++){let g=a+b/n*o;for(let m=0;m<=i;m++){let x=m/i*r;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/i),u.push(b/n)}}for(let b=1;b<=n;b++)for(let g=1;g<=i;g++){let m=(i+1)*b+g-1,x=(i+1)*(b-1)+g-1,M=(i+1)*(b-1)+g,y=(i+1)*b+g;l.push(m,x,y),l.push(x,M,y)}this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Pr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(qp(i))i.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(qp(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Un(s){let e={};for(let t=0;t<s.length;t++){let n=Pr(s[t]);for(let i in n)e[i]=n[i]}return e}function qp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Bb(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function pd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Wm={clone:Pr,merge:Un},zb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zb,this.fragmentShader=Gb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=Bb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(i.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new We().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gl=class extends mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},at=class extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fh,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mn=class extends at{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return dr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){dr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var bl=class extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xl=class extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function so(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Vb(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Xp(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Hb(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var qi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_l=class extends qi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mu,endingEnd:Mu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Su:r=e,o=2*t-n;break;case wu:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Su:a=e,l=2*n-t;break;case wu:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),b=p*p,g=b*p,m=-d*g+2*d*b-d*p,x=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*p+1,M=(-1-f)*g+(1.5+f)*b+.5*p,y=f*g-f*b;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+x*a[c+S]+M*a[l+S]+y*a[u+S];return r}},vl=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},yl=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ml=class extends qi{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),b=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*b+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let b=a[c+p],g=a[l+p],m=f*d+p*2,x=u[m],M=u[m+1],y=e*d+p*2,S=h[y],w=h[y+1],_=qb(n,t,x,S,i);r[p]=qm(_,b,M,w,g)}return r}};function qm(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Wb(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function qb(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=qm(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Wb(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Zn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zs(t,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zs(e.times,Array),values:zs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),so(e.settings)&&(n.settings={inTangents:zs(e.settings.inTangents,Array),outTangents:zs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ml(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case pr:t=this.InterpolantFactoryMethodLinear;break;case Jc:t=this.InterpolantFactoryMethodSmooth;break;case yu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return pr;case this.InterpolantFactoryMethodSmooth:return Jc;case this.InterpolantFactoryMethodBezier:return yu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;so(this.settings)&&(jp(this.settings.inTangents,e),jp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;so(this.settings)&&(Kp(this.settings.inTangents,e),Kp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Cg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Jc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let b=t[u+p];if(b!==t[d+p]||b!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,so(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function jp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Kp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=pr;var _s=class extends Zn{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=fr;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}};Co.prototype.ValueTypeName="color";var vs=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}};vs.prototype.ValueTypeName="number";var Sl=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ys=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}};ys.prototype.ValueTypeName="quaternion";ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Zn{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=fr;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}};qs.prototype.ValueTypeName="vector";var Po=class{constructor(e="",t=-1,n=[],i=Tm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Li(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(jb(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Zn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Vb(l);l=Xp(l,1,h),c=Xp(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new vs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Xb(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vs;case"vector":case"vector2":case"vector3":case"vector4":return qs;case"color":return Co;case"quaternion":return ys;case"bool":case"boolean":return _s;case"string":return Ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function jb(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Xb(s.type);if(s.times===void 0){let n=[],i=[];Hb(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),so(s.settings)&&(t.settings={inTangents:zs(s.settings.inTangents,Float32Array),outTangents:zs(s.settings.outTangents,Float32Array)}),t}var Vi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Jp(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Jp(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Jp(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var wl=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xm=new wl,Xi=class{constructor(e){this.manager=e!==void 0?e:Xm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds={},Pu=class extends Error{constructor(e,t){super(e),this.response=t}},ya=class extends Xi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Vi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ds[e]!==void 0){ds[e].push({onLoad:t,onProgress:n,onError:i});return}ds[e]=[],ds[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ds[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,b=0,g=new ReadableStream({start(m){x();function x(){u.read().then(({done:M,value:y})=>{if(M)m.close();else{b+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:f});for(let w=0,_=h.length;w<_;w++){let v=h[w];v.onProgress&&v.onProgress(S)}m.enqueue(y),x()}},M=>{m.error(M)})}}});return new Response(g)}else throw new Pu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Vi.add(`file:${e}`,c);let h=ds[e];delete ds[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ds[e];if(h===void 0)throw this.manager.itemError(e),c;delete ds[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ea=new WeakMap,Al=class extends Xi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Vi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ea.get(a);u===void 0&&(u=[],ea.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=oa("img");function l(){h(),t&&t(this);let u=ea.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ea.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),Vi.remove(`image:${e}`);let d=ea.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}ea.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Vi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Io=class extends Xi{constructor(e){super(e)}load(e,t,n,i){let r=new un,a=new Al(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},yr=class extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Lo=class extends yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xu=new We,Yp=new F,Zp=new F,Ma=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yp),Zp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){xu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===aa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jc=new F,Kc=new Cn,zi=new F,Do=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jc,Kc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jc,Kc,zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(jc,Kc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jc,Kc,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bs=new F,$p=new ae,Qp=new ae,sn=class extends Do{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,t){return this.getViewBounds(e,$p,Qp),t.subVectors(Qp,$p)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ro*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Iu=class extends Ma{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=mr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ss=class extends yr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Iu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Lu=class extends Ma{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},No=class extends yr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Lu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Mr=class extends Do{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Du=class extends Ma{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sr=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Du}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ws=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var _u=new WeakMap,Fo=class extends Xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Vi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{_u.has(a)===!0?(i&&i(_u.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Vi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),_u.set(l,c),Vi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Vi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ta=-90,na=1,Sa=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new sn(ta,na,e,t);i.layers=this.layers,this.add(i);let r=new sn(ta,na,e,t);r.layers=this.layers,this.add(r);let a=new sn(ta,na,e,t);a.layers=this.layers,this.add(a);let o=new sn(ta,na,e,t);o.layers=this.layers,this.add(o);let l=new sn(ta,na,e,t);l.layers=this.layers,this.add(l);let c=new sn(ta,na,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Tl=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var md="\\[\\]\\.:\\/",Kb=new RegExp("["+md+"]","g"),gd="[^"+md+"]",Jb="[^"+md.replace("\\.","")+"]",Yb=/((?:WC+[\/:])*)/.source.replace("WC",gd),Zb=/(WCOD+)?/.source.replace("WCOD",Jb),$b=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gd),Qb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gd),ex=new RegExp("^"+Yb+Zb+$b+Qb+"$"),tx=["material","materials","bones","map"],Nu=class{constructor(e,t,n){let i=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kb,"")}static parseTrackName(e){let t=ex.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);tx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Nu;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XM=new Float32Array(1);var em=new We,Uo=class{constructor(e,t,n=0,i=1/0){this.ray=new Vs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return em.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(em),this}intersectObject(e,t=!0,n=[]){return Fu(e,this,n,t),n.sort(tm),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Fu(e[i],this,n,t);return n.sort(tm),n}};function tm(s,e){return s.distance-e.distance}function Fu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Fu(r[a],e,t,!0)}}var wa=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=st(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(st(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Uu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function bd(s,e,t,n){let i=nx(n);switch(t){case ed:return s*e;case Dl:return s*e/i.components*i.byteLength;case Nl:return s*e/i.components*i.byteLength;case Xs:return s*e*2/i.components*i.byteLength;case Fl:return s*e*2/i.components*i.byteLength;case td:return s*e*3/i.components*i.byteLength;case bi:return s*e*4/i.components*i.byteLength;case Ul:return s*e*4/i.components*i.byteLength;case ko:case Bo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case zo:case Go:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kl:case zl:return Math.max(s,16)*Math.max(e,8)/4;case Ol:case Bl:return Math.max(s,8)*Math.max(e,8)/2;case Gl:case Vl:case Wl:case ql:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Hl:case Vo:case Xl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case $l:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case eh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case th:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case nh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ih:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case sh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case rh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ah:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case oh:case ch:case lh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case hh:case uh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ho:case dh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nx(s){switch(s){case $n:case Yu:return{byteLength:1,components:1};case Pa:case Zu:case Pi:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case Ci:case Pl:case ci:return{byteLength:4,components:1};case $u:case Qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function p0(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function rx(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],b=u[f];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let b=u[f];s.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var ax=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ox=`#ifdef USE_ALPHAHASH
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
#endif`,cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dx=`#ifdef USE_AOMAP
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
#endif`,fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,px=`#ifdef USE_BATCHING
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
#endif`,mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_x=`#ifdef USE_IRIDESCENCE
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
#endif`,vx=`#ifdef USE_BUMPMAP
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cx=`#define PI 3.141592653589793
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
} // validated`,Px=`vec3 transformedNormal = objectNormal;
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
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ux=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ox=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xx=`#ifdef USE_GRADIENTMAP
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
}`,jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yx=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Zx=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,$x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n_=`PhysicalMaterial material;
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
#endif`,i_=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,s_=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,r_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,a_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,c_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m_=`#if defined( USE_POINTS_UV )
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
#endif`,g_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,__=`#if defined( USE_MORPHCOLORS )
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
#endif`,v_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`#ifdef USE_MORPHTARGETS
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
#endif`,M_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R_=`#ifdef USE_NORMALMAP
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
#endif`,C_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,V_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W_=`float getShadowMask() {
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
}`,q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,j_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K_=`#ifdef USE_SKINNING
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
#endif`,J_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q_=`#ifdef USE_TRANSMISSION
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,av=`uniform sampler2D t2D;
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
}`,hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`#include <common>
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
}`,fv=`#define DISTANCE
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
}`,pv=`#define DISTANCE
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`uniform float scale;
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
}`,xv=`uniform vec3 diffuse;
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
}`,_v=`#include <common>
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
}`,vv=`uniform vec3 diffuse;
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
}`,yv=`#define LAMBERT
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
}`,Mv=`#define LAMBERT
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
}`,Sv=`#define MATCAP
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
}`,wv=`#define MATCAP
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
}`,Av=`#define NORMAL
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
}`,Tv=`#define NORMAL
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
}`,Ev=`#define PHONG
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
}`,Rv=`#define PHONG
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
}`,Cv=`#define STANDARD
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
}`,Iv=`#define TOON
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
}`,Lv=`#define TOON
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
}`,Dv=`uniform float size;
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
}`,Uv=`uniform vec3 color;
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
}`,Ov=`uniform float rotation;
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
}`,ot={alphahash_fragment:ax,alphahash_pars_fragment:ox,alphamap_fragment:cx,alphamap_pars_fragment:lx,alphatest_fragment:hx,alphatest_pars_fragment:ux,aomap_fragment:dx,aomap_pars_fragment:fx,batching_pars_vertex:px,batching_vertex:mx,begin_vertex:gx,beginnormal_vertex:bx,bsdfs:xx,iridescence_fragment:_x,bumpmap_pars_fragment:vx,clipping_planes_fragment:yx,clipping_planes_pars_fragment:Mx,clipping_planes_pars_vertex:Sx,clipping_planes_vertex:wx,color_fragment:Ax,color_pars_fragment:Tx,color_pars_vertex:Ex,color_vertex:Rx,common:Cx,defaultnormal_vertex:Px,displacementmap_pars_vertex:Ix,displacementmap_vertex:Lx,emissivemap_fragment:Dx,emissivemap_pars_fragment:Nx,colorspace_fragment:Fx,colorspace_pars_fragment:Ux,envmap_fragment:Ox,envmap_common_pars_fragment:kx,envmap_pars_fragment:Bx,envmap_pars_vertex:zx,envmap_physical_pars_fragment:Zx,envmap_vertex:Gx,fog_vertex:Vx,fog_pars_vertex:Hx,fog_fragment:Wx,fog_pars_fragment:qx,gradientmap_pars_fragment:Xx,lightmap_pars_fragment:jx,lights_lambert_fragment:Kx,lights_lambert_pars_fragment:Jx,lights_pars_begin:Yx,lights_toon_fragment:$x,lights_toon_pars_fragment:Qx,lights_phong_fragment:e_,lights_phong_pars_fragment:t_,lights_physical_fragment:n_,lights_physical_pars_fragment:i_,lights_fragment_begin:s_,lights_fragment_maps:r_,lights_fragment_end:a_,lightprobes_pars_fragment:o_,logdepthbuf_fragment:c_,logdepthbuf_pars_fragment:l_,logdepthbuf_pars_vertex:h_,logdepthbuf_vertex:u_,map_fragment:d_,map_pars_fragment:f_,map_particle_fragment:p_,map_particle_pars_fragment:m_,metalnessmap_fragment:g_,metalnessmap_pars_fragment:b_,morphinstance_vertex:x_,morphcolor_vertex:__,morphnormal_vertex:v_,morphtarget_pars_vertex:y_,morphtarget_vertex:M_,normal_fragment_begin:S_,normal_fragment_maps:w_,normal_pars_fragment:A_,normal_pars_vertex:T_,normal_vertex:E_,normalmap_pars_fragment:R_,clearcoat_normal_fragment_begin:C_,clearcoat_normal_fragment_maps:P_,clearcoat_pars_fragment:I_,iridescence_pars_fragment:L_,opaque_fragment:D_,packing:N_,premultiplied_alpha_fragment:F_,project_vertex:U_,dithering_fragment:O_,dithering_pars_fragment:k_,roughnessmap_fragment:B_,roughnessmap_pars_fragment:z_,shadowmap_pars_fragment:G_,shadowmap_pars_vertex:V_,shadowmap_vertex:H_,shadowmask_pars_fragment:W_,skinbase_vertex:q_,skinning_pars_vertex:X_,skinning_vertex:j_,skinnormal_vertex:K_,specularmap_fragment:J_,specularmap_pars_fragment:Y_,tonemapping_fragment:Z_,tonemapping_pars_fragment:$_,transmission_fragment:Q_,transmission_pars_fragment:ev,uv_pars_fragment:tv,uv_pars_vertex:nv,uv_vertex:iv,worldpos_vertex:sv,background_vert:rv,background_frag:av,backgroundCube_vert:ov,backgroundCube_frag:cv,cube_vert:lv,cube_frag:hv,depth_vert:uv,depth_frag:dv,distance_vert:fv,distance_frag:pv,equirect_vert:mv,equirect_frag:gv,linedashed_vert:bv,linedashed_frag:xv,meshbasic_vert:_v,meshbasic_frag:vv,meshlambert_vert:yv,meshlambert_frag:Mv,meshmatcap_vert:Sv,meshmatcap_frag:wv,meshnormal_vert:Av,meshnormal_frag:Tv,meshphong_vert:Ev,meshphong_frag:Rv,meshphysical_vert:Cv,meshphysical_frag:Pv,meshtoon_vert:Iv,meshtoon_frag:Lv,points_vert:Dv,points_frag:Nv,shadow_vert:Fv,shadow_frag:Uv,sprite_vert:Ov,sprite_frag:kv},we={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Yi={basic:{uniforms:Un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Un([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Un([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Un([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Un([we.points,we.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Un([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Un([we.common,we.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Un([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Un([we.sprite,we.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Un([we.common,we.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Un([we.lights,we.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Yi.physical={uniforms:Un([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var mh={r:0,b:0,g:0},Bv=new We,m0=new Je;m0.set(-1,0,0,0,1,0,0,0,1);function zv(s,e,t,n,i,r){let a=new Ue(0),o=i===!0?0:1,l,c,h=null,u=0,d=null;function f(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let y=x.backgroundBlurriness>0;M=e.get(M,y)}return M}function p(x){let M=!1,y=f(x);y===null?g(a,o):y&&y.isColor&&(g(y,1),M=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(x,M){let y=f(M);y&&y.isCubeTexture?(c===void 0&&(c=new oe(new Wt(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Pr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(m0),c.material.toneMapped=ut.getTransfer(y.colorSpace)!==wt,(h!==y||u!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new oe(new dn(2,2),new mi({name:"BackgroundMaterial",uniforms:Pr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ut.getTransfer(y.colorSpace)!==wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,M){x.getRGB(mh,pd(s)),t.buffers.color.setClear(mh.r,mh.g,mh.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),o=M,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(a,o)},render:p,addToRenderList:b,dispose:m}}function Gv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(A,I,D,E,N){let O=!1,B=u(A,E,D,I);r!==B&&(r=B,c(r.object)),O=f(A,E,D,N),O&&p(A,E,D,N),N!==null&&e.update(N,s.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,y(A,I,D,E),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return s.createVertexArray()}function c(A){return s.bindVertexArray(A)}function h(A){return s.deleteVertexArray(A)}function u(A,I,D,E){let N=E.wireframe===!0,O=n[I.id];O===void 0&&(O={},n[I.id]=O);let B=A.isInstancedMesh===!0?A.id:0,K=O[B];K===void 0&&(K={},O[B]=K);let V=K[D.id];V===void 0&&(V={},K[D.id]=V);let H=V[N];return H===void 0&&(H=d(l()),V[N]=H),H}function d(A){let I=[],D=[],E=[];for(let N=0;N<t;N++)I[N]=0,D[N]=0,E[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:E,object:A,attributes:{},index:null}}function f(A,I,D,E){let N=r.attributes,O=I.attributes,B=0,K=D.getAttributes();for(let V in K)if(K[V].location>=0){let j=N[V],$=O[V];if($===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&($=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&($=A.instanceColor)),j===void 0||j.attribute!==$||$&&j.data!==$.data)return!0;B++}return r.attributesNum!==B||r.index!==E}function p(A,I,D,E){let N={},O=I.attributes,B=0,K=D.getAttributes();for(let V in K)if(K[V].location>=0){let j=O[V];j===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(j=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(j=A.instanceColor));let $={};$.attribute=j,j&&j.data&&($.data=j.data),N[V]=$,B++}r.attributes=N,r.attributesNum=B,r.index=E}function b(){let A=r.newAttributes;for(let I=0,D=A.length;I<D;I++)A[I]=0}function g(A){m(A,0)}function m(A,I){let D=r.newAttributes,E=r.enabledAttributes,N=r.attributeDivisors;D[A]=1,E[A]===0&&(s.enableVertexAttribArray(A),E[A]=1),N[A]!==I&&(s.vertexAttribDivisor(A,I),N[A]=I)}function x(){let A=r.newAttributes,I=r.enabledAttributes;for(let D=0,E=I.length;D<E;D++)I[D]!==A[D]&&(s.disableVertexAttribArray(D),I[D]=0)}function M(A,I,D,E,N,O,B){B===!0?s.vertexAttribIPointer(A,I,D,N,O):s.vertexAttribPointer(A,I,D,E,N,O)}function y(A,I,D,E){b();let N=E.attributes,O=D.getAttributes(),B=I.defaultAttributeValues;for(let K in O){let V=O[K];if(V.location>=0){let H=N[K];if(H===void 0&&(K==="instanceMatrix"&&A.instanceMatrix&&(H=A.instanceMatrix),K==="instanceColor"&&A.instanceColor&&(H=A.instanceColor)),H!==void 0){let j=H.normalized,$=H.itemSize,ie=e.get(H);if(ie===void 0)continue;let G=ie.buffer,se=ie.type,ge=ie.bytesPerElement,Pe=se===s.INT||se===s.UNSIGNED_INT||H.gpuType===Pl;if(H.isInterleavedBufferAttribute){let le=H.data,Oe=le.isInterleavedBuffer===!0?le.stride:le.itemSize,ct=H.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Be=0;Be<V.locationSize;Be++)m(V.location+Be,le.meshPerAttribute);A.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Be=0;Be<V.locationSize;Be++)g(V.location+Be);s.bindBuffer(s.ARRAY_BUFFER,G);for(let Be=0;Be<V.locationSize;Be++)M(V.location+Be,$/V.locationSize,se,j,Oe*ge,(ct+$/V.locationSize*Be)*ge,Pe)}else{if(H.isInstancedBufferAttribute){for(let le=0;le<V.locationSize;le++)m(V.location+le,H.meshPerAttribute);A.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let le=0;le<V.locationSize;le++)g(V.location+le);s.bindBuffer(s.ARRAY_BUFFER,G);for(let le=0;le<V.locationSize;le++)M(V.location+le,$/V.locationSize,se,j,$*ge,$/V.locationSize*le*ge,Pe)}}else if(B!==void 0){let j=B[K];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(V.location,j);break;case 3:s.vertexAttrib3fv(V.location,j);break;case 4:s.vertexAttrib4fv(V.location,j);break;default:s.vertexAttrib1fv(V.location,j)}}}}x()}function S(){R();for(let A in n){let I=n[A];for(let D in I){let E=I[D];for(let N in E){let O=E[N];for(let B in O)h(O[B].object),delete O[B];delete E[N]}}delete n[A]}}function w(A){if(n[A.id]===void 0)return;let I=n[A.id];for(let D in I){let E=I[D];for(let N in E){let O=E[N];for(let B in O)h(O[B].object),delete O[B];delete E[N]}}delete n[A.id]}function _(A){for(let I in n){let D=n[I];for(let E in D){let N=D[E];if(N[A.id]===void 0)continue;let O=N[A.id];for(let B in O)h(O[B].object),delete O[B];delete N[A.id]}}}function v(A){for(let I in n){let D=n[I],E=A.isInstancedMesh===!0?A.id:0,N=D[E];if(N!==void 0){for(let O in N){let B=N[O];for(let K in B)h(B[K].object),delete B[K];delete N[O]}delete D[E],Object.keys(D).length===0&&delete n[I]}}}function R(){P(),a=!0,r!==i&&(r=i,c(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:_,initAttributes:b,enableAttribute:g,disableUnusedAttributes:x}}function Vv(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==bi&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let v=_===Pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==$n&&_!==ci&&!v&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Fe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,maxSamples:S,samples:w}}function Wv(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Kn,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{let x=r?0:n,M=x*4,y=m.clippingState||null;l.value=y,y=h(p,d,M,f);for(let S=0;S!==M;++S)y[S]=t[S];m.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=l.value,p!==!0||g===null){let m=f+b*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=f;M!==b;++M,y+=4)a.copy(u[M]).applyMatrix4(x,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var jo=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new xo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Wt(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Ar});r.uniforms.tEquirect.value=t;let a=new oe(i,r),o=t.minFilter;return t.minFilter===gi&&(t.minFilter=hn),new Sa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},jm=256,qv=3,Xv=20,g0=256,b0=16,jv=3,Kv=new F,Jv=new Ue,Da=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Sa(1,10,null),this._boxMesh=new oe(new Wt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Kv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Jv));let g=new Sa(n,i,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jm,hd(e))}_fromTexture(e,t){e.mapping===Er||e.mapping===Ea?this._setSize(e.image.length===0?jm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Km(e,!1,!1),n=Math.log2(e)-qv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Km(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Er||e.mapping===Ea?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ym()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Yv(),this._integrationMaterial=Zv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/b0);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-jv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(g0*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$v());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function Km(s,e,t){return new jo(s,{minFilter:gi,generateMipmaps:e,type:Pi,colorSpace:zn,depthBuffer:t})}function Ko(s,e,t){return new mi({name:s,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:pn,blending:Ar,depthTest:!1,depthWrite:!1})}function Yv(){return Ko("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${g0}u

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
	`)}function Zv(){return Ko("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:b0}},`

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
	`)}function $v(){return Ko("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xv}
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
	`)}function Jm(){return Ko("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ym(){return Ko("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qv(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ra||f===Rl)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let b=new jo(p.height);return b.fromEquirectangularTexture(s,d),e.set(d,b),d.addEventListener("dispose",c),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ra||f===Rl,b=f===Er||f===Ea;if(p||b){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Da(s)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return p&&x&&x.height>0||b&&x&&l(x)?(n===null&&(n=new Da(s)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Ra?d.mapping=Er:f===Rl&&(d.mapping=Ea),d}function l(d){let f=0,p=6;for(let b=0;b<p;b++)d[b]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function ey(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&dr("WebGLRenderer: "+n+" extension not supported."),i}}}function ty(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,b){return i[b.id]!==void 0||(b.addEventListener("dispose",o),i[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(p){let b=p.attributes;for(let g in b)e.update(b[g],s.ARRAY_BUFFER)}function u(p){let b=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=b!==null?b.array.length:g.array.length/3-1,M=g.count>=65535?fo:gr,y=new M(Math.ceil(x/3)*6,1),S=y.array;if(b!==null){let _=b.array;m=b.version;for(let v=0,R=0;v<x;v+=3){let P=_[v+0],A=_[v+1],I=_[v+2];S[R++]=P,S[R++]=A,S[R++]=A,S[R++]=I,S[R++]=I,S[R++]=P}}else{m=g.version;for(let _=0,v=0;_<x;_+=3){let R=_+0,P=_+1,A=_+2;S[v++]=R,S[v++]=P,S[v++]=P,S[v++]=A,S[v++]=A,S[v++]=R}}y.version=m;let w=r.get(p);w&&e.remove(w),r.set(p,y)}function d(p){let b=r.get(p);if(b){let g=p.index;g!==null&&b.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let b=i[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function ny(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let b=0;for(let g=0;g<f;g++)b+=d[g];t.update(b,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function iy(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function sy(s,e,t){let n=new WeakMap,i=new Ct;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),b===!0&&(M=3);let y=o.attributes.position.count*M,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*S*4*u),_=new uo(w,y,S,u);_.type=ci,_.needsUpdate=!0;let v=M*4;for(let P=0;P<u;P++){let A=g[P],I=m[P],D=x[P],E=y*S*4*P;for(let N=0;N<A.count;N++){let O=N*v;f===!0&&(i.fromBufferAttribute(A,N),w[E+O+0]=i.x,w[E+O+1]=i.y,w[E+O+2]=i.z,w[E+O+3]=0),p===!0&&(i.fromBufferAttribute(I,N),w[E+O+4]=i.x,w[E+O+5]=i.y,w[E+O+6]=i.z,w[E+O+7]=0),b===!0&&(i.fromBufferAttribute(D,N),w[E+O+8]=i.x,w[E+O+9]=i.y,w[E+O+10]=i.z,w[E+O+11]=D.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new ae(y,S)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function ry(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var ay={[Wu]:"LINEAR_TONE_MAPPING",[qu]:"REINHARD_TONE_MAPPING",[Xu]:"CINEON_TONE_MAPPING",[El]:"ACES_FILMIC_TONE_MAPPING",[Ku]:"AGX_TONE_MAPPING",[Oo]:"NEUTRAL_TONE_MAPPING",[ju]:"CUSTOM_TONE_MAPPING"};function oy(s,e,t,n,i,r){let a=new Gn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new gt;h.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tt([0,2,0,0,2,0],2));let u=new gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new oe(h,u),f=new Mr(-1,1,1,-1,0,1),p=null,b=null,g=!1,m,x=null,M=[],y=!1;this.setSize=function(S,w){a.setSize(S,w),o!==null&&o.setSize(S,w),l!==null&&l.setSize(S,w);for(let _=0;_<M.length;_++){let v=M[_];v.setSize&&v.setSize(S,w)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let w=a.width,_=a.height;M.length>0&&o===null&&(o=new Gn(w,_,{type:Pi,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(w,_,{type:Pi,depthBuffer:!1,stencilBuffer:!1}));let v=i===!0&&M.some(R=>R.needsDepthTexture===!0);v!==(a.depthTexture!==null)&&(v===!0&&c===null&&(c=new gs(w,_),r===!0&&(c.format=As,c.type=Cr)),a.dispose(),a.depthTexture=v?c:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v);for(let R=0;R<M.length;R++){let P=M[R];P.setSize&&P.setSize(w,_),v&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,w){if(g||S.toneMapping===Ki&&M.length===0)return!1;if(x=w,w!==null){let _=w.width,v=w.height;(a.width!==_||a.height!==v)&&this.setSize(_,v)}return y===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Ki,!0},this.hasRenderPass=function(){return y},this.end=function(S,w){S.toneMapping=m,g=!0;let _=a,v=o;for(let R=0;R<M.length;R++){let P=M[R];P.enabled!==!1&&(P.render(S,v,_,w),P.needsSwap!==!1&&(_=v,v=v===o?l:o))}if(p!==S.outputColorSpace||b!==S.toneMapping){p=S.outputColorSpace,b=S.toneMapping,u.defines={},ut.getTransfer(p)===wt&&(u.defines.SRGB_TRANSFER="");let R=ay[b];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(x),S.render(d,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var x0=new un,_0=new gs(1,1),v0=new _o(1),y0=new uo,M0=new al,S0=new xo,Zm=[],$m=[],Qm=new Float32Array(16),e0=new Float32Array(9),t0=new Float32Array(4);function Na(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Zm[i];if(r===void 0&&(r=new Float32Array(i),Zm[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function mn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function gn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function xh(s,e){let t=$m[e];t===void 0&&(t=new Int32Array(e),$m[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function cy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function ly(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2fv(this.addr,e),gn(t,e)}}function hy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;s.uniform3fv(this.addr,e),gn(t,e)}}function uy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4fv(this.addr,e),gn(t,e)}}function dy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;t0.set(n),s.uniformMatrix2fv(this.addr,!1,t0),gn(t,n)}}function fy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;e0.set(n),s.uniformMatrix3fv(this.addr,!1,e0),gn(t,n)}}function py(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Qm.set(n),s.uniformMatrix4fv(this.addr,!1,Qm),gn(t,n)}}function my(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function gy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2iv(this.addr,e),gn(t,e)}}function by(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;s.uniform3iv(this.addr,e),gn(t,e)}}function xy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4iv(this.addr,e),gn(t,e)}}function _y(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function vy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2uiv(this.addr,e),gn(t,e)}}function yy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;s.uniform3uiv(this.addr,e),gn(t,e)}}function My(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4uiv(this.addr,e),gn(t,e)}}function _h(s){return s.version===0&&(s.compareFunction=rd,s.needsUpdate=!0),s}function Sy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=_h(_0):r=x0,t.setTexture2D(e||r,i)}function wy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||M0,i)}function Ay(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=_h(v0):r=S0,t.setTextureCube(e||r,i)}function Ty(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||y0,i)}function Ey(s){switch(s){case 5126:return cy;case 35664:return ly;case 35665:return hy;case 35666:return uy;case 35674:return dy;case 35675:return fy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return by;case 35669:case 35673:return xy;case 5125:return _y;case 36294:return vy;case 36295:return yy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ay;case 36289:case 36303:case 36311:case 36292:return Ty}}function Ry(s,e){s.uniform1fv(this.addr,e)}function Cy(s,e){let t=Na(e,this.size,2);s.uniform2fv(this.addr,t)}function Py(s,e){let t=Na(e,this.size,3);s.uniform3fv(this.addr,t)}function Iy(s,e){let t=Na(e,this.size,4);s.uniform4fv(this.addr,t)}function Ly(s,e){let t=Na(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Dy(s,e){let t=Na(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Ny(s,e){let t=Na(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Fy(s,e){s.uniform1iv(this.addr,e)}function Uy(s,e){s.uniform2iv(this.addr,e)}function Oy(s,e){s.uniform3iv(this.addr,e)}function ky(s,e){s.uniform4iv(this.addr,e)}function By(s,e){s.uniform1uiv(this.addr,e)}function zy(s,e){s.uniform2uiv(this.addr,e)}function Gy(s,e){s.uniform3uiv(this.addr,e)}function Vy(s,e){s.uniform4uiv(this.addr,e)}function Hy(s,e,t){let n=this.cache,i=e.length,r=xh(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=_h(_0):a=x0;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function Wy(s,e,t){let n=this.cache,i=e.length,r=xh(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||M0,r[a])}function qy(s,e,t){let n=this.cache,i=e.length,r=xh(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=_h(v0):a=S0;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function Xy(s,e,t){let n=this.cache,i=e.length,r=xh(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||y0,r[a])}function jy(s){switch(s){case 5126:return Ry;case 35664:return Cy;case 35665:return Py;case 35666:return Iy;case 35674:return Ly;case 35675:return Dy;case 35676:return Ny;case 5124:case 35670:return Fy;case 35667:case 35671:return Uy;case 35668:case 35672:return Oy;case 35669:case 35673:return ky;case 5125:return By;case 36294:return zy;case 36295:return Gy;case 36296:return Vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return Xy}}var vd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ey(t.type)}},yd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jy(t.type)}},Md=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},xd=/(\w+)(\])?(\[|\.)?/g;function n0(s,e){s.seq.push(e),s.map[e.id]=e}function Ky(s,e,t){let n=s.name,i=n.length;for(xd.lastIndex=0;;){let r=xd.exec(n),a=xd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){n0(t,c===void 0?new vd(o,s,e):new yd(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Md(o),n0(t,u)),t=u}}}var La=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ky(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function i0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Jy=37297,Yy=0;function Zy(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var s0=new Je;function $y(s){ut._getMatrix(s0,ut.workingColorSpace,s);let e=`mat3( ${s0.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(s)){case lo:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function r0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Zy(s.getShaderSource(e),o)}else return r}function Qy(s,e){let t=$y(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var e1={[Wu]:"Linear",[qu]:"Reinhard",[Xu]:"Cineon",[El]:"ACESFilmic",[Ku]:"AgX",[Oo]:"Neutral",[ju]:"Custom"};function t1(s,e){let t=e1[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gh=new F;function n1(){ut.getLuminanceCoefficients(gh);let s=gh.x.toFixed(4),e=gh.y.toFixed(4),t=gh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function s1(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function r1(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Xo(s){return s!==""}function a0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function o0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var a1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sd(s){return s.replace(a1,o1)}function o1(s,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sd(t)}var c1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function c0(s){return s.replace(c1,l1)}function l1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function l0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var h1={[wr]:"SHADOWMAP_TYPE_PCF",[Aa]:"SHADOWMAP_TYPE_VSM"};function u1(s){return h1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var d1={[Ea]:"ENVMAP_MODE_REFRACTION"};function f1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":d1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var p1={[Hu]:"ENVMAP_BLENDING_MULTIPLY",[Sm]:"ENVMAP_BLENDING_MIX",[wm]:"ENVMAP_BLENDING_ADD"};function m1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":p1[s.combine]||"ENVMAP_BLENDING_NONE"}function g1(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=u1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=f1(t),u=m1(t),d=i1(t),f=s1(r),p=i.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xo).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xo).join(`
`),g.length>0&&(g+=`
`)):(b=[l0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),g=[l0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?ot.tonemapping_pars_fragment:"",t.toneMapping!==Ki?t1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Qy("linearToOutputTexel",t.outputColorSpace),n1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xo).join(`
`)),a=Sd(a),a=a0(a,t),a=o0(a,t),o=Sd(o),o=a0(o,t),o=o0(o,t),a=c0(a),o=c0(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+b+a,M=m+g+o,y=i0(i,i.VERTEX_SHADER,x),S=i0(i,i.FRAGMENT_SHADER,M);i.attachShader(p,y),i.attachShader(p,S),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(P){if(s.debug.checkShaderErrors){let A=i.getProgramInfoLog(p)||"",I=i.getShaderInfoLog(y)||"",D=i.getShaderInfoLog(S)||"",E=A.trim(),N=I.trim(),O=D.trim(),B=!0,K=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,S);else{let V=r0(i,y,"vertex"),H=r0(i,S,"fragment");Xe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+E+`
`+V+`
`+H)}else E!==""?Fe("WebGLProgram: Program Info Log:",E):(N===""||O==="")&&(K=!1);K&&(P.diagnostics={runnable:B,programLog:E,vertexShader:{log:N,prefix:b},fragmentShader:{log:O,prefix:g}})}i.deleteShader(y),i.deleteShader(S),_=new La(i,p),v=r1(i,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,Jy)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var b1=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ad(e),t.set(e,n)),n}},Ad=class{constructor(e){this.id=b1++,this.code=e,this.usedTimes=0}};function x1(s){return s===Xs||s===Vo||s===Ho}function _1(s,e,t,n,i,r){let a=new ha,o=new wd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,v,R,P,A,I){let D=P.fog,E=A.geometry,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||N,O),K=d[_.type],V=n.precision;_.precision!==null&&(V=n.getMaxPrecision(_.precision),V!==_.precision&&Fe("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let H=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,j=H!==void 0?H.length:0,$=0;E.morphAttributes.position!==void 0&&($=1),E.morphAttributes.normal!==void 0&&($=2),E.morphAttributes.color!==void 0&&($=3);let ie,G,se,ge;if(K){let Se=Yi[K];ie=Se.vertexShader,G=Se.fragmentShader}else{ie=_.vertexShader,G=_.fragmentShader;let Se=o.getVertexShaderStage(_),Rt=o.getFragmentShaderStage(_);o.update(_,Se,Rt),se=Se.id,ge=Rt.id}let Pe=s.getRenderTarget(),le=s.state.buffers.depth.getReversed(),Oe=A.isInstancedMesh===!0,ct=A.isBatchedMesh===!0,Be=!!_.map,$e=!!_.matcap,nt=!!B,ne=nt&&B.isPMREMTexture===!0,he=!!_.aoMap,pe=!!_.lightMap,Te=!!_.bumpMap&&_.wireframe===!1,xe=!!_.normalMap,Ke=!!_.displacementMap,Le=!!_.emissiveMap,et=!!_.metalnessMap,Ve=!!_.roughnessMap,Ye=_.anisotropy>0,k=_.clearcoat>0,lt=_.diffuseRoughness>0,Ze=_.dispersion>0,ht=_.retroreflectivity>0,fe=_.iridescence>0,St=_.sheen>0,De=_.transmission>0,ze=Ye&&!!_.anisotropyMap,L=k&&!!_.clearcoatMap,T=k&&!!_.clearcoatNormalMap,W=k&&!!_.clearcoatRoughnessMap,re=lt&&!!_.diffuseRoughnessMap,ee=fe&&!!_.iridescenceMap,ue=fe&&!!_.iridescenceThicknessMap,me=St&&!!_.sheenColorMap,Z=St&&!!_.sheenRoughnessMap,Q=!!_.specularMap,_e=!!_.specularColorMap,U=!!_.specularIntensityMap,te=De&&!!_.transmissionMap,Y=De&&!!_.thicknessMap,ve=!!_.gradientMap,de=!!_.alphaMap,be=_.alphaTest>0,ke=!!_.alphaHash,rt=!!_.extensions,ce=Ki;_.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ce=s.toneMapping);let Ge=ne?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,it={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:ie,fragmentShader:G,defines:_.defines,customVertexShaderID:se,customFragmentShaderID:ge,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:ct,batchingColor:ct&&A._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&A.instanceColor!==null,instancingMorph:Oe&&A.morphTexture!==null,outputColorSpace:Pe===null?s.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Be,matcap:$e,envMap:nt,envMapMode:nt&&B.mapping,envMapPMREM:ne,envMapMaxLod:ne?Ge.length-1:null,envMapSize:ne?Ge[0].width:null,aoMap:he,lightMap:pe,bumpMap:Te,normalMap:xe,displacementMap:Ke,emissiveMap:Le,normalMapObjectSpace:xe&&_.normalMapType===Rm,normalMapTangentSpace:xe&&_.normalMapType===fh,packedNormalMap:xe&&_.normalMapType===fh&&x1(_.normalMap.format),metalnessMap:et,roughnessMap:Ve,anisotropy:Ye,anisotropyMap:ze,clearcoat:k,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:lt,diffuseRoughnessMap:re,dispersion:Ze,retroreflection:ht,iridescence:fe,iridescenceMap:ee,iridescenceThicknessMap:ue,sheen:St,sheenColorMap:me,sheenRoughnessMap:Z,specularMap:Q,specularColorMap:_e,specularIntensityMap:U,transmission:De,transmissionMap:te,thicknessMap:Y,gradientMap:ve,opaque:_.transparent===!1&&_.blending===Ta&&_.alphaToCoverage===!1,alphaMap:de,alphaTest:be,alphaHash:ke,combine:_.combine,mapUv:Be&&f(_.map.channel),aoMapUv:he&&f(_.aoMap.channel),lightMapUv:pe&&f(_.lightMap.channel),bumpMapUv:Te&&f(_.bumpMap.channel),normalMapUv:xe&&f(_.normalMap.channel),displacementMapUv:Ke&&f(_.displacementMap.channel),emissiveMapUv:Le&&f(_.emissiveMap.channel),metalnessMapUv:et&&f(_.metalnessMap.channel),roughnessMapUv:Ve&&f(_.roughnessMap.channel),anisotropyMapUv:ze&&f(_.anisotropyMap.channel),clearcoatMapUv:L&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(_.sheenRoughnessMap.channel),specularMapUv:Q&&f(_.specularMap.channel),specularColorMapUv:_e&&f(_.specularColorMap.channel),specularIntensityMapUv:U&&f(_.specularIntensityMap.channel),transmissionMapUv:te&&f(_.transmissionMap.channel),thicknessMapUv:Y&&f(_.thicknessMap.channel),alphaMapUv:de&&f(_.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(xe||Ye),vertexNormals:!!E.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!E.attributes.uv&&(Be||de),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||E.attributes.normal===void 0&&xe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:$,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:I.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ce,decodeVideoTexture:Be&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===wt,decodeVideoTextureEmissive:Le&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===wt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===rn,flipSided:_.side===pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:rt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&_.extensions.multiDraw===!0||ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function b(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)v.push(R),v.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(g(v,_),m(v,_),v.push(s.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function g(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapPMREM),_.push(v.envMapMaxLod),_.push(v.envMapSize),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.diffuseRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.numSunLights),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numSunLightShadows),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.numLightProbeGrids),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function m(_,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let v=d[_.type],R;if(v){let P=Yi[v];R=Wm.clone(P.uniforms)}else R=_.uniforms;return R}function M(_,v){let R=h.get(v);return R!==void 0?++R.usedTimes:(R=new g1(s,v,_,i),c.push(R),h.set(v,R)),R}function y(_){if(--_.usedTimes===0){let v=c.indexOf(_);c[v]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:x,acquireProgram:M,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:w}}function v1(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function y1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function h0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function u0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,b,g,m){let x=s[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:g,group:m},s[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=p,x.materialVariant=a(d),x.groupOrder=b,x.renderOrder=d.renderOrder,x.z=g,x.group=m),e++,x}function l(d,f,p,b,g,m,x){x.reversedDepth===!0&&(g=-g);let M=o(d,f,p,b,g,m);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):t.push(M)}function c(d,f,p,b,g,m){let x=o(d,f,p,b,g,m);p.transmission>0?n.unshift(x):p.transparent===!0?i.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||y1),n.length>1&&n.sort(f||h0),i.length>1&&i.sort(f||h0)}function u(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function M1(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new u0,s.set(n,[a])):i>=r.length?(a=new u0,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function S1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ue};break;case"SpotLight":t={position:new F,direction:new F,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function w1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var A1=0;function T1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function E1(s){let e=new S1,t=w1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let i=new F,r=new We,a=new We;function o(c){let h=0,u=0,d=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,p=0,b=0,g=0,m=0,x=0,M=0,y=0,S=0,w=0,_=0,v=0,R=0,P=0;c.sort(T1);for(let I=0,D=c.length;I<D;I++){let E=c[I],N=E.color,O=E.intensity,B=E.distance,K=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Xs?K=E.shadow.map.texture:K=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=N.r*O,u+=N.g*O,d+=N.b*O;else if(E.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(E.sh.coefficients[V],O);P++}else if(E.isSunLight){let V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let H=E.shadow,j=t.get(E);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=K;let $=H.getViewportCount();for(let ie=0;ie<$;ie++)n.sunShadowMatrix[b+ie]=H.getMatrix(ie),n.sunShadowCascade[b+ie]=H._cascadeData[ie];b+=$,p++}n.sun[f]=V,f++}else if(E.isDirectionalLight){let V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let H=E.shadow,j=t.get(E);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,n.directionalShadow[g]=j,n.directionalShadowMap[g]=K,n.directionalShadowMatrix[g]=E.shadow.matrix,S++}n.directional[g]=V,g++}else if(E.isSpotLight){let V=e.get(E);V.position.setFromMatrixPosition(E.matrixWorld),V.color.copy(N).multiplyScalar(O),V.distance=B,V.coneCos=Math.cos(E.angle),V.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),V.decay=E.decay,n.spot[x]=V;let H=E.shadow;if(E.map&&(n.spotLightMap[v]=E.map,v++,H.updateMatrices(E),E.castShadow&&R++),n.spotLightMatrix[x]=H.matrix,E.castShadow){let j=t.get(E);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=K,_++}x++}else if(E.isRectAreaLight){let V=e.get(E);V.color.copy(N).multiplyScalar(O),V.halfWidth.set(E.width*.5,0,0),V.halfHeight.set(0,E.height*.5,0),n.rectArea[M]=V,M++}else if(E.isPointLight){let V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),V.distance=E.distance,V.decay=E.decay,E.castShadow){let H=E.shadow,j=t.get(E);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,j.shadowCameraNear=H.camera.near,j.shadowCameraFar=H.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=E.shadow.matrix,w++}n.point[m]=V,m++}else if(E.isHemisphereLight){let V=e.get(E);V.skyColor.copy(E.color).multiplyScalar(O),V.groundColor.copy(E.groundColor).multiplyScalar(O),n.hemi[y]=V,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==M||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==S||A.numPointShadows!==w||A.numSpotShadows!==_||A.numSpotMaps!==v||A.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=M,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+v-R,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,A.sunLength=f,A.directionalLength=g,A.pointLength=m,A.spotLength=x,A.rectAreaLength=M,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=S,A.numPointShadows=w,A.numSpotShadows=_,A.numSpotMaps=v,A.numLightProbes=P,n.version=A1++)}function l(c,h){let u=0,d=0,f=0,p=0,b=0,g=0,m=h.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let y=c[x];if(y.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),d++}else if(y.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let S=n.rectArea[b];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function d0(s){let e=new E1(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function R1(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new d0(s),e.set(i,[o])):r>=a.length?(o=new d0(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var C1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,I1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],L1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],f0=new We,qo=new F,_d=new F;function D1(s,e,t){let n=new Ws,i=new ae,r=new ae,a=new Ct,o=new bl,l=new xl,c={},h=t.maxTextureSize,u={[ji]:pn,[pn]:ji,[rn]:rn},d=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:C1,fragmentShader:P1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new gt;p.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new oe(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wr;let m=this.type;this.render=function(w,_,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===sm&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wr);let R=s.getRenderTarget(),P=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Ar),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=m!==this.type;D&&_.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(N=>N.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,N=w.length;E<N;E++){let O=w[E],B=O.shadow;if(B===void 0){Fe("WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let K=B.getFrameExtents();i.multiply(K),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/K.x),i.x=r.x*K.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/K.y),i.y=r.y*K.y,B.mapSize.y=r.y));let V=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=V,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Aa){if(O.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Gn(i.x,i.y,{format:Xs,type:Pi,minFilter:hn,magFilter:hn,generateMipmaps:!1}),B.map.texture.name=O.name+".shadowMap",B.map.depthTexture=new gs(i.x,i.y,ci),B.map.depthTexture.name=O.name+".shadowMapDepth",B.map.depthTexture.format=ps,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Yt,B.map.depthTexture.magFilter=Yt}else O.isPointLight?(B.map=new jo(i.x),B.map.depthTexture=new _o(i.x,Ci)):(B.map=new Gn(i.x,i.y),B.map.depthTexture=new gs(i.x,i.y,Ci)),B.map.depthTexture.name=O.name+".shadowMap",B.map.depthTexture.format=ps,this.type===wr?(B.map.depthTexture.compareFunction=V?sd:id,B.map.depthTexture.minFilter=hn,B.map.depthTexture.magFilter=hn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Yt,B.map.depthTexture.magFilter=Yt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);let H=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();O.isPointLight!==!0&&B.updateMatrices(O,v);let j=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:v.layers;for(let $=0;$<H;$++){let ie=B.getCamera($);if(O.isPointLight){let G=B.camera,se=B.matrix,ge=O.distance||G.far;ge!==G.far&&(G.far=ge,G.updateProjectionMatrix()),qo.setFromMatrixPosition(O.matrixWorld),G.position.copy(qo),_d.copy(G.position),_d.add(I1[$]),G.up.copy(L1[$]),G.lookAt(_d),G.updateMatrixWorld(),se.makeTranslation(-qo.x,-qo.y,-qo.z),f0.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),B._frustum.setFromProjectionMatrix(f0,G.coordinateSystem,G.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,$),s.clear();else{$===0&&(s.setRenderTarget(B.map),s.clear());let G=B.getViewport($);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),I.viewport(a)}n=B.getFrustum($),y(_,v,ie,O,j,this.type)}B.isPointLightShadow!==!0&&this.type===Aa&&x(B,v),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(R,P,A)};function x(w,_){let v=e.update(b);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Gn(i.x,i.y,{format:Xs,type:Pi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(_,null,v,d,b,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(_,null,v,f,b,null)}function M(w,_,v,R){let P=null,A=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)P=A;else if(P=v.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let I=P.uuid,D=_.uuid,E=c[I];E===void 0&&(E={},c[I]=E);let N=E[D];N===void 0&&(N=P.clone(),E[D]=N,_.addEventListener("dispose",S)),P=N}if(P.visible=_.visible,P.wireframe=_.wireframe,R===Aa?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:u[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,v.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let I=s.properties.get(P);I.light=v}return P}function y(w,_,v,R,P,A){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Aa)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let E=e.update(w),N=w.material;if(Array.isArray(N)){let O=E.groups;for(let B=0,K=O.length;B<K;B++){let V=O[B],H=N[V.materialIndex];if(H&&H.visible){let j=M(w,H,R,A);w.onBeforeShadow(s,w,_,v,E,j,V),s.renderBufferDirect(v,null,E,j,w,V),w.onAfterShadow(s,w,_,v,E,j,V)}}}else if(N.visible){let O=M(w,N,R,A);w.onBeforeShadow(s,w,_,v,E,O,null),s.renderBufferDirect(v,null,E,O,w,null),w.onAfterShadow(s,w,_,v,E,O,null)}}let D=w.children;for(let E=0,N=D.length;E<N;E++)y(D[E],_,v,R,P,A)}function S(w){w.target.removeEventListener("dispose",S);for(let v in c){let R=c[v],P=w.target.uuid;P in R&&(R[P].dispose(),delete R[P])}}}function N1(s,e){function t(){let U=!1,te=new Ct,Y=null,ve=new Ct(0,0,0,0);return{setMask:function(de){Y!==de&&!U&&(s.colorMask(de,de,de,de),Y=de)},setLocked:function(de){U=de},setClear:function(de,be,ke,rt,ce){ce===!0&&(de*=rt,be*=rt,ke*=rt),te.set(de,be,ke,rt),ve.equals(te)===!1&&(s.clearColor(de,be,ke,rt),ve.copy(te))},reset:function(){U=!1,Y=null,ve.set(-1,0,0,0)}}}function n(){let U=!1,te=!1,Y=null,ve=null,de=null;return{setReversed:function(be){if(te!==be){let ke=e.get("EXT_clip_control");be?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),te=be;let rt=de;de=null,this.setClear(rt)}},getReversed:function(){return te},setTest:function(be){be?le(s.DEPTH_TEST):Oe(s.DEPTH_TEST)},setMask:function(be){Y!==be&&!U&&(s.depthMask(be),Y=be)},setFunc:function(be){if(te&&(be=km[be]),ve!==be){switch(be){case Zc:s.depthFunc(s.NEVER);break;case $c:s.depthFunc(s.ALWAYS);break;case Qc:s.depthFunc(s.LESS);break;case sa:s.depthFunc(s.LEQUAL);break;case el:s.depthFunc(s.EQUAL);break;case tl:s.depthFunc(s.GEQUAL);break;case nl:s.depthFunc(s.GREATER);break;case il:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ve=be}},setLocked:function(be){U=be},setClear:function(be){de!==be&&(de=be,te&&(be=1-be),s.clearDepth(be))},reset:function(){U=!1,Y=null,ve=null,de=null,te=!1}}}function i(){let U=!1,te=null,Y=null,ve=null,de=null,be=null,ke=null,rt=null,ce=null;return{setTest:function(Ge){U||(Ge?le(s.STENCIL_TEST):Oe(s.STENCIL_TEST))},setMask:function(Ge){te!==Ge&&!U&&(s.stencilMask(Ge),te=Ge)},setFunc:function(Ge,it,Se){(Y!==Ge||ve!==it||de!==Se)&&(s.stencilFunc(Ge,it,Se),Y=Ge,ve=it,de=Se)},setOp:function(Ge,it,Se){(be!==Ge||ke!==it||rt!==Se)&&(s.stencilOp(Ge,it,Se),be=Ge,ke=it,rt=Se)},setLocked:function(Ge){U=Ge},setClear:function(Ge){ce!==Ge&&(s.clearStencil(Ge),ce=Ge)},reset:function(){U=!1,te=null,Y=null,ve=null,de=null,be=null,ke=null,rt=null,ce=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],b=null,g=!1,m=null,x=null,M=null,y=null,S=null,w=null,_=null,v=new Ue(0,0,0),R=0,P=!1,A=null,I=null,D=null,E=null,N=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=K>=2);let H=null,j={},$=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),G=new Ct().fromArray($),se=new Ct().fromArray(ie);function ge(U,te,Y,ve){let de=new Uint8Array(4),be=s.createTexture();s.bindTexture(U,be),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ke=0;ke<Y;ke++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(te,0,s.RGBA,1,1,ve,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D(te+ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return be}let Pe={};Pe[s.TEXTURE_2D]=ge(s.TEXTURE_2D,s.TEXTURE_2D,1),Pe[s.TEXTURE_CUBE_MAP]=ge(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[s.TEXTURE_2D_ARRAY]=ge(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pe[s.TEXTURE_3D]=ge(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(s.DEPTH_TEST),a.setFunc(sa),Te(!1),xe(Ou),le(s.CULL_FACE),he(Ar);function le(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Oe(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function ct(U,te){return d[U]!==te?(s.bindFramebuffer(U,te),d[U]=te,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=te),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=te),!0):!1}function Be(U,te){let Y=p,ve=!1;if(U){Y=f.get(te),Y===void 0&&(Y=[],f.set(te,Y));let de=U.textures;if(Y.length!==de.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let be=0,ke=de.length;be<ke;be++)Y[be]=s.COLOR_ATTACHMENT0+be;Y.length=de.length,ve=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,ve=!0);ve&&s.drawBuffers(Y)}function $e(U){return b!==U?(s.useProgram(U),b=U,!0):!1}let nt={[Tr]:s.FUNC_ADD,[am]:s.FUNC_SUBTRACT,[om]:s.FUNC_REVERSE_SUBTRACT};nt[cm]=s.MIN,nt[lm]=s.MAX;let ne={[hm]:s.ZERO,[um]:s.ONE,[dm]:s.SRC_COLOR,[Gu]:s.SRC_ALPHA,[xm]:s.SRC_ALPHA_SATURATE,[gm]:s.DST_COLOR,[pm]:s.DST_ALPHA,[fm]:s.ONE_MINUS_SRC_COLOR,[Vu]:s.ONE_MINUS_SRC_ALPHA,[bm]:s.ONE_MINUS_DST_COLOR,[mm]:s.ONE_MINUS_DST_ALPHA,[_m]:s.CONSTANT_COLOR,[vm]:s.ONE_MINUS_CONSTANT_COLOR,[ym]:s.CONSTANT_ALPHA,[Mm]:s.ONE_MINUS_CONSTANT_ALPHA};function he(U,te,Y,ve,de,be,ke,rt,ce,Ge){if(U===Ar){g===!0&&(Oe(s.BLEND),g=!1);return}if(g===!1&&(le(s.BLEND),g=!0),U!==rm){if(U!==m||Ge!==P){if((x!==Tr||S!==Tr)&&(s.blendEquation(s.FUNC_ADD),x=Tr,S=Tr),Ge)switch(U){case Ta:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ku:s.blendFunc(s.ONE,s.ONE);break;case Bu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Xe("WebGLState: Invalid blending: ",U);break}else switch(U){case Ta:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ku:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Bu:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zu:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",U);break}M=null,y=null,w=null,_=null,v.set(0,0,0),R=0,m=U,P=Ge}return}de=de||te,be=be||Y,ke=ke||ve,(te!==x||de!==S)&&(s.blendEquationSeparate(nt[te],nt[de]),x=te,S=de),(Y!==M||ve!==y||be!==w||ke!==_)&&(s.blendFuncSeparate(ne[Y],ne[ve],ne[be],ne[ke]),M=Y,y=ve,w=be,_=ke),(rt.equals(v)===!1||ce!==R)&&(s.blendColor(rt.r,rt.g,rt.b,ce),v.copy(rt),R=ce),m=U,P=!1}function pe(U,te){U.side===rn?Oe(s.CULL_FACE):le(s.CULL_FACE);let Y=U.side===pn;te&&(Y=!Y),Te(Y),U.blending===Ta&&U.transparent===!1?he(Ar):he(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ve=U.stencilWrite;o.setTest(ve),ve&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Le(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):Oe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Te(U){A!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),A=U)}function xe(U){U!==nm?(le(s.CULL_FACE),U!==I&&(U===Ou?s.cullFace(s.BACK):U===im?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Oe(s.CULL_FACE),I=U}function Ke(U){U!==D&&(B&&s.lineWidth(U),D=U)}function Le(U,te,Y){U?(le(s.POLYGON_OFFSET_FILL),(E!==te||N!==Y)&&(E=te,N=Y,a.getReversed()&&(te=-te,Y=-Y),s.polygonOffset(te,Y))):Oe(s.POLYGON_OFFSET_FILL)}function et(U){U?le(s.SCISSOR_TEST):Oe(s.SCISSOR_TEST)}function Ve(U){U===void 0&&(U=s.TEXTURE0+O-1),H!==U&&(s.activeTexture(U),H=U)}function Ye(U,te,Y){Y===void 0&&(H===null?Y=s.TEXTURE0+O-1:Y=H);let ve=j[Y];ve===void 0&&(ve={type:void 0,texture:void 0},j[Y]=ve),(ve.type!==U||ve.texture!==te)&&(H!==Y&&(s.activeTexture(Y),H=Y),s.bindTexture(U,te||Pe[U]),ve.type=U,ve.texture=te)}function k(){let U=j[H];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function lt(){try{s.compressedTexImage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function Ze(){try{s.compressedTexImage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function ht(){try{s.texSubImage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function fe(){try{s.texSubImage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function St(){try{s.compressedTexSubImage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function De(){try{s.compressedTexSubImage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function ze(){try{s.texStorage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function L(){try{s.texStorage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function T(){try{s.texImage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function W(){try{s.texImage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function re(U){return u[U]!==void 0?u[U]:s.getParameter(U)}function ee(U,te){u[U]!==te&&(s.pixelStorei(U,te),u[U]=te)}function ue(U){G.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),G.copy(U))}function me(U){se.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),se.copy(U))}function Z(U,te){let Y=c.get(te);Y===void 0&&(Y=new WeakMap,c.set(te,Y));let ve=Y.get(U);ve===void 0&&(ve=s.getUniformBlockIndex(te,U.name),s.uniformBlockBinding(te,ve,ve),Y.set(U,ve))}function Q(U,te,Y){let de=c.get(te).get(U);l[de]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,de,Y),l[de]=Y)}function _e(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},H=null,j={},d={},l={},f=new WeakMap,p=[],b=null,g=!1,m=null,x=null,M=null,y=null,S=null,w=null,_=null,v=new Ue(0,0,0),R=0,P=!1,A=null,I=null,D=null,E=null,N=null,G.set(0,0,s.canvas.width,s.canvas.height),se.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Oe,bindFramebuffer:ct,drawBuffers:Be,useProgram:$e,setBlending:he,setMaterial:pe,setFlipSided:Te,setCullFace:xe,setLineWidth:Ke,setPolygonOffset:Le,setScissorTest:et,activeTexture:Ve,bindTexture:Ye,unbindTexture:k,compressedTexImage2D:lt,compressedTexImage3D:Ze,texImage2D:T,texImage3D:W,pixelStorei:ee,getParameter:re,updateUBOMapping:Z,uniformBlockBinding:Q,texStorage2D:ze,texStorage3D:L,texSubImage2D:ht,texSubImage3D:fe,compressedTexSubImage2D:St,compressedTexSubImage3D:De,scissor:ue,viewport:me,reset:_e}}function F1(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,b=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,T){return g?new OffscreenCanvas(L,T):oa("canvas")}function x(L,T,W){let re=1,ee=ze(L);if((ee.width>W||ee.height>W)&&(re=W/Math.max(ee.width,ee.height)),re<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ue=Math.floor(re*ee.width),me=Math.floor(re*ee.height);d===void 0&&(d=m(ue,me));let Z=T?m(ue,me):d;return Z.width=ue,Z.height=me,Z.getContext("2d").drawImage(L,0,0,ue,me),Fe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ue+"x"+me+")."),Z}else return"data"in L&&Fe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),L;return L}function M(L){return L.generateMipmaps}function y(L){s.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(L,T,W,re,ee,ue=!1){if(L!==null){if(s[L]!==void 0)return s[L];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let me;re&&(me=e.get("EXT_texture_norm16"),me||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=T;if(T===s.RED&&(W===s.FLOAT&&(Z=s.R32F),W===s.HALF_FLOAT&&(Z=s.R16F),W===s.UNSIGNED_BYTE&&(Z=s.R8),W===s.UNSIGNED_SHORT&&me&&(Z=me.R16_EXT),W===s.SHORT&&me&&(Z=me.R16_SNORM_EXT)),T===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.R8UI),W===s.UNSIGNED_SHORT&&(Z=s.R16UI),W===s.UNSIGNED_INT&&(Z=s.R32UI),W===s.BYTE&&(Z=s.R8I),W===s.SHORT&&(Z=s.R16I),W===s.INT&&(Z=s.R32I)),T===s.RG&&(W===s.FLOAT&&(Z=s.RG32F),W===s.HALF_FLOAT&&(Z=s.RG16F),W===s.UNSIGNED_BYTE&&(Z=s.RG8),W===s.UNSIGNED_SHORT&&me&&(Z=me.RG16_EXT),W===s.SHORT&&me&&(Z=me.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.RG8UI),W===s.UNSIGNED_SHORT&&(Z=s.RG16UI),W===s.UNSIGNED_INT&&(Z=s.RG32UI),W===s.BYTE&&(Z=s.RG8I),W===s.SHORT&&(Z=s.RG16I),W===s.INT&&(Z=s.RG32I)),T===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),W===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),W===s.UNSIGNED_INT&&(Z=s.RGB32UI),W===s.BYTE&&(Z=s.RGB8I),W===s.SHORT&&(Z=s.RGB16I),W===s.INT&&(Z=s.RGB32I)),T===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),W===s.UNSIGNED_INT&&(Z=s.RGBA32UI),W===s.BYTE&&(Z=s.RGBA8I),W===s.SHORT&&(Z=s.RGBA16I),W===s.INT&&(Z=s.RGBA32I)),T===s.RGB&&(W===s.UNSIGNED_SHORT&&me&&(Z=me.RGB16_EXT),W===s.SHORT&&me&&(Z=me.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),T===s.RGBA){let Q=ue?lo:ut.getTransfer(ee);W===s.FLOAT&&(Z=s.RGBA32F),W===s.HALF_FLOAT&&(Z=s.RGBA16F),W===s.UNSIGNED_BYTE&&(Z=Q===wt?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&me&&(Z=me.RGBA16_EXT),W===s.SHORT&&me&&(Z=me.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(L,T){let W;return L?T===null||T===Ci||T===Cr?W=s.DEPTH24_STENCIL8:T===ci?W=s.DEPTH32F_STENCIL8:T===Pa&&(W=s.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ci||T===Cr?W=s.DEPTH_COMPONENT24:T===ci?W=s.DEPTH_COMPONENT32F:T===Pa&&(W=s.DEPTH_COMPONENT16),W}function v(L,T){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==Yt&&L.minFilter!==hn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function R(L){let T=new WeakRef(L);n.get(L).__ref=T,p.add(T),b.register(L,T,T)}function P(L){let T=n.get(L).__ref;T!==void 0&&(p.delete(T),b.unregister(T))}function A(L){D(L.target)}function I(L){E(L.target)}function D(L){L.removeEventListener("dispose",A),P(L),O(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function E(L){L.removeEventListener("dispose",I),P(L),K(L)}function N(){for(let L of p){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?E(T):D(T))}p.clear(),u.clear()}function O(L){let T=n.get(L);if(T.__webglInit===void 0)return;let W=L.source,re=f.get(W);if(re){let ee=re[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&B(L),Object.keys(re).length===0&&f.delete(W)}n.remove(L)}function B(L){let T=n.get(L);s.deleteTexture(T.__webglTexture);let W=L.source,re=f.get(W);delete re[T.__cacheKey],a.memory.textures--}function K(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=L.depthTexture;if(W&&W.renderTarget===L&&D(W),L.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(T.__webglFramebuffer[ee]))for(let ue=0;ue<T.__webglFramebuffer[ee].length;ue++)s.deleteFramebuffer(T.__webglFramebuffer[ee][ue]);else s.deleteFramebuffer(T.__webglFramebuffer[ee]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ee])}else{if(Array.isArray(T.__webglFramebuffer))for(let ee=0;ee<T.__webglFramebuffer.length;ee++)s.deleteFramebuffer(T.__webglFramebuffer[ee]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ee=0;ee<T.__webglColorRenderbuffer.length;ee++)T.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ee]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let re=L.textures;for(let ee=0,ue=re.length;ee<ue;ee++){let me=n.get(re[ee]);me.__webglTexture&&(s.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(re[ee])}n.remove(L)}let V=0;function H(){V=0}function j(){return V}function $(L){V=L}function ie(){let L=V;return L>=i.maxTextures&&Fe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),V+=1,L}function G(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function se(L,T){let W=n.get(L);if(L.isVideoTexture&&St(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let re=L.image;if(re===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(W,L,T);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+T)}function ge(L,T){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){pe(W,L,T);return}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+T)}function Pe(L,T){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){pe(W,L,T);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+T)}function le(L,T){let W=n.get(L);if(L.version>0&&W.__version!==L.version){Te(W,L,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+T)}let Oe={[Ri]:s.REPEAT,[fi]:s.CLAMP_TO_EDGE,[ra]:s.MIRRORED_REPEAT},ct={[Yt]:s.NEAREST,[Cl]:s.NEAREST_MIPMAP_NEAREST,[Rr]:s.NEAREST_MIPMAP_LINEAR,[hn]:s.LINEAR,[Ca]:s.LINEAR_MIPMAP_NEAREST,[gi]:s.LINEAR_MIPMAP_LINEAR},Be={[Pm]:s.NEVER,[rd]:s.ALWAYS,[Im]:s.LESS,[id]:s.LEQUAL,[Lm]:s.EQUAL,[sd]:s.GEQUAL,[Dm]:s.GREATER,[Nm]:s.NOTEQUAL};function $e(L,T){if(T.type===ci&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===hn||T.magFilter===Ca||T.magFilter===Rr||T.magFilter===gi||T.minFilter===hn||T.minFilter===Ca||T.minFilter===Rr||T.minFilter===gi)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,Oe[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,Oe[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,Oe[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,ct[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,ct[T.minFilter]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Be[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Yt||T.minFilter!==Rr&&T.minFilter!==gi||T.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function nt(L,T){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",A),R(T));let re=T.source,ee=f.get(re);ee===void 0&&(ee={},f.set(re,ee));let ue=G(T);if(ue!==L.__cacheKey){ee[ue]===void 0&&(ee[ue]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ee[ue].usedTimes++;let me=ee[L.__cacheKey];me!==void 0&&(ee[L.__cacheKey].usedTimes--,me.usedTimes===0&&B(T)),L.__cacheKey=ue,L.__webglTexture=ee[ue].texture}return W}function ne(L,T,W){return Math.floor(Math.floor(L/W)/T)}function he(L,T,W,re){let ue=L.updateRanges;if(ue.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,W,re,T.data);else{ue.sort((U,te)=>U.start-te.start);let me=0;for(let U=1;U<ue.length;U++){let te=ue[me],Y=ue[U],ve=te.start+te.count,de=ne(Y.start,T.width,4),be=ne(te.start,T.width,4);Y.start<=ve+1&&de===be&&ne(Y.start+Y.count-1,T.width,4)===de?te.count=Math.max(te.count,Y.start+Y.count-te.start):(++me,ue[me]=Y)}ue.length=me+1;let Z=t.getParameter(s.UNPACK_ROW_LENGTH),Q=t.getParameter(s.UNPACK_SKIP_PIXELS),_e=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let U=0,te=ue.length;U<te;U++){let Y=ue[U],ve=Math.floor(Y.start/4),de=Math.ceil(Y.count/4),be=ve%T.width,ke=Math.floor(ve/T.width),rt=de,ce=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,be),t.pixelStorei(s.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(s.TEXTURE_2D,0,be,ke,rt,ce,W,re,T.data)}L.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Z),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(s.UNPACK_SKIP_ROWS,_e)}}function pe(L,T,W){let re=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(re=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(re=s.TEXTURE_3D);let ee=nt(L,T),ue=T.source;t.bindTexture(re,L.__webglTexture,s.TEXTURE0+W);let me=n.get(ue);if(ue.version!==me.__version||ee===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ce=ut.getPrimaries(ut.workingColorSpace),Ge=T.colorSpace===Ii?null:ut.getPrimaries(T.colorSpace),it=T.colorSpace===Ii||ce===Ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=x(T.image,!1,i.maxTextureSize);Q=De(T,Q);let _e=r.convert(T.format,T.colorSpace),U=r.convert(T.type),te=w(T.internalFormat,_e,U,T.normalized,T.colorSpace,T.isVideoTexture);$e(re,T);let Y,ve=T.mipmaps,de=T.isVideoTexture!==!0,be=me.__version===void 0||ee===!0,ke=ue.dataReady,rt=v(T,Q);if(T.isDepthTexture)te=_(T.format===As,T.type),be&&(de?t.texStorage2D(s.TEXTURE_2D,1,te,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,te,Q.width,Q.height,0,_e,U,null));else if(T.isDataTexture)if(ve.length>0){de&&be&&t.texStorage2D(s.TEXTURE_2D,rt,te,ve[0].width,ve[0].height);for(let ce=0,Ge=ve.length;ce<Ge;ce++)Y=ve[ce],de?ke&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,Y.width,Y.height,_e,U,Y.data):t.texImage2D(s.TEXTURE_2D,ce,te,Y.width,Y.height,0,_e,U,Y.data);T.generateMipmaps=!1}else de?(be&&t.texStorage2D(s.TEXTURE_2D,rt,te,Q.width,Q.height),ke&&he(T,Q,_e,U)):t.texImage2D(s.TEXTURE_2D,0,te,Q.width,Q.height,0,_e,U,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){de&&be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,rt,te,ve[0].width,ve[0].height,Q.depth);for(let ce=0,Ge=ve.length;ce<Ge;ce++)if(Y=ve[ce],T.format!==bi)if(_e!==null)if(de){if(ke)if(T.layerUpdates.size>0){let it=bd(Y.width,Y.height,T.format,T.type);for(let Se of T.layerUpdates){let Rt=Y.data.subarray(Se*it/Y.data.BYTES_PER_ELEMENT,(Se+1)*it/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,Se,Y.width,Y.height,1,_e,Rt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,Y.width,Y.height,Q.depth,_e,Y.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ce,te,Y.width,Y.height,Q.depth,0,Y.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?ke&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,Y.width,Y.height,Q.depth,_e,U,Y.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ce,te,Y.width,Y.height,Q.depth,0,_e,U,Y.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{de&&be&&t.texStorage2D(s.TEXTURE_2D,rt,te,ve[0].width,ve[0].height);for(let ce=0,Ge=ve.length;ce<Ge;ce++)Y=ve[ce],T.format!==bi?_e!==null?de?ke&&t.compressedTexSubImage2D(s.TEXTURE_2D,ce,0,0,Y.width,Y.height,_e,Y.data):t.compressedTexImage2D(s.TEXTURE_2D,ce,te,Y.width,Y.height,0,Y.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?ke&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,Y.width,Y.height,_e,U,Y.data):t.texImage2D(s.TEXTURE_2D,ce,te,Y.width,Y.height,0,_e,U,Y.data)}else if(T.isDataArrayTexture)if(de){if(be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,rt,te,Q.width,Q.height,Q.depth),ke)if(T.layerUpdates.size>0){let ce=bd(Q.width,Q.height,T.format,T.type);for(let Ge of T.layerUpdates){let it=Q.data.subarray(Ge*ce/Q.data.BYTES_PER_ELEMENT,(Ge+1)*ce/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ge,Q.width,Q.height,1,_e,U,it)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,_e,U,Q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,te,Q.width,Q.height,Q.depth,0,_e,U,Q.data);else if(T.isData3DTexture)de?(be&&t.texStorage3D(s.TEXTURE_3D,rt,te,Q.width,Q.height,Q.depth),ke&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,_e,U,Q.data)):t.texImage3D(s.TEXTURE_3D,0,te,Q.width,Q.height,Q.depth,0,_e,U,Q.data);else if(T.isFramebufferTexture){if(be)if(de)t.texStorage2D(s.TEXTURE_2D,rt,te,Q.width,Q.height);else{let ce=Q.width,Ge=Q.height;for(let it=0;it<rt;it++)t.texImage2D(s.TEXTURE_2D,it,te,ce,Ge,0,_e,U,null),ce>>=1,Ge>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let ce=s.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),Q.parentNode!==ce){ce.appendChild(Q),u.add(T),ce.onpaint=Ge=>{let it=Ge.changedElements;for(let Se of u)it.includes(Se.image)&&(Se.needsUpdate=!0)},ce.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{let it=s.RGBA,Se=s.RGBA,Rt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,it,Se,Rt,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ve.length>0){if(de&&be){let ce=ze(ve[0]);t.texStorage2D(s.TEXTURE_2D,rt,te,ce.width,ce.height)}for(let ce=0,Ge=ve.length;ce<Ge;ce++)Y=ve[ce],de?ke&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,_e,U,Y):t.texImage2D(s.TEXTURE_2D,ce,te,_e,U,Y);T.generateMipmaps=!1}else if(de){if(be){let ce=ze(Q);t.texStorage2D(s.TEXTURE_2D,rt,te,ce.width,ce.height)}ke&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e,U,Q)}else t.texImage2D(s.TEXTURE_2D,0,te,_e,U,Q);M(T)&&T.mipmapsAutoUpdate===!0&&y(re),me.__version=ue.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Te(L,T,W){if(T.image.length!==6)return;let re=nt(L,T),ee=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+W);let ue=n.get(ee);if(ee.version!==ue.__version||re===!0){t.activeTexture(s.TEXTURE0+W);let me=ut.getPrimaries(ut.workingColorSpace),Z=T.colorSpace===Ii?null:ut.getPrimaries(T.colorSpace),Q=T.colorSpace===Ii||me===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let _e=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,te=[];for(let Se=0;Se<6;Se++)!_e&&!U?te[Se]=x(T.image[Se],!0,i.maxCubemapSize):te[Se]=U?T.image[Se].image:T.image[Se],te[Se]=De(T,te[Se]);let Y=te[0],ve=r.convert(T.format,T.colorSpace),de=r.convert(T.type),be=w(T.internalFormat,ve,de,T.normalized,T.colorSpace),ke=T.isVideoTexture!==!0,rt=ue.__version===void 0||re===!0,ce=ee.dataReady,Ge=v(T,Y);$e(s.TEXTURE_CUBE_MAP,T);let it;if(T.isDepthTexture){if(be=_(T.format===As,T.type),rt)if(ke)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,be,Y.width,Y.height);else for(let Se=0;Se<6;Se++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,be,Y.width,Y.height,0,ve,de,null)}else if(_e){ke&&rt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ge,be,Y.width,Y.height);for(let Se=0;Se<6;Se++){it=te[Se].mipmaps;for(let Rt=0;Rt<it.length;Rt++){let _n=it[Rt];T.format!==bi?ve!==null?ke?ce&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Rt,0,0,_n.width,_n.height,ve,_n.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Rt,be,_n.width,_n.height,0,_n.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Rt,0,0,_n.width,_n.height,ve,de,_n.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Rt,be,_n.width,_n.height,0,ve,de,_n.data)}}}else{if(it=T.mipmaps,ke&&rt){it.length>0&&Ge++;let Se=ze(te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ge,be,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(U){ke?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,te[Se].width,te[Se].height,ve,de,te[Se].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,be,te[Se].width,te[Se].height,0,ve,de,te[Se].data);for(let Rt=0;Rt<it.length;Rt++){let Ds=it[Rt].image[Se].image;ke?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Rt+1,0,0,Ds.width,Ds.height,ve,de,Ds.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Rt+1,be,Ds.width,Ds.height,0,ve,de,Ds.data)}}else{ke?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ve,de,te[Se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,be,ve,de,te[Se]);for(let Rt=0;Rt<it.length;Rt++){let _n=it[Rt];ke?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Rt+1,0,0,ve,de,_n.image[Se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Rt+1,be,ve,de,_n.image[Se])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),ue.__version=ee.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function xe(L,T,W,re,ee,ue){let me=r.convert(W.format,W.colorSpace),Z=r.convert(W.type),Q=w(W.internalFormat,me,Z,W.normalized,W.colorSpace),_e=n.get(T),U=n.get(W);if(U.__renderTarget=T,!_e.__hasExternalTextures){let te=Math.max(1,T.width>>ue),Y=Math.max(1,T.height>>ue);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,ue,Q,te,Y,T.depth,0,me,Z,null):t.texImage2D(ee,ue,Q,te,Y,0,me,Z,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),fe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,re,ee,U.__webglTexture,0,ht(T)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,re,ee,U.__webglTexture,ue),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(L,T,W){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){let re=T.depthTexture,ee=re&&re.isDepthTexture?re.type:null,ue=_(T.stencilBuffer,ee),me=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;fe(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht(T),ue,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht(T),ue,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ue,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,L)}else{let re=T.textures;for(let ee=0;ee<re.length;ee++){let ue=re[ee],me=r.convert(ue.format,ue.colorSpace),Z=r.convert(ue.type),Q=w(ue.internalFormat,me,Z,ue.normalized,ue.colorSpace);fe(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht(T),Q,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht(T),Q,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Q,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Le(L,T,W){let re=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(T.depthTexture);ee.__renderTarget=T;let ue=re?T.depthTexture.image[0]:T.depthTexture.image;(!ee.__webglTexture||ue.width!==T.width||ue.height!==T.height)&&(ue.width=T.width,ue.height=T.height,T.depthTexture.needsUpdate=!0),re?le(T.depthTexture,0):se(T.depthTexture,0);let me=ee.__webglTexture,Z=ht(T),Q=re?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,_e=T.depthTexture.format===As?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===ps)fe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,Q,me,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,_e,Q,me,0);else if(T.depthTexture.format===As)fe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,Q,me,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,_e,Q,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(L){let T=n.get(L),W=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let re=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),re){let ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,re.removeEventListener("dispose",ee)};re.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=re}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let re=0;re<6;re++)Le(T.__webglFramebuffer[re],L,re);else L.texture.mipmaps.length>0?Le(T.__webglFramebuffer[0],L,0):Le(T.__webglFramebuffer,L,0);else if(W){T.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[re]),T.__webglDepthbuffer[re]===void 0)T.__webglDepthbuffer[re]=s.createRenderbuffer(),Ke(T.__webglDepthbuffer[re],L,!1);else{let ee=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer[re];s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,ue)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Ke(T.__webglDepthbuffer,L,!1);else{let ee=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,ue)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ve(L,T,W){let re=n.get(L);T!==void 0&&xe(re.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&et(L)}function Ye(L){let T=L.texture,W=n.get(L),re=n.get(T);L.addEventListener("dispose",I),R(L);let ee=L.textures,ue=L.isWebGLCubeRenderTarget===!0,me=ee.length>1;if(me||(re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture()),re.__version=T.version,a.memory.textures++),ue){W.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0){W.__webglFramebuffer[Z]=[];for(let Q=0;Q<T.mipmaps.length;Q++)W.__webglFramebuffer[Z][Q]=s.createFramebuffer()}else W.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let Z=0;Z<T.mipmaps.length;Z++)W.__webglFramebuffer[Z]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(me)for(let Z=0,Q=ee.length;Z<Q;Z++){let _e=n.get(ee[Z]);_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&fe(L)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Z=0;Z<ee.length;Z++){let Q=ee[Z];W.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[Z]);let _e=r.convert(Q.format,Q.colorSpace),U=r.convert(Q.type),te=w(Q.internalFormat,_e,U,Q.normalized,Q.colorSpace,L.isXRRenderTarget===!0),Y=ht(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,te,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,W.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Ke(W.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ue){t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture),$e(s.TEXTURE_CUBE_MAP,T);for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)xe(W.__webglFramebuffer[Z][Q],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else xe(W.__webglFramebuffer[Z],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);M(T)?y(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(me){for(let Z=0,Q=ee.length;Z<Q;Z++){let _e=ee[Z],U=n.get(_e),te=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(te=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(te,U.__webglTexture),$e(te,_e),xe(W.__webglFramebuffer,L,_e,s.COLOR_ATTACHMENT0+Z,te,0),M(_e)&&y(te)}t.unbindTexture()}else{let Z=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Z=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Z,re.__webglTexture),$e(Z,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)xe(W.__webglFramebuffer[Q],L,T,s.COLOR_ATTACHMENT0,Z,Q);else xe(W.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,Z,0);M(T)?y(Z):T.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&et(L)}function k(L){let T=L.textures;for(let W=0,re=T.length;W<re;W++){let ee=T[W];if(M(ee)&&ee.mipmapsAutoUpdate===!0){let ue=S(L),me=n.get(ee).__webglTexture;t.bindTexture(ue,me),y(ue),t.unbindTexture()}}}let lt=[];function Ze(L){if(L.samples>0){if(fe(L)===!1){let T=L.textures,W=L.width,re=L.height,ee=s.COLOR_BUFFER_BIT,ue=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=n.get(L),Z=T.length>1;if(Z)for(let _e=0;_e<T.length;_e++)t.bindFramebuffer(s.FRAMEBUFFER,me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let _e=0;_e<T.length;_e++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,me.__webglColorRenderbuffer[_e]);let U=n.get(T[_e]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,W,re,0,0,W,re,ee,s.NEAREST),l===!0&&(lt.length=0,lt.push(s.COLOR_ATTACHMENT0+_e),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&lt.push(ue),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,lt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let _e=0;_e<T.length;_e++){t.bindFramebuffer(s.FRAMEBUFFER,me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,me.__webglColorRenderbuffer[_e]);let U=n.get(T[_e]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,U,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ht(L){return Math.min(i.maxSamples,L.samples)}function fe(L){let T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function St(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function De(L,T){let W=L.colorSpace,re=L.format,ee=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==zn&&W!==Ii&&(ut.getTransfer(W)===wt?(re!==bi||ee!==$n)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",W)),T}function ze(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ie,this.resetTextureUnits=H,this.getTextureUnits=j,this.setTextureUnits=$,this.setTexture2D=se,this.setTexture2DArray=ge,this.setTexture3D=Pe,this.setTextureCube=le,this.rebindTextures=Ve,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=fe,this.dispose=N}function U1(s,e){function t(n,i=Ii){let r,a=ut.getTransfer(i);if(n===$n)return s.UNSIGNED_BYTE;if(n===Il)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return s.UNSIGNED_SHORT_5_5_5_1;if(n===$u)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Qu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yu)return s.BYTE;if(n===Zu)return s.SHORT;if(n===Pa)return s.UNSIGNED_SHORT;if(n===Pl)return s.INT;if(n===Ci)return s.UNSIGNED_INT;if(n===ci)return s.FLOAT;if(n===Pi)return s.HALF_FLOAT;if(n===ed)return s.ALPHA;if(n===td)return s.RGB;if(n===bi)return s.RGBA;if(n===ps)return s.DEPTH_COMPONENT;if(n===As)return s.DEPTH_STENCIL;if(n===Dl)return s.RED;if(n===Nl)return s.RED_INTEGER;if(n===Xs)return s.RG;if(n===Fl)return s.RG_INTEGER;if(n===Ul)return s.RGBA_INTEGER;if(n===ko||n===Bo||n===zo||n===Go)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ol||n===kl||n===Bl||n===zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gl||n===Vl||n===Hl||n===Wl||n===ql||n===Vo||n===Xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gl||n===Vl)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wl)return r.COMPRESSED_R11_EAC;if(n===ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vo)return r.COMPRESSED_RG11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jl||n===Kl||n===Jl||n===Yl||n===Zl||n===$l||n===Ql||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===ah)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ql)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eh)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===th)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nh)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ih)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sh)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rh)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ah)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oh||n===ch||n===lh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===oh)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hh||n===uh||n===Ho||n===dh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var O1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k1=`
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

}`,Td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mi({vertexShader:O1,fragmentShader:k1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oe(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ed=class extends Hi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,b=typeof XRWebGLBinding<"u",g=new Td,m={},x=t.getContextAttributes(),M=null,y=null,S=[],w=[],_=new ae,v=null,R=null,P=new sn;P.viewport=new Ct;let A=new sn;A.viewport=new Ct;let I=[P,A],D=new Tl,E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let se=S[G];return se===void 0&&(se=new ua,S[G]=se),se.getTargetRaySpace()},this.getControllerGrip=function(G){let se=S[G];return se===void 0&&(se=new ua,S[G]=se),se.getGripSpace()},this.getHand=function(G){let se=S[G];return se===void 0&&(se=new ua,S[G]=se),se.getHandSpace()};function O(G){let se=w.indexOf(G.inputSource);if(se===-1)return;let ge=S[se];ge!==void 0&&(ge.update(G.inputSource,G.frame,c||a),ge.dispatchEvent({type:G.type,data:G.inputSource}))}function B(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",K);for(let G=0;G<S.length;G++){let se=w[G];se!==null&&(w[G]=null,S[G].disconnect(se))}E=null,N=null,g.reset();for(let G in m)delete m[G];if(e.setRenderTarget(M),f=null,d=null,u=null,i=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(_.width,_.height,!1),R!==null){let G=R.camera;G.fov=R.fov,G.zoom=R.zoom,G.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",B),i.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(_),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Pe=null,le=null;x.depth&&(le=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=x.stencil?As:ps,Pe=x.stencil?Cr:Ci);let Oe={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Oe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Gn(d.textureWidth,d.textureHeight,{format:bi,type:$n,depthTexture:new gs(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ge),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Gn(f.framebufferWidth,f.framebufferHeight,{format:bi,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(G){for(let se=0;se<G.removed.length;se++){let ge=G.removed[se],Pe=w.indexOf(ge);Pe>=0&&(w[Pe]=null,S[Pe].disconnect(ge))}for(let se=0;se<G.added.length;se++){let ge=G.added[se],Pe=w.indexOf(ge);if(Pe===-1){for(let Oe=0;Oe<S.length;Oe++)if(Oe>=w.length){w.push(ge),Pe=Oe;break}else if(w[Oe]===null){w[Oe]=ge,Pe=Oe;break}if(Pe===-1)break}let le=S[Pe];le&&le.connect(ge)}}function V(G,se){se===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(se.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let se=G.near,ge=G.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(ge=g.depthFar)),D.near=A.near=P.near=se,D.far=A.far=P.far=ge,(E!==D.near||N!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),E=D.near,N=D.far),D.layers.mask=G.layers.mask|6,P.layers.mask=D.layers.mask&-5,A.layers.mask=D.layers.mask&-3;let Pe=G.parent,le=D.cameras;V(D,Pe);for(let Oe=0;Oe<le.length;Oe++)V(le[Oe],Pe);D.projectionMatrix.copy(P.projectionMatrix),D.projectionMatrixInverse.copy(P.projectionMatrixInverse),R===null&&G.isPerspectiveCamera&&(R={camera:G,fov:G.fov,zoom:G.zoom}),H(G,D,Pe)};function H(G,se,ge){ge===null?G.matrix.copy(se.matrixWorld):(G.matrix.copy(ge.matrixWorld),G.matrix.invert(),G.matrix.multiply(se.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(se.projectionMatrix),G.projectionMatrixInverse.copy(se.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=mr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(G){return m[G]};let j=null;function $(G,se){if(h=se.getViewerPose(c||a),p=se,h!==null){let ge=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Pe=!1;ge.length!==D.cameras.length&&(D.cameras.length=0,Pe=!0);for(let Be=0;Be<ge.length;Be++){let $e=ge[Be],nt=null;if(f!==null)nt=f.getViewport($e);else{let he=u.getViewSubImage(d,$e);nt=he.viewport,Be===0&&(e.setRenderTargetTextures(y,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(y))}let ne=I[Be];ne===void 0&&(ne=new sn,ne.layers.enable(Be),ne.viewport=new Ct,I[Be]=ne),ne.matrix.fromArray($e.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray($e.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(nt.x,nt.y,nt.width,nt.height),Be===0&&(D.matrix.copy(ne.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Pe===!0&&D.cameras.push(ne)}let le=i.enabledFeatures;if(le&&le.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let Be=u.getDepthInformation(ge[0]);Be&&Be.isValid&&Be.texture&&g.init(Be,i.renderState)}if(le&&le.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let Be=0;Be<ge.length;Be++){let $e=ge[Be].camera;if($e){let nt=m[$e];nt||(nt=new vo,m[$e]=nt);let ne=u.getCameraImage($e);nt.sourceTexture=ne}}}}for(let ge=0;ge<S.length;ge++){let Pe=w[ge],le=S[ge];Pe!==null&&le!==void 0&&le.update(Pe,se,c||a)}j&&j(G,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),p=null}let ie=new p0;ie.setAnimationLoop($),this.setAnimationLoop=function(G){j=G},this.dispose=function(){}}},B1=new We,w0=new Je;w0.set(-1,0,0,0,1,0,0,0,1);function z1(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,pd(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,x,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===pn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===pn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=e.get(m),M=x.envMap,y=x.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(B1.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(w0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let x=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function G1(s,e,t,n){let i={},r={};function a(x,M){let y=M.program;n.uniformBlockBinding(x,y,i[x.id])}function o(x,M){let y=i[x.id];y===void 0&&(p(x),y=l(x),i[x.id]=y,x.addEventListener("dispose",g));let S=M.program;n.updateUBOMapping(x,S);let w=e.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){let M=s.createBuffer(),y=x.__size,S=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,S),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(x){let M=i[x.id],y=x.uniforms,S=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let w=0,_=y.length;w<_;w++){let v=y[w];if(Array.isArray(v))for(let R=0,P=v.length;R<P;R++)h(v[R],w,R,S);else h(v,w,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,M,y,S){if(d(x,M,y,S)===!0){let w=x.__offset,_=x.value;if(Array.isArray(_)){let v=0;for(let R=0;R<_.length;R++){let P=_[R],A=b(P,!0);u(P,x.__data,v),v+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,x.__data)}}function u(x,M,y){typeof x=="number"||typeof x=="boolean"?M[y]=x:x.isMatrix3?(M[y]=x.elements[0],M[y+1]=x.elements[1],M[y+2]=x.elements[2],M[y+3]=0,M[y+4]=x.elements[3],M[y+5]=x.elements[4],M[y+6]=x.elements[5],M[y+7]=0,M[y+8]=x.elements[6],M[y+9]=x.elements[7],M[y+10]=x.elements[8],M[y+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-y),y):x.toArray(M,y)}function d(x,M,y,S){let w=x.value,_=M+"_"+y;if(Array.isArray(w)){S[_]===void 0&&(S[_]=[]);let v=S[_],R=!1;for(let P=0;P<w.length;P++)f(w[P],v,P)===!0&&(R=!0);return R}return f(w,S,_)}function f(x,M,y){if(M[y]===void 0)return typeof x=="number"||typeof x=="boolean"?M[y]=x:ArrayBuffer.isView(x)?M[y]=x.slice():M[y]=x.clone(),!0;{let S=M[y];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return M[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function p(x){let M=x.uniforms,y=0,S=16;for(let _=0,v=M.length;_<v;_++){let R=Array.isArray(M[_])?M[_]:[M[_]];for(let P=0,A=R.length;P<A;P++){let I=R[P],D=Array.isArray(I.value)?I.value:[I.value],E=Array.isArray(M[_])||Array.isArray(I.value),N=y;for(let B=0,K=D.length;B<K;B++){let V=D[B],H=b(V,E),j=y%S,$=j%H.boundary,ie=j+$;y+=$,ie!==0&&S-ie<H.storage&&(y+=S-ie),B===0&&(N=y),y+=H.storage}let O=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new O((y-N)/Float32Array.BYTES_PER_ELEMENT),I.__offset=N}}let w=y%S;return w>0&&(y+=S-w),x.__size=y,x.__cache={},this}function b(x,M){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){let M=x.target;M.removeEventListener("dispose",g),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:a,update:o,dispose:m}}var V1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function H1(){return Ji===null&&(Ji=new ma(V1,16,16,Xs,Pi),Ji.name="DFG_LUT",Ji.minFilter=hn,Ji.magFilter=hn,Ji.wrapS=fi,Ji.wrapT=fi,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var bh=class{constructor(e={}){let{canvas:t=Fm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=$n}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=f,g=new Set([Ul,Fl,Nl]),m=new Set([$n,Ci,Pa,Cr,Il,Ll]),x=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,w=null,_=[],v=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,A=!1,I=null,D=null,E=null,N=null;this._outputColorSpace=Ot;let O=0,B=0,K=null,V=-1,H=null,j=new Ct,$=new Ct,ie=null,G=new Ue(0),se=0,ge=t.width,Pe=t.height,le=1,Oe=null,ct=null,Be=new Ct(0,0,ge,Pe),$e=new Ct(0,0,ge,Pe),nt=!1,ne=new Ws,he=new ol,pe=!1,Te=!1,xe=new We,Ke=new F,Le=new Ct,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function Ye(){return K===null?le:1}let k=n;function lt(C,z){return t.getContext(C,z)}let Ze,ht,fe,St,De,ze,L,T,W,re,ee,ue,me,Z,Q,_e,U,te,Y,ve,de,be,ke;try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Se,!1),k===null){let z="webgl2";if(k=lt(z,C),k===null)throw lt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(C){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Xe("WebGLRenderer: "+C.message),C}function rt(){Ze=new ey(k),Ze.init(),de=new U1(k,Ze),ht=new Hv(k,Ze,e,de),fe=new N1(k,Ze),ht.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),D=k.createFramebuffer(),E=k.createFramebuffer(),N=k.createFramebuffer(),St=new iy(k),De=new v1,ze=new F1(k,Ze,fe,De,ht,de,St),L=new Qv(P),T=new rx(k),be=new Gv(k,T),W=new ty(k,T,St,be),re=new ry(k,W,T,be,St),te=new sy(k,ht,ze),Q=new Wv(De),ee=new _1(P,L,Ze,ht,be,Q),ue=new z1(P,De),me=new M1,Z=new R1(Ze),U=new zv(P,L,fe,re,p,l),_e=new D1(P,re,ht),ke=new G1(k,St,ht,fe),Y=new Vv(k,Ze,St),ve=new ny(k,Ze,St),St.programs=ee.programs,P.capabilities=ht,P.extensions=Ze,P.properties=De,P.renderLists=me,P.shadowMap=_e,P.state=fe,P.info=St}b!==$n&&(R=new oy(b,t.width,t.height,o,i,r));let ce=new Ed(P,k);this.xr=ce,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let C=Ze.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ze.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(C){C!==void 0&&(le=C,this.setSize(ge,Pe,!1))},this.getSize=function(C){return C.set(ge,Pe)},this.setSize=function(C,z,J=!0){if(ce.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=C,Pe=z,t.width=Math.floor(C*le),t.height=Math.floor(z*le),J===!0&&(t.style.width=C+"px",t.style.height=z+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(ge*le,Pe*le).floor()},this.setDrawingBufferSize=function(C,z,J){ge=C,Pe=z,le=J,t.width=Math.floor(C*J),t.height=Math.floor(z*J),this.setViewport(0,0,C,z)},this.setEffects=function(C){if(b===$n){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let z=0;z<C.length;z++)if(C[z].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(j)},this.getViewport=function(C){return C.copy(Be)},this.setViewport=function(C,z,J,q){C.isVector4?Be.set(C.x,C.y,C.z,C.w):Be.set(C,z,J,q),fe.viewport(j.copy(Be).multiplyScalar(Ye()).round())},this.getScissor=function(C){return C.copy($e)},this.setScissor=function(C,z,J,q){C.isVector4?$e.set(C.x,C.y,C.z,C.w):$e.set(C,z,J,q),fe.scissor($.copy($e).multiplyScalar(Ye()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(C){fe.setScissorTest(nt=C)},this.setOpaqueSort=function(C){Oe=C},this.setTransparentSort=function(C){ct=C},this.getClearColor=function(C){return C.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,J=!0){let q=0;if(C){let X=!1;if(K!==null){let Me=K.texture.format;X=g.has(Me)}if(X){let Me=K.texture.type,Ee=m.has(Me),ye=U.getClearColor(),Ae=U.getClearAlpha(),Ne=ye.r,Qe=ye.g,pt=ye.b;Ee?(x[0]=Ne,x[1]=Qe,x[2]=pt,x[3]=Ae,k.clearBufferuiv(k.COLOR,0,x)):(M[0]=Ne,M[1]=Qe,M[2]=pt,M[3]=Ae,k.clearBufferiv(k.COLOR,0,M))}else q|=k.COLOR_BUFFER_BIT}z&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),I=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),U.dispose(),me.dispose(),Z.dispose(),ze.dispose(),De.dispose(),L.dispose(),re.dispose(),W.dispose(),be.dispose(),ke.dispose(),ee.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",$f),ce.removeEventListener("sessionend",Qf),rr.stop()};function Ge(C){C.preventDefault(),ho("WebGLRenderer: Context Lost."),A=!0}function it(){ho("WebGLRenderer: Context Restored."),A=!1;let C=St.autoReset,z=_e.enabled,J=_e.autoUpdate,q=_e.needsUpdate,X=_e.type;rt(),St.autoReset=C,_e.enabled=z,_e.autoUpdate=J,_e.needsUpdate=q,_e.type=X}function Se(C){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Rt(C){let z=C.target;z.removeEventListener("dispose",Rt),_n(z)}function _n(C){Ds(C),De.remove(C)}function Ds(C){let z=De.get(C).programs;z!==void 0&&(z.forEach(function(J){ee.releaseProgram(J)}),C.isShaderMaterial&&ee.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,J,q,X,Me){z===null&&(z=et);let Ee=X.isMesh&&X.matrixWorld.determinantAffine()<0,ye=Ag(C,z,J,q,X);fe.setMaterial(q,Ee);let Ae=J.index,Ne=1;if(q.wireframe===!0){if(Ae=W.getWireframeAttribute(J),Ae===void 0)return;Ne=2}let Qe=J.drawRange,pt=J.attributes.position,Re=Qe.start*Ne,mt=(Qe.start+Qe.count)*Ne;Me!==null&&(Re=Math.max(Re,Me.start*Ne),mt=Math.min(mt,(Me.start+Me.count)*Ne)),Ae!==null?(Re=Math.max(Re,0),mt=Math.min(mt,Ae.count)):pt!=null&&(Re=Math.max(Re,0),mt=Math.min(mt,pt.count));let tn=mt-Re;if(tn<0||tn===1/0)return;be.setup(X,q,ye,J,Ae);let Ut,Nt=Y;if(Ae!==null&&(Ut=T.get(Ae),Nt=ve,Nt.setIndex(Ut)),X.isMesh)q.wireframe===!0?(fe.setLineWidth(q.wireframeLinewidth*Ye()),Nt.setMode(k.LINES)):Nt.setMode(k.TRIANGLES);else if(X.isLine){let Ln=q.linewidth;Ln===void 0&&(Ln=1),fe.setLineWidth(Ln*Ye()),X.isLineSegments?Nt.setMode(k.LINES):X.isLineLoop?Nt.setMode(k.LINE_LOOP):Nt.setMode(k.LINE_STRIP)}else X.isPoints?Nt.setMode(k.POINTS):X.isSprite&&Nt.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))Nt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ln=X._multiDrawStarts,Ce=X._multiDrawCounts,kn=X._multiDrawCount,yt=Ae?T.get(Ae).bytesPerElement:1,ar=De.get(q).currentProgram.getUniforms();for(let Dn=0;Dn<kn;Dn++)ar.setValue(k,"_gl_DrawID",Dn),Nt.render(Ln[Dn]/yt,Ce[Dn])}else if(X.isInstancedMesh)Nt.renderInstances(Re,tn,X.count);else if(J.isInstancedBufferGeometry){let Ln=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ce=Math.min(J.instanceCount,Ln);Nt.renderInstances(Re,tn,Ce)}else Nt.render(Re,tn)};function Zf(C,z,J,q){I!==null&&C.isNodeMaterial&&I.setObject(q,C),pe===!0&&Q.setState(C,J,!1),C.transparent===!0&&C.side===rn&&C.forceSinglePass===!1?(C.side=pn,C.needsUpdate=!0,Ka(C,z,q),C.side=ji,C.needsUpdate=!0,Ka(C,z,q),C.side=rn):Ka(C,z,q)}this.compile=function(C,z,J=null){J===null&&(J=C),I!==null&&I.renderStart(C,z,J),w=Z.get(J),w.init(z),v.push(w),J.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),C!==J&&C.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),Te=this.localClippingEnabled,pe=Q.init(this.clippingPlanes,Te),pe===!0&&Q.setGlobalState(this.clippingPlanes,z),I!==null&&_e.render(w.state.shadowsArray,J,z);let q=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Me=X.material;if(Me)if(Array.isArray(Me))for(let Ee=0;Ee<Me.length;Ee++){let ye=Me[Ee];Zf(ye,J,z,X),q.add(ye)}else Zf(Me,J,z,X),q.add(Me)}),w=v.pop(),I!==null&&I.renderEnd(),q},this.compileAsync=function(C,z,J=null){let q=this.compile(C,z,J);return new Promise(X=>{function Me(){if(q.forEach(function(Ee){let Ae=De.get(Ee).currentProgram;(Ae===void 0||Ae.isReady())&&q.delete(Ee)}),q.size===0){X(C);return}setTimeout(Me,10)}Ze.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let qh=null;function Sg(C){qh&&qh(C)}function $f(){rr.stop()}function Qf(){rr.start()}let rr=new p0;rr.setAnimationLoop(Sg),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(C){qh=C,ce.setAnimationLoop(C),C===null?rr.stop():rr.start()},ce.addEventListener("sessionstart",$f),ce.addEventListener("sessionend",Qf),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(C,z);let J=ce.enabled===!0&&ce.isPresenting===!0,q=R!==null&&(K===null||J)&&R.begin(P,K);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(z),z=ce.getCamera()),C.isScene===!0&&C.onBeforeRender(P,C,z,K),w=Z.get(C,v.length),w.init(z),w.state.textureUnits=ze.getTextureUnits(),v.push(w),xe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?he.setFromArrayCamera(z):ne.setFromProjectionMatrix(xe,pi,z.reversedDepth),Te=this.localClippingEnabled,pe=Q.init(this.clippingPlanes,Te),S=me.get(C,_.length),S.init(),_.push(S),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ee=P.xr.getDepthSensingMesh();Ee!==null&&Xh(Ee,z,-1/0,P.sortObjects)}Xh(C,z,0,P.sortObjects),S.finish(),I!==null&&I.updateLights(w.state.lightsArray),P.sortObjects===!0&&S.sort(Oe,ct),Ve=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Ve&&U.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),pe===!0&&Q.beginShadows();let X=w.state.shadowsArray;if(_e.render(X,C,z),pe===!0&&Q.endShadows(),(q&&R.hasRenderPass())===!1){let Ee=S.opaque,ye=S.transmissive;if(w.setupLights(),z.isArrayCamera){let Ae=z.cameras;if(ye.length>0)for(let Ne=0,Qe=Ae.length;Ne<Qe;Ne++){let pt=Ae[Ne];tp(Ee,ye,C,pt)}Ve&&U.render(C);for(let Ne=0,Qe=Ae.length;Ne<Qe;Ne++){let pt=Ae[Ne];ep(S,C,pt,pt.viewport)}}else ye.length>0&&tp(Ee,ye,C,z),Ve&&U.render(C),ep(S,C,z)}K!==null&&B===0&&(ze.updateMultisampleRenderTarget(K),ze.updateRenderTargetMipmap(K)),q&&R.end(P),C.isScene===!0&&C.onAfterRender(P,C,z),be.resetDefaultState(),V=-1,H=null,v.pop(),v.length>0?(w=v[v.length-1],ze.setTextureUnits(w.state.textureUnits),pe===!0&&Q.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,I!==null&&I.renderEnd()};function Xh(C,z,J,q){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let Ee=z.isArrayCamera?he:ne;if(!C.frustumCulled||C.intersectsFrustum(Ee)){q&&Le.setFromMatrixPosition(C.matrixWorld).applyMatrix4(xe);let ye=re.update(C),Ae=C.material;Ae.visible&&S.push(C,ye,Ae,J,Le.z,null,z)}}else if(C.isMesh||C.isLine||C.isPoints){let Ee=z.isArrayCamera?he:ne;if(!C.frustumCulled||C.intersectsFrustum(Ee)){let ye=re.update(C),Ae=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Le.copy(C.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Le.copy(ye.boundingSphere.center)),Le.applyMatrix4(C.matrixWorld).applyMatrix4(xe)),Array.isArray(Ae)){let Ne=ye.groups;for(let Qe=0,pt=Ne.length;Qe<pt;Qe++){let Re=Ne[Qe],mt=Ae[Re.materialIndex];mt&&mt.visible&&S.push(C,ye,mt,J,Le.z,Re,z)}}else Ae.visible&&S.push(C,ye,Ae,J,Le.z,null,z)}}}let Me=C.children;for(let Ee=0,ye=Me.length;Ee<ye;Ee++)Xh(Me[Ee],z,J,q)}function ep(C,z,J,q){let{opaque:X,transmissive:Me,transparent:Ee}=C;w.setupLightsView(J),pe===!0&&Q.setGlobalState(P.clippingPlanes,J),q&&fe.viewport(j.copy(q)),X.length>0&&vc(X,z,J),Me.length>0&&vc(Me,z,J),Ee.length>0&&vc(Ee,z,J),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function tp(C,z,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Re=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new Gn(1,1,{generateMipmaps:!0,type:Re?Pi:$n,minFilter:gi,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Me=w.state.transmissionRenderTarget[q.id],Ee=q.viewport||j;Me.setSize(Ee.z*P.transmissionResolutionScale,Ee.w*P.transmissionResolutionScale);let ye=P.getRenderTarget(),Ae=P.getActiveCubeFace(),Ne=P.getActiveMipmapLevel();P.setRenderTarget(Me),P.getClearColor(G),se=P.getClearAlpha(),se<1&&P.setClearColor(16777215,.5),P.clear(),Ve&&U.render(J);let Qe=P.toneMapping;P.toneMapping=Ki;let pt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),pe===!0&&Q.setGlobalState(P.clippingPlanes,q),vc(C,J,q),ze.updateMultisampleRenderTarget(Me),ze.updateRenderTargetMipmap(Me),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let mt=0,tn=z.length;mt<tn;mt++){let Ut=z[mt],{object:Nt,geometry:Ln,material:Ce,group:kn}=Ut;if(Ce.side===rn&&Nt.layers.test(q.layers)){let yt=Ce.side;Ce.side=pn,Ce.needsUpdate=!0,np(Nt,J,q,Ln,Ce,kn),Ce.side=yt,Ce.needsUpdate=!0,Re=!0}}Re===!0&&(ze.updateMultisampleRenderTarget(Me),ze.updateRenderTargetMipmap(Me))}P.setRenderTarget(ye,Ae,Ne),P.setClearColor(G,se),pt!==void 0&&(q.viewport=pt),P.toneMapping=Qe}function vc(C,z,J){let q=z.isScene===!0?z.overrideMaterial:null;for(let X=0,Me=C.length;X<Me;X++){let Ee=C[X],{object:ye,geometry:Ae,group:Ne}=Ee,Qe=Ee.material;Qe.allowOverride===!0&&q!==null&&(Qe=q),ye.layers.test(J.layers)&&np(ye,z,J,Ae,Qe,Ne)}}function np(C,z,J,q,X,Me){I!==null&&X.isNodeMaterial&&I.setObject(C,X),C.onBeforeRender(P,z,J,q,X,Me),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(P,z,J,q,C,Me),X.transparent===!0&&X.side===rn&&X.forceSinglePass===!1?(X.side=pn,X.needsUpdate=!0,P.renderBufferDirect(J,z,q,X,C,Me),X.side=ji,X.needsUpdate=!0,P.renderBufferDirect(J,z,q,X,C,Me),X.side=rn):P.renderBufferDirect(J,z,q,X,C,Me),C.onAfterRender(P,z,J,q,X,Me)}function ip(C){let z=0;for(let J of C)J.texture!==null&&z++;return z}function Ka(C,z,J){z.isScene!==!0&&(z=et);let q=De.get(C),X=w.state.lights,Me=w.state.shadowsArray,Ee=X.state.version,ye=ee.getParameters(C,X.state,Me,z,J,w.state.lightProbeGridArray),Ae=ee.getProgramCacheKey(ye),Ne=q.programs;q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let Qe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;q.envMap=L.get(C.envMap||q.environment,Qe),q.envMapRotation=q.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Ne===void 0&&(C.addEventListener("dispose",Rt),Ne=new Map,q.programs=Ne,q.programVariants=new Map);let pt=Ne.get(Ae);if(pt!==void 0){if(q.currentProgram===pt&&q.lightsStateVersion===Ee)return rp(C,ye),pt}else ye.uniforms=ee.getUniforms(C),I!==null&&C.isNodeMaterial&&I.build(C,J,ye),C.onBeforeCompile(ye,P),pt=ee.acquireProgram(ye,Ae),Ne.set(Ae,pt),q.uniforms=ye.uniforms;let Re=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Re.clippingPlanes=Q.uniform),rp(C,ye),q.needsLights=Eg(C),q.lightsStateVersion=Ee,q.needsLights&&(Re.ambientLightColor.value=X.state.ambient,Re.lightProbe.value=X.state.probe,Re.sunLights.value=X.state.sun,Re.sunLightShadows.value=X.state.sunShadow,Re.directionalLights.value=X.state.directional,Re.directionalLightShadows.value=X.state.directionalShadow,Re.spotLights.value=X.state.spot,Re.spotLightShadows.value=X.state.spotShadow,Re.rectAreaLights.value=X.state.rectArea,Re.ltc_1.value=X.state.rectAreaLTC1,Re.ltc_2.value=X.state.rectAreaLTC2,Re.pointLights.value=X.state.point,Re.pointLightShadows.value=X.state.pointShadow,Re.hemisphereLights.value=X.state.hemi,Re.sunShadowMatrix.value=X.state.sunShadowMatrix,Re.sunShadowCascade.value=X.state.sunShadowCascade,Re.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Re.spotLightMatrix.value=X.state.spotLightMatrix,Re.spotLightMap.value=X.state.spotLightMap,Re.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=ip(w.state.lightProbeGridArray),q.currentProgram=pt,q.uniformsList=null,pt}function wg(C,z,J,q,X){let Me=De.get(C),Ee=Me.currentProgram.id+","+q+","+X,ye=Me.programVariants.get(Ee);return ye===void 0?(ye=Ka(C,z,J),Me.programVariants.set(Ee,ye)):(Me.currentProgram=ye,Me.uniformsList=null,Me.outputColorSpace=q,Me.toneMapping=X),ye}function sp(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=La.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function rp(C,z){let J=De.get(C);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function Ag(C,z,J,q,X){z.isScene!==!0&&(z=et),ze.resetTextureUnits();let Me=z.fog,Ee=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,ye=K===null?P.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ut.workingColorSpace,Ae=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ne=L.get(q.envMap||Ee,Ae),Qe=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pt=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Re=!!J.morphAttributes.position,mt=!!J.morphAttributes.normal,tn=!!J.morphAttributes.color,Ut=Ki;q.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ut=P.toneMapping);let Nt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ln=Nt!==void 0?Nt.length:0,Ce=De.get(q),kn=w.state.lights;if(pe===!0&&(Te===!0||C!==H)){let Vt=C===H&&q.id===V;Q.setState(q,C,Vt)}let yt=!1,ar=!1;q.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==kn.state.version||X.isBatchedMesh&&Ce.batching===!1||!X.isBatchedMesh&&Ce.batching===!0||X.isBatchedMesh&&Ce.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ce.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ce.instancing===!1||!X.isInstancedMesh&&Ce.instancing===!0||X.isSkinnedMesh&&Ce.skinning===!1||!X.isSkinnedMesh&&Ce.skinning===!0||X.isInstancedMesh&&Ce.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ce.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ce.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ce.instancingMorph===!1&&X.morphTexture!==null||Ce.envMap!==Ne||q.fog===!0&&Ce.fog!==Me||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==Q.numPlanes||Ce.numIntersection!==Q.numIntersection)||Ce.vertexAlphas!==Qe||Ce.vertexTangents!==pt||Ce.morphTargets!==Re||Ce.morphNormals!==mt||Ce.morphColors!==tn||Ce.morphTargetsCount!==Ln||Ce.numLightProbeGrids!==ip(w.state.lightProbeGridArray)?yt=!0:(Ce.outputColorSpace!==ye||Ce.toneMapping!==Ut)&&(ar=!0):(yt=!0,Ce.__version=q.version);let Dn=Ce.currentProgram;(yt===!0||ar===!0)&&(Dn=ar===!0?wg(q,z,X,ye,Ut):Ka(q,z,X),I&&q.isNodeMaterial&&I.onUpdateProgram(q,Dn,Ce));let yc=!1,Ns=!1,or=!1,bt=Dn.getUniforms(),Rn=Ce.uniforms;if(fe.useProgram(Dn.program)&&(yc=!0,Ns=!0,or=!0),q.id!==V&&(V=q.id,Ns=!0),yc||H!==C){fe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),bt.setValue(k,"projectionMatrix",C.projectionMatrix),bt.setValue(k,"viewMatrix",C.matrixWorldInverse);let vn=bt.map.cameraPosition;vn!==void 0&&vn.setValue(k,Ke.setFromMatrixPosition(C.matrixWorld)),ht.logarithmicDepthBuffer&&bt.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&bt.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),H!==C&&(H=C,Ns=!0,or=!0)}if(Ce.needsLights&&(kn.state.sunShadowMap.length>0&&bt.setValue(k,"sunShadowMap",kn.state.sunShadowMap,ze),kn.state.directionalShadowMap.length>0&&bt.setValue(k,"directionalShadowMap",kn.state.directionalShadowMap,ze),kn.state.spotShadowMap.length>0&&bt.setValue(k,"spotShadowMap",kn.state.spotShadowMap,ze),kn.state.pointShadowMap.length>0&&bt.setValue(k,"pointShadowMap",kn.state.pointShadowMap,ze)),X.isSkinnedMesh){bt.setOptional(k,X,"bindMatrix"),bt.setOptional(k,X,"bindMatrixInverse");let Vt=X.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),bt.setValue(k,"boneTexture",Vt.boneTexture,ze))}X.isBatchedMesh&&(bt.setOptional(k,X,"batchingTexture"),bt.setValue(k,"batchingTexture",X._matricesTexture,ze),bt.setOptional(k,X,"batchingIdTexture"),bt.setValue(k,"batchingIdTexture",X._indirectTexture,ze),bt.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&bt.setValue(k,"batchingColorTexture",X._colorsTexture,ze));let wi=J.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&te.update(X,J,Dn),(Ns||Ce.receiveShadow!==X.receiveShadow)&&(Ce.receiveShadow=X.receiveShadow,bt.setValue(k,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(Rn.envMapIntensity.value=z.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=H1()),Ns){if(bt.setValue(k,"toneMappingExposure",P.toneMappingExposure),Ce.needsLights&&Tg(Rn,or),Me&&q.fog===!0&&ue.refreshFogUniforms(Rn,Me),ue.refreshMaterialUniforms(Rn,q,le,Pe,w.state.transmissionRenderTarget[C.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let Vt=y,vn=0;for(let as of w.state.lightProbeGridArray)as.texture!==null&&(Vt.textures[vn]=as.texture,Vt.min[vn]=as.boundingBox.min,Vt.max[vn]=as.boundingBox.max,Vt.resolution[vn]=as.resolution,vn++);for(let as in Vt)Vt[as].length=vn;Rn.probesSH.value=Vt.textures,Rn.probesMin.value=Vt.min,Rn.probesMax.value=Vt.max,Rn.probesResolution.value=Vt.resolution}La.upload(k,sp(Ce),Rn,ze)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(La.upload(k,sp(Ce),Rn,ze),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&bt.setValue(k,"center",X.center),bt.setValue(k,"modelViewMatrix",X.modelViewMatrix),bt.setValue(k,"normalMatrix",X.normalMatrix),bt.setValue(k,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let Vt=q.uniformsGroups;for(let vn=0,as=Vt.length;vn<as;vn++){let op=Vt[vn];ke.update(op,Dn),ke.bind(op,Dn)}}return Dn}function Tg(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.sunLights.needsUpdate=z,C.sunLightShadows.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function Eg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(C,z,J){let q=De.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),De.get(C.texture).__webglTexture=z,De.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let J=De.get(C);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,J=0){K=C,O=z,B=J;let q=null,X=!1,Me=!1;if(C){let ye=De.get(C);if(ye.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(k.FRAMEBUFFER,ye.__webglFramebuffer),j.copy(C.viewport),$.copy(C.scissor),ie=C.scissorTest,fe.viewport(j),fe.scissor($),fe.setScissorTest(ie),V=-1;return}else if(ye.__webglFramebuffer===void 0)ze.setupRenderTarget(C);else if(ye.__hasExternalTextures)ze.rebindTextures(C,De.get(C.texture).__webglTexture,De.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Qe=C.depthTexture;if(ye.__boundDepthTexture!==Qe){if(Qe!==null&&De.has(Qe)&&(C.width!==Qe.image.width||C.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(C)}}let Ae=C.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Me=!0);let Ne=De.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ne[z])?q=Ne[z][J]:q=Ne[z],X=!0):C.samples>0&&ze.useMultisampledRTT(C)===!1?q=De.get(C).__webglMultisampledFramebuffer:Array.isArray(Ne)?q=Ne[J]:q=Ne,j.copy(C.viewport),$.copy(C.scissor),ie=C.scissorTest}else j.copy(Be).multiplyScalar(le).floor(),$.copy($e).multiplyScalar(le).floor(),ie=nt;if(J!==0&&(q=D),fe.bindFramebuffer(k.FRAMEBUFFER,q)&&fe.drawBuffers(C,q),fe.viewport(j),fe.scissor($),fe.setScissorTest(ie),X){let ye=De.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,ye.__webglTexture,J)}else if(Me){let ye=z;for(let Ae=0;Ae<C.textures.length;Ae++){let Ne=De.get(C.textures[Ae]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ae,Ne.__webglTexture,J,ye)}}else if(C!==null&&J!==0){let ye=De.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ye.__webglTexture,J)}V=-1};function ap(C){let z=De.get(C);return(z.__readFormat!==C.format||z.__readType!==C.type)&&(z.__readFormat=C.format,z.__readType=C.type,z.__formatReadable=ht.textureFormatReadable(C.format),z.__typeReadable=ht.textureTypeReadable(C.type)),z}this.readRenderTargetPixels=function(C,z,J,q,X,Me,Ee,ye=0){if(!(C&&C.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=De.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ae=Ae[Ee],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){fe.bindFramebuffer(k.FRAMEBUFFER,Ae);try{let Ne=C.textures[ye],Qe=Ne.format,pt=Ne.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ye);let Re=ap(Ne);if(Re.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-q&&J>=0&&J<=C.height-X&&k.readPixels(z,J,q,X,de.convert(Qe),de.convert(pt),Me)}finally{let Ne=K!==null?De.get(K).__webglFramebuffer:null;fe.bindFramebuffer(k.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(C,z,J,q,X,Me,Ee,ye=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=De.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ae=Ae[Ee],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(z>=0&&z<=C.width-q&&J>=0&&J<=C.height-X){fe.bindFramebuffer(k.FRAMEBUFFER,Ae);let Ne=C.textures[ye],Qe=Ne.format,pt=Ne.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ye);let Re=ap(Ne);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,mt),k.bufferData(k.PIXEL_PACK_BUFFER,Me.byteLength,k.STREAM_READ),k.readPixels(z,J,q,X,de.convert(Qe),de.convert(pt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let tn=K!==null?De.get(K).__webglFramebuffer:null;fe.bindFramebuffer(k.FRAMEBUFFER,tn);let Ut=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Om(k,Ut,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,mt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Me),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(mt),k.deleteSync(Ut),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,J=0){let q=Math.pow(2,-J),X=Math.floor(C.image.width*q),Me=Math.floor(C.image.height*q),Ee=z!==null?z.x:0,ye=z!==null?z.y:0;ze.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,Ee,ye,X,Me),fe.unbindTexture()},this.copyTextureToTexture=function(C,z,J=null,q=null,X=0,Me=0){let Ee,ye,Ae,Ne,Qe,pt,Re,mt,tn,Ut=C.isCompressedTexture?C.mipmaps[Me]:C.image;if(J!==null)Ee=J.max.x-J.min.x,ye=J.max.y-J.min.y,Ae=J.isBox3?J.max.z-J.min.z:1,Ne=J.min.x,Qe=J.min.y,pt=J.isBox3?J.min.z:0;else{let bt=Math.pow(2,-X);Ee=Math.floor(Ut.width*bt),ye=Math.floor(Ut.height*bt),C.isDataArrayTexture?Ae=Ut.depth:C.isData3DTexture?Ae=Math.floor(Ut.depth*bt):Ae=1,Ne=0,Qe=0,pt=0}q!==null?(Re=q.x,mt=q.y,tn=q.z):(Re=0,mt=0,tn=0);let Nt=de.convert(z.format),Ln=de.convert(z.type),Ce;z.isData3DTexture?(ze.setTexture3D(z,0),Ce=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ze.setTexture2DArray(z,0),Ce=k.TEXTURE_2D_ARRAY):(ze.setTexture2D(z,0),Ce=k.TEXTURE_2D),fe.activeTexture(k.TEXTURE0),fe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),fe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),fe.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let kn=fe.getParameter(k.UNPACK_ROW_LENGTH),yt=fe.getParameter(k.UNPACK_IMAGE_HEIGHT),ar=fe.getParameter(k.UNPACK_SKIP_PIXELS),Dn=fe.getParameter(k.UNPACK_SKIP_ROWS),yc=fe.getParameter(k.UNPACK_SKIP_IMAGES);fe.pixelStorei(k.UNPACK_ROW_LENGTH,Ut.width),fe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ut.height),fe.pixelStorei(k.UNPACK_SKIP_PIXELS,Ne),fe.pixelStorei(k.UNPACK_SKIP_ROWS,Qe),fe.pixelStorei(k.UNPACK_SKIP_IMAGES,pt);let Ns=C.isDataArrayTexture||C.isData3DTexture,or=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let bt=De.get(C),Rn=De.get(z),wi=De.get(bt.__renderTarget),Vt=De.get(Rn.__renderTarget);fe.bindFramebuffer(k.READ_FRAMEBUFFER,wi.__webglFramebuffer),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let vn=0;vn<Ae;vn++)Ns&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,De.get(C).__webglTexture,X,pt+vn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,De.get(z).__webglTexture,Me,tn+vn)),k.blitFramebuffer(Ne,Qe,Ne+Ee,Qe+ye,Re,mt,Re+Ee,mt+ye,k.DEPTH_BUFFER_BIT,k.NEAREST);fe.bindFramebuffer(k.READ_FRAMEBUFFER,null),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||De.has(C)){let bt=De.get(C),Rn=De.get(z);fe.bindFramebuffer(k.READ_FRAMEBUFFER,E),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,N);for(let wi=0;wi<Ae;wi++)Ns?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,bt.__webglTexture,X,pt+wi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,bt.__webglTexture,X),or?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rn.__webglTexture,Me,tn+wi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Rn.__webglTexture,Me),X!==0?k.blitFramebuffer(Ne,Qe,Ne+Ee,Qe+ye,Re,mt,Re+Ee,mt+ye,k.COLOR_BUFFER_BIT,k.NEAREST):or?k.copyTexSubImage3D(Ce,Me,Re,mt,tn+wi,Ne,Qe,Ee,ye):k.copyTexSubImage2D(Ce,Me,Re,mt,Ne,Qe,Ee,ye);fe.bindFramebuffer(k.READ_FRAMEBUFFER,null),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else or?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(Ce,Me,Re,mt,tn,Ee,ye,Ae,Nt,Ln,Ut.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Ce,Me,Re,mt,tn,Ee,ye,Ae,Nt,Ut.data):k.texSubImage3D(Ce,Me,Re,mt,tn,Ee,ye,Ae,Nt,Ln,Ut):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Me,Re,mt,Ee,ye,Nt,Ln,Ut.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Me,Re,mt,Ut.width,Ut.height,Nt,Ut.data):k.texSubImage2D(k.TEXTURE_2D,Me,Re,mt,Ee,ye,Nt,Ln,Ut);fe.pixelStorei(k.UNPACK_ROW_LENGTH,kn),fe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,yt),fe.pixelStorei(k.UNPACK_SKIP_PIXELS,ar),fe.pixelStorei(k.UNPACK_SKIP_ROWS,Dn),fe.pixelStorei(k.UNPACK_SKIP_IMAGES,yc),Me===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(Ce),fe.unbindTexture()},this.initRenderTarget=function(C){De.get(C).__webglFramebuffer===void 0&&ze.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ze.setTextureCube(C,0):C.isData3DTexture?ze.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ze.setTexture2DArray(C,0):ze.setTexture2D(C,0),fe.unbindTexture()},this.resetState=function(){O=0,B=0,K=null,fe.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Lr=s=>{let e=s>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}};function Rd(s,e,t){let n=new Float32Array(s*s),i=Lr(e);for(let[r,a]of t){let o=Float32Array.from({length:r*r},()=>i()*2-1),l=r/s;for(let c=0;c<s;c++)for(let h=0;h<s;h++){let u=h*l,d=c*l,f=u|0,p=d|0,b=u-f,g=d-p;b=b*b*(3-2*b),g=g*g*(3-2*g);let m=(f+1)%r,x=(p+1)%r;n[c*s+h]+=a*((o[p*r+f]*(1-b)+o[p*r+m]*b)*(1-g)+(o[x*r+f]*(1-b)+o[x*r+m]*b)*g)}}return n}function Ir(s,e,t){let n=document.createElement("canvas");n.width=n.height=s;let i=n.getContext("2d"),r=i.createImageData(s,s);e(r.data),i.putImageData(r,0,0);let a=new ri(n);return a.wrapS=a.wrapT=Ri,a.colorSpace=t?Ot:Ii,a.anisotropy=8,a}var Jo=(s,e,t)=>n=>{for(let i=0;i<s.length;i++){let r=Math.max(0,Math.min(255,255*(e+t*s[i])));n[4*i]=n[4*i+1]=n[4*i+2]=r,n[4*i+3]=255}},A0=(s,e,t)=>n=>{for(let i=0;i<e;i++)for(let r=0;r<e;r++){let a=i*e+r,o=(s[i*e+(r+1)%e]-s[i*e+(r+e-1)%e])*t,l=(s[(i+1)%e*e+r]-s[(i+e-1)%e*e+r])*t,c=Math.hypot(o,l,1);n[4*a]=127.5-127.5*o/c,n[4*a+1]=127.5+127.5*l/c,n[4*a+2]=127.5+127.5/c,n[4*a+3]=255}};function js(s,e,t){return s.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <project_vertex>",`#include <project_vertex>
vWp = (modelMatrix * vec4(transformed, 1.)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
{float n = vn(vWp.xz*${t.toFixed(3)})*.6+vn(vWp.xz*${(t*3.7).toFixed(3)}+7.)*.4; diffuseColor.rgb *= 1. + (n-.5)*${e.toFixed(3)};}`)},s.customProgramCacheKey=()=>`macro${e}${t}`,s}var Cd;function ft(){if(Cd)return Cd;let s=256,e=Lr(5),t=Rd(s,1,[[256,.55],[128,.45],[32,.2]]),n=Rd(s,2,[[256,.5],[64,.3],[16,.35]]),i=Rd(s,3,[[128,.4],[32,.4],[8,.4]]),r=(l,c)=>(l.repeat.set(1/c,1/c),l),a=l=>new at(l),o={asphalt:js(a({color:7632506,roughness:.93,map:r(Ir(s,Jo(t,.86,.24),!0),1.6),normalMap:r(Ir(s,A0(t,s,1.6)),1.6)}),.3,.11),grass:js(a({color:10857874,roughness:1,map:r(Ir(s,Jo(n,.86,.3),!0),3),normalMap:r(Ir(s,A0(n,s,2.6)),3)}),.34,.09),pavement:js(a({color:13026235,roughness:.95,map:r(Ir(s,l=>{Jo(i,.92,.1)(l);for(let c=0;c<s;c++)for(let h=0;h<s;h++)if(h%64<1||c%64<1){let u=4*(c*s+h);l[u]*=.9,l[u+1]*=.9,l[u+2]*=.9}},!0),2.4)}),.12,.13),kerb:a({color:14276302,roughness:.9}),base:a({color:9275777,roughness:1,map:r(Ir(s,Jo(t,.8,.5),!0),2)}),soil:a({color:10720126,roughness:1,map:r(Ir(s,Jo(i,.84,.3),!0),4)}),wall:js(a({color:15328473,roughness:.96}),.09,.2),wall2:js(a({color:14734790,roughness:.96}),.09,.2),wall3:js(a({color:14273465,roughness:.96}),.09,.2),trim:a({color:15986921,roughness:.9}),shutter:a({color:12041654,roughness:.8}),pane:a({color:4936536,roughness:.18,metalness:.1}),roof:a({color:12619380,roughness:.95}),leaf:js(a({color:9741180,roughness:.95,side:rn}),.5,1.6),bark:a({color:10919053,roughness:1}),paint:a({color:16185074,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),paintYellow:a({color:15906565,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),paintGreen:a({color:3112279,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),steel:a({color:11843770,roughness:.42,metalness:.75}),dark:a({color:2500907,roughness:.7}),rubber:a({color:1776926,roughness:.9}),glass:new Mn({color:1778214,roughness:.06,metalness:0,transparent:!0,opacity:.72,envMapIntensity:1.3})};{let l=document.createElement("canvas");l.width=64,l.height=64;let c=l.getContext("2d"),h=c.createImageData(64,64);for(let d=0;d<64;d++)for(let f=0;f<64;f++){let p=Math.cos(f/64*2*Math.PI),b=d<5?.8:1,g=Math.hypot(p*.8,1),m=4*(d*64+f);h.data[m]=127.5+127.5*p*.8/g*b,h.data[m+1]=127.5+(d<6?70:0),h.data[m+2]=127.5+127.5/g,h.data[m+3]=255}c.putImageData(h,0,0);let u=new ri(l);u.wrapS=u.wrapT=Ri,u.anisotropy=8,u.repeat.set(1/.28,1/.42),o.roof.normalMap=u,o.roof=js(o.roof,.26,.35)}return Cd=o}var Pd;function W1(){if(Pd)return Pd;let s=128,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=t.createImageData(s,s),i=.2,r=a=>{let o=Math.abs(a-.5)*2,l=Math.min(1,Math.max(0,(1-o)/(2*i)));return l*l*(3-2*l)};for(let a=0;a<s;a++)for(let o=0;o<s;o++)n.data[4*(a*s+o)+3]=255*r(o/(s-1))*r(a/(s-1));return t.putImageData(n,0,0),Pd=new ri(e)}var Ks=(()=>{let s;return()=>s??=new At({color:1316892,map:W1(),transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})})(),Js=s=>new Mn({color:s,roughness:.38,metalness:.05,clearcoat:1,clearcoatRoughness:.08});function T0(s,e){let t=new da;t.add(new oe(new fn(50,32,16),new mi({side:pn,uniforms:{n:{value:e?1:0}},vertexShader:"varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform float n; void main(){ float h = d.y;
      vec3 day = h>0. ? mix(vec3(1.05,1.03,.98), vec3(.52,.68,.95), pow(h,.55)) : mix(vec3(.72,.71,.68), vec3(.5,.49,.47), pow(-h,.5));
      day += vec3(1.,.93,.8)*3.*pow(max(0.,dot(d,normalize(vec3(-.45,.62,.42)))),24.);
      vec3 nt = h>0. ? mix(vec3(.055,.07,.1), vec3(.012,.018,.035), pow(h,.5)) : vec3(.012);
      gl_FragColor = vec4(mix(day, nt, n), 1.); }`})));let n=new Da(s),i=n.fromScene(t,.02).texture;return n.dispose(),i}function q1(s,e,t){let n=document.createElement("canvas");n.width=4,n.height=256;let i=n.getContext("2d"),r=i.createLinearGradient(0,0,0,128);r.addColorStop(0,s),r.addColorStop(.55,s),r.addColorStop(1,e),i.fillStyle=r,i.fillRect(0,0,4,128);let a=i.createLinearGradient(0,128,0,256);a.addColorStop(0,e),a.addColorStop(.03,t),a.addColorStop(1,t),i.fillStyle=a,i.fillRect(0,128,4,128);let o=new ri(n);return o.mapping=Ra,o.colorSpace=Ot,o}var X1={day:["#a9c3d8","#dfe8ec","#a7aca1"],dusk:["#1c2733","#7d6a62","#23282a"],night:["#0b0f16","#161c26","#0c0f10"]},vh=class{constructor(e){let t=this.renderer=new bh({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.localClippingEnabled=!0,t.toneMapping=Oo,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=wr,this.scene=new da,this.camera=new sn(26,1,1,900),this.sun=new Sr(16773596,3.1),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(4096,4096),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.03,this.sun.shadow.radius=3,this.fill=new Lo(14674423,13617338,.25),this.scene.add(this.sun,this.sun.target,this.fill),this.env=[T0(t,!1),T0(t,!0)],this.mood("day")}mood(e){let t={day:[0,.62,3.1,16773596,.25,1,.12],dusk:[0,.34,1.35,16769995,.85,.94,.3],night:[1,1.3,.16,10467048,.05,1.1,.05]}[e];this.now=e,ft().asphalt.normalScale.setScalar(e==="night"?.22:1),ft().grass.normalScale?.setScalar(e==="night"?.3:1),this.backdrop=(this.lands??={})[e]??=q1(...X1[e]),this.scene.environment=this.env[t[0]],this.scene.environmentIntensity=t[1],this.sun.intensity=t[2],this.sun.color.set(t[3]),this.fill.intensity=t[4],this.fill.color.set(e==="dusk"?9415645:14674423),this.fill.groundColor.set(e==="dusk"?5923440:13617338),this.renderer.toneMappingExposure=t[5],this.scene.traverse(n=>{for(let i of Array.isArray(n.material)?n.material:[n.material])i?.userData?.sign&&(i.emissiveIntensity=t[6])})}light(e,t,n){this.sun.position.set(e-.62*n*2,.86*n*2,t+.5*n*2),this.sun.target.position.set(e,0,t);let i=this.sun.shadow.camera;i.left=i.bottom=-n,i.right=i.top=n,i.near=1,i.far=n*5,i.updateProjectionMatrix()}size(e,t,n){this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}look(e,t){this.camera.position.copy(e),this.camera.lookAt(t)}render(e){let t=this.renderer;if(e?.mirrors){let n=t.shadowMap.autoUpdate;this.scene.background=this.backdrop,this.back??=new sn(30,1,.3,400);for(let i of e.mirrors){let r=i.userData,a=this.back;e.cabGlass(!1,r.side),i.getWorldPosition(a.position),a.fov=r.fov,a.aspect=r.w/r.h,a.updateProjectionMatrix(),a.rotation.set(0,0,0),a.up.set(0,1,0),E0.set(...r.to).applyMatrix4(e.body.matrixWorld),a.lookAt(E0),t.setRenderTarget(r.target),t.clear(),t.render(this.scene,a),t.shadowMap.autoUpdate=!1}t.setRenderTarget(null),this.scene.background=null,t.shadowMap.autoUpdate=n,e.cabGlass(!0)}t.render(this.scene,this.camera)}},E0=new F;function Fa(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new gt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=R0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][d]);let p=R0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function R0(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new xt(a,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let b=h.getComponent(d,p);o.setComponent(d+u,p,b)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function Id(s,e){if(e===nd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ia||e===Wo){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ia)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function C0(s){let e=new Map,t=new Map,n=s.clone();return P0(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function P0(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)P0(s.children[n],e.children[n],t)}var yh=class extends Xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new kd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Mh(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Mh(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new $d(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ws.extractUrlBase(e);a=ws.resolveURL(c,this.path)}else a=ws.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ya(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===F0){try{a[dt.KHR_BINARY_GLTF]=new Qd(e)}catch(u){i&&i(u);return}r=JSON.parse(a[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new of(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case dt.KHR_MATERIALS_UNLIT:a[u]=new Ud;break;case dt.KHR_DRACO_MESH_COMPRESSION:a[u]=new ef(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:a[u]=new tf;break;case dt.KHR_MESH_QUANTIZATION:a[u]=new nf;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function j1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function qt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Fd=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ue(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],zn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Sr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new No(h),c.distance=u;break;case"spot":c=new Ss(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Zi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Ud=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return At}extendParams(e,t,n){let i=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],zn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ot))}return Promise.all(i)}},Od=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},kd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(r,r)}return Promise.all(i)}},Bd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},zd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Gd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Vd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],zn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ot)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Hd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Wd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(r[0],r[1],r[2],zn),Promise.all(i)}},qd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Xd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(r[0],r[1],r[2],zn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ot)),Promise.all(i)}},jd=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Kd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Jd=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Yd=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Zd=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Mh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},$d=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==xi.TRIANGLES&&c.mode!==xi.TRIANGLE_STRIP&&c.mode!==xi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let b=new We,g=new F,m=new Cn,x=new F(1,1,1),M=new po(p.geometry,p.material,d);for(let S=0;S<d;S++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,S),l.SCALE&&x.fromBufferAttribute(l.SCALE,S),M.setMatrixAt(S,b.compose(g,m,x));let y=null;for(let S in l)if(S==="_COLOR_0"){let w=l[S];M.instanceColor=new ms(w.array,w.itemSize,w.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(y===null){let _=M.geometry;y=new gt,y.name=_.name;for(let v in _.attributes)y.setAttribute(v,_.attributes[v]);for(let v in _.morphAttributes)y.morphAttributes[v]=_.morphAttributes[v];_.index!==null&&y.setIndex(_.index),y.morphTargetsRelative=_.morphTargetsRelative;for(let v of _.groups)y.addGroup(v.start,v.count,v.materialIndex);_.boundingBox!==null&&(y.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(y.boundingSphere=_.boundingSphere.clone()),y.drawRange.start=_.drawRange.start,y.drawRange.count=_.drawRange.count,y.userData=Object.assign({},_.userData),M.geometry=y}let w=l[S];y.setAttribute(S,new ms(w.array,w.itemSize,w.normalized))}It.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},F0="glTF",Yo=12,I0={JSON:1313821514,BIN:5130562},Qd=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Yo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==F0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Yo,r=new DataView(e,Yo),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===I0.JSON){let c=new Uint8Array(e,Yo+a,o);this.content=n.decode(c)}else if(l===I0.BIN){let c=Yo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ef=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=rf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=rf[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Ua[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let b=f.attributes[p],g=l[p];g!==void 0&&(b.normalized=g)}u(f)},o,c,zn,d)})})}},tf=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},nf=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},Sh=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,b=p-c,g=-2*f+3*d,m=f-d,x=1-g,M=m-d+u;for(let y=0;y!==o;y++){let S=a[b+y+o],w=a[b+y+l]*h,_=a[p+y+o],v=a[p+y]*h;r[y]=x*S+M*w+g*_+m*v}return r}},K1=new Cn,sf=class extends Sh{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return K1.fromArray(r).normalize().toArray(r),r}},xi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ua={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},L0={9728:Yt,9729:hn,9984:Cl,9985:Ca,9986:Rr,9987:gi},D0={33071:fi,33648:ra,10497:Ri},Ld={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ys={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},J1={CUBICSPLINE:void 0,LINEAR:pr,STEP:fr},Dd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Y1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new at({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ji})),s.DefaultMaterial}function Dr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Zi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Z1(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function $1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Q1(s){let e,t=s.extensions&&s.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Nd(t.attributes):e=s.indices+":"+Nd(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Nd(s.targets[n]);return e}function Nd(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function af(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function eM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var tM=new We,of=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new j1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Io(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Fo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ya(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Dr(r,o,i),Zi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(ws.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Ld[i.type],o=Ua[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new xt(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Ld[i.type],c=Ua[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,b,g;if(f&&f!==u){let m=Math.floor(d/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,M=t.cache.get(x);M||(b=new c(o,m*f,i.count*f/h),M=new fa(b,f/h),t.cache.add(x,M)),g=new pa(M,l,d%f/h,p)}else o===null?b=new c(i.count*l):b=new c(o,d,i.count*l),g=new xt(b,l,p);if(i.sparse!==void 0){let m=Ld.SCALAR,x=Ua[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,S=new x(a[1],M,i.sparse.count*m),w=new c(a[2],y,i.sparse.count*l);o!==null&&(g=new xt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,v=S.length;_<v;_++){let R=S[_];if(g.setX(R,w[_*l]),l>=2&&g.setY(R,w[_*l+1]),l>=3&&g.setZ(R,w[_*l+2]),l>=4&&g.setW(R,w[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=L0[d.magFilter]||hn,h.minFilter=L0[d.minFilter]||gi,h.wrapS=D0[d.wrapS]||Ri,h.wrapT=D0[d.wrapT]||Ri,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Yt&&h.minFilter!==hn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let b=f;t.isImageBitmapLoader===!0&&(b=function(g){let m=new un(g);m.needsUpdate=!0,f(m)}),t.load(ws.resolveURL(d,r.path),b,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Zi(d,a),d.userData.mimeType=a.mimeType||eM(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ba,Yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ga,Yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return at}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[dt.KHR_MATERIALS_UNLIT]){let u=i[dt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ue(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],zn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ot)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=rn);let h=r.alphaMode||Dd.OPAQUE;if(h===Dd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Dd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==At&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ae(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==At&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==At){let u=r.emissiveFactor;o.emissive=new Ue().setRGB(u[0],u[1],u[2],zn)}return r.emissiveTexture!==void 0&&a!==At&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ot)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Zi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Dr(i,u,r),u})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return N0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Q1(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=N0(new gt,c,t),c.mode===xi.TRIANGLE_STRIP?d=d.then(f=>Id(f,Wo)):c.mode===xi.TRIANGLE_FAN&&(d=d.then(f=>Id(f,Ia))),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Y1(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let b=h[f],g=a[f],m,x=c[f];if(g.mode===xi.TRIANGLES||g.mode===xi.TRIANGLE_STRIP||g.mode===xi.TRIANGLE_FAN||g.mode===void 0){let M=r.isSkinnedMesh===!0,y=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=M&&y?new br(b,x):new oe(b,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===xi.LINES)m=new mo(b,x);else if(g.mode===xi.LINE_STRIP)m=new _r(b,x);else if(g.mode===xi.LINE_LOOP)m=new go(b,x);else if(g.mode===xi.POINTS)m=new bo(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&$1(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Zi(m,r),g.extensions&&Dr(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Dr(i,u[0],r),u[0];let d=new Ie;r.extensions&&Dr(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new sn(Vn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Mr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Zi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new We;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new xr(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],b=f.target,g=b.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,x=i.parameters!==void 0?i.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",x)),c.push(p),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],b=u[3],g=u[4],m=[];for(let M=0,y=d.length;M<y;M++){let S=d[M],w=f[M],_=p[M],v=b[M],R=g[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let P=n._createAnimationTracks(S,w,_,v,R);if(P)for(let A=0;A<P.length;A++)m.push(P[A])}let x=new Po(r,void 0,m);return Zi(x,i),x})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,tM)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new F().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Hs:c.length>1?h=new Ie:c.length===1?h=c[0]:h=new It,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Zi(h,r),r.extensions&&Dr(n,h,r),r.matrix!==void 0){let u=new We;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ie;n.name&&(r.name=i.createUniqueName(n.name)),Zi(r,n),n.extensions&&Dr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(C0(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Yn||d instanceof un)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Ys[r.path]===Ys.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Ys[r.path]){case Ys.weights:h=vs;break;case Ys.rotation:h=ys;break;case Ys.translation:case Ys.scale:h=qs;break;default:n.itemSize===1?h=vs:h=qs;break}let u=i.interpolation!==void 0?J1[i.interpolation]:pr,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let b=new h(l[f]+"."+Ys[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=af(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ys?sf:Sh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function nM(s,e,t){let n=e.attributes,i=new si;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),o.normalized){let h=af(Ua[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,l=new F;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let b=af(Ua[d.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Jn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function N0(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=rf[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return ut.workingColorSpace!==zn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Zi(s,e),nM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Z1(s,e.targets,t):s})}var U0=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var x=new Uint8Array(m.length),M=0;M<m.length;++M){var y=m.charCodeAt(M);x[M]=y>96?y-97:y>64?y-39:y+4}for(var S=0,M=0;M<m.length;++M)x[S++]=x[M]<60?n[x[M]]:(x[M]-60)*64+x[++M];return x.buffer.slice(0,S)}function l(m,x,M,y,S,w,_){var v=m.exports.sbrk,R=y+3&-4,P=v(R*S),A=v(w.length),I=new Uint8Array(m.exports.memory.buffer);I.set(w,A);var D=x(P,y,S,A,w.length);if(D==0&&_&&_(P,R,S),M.set(I.subarray(P,P+y*S)),v(P-v(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(m){var x={object:new Worker(m),pending:0,requests:{}};return x.object.onmessage=function(M){var y=M.data;x.pending-=y.count,x.requests[y.id][y.action](y.value),delete x.requests[y.id]},x}function p(m){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),M=new Blob([x],{type:"text/javascript"}),y=URL.createObjectURL(M),S=u.length;S<m;++S)u[S]=f(y);for(var S=m;S<u.length;++S)u[S].object.postMessage({});u.length=m,URL.revokeObjectURL(y)}function b(m,x,M,y,S){for(var w=u[0],_=1;_<u.length;++_)u[_].pending<w.pending&&(w=u[_]);return new Promise(function(v,R){var P=new Uint8Array(M),A=++d;w.pending+=m,w.requests[A]={resolve:v,reject:R},w.object.postMessage({id:A,count:m,size:x,source:P,mode:y,filter:S},[P.buffer])})}function g(m){var x=m.data;self.ready.then(function(M){if(!x.id)return self.close();try{var y=new Uint8Array(x.count*x.size);l(M,M.exports[x.mode],y,x.count,x.size,x.source,M.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:y},[y.buffer])}catch(S){self.postMessage({id:x.id,count:x.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,x,M,y,S){l(r,r.exports.meshopt_decodeVertexBuffer,m,x,M,y,r.exports[c[S]])},decodeIndexBuffer:function(m,x,M,y){l(r,r.exports.meshopt_decodeIndexBuffer,m,x,M,y)},decodeIndexSequence:function(m,x,M,y){l(r,r.exports.meshopt_decodeIndexSequence,m,x,M,y)},decodeGltfBuffer:function(m,x,M,y,S,w){l(r,r.exports[h[S]],m,x,M,y,r.exports[c[w]])},decodeGltfBufferAsync:function(m,x,M,y,S){return u.length>0?b(m,x,M,h[y],c[S]):a.then(function(){var w=new Uint8Array(m*x);return l(r,r.exports[h[y]],w,m,x,M,r.exports[c[S]]),w})}}})();var Zo=new F;function _i(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Zo.copy(e),Zo[n]=0,Zo.normalize();let c=.5*a/(a+o),h=1-Zo.angleTo(s)/l;return Math.sign(Zo[t])===1?h*c:o/(a+o)+c+c*(1-h)}var $i=class s extends Wt{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,b=new F,g=.5/a;for(let m=0,x=0;m<u.length;m+=3,x+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:b.set(1,0,0),f[x+0]=_i(b,c,"z","y",r,n),f[x+1]=1-_i(b,c,"y","z",r,t);break;case 1:b.set(-1,0,0),f[x+0]=1-_i(b,c,"z","y",r,n),f[x+1]=1-_i(b,c,"y","z",r,t);break;case 2:b.set(0,1,0),f[x+0]=1-_i(b,c,"x","z",r,e),f[x+1]=_i(b,c,"z","x",r,n);break;case 3:b.set(0,-1,0),f[x+0]=1-_i(b,c,"x","z",r,e),f[x+1]=1-_i(b,c,"z","x",r,n);break;case 4:b.set(0,0,1),f[x+0]=1-_i(b,c,"x","y",r,e),f[x+1]=1-_i(b,c,"y","x",r,t);break;case 5:b.set(0,0,-1),f[x+0]=_i(b,c,"x","y",r,e),f[x+1]=1-_i(b,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var He={me:2054083,a:15263972,b:8685965,c:3817283,red:11871020},$o=null;async function O0(s){if($o)return $o;let e=new yh;return e.setMeshoptDecoder(U0),$o=(await e.loadAsync(s)).scene,$o}var cf=16751130,es=class extends Ie{constructor({length:e,width:t,front:n,wheelbase:i,radius:r=.31,height:a=1.5}){super(),Object.assign(this,{len:e,wid:t,fo:n,wb:i,rad:r,high:a}),this.wheels=[],this.steer=[],this.blinkers={l:[],r:[]},this.brakes=[],this.s=0,this.body=new Ie,this.add(this.body);let o=new oe(new dn(t*1.34,e*1.14).rotateX(-Math.PI/2),Ks());o.position.y=.012,o.renderOrder=2,this.add(o),this.under=o}put(e,t,n=0,i=0){let r=e.at(t-this.fo,iM),a=e.at(t-this.fo-this.wb,sM),o=Math.atan2(r.x-a.x,-(r.y-a.y)),l=Math.sin(o),c=-Math.cos(o),h=this.len/2-this.fo;this.position.set(r.x-l*h,0,r.y-c*h),this.rotation.y=Math.PI-o,this.head=o,this.s=t;let u=e.heading(t-this.fo)-o,d=-(t/this.rad);for(let f of this.wheels)f.rotation.x=-d;for(let f of this.steer)f.rotation.y=-Math.atan2(Math.sin(u),Math.cos(u));return this.body.rotation.x=-Math.max(-.018,Math.min(.012,i*.0045)),this.speed=n,this.acc=i,this}pose(e,t,n,{v:i=0,a:r=0,run:a=0,steer:o=0}={}){let l=this.len/2;this.position.set(e-Math.sin(n)*l,0,t+Math.cos(n)*l),this.rotation.y=Math.PI-n,this.head=n;for(let c of this.wheels)c.rotation.x=a/this.rad;for(let c of this.steer)c.rotation.y=-o;return this.body.rotation.x=-Math.max(-.018,Math.min(.012,r*.0045)),this.speed=i,this.acc=r,this.pedal?.(a),this}signal({blink:e=null,brake:t=this.acc<-.6||this.speed<.02,t:n=0}){let i=n*1.5%1<.55;for(let r of["l","r"])for(let a of this.blinkers[r])a.visible=i&&(e===r||e==="both");for(let r of this.brakes)r.visible=!!t;this.blinking=e}top(e){return e.set(0,this.high+.2,0).applyMatrix4(this.matrixWorld)}},iM=new ae,sM=new ae,wh=(s,e,t,n,i,r,a,o)=>{let l=Math.min(s,e,t)/2,c=new bs(l,Math.max(s,e,t)-2*l,4,10);s>=e&&s>=t?c.rotateZ(Math.PI/2):t>=e&&c.rotateX(Math.PI/2);let h=new oe(c,new At({color:n,toneMapped:!1}));return h.position.set(i,r,a),h.visible=!1,o.add(h),h};function qe(s=He.a,{lamps:e=!1}={}){let t=new es({length:4.06,width:1.76,front:.8,wheelbase:2.56,radius:.312,height:1.47}),n=$o.clone(!0),i=Js(s),r=ft(),a=new at({color:15330800,roughness:.15,metalness:.2,emissive:16774102,emissiveIntensity:0}),o=new at({color:9179416,roughness:.25,emissive:16718352,emissiveIntensity:0}),l={paint:i,trim:r.dark,trim_gloss:r.dark,glass:r.glass,tire:r.rubber,rim:r.steel,interior:r.dark};n.traverse(h=>{if(!h.isMesh)return;let u=h;for(;u&&!/^(body|glass|lights_front|lights_rear|interior|underbody|wheel_..)/.test(u.name);)u=u.parent;let d=u?.name??"";h.material=d==="lights_front"?a:d==="lights_rear"?o:l[h.material.name]??r.dark,h.castShadow=d==="body"||d.startsWith("wheel")||d==="glass",h.receiveShadow=d==="body"}),t.body.add(n);for(let h of["wheel_fl","wheel_fr","wheel_rl","wheel_rr"]){let u=n.getObjectByName(h);if(!u)continue;let d=new Ie,f=new Ie;d.position.copy(u.position),u.position.set(0,0,0);let p=new Ie;p.add(u),f.add(p),d.add(f),t.add(d),t.wheels.push(p),h[6]==="f"&&t.steer.push(f)}for(let[h,u]of[["l",1],["r",-1]])t.blinkers[h].push(wh(.2,.06,.06,cf,u*.72,.665,1.885,t.body),wh(.13,.06,.06,cf,u*.76,.855,-1.905,t.body),wh(.03,.03,.13,cf,u*.955,.985,.7,t.body)),t.brakes.push(wh(.26,.06,.06,16722460,u*.5,.855,-1.985,t.body));t.mat={paint:i,lf:a,lr:o},t.lights=h=>{a.emissiveIntensity=h?h==="side"?.6:3:0,o.emissiveIntensity=h?.8:0};let c;return t.cabin=h=>{n.visible=!h,h&&!c&&(c=rM(t,i),t.body.add(c)),c&&(c.visible=h),t.mirrors=h?c.mirrors:null,t.cabGlass=h?(u,d)=>{c.visible=u,n.visible=!u&&!!d}:null},t}var lf=(s,e,t,n,i)=>{let r=new F(...s),a=new F(...e),o=new oe(new $i(t,r.distanceTo(a)+.02,n,3,Math.min(t,n)*.4),i);return o.position.lerpVectors(r,a,.5),o.quaternion.setFromUnitVectors(new F(0,1,0),a.sub(r).normalize()),o},Qi=(s,e,t,n,i,r,a,o=.03)=>{let l=new oe(new $i(s,e,t,3,o),a);return l.position.set(n,i,r),l},Ah=[.36,1.2,.02];function rM(s,e){let t=new Ie,n=new at({color:3883333,roughness:.9}),i=new at({color:5002072,roughness:.9}),r=new at({color:1513755,roughness:.6});for(let h of[1,-1])t.add(lf([h*.75,.93,1.02],[h*.6,1.42,.22],.055,.06,i),lf([h*.76,.92,-.34],[h*.62,1.42,-.42],.05,.12,i),lf([h*.74,.95,-1.42],[h*.6,1.4,-1.05],.05,.26,i)),t.add(Qi(.08,.5,2.6,h*.79,.7,-.3,n),Qi(.42,.62,.12,h*.36,.74,-.36,r,.05),Qi(.24,.16,.09,h*.36,1.13,-.4,r,.04));t.add(Qi(1.3,.05,1.5,0,1.45,-.42,i),Qi(1.5,.12,.62,0,.87,.74,n,.05),Qi(1.4,.4,.1,0,.66,.5,n,.04),Qi(.4,.1,.2,.36,.93,.62,r,.05),Qi(1.4,.06,.4,0,.92,-1.5,n),Qi(1.46,.12,.56,0,.845,1.2,r));let a=new oe(new dn(1.56,.95,24,12).rotateX(-Math.PI/2),e),o=a.geometry.attributes.position;for(let h=0;h<o.count;h++){let u=o.getX(h)/.78,d=(o.getZ(h)+.475)/.95;o.setY(h,.93-.1*d*d-.07*u**4+(Math.abs(u)<.55?.012:0))}a.geometry.computeVertexNormals(),a.position.z=1.48,t.add(a);let l=new Ie;l.add(new oe(new Wi(.18,.014,10,48),r));for(let h of[.15,Math.PI-.15,-Math.PI/2]){let u=new oe(new Wt(.17,.028,.012),r);u.position.set(Math.cos(h)*.09,Math.sin(h)*.09,0),u.rotation.z=h,l.add(u)}l.add(new oe(new Mt(.052,.052,.03,20).rotateX(Math.PI/2),r)),l.position.set(.36,.87,.46),l.rotation.x=.36,t.add(l),s.hand=l,t.mirrors=[];let c=(h,u,d,f,p,b,g,m,x)=>{let M=new Gn(Math.round(p*2400),Math.round(b*2400),{samples:4}),y=new oe(new dn(p,b),new At({map:M.texture,side:pn}));y.position.set(u,d,f),y.rotation.y=g,y.userData={side:h,target:M,w:p,h:b,to:m,fov:x},t.add(y),t.mirrors.push(y);let S=Qi(p+.02,b+.02,.03,u+Math.sin(g)*.019,d,f+Math.cos(g)*.019,h?e:r,.012);S.rotation.y=g,t.add(S)};return c(0,.02,1.345,.5,.24,.062,-.36,[0,1.05,-12],11),c(1,.93,1,.74,.18,.115,-.42,[3.4,.75,-14],15),c(-1,-.93,1,.74,.18,.115,.62,[-3.4,.75,-14],15),t}var Sn={red:"#c4122f",blue:"#0b4ea2",yellow:"#ffcc00",green:"#00694e",black:"#111",white:"#fff",brown:"#6d3f22"},kt=(s,e,t)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${e}">${t}</svg>`,ts='font-family="Barlow Semi Condensed,Barlow,Arial Narrow,Arial,sans-serif" font-weight="600" text-anchor="middle"',Th=(s,e="")=>s?`<path d="M50 3.500a5 5 0 0 1 4.330 2.500L97.500 81a5 5 0 0 1-4.330 7.500H6.830A5 5 0 0 1 2.500 81L45.670 6A5 5 0 0 1 50 3.500z" fill="#fff"/><path d="M50 5a3.600 3.600 0 0 1 3.100 1.800L96 81.500a3.600 3.600 0 0 1-3.100 5.400H7.100A3.600 3.600 0 0 1 4 81.500L46.900 6.800A3.600 3.600 0 0 1 50 5z" fill="${Sn.red}"/><path d="M50 20.500 84.200 79.700H15.800z" fill="#fff" stroke="#fff" stroke-width="1.500" stroke-linejoin="round"/>${e}`:`<path d="M50 88.500a5 5 0 0 1-4.330-2.500L2.500 11a5 5 0 0 1 4.330-7.500h86.340A5 5 0 0 1 97.500 11L54.330 86A5 5 0 0 1 50 88.500z" fill="#fff"/><path d="M50 87a3.600 3.600 0 0 1-3.100-1.800L4 10.500a3.600 3.600 0 0 1 3.100-5.400h85.800a3.600 3.600 0 0 1 3.100 5.400L53.100 85.200A3.600 3.600 0 0 1 50 87z" fill="${Sn.red}"/><path d="M50 71.500 15.800 12.300h68.400z" fill="#fff" stroke="#fff" stroke-width="1.500" stroke-linejoin="round"/>${e}`,k0=s=>`<circle cx="50" cy="50" r="49" fill="#fff"/><circle cx="50" cy="50" r="47.500" fill="${Sn.red}"/><circle cx="50" cy="50" r="35" fill="#fff"/>${s}`;var Eh=(s,e=42,t=65,n="#111")=>`<text x="50" y="${t}" font-size="${e}" ${ts} fill="${n}" letter-spacing="-1">${s}</text>`,aM={AB1:()=>kt(100,92,Th(!0,'<path d="M37 37.500 64 71M63 37.500 36 71" stroke="#111" stroke-width="7.500" stroke-linecap="butt"/>')),AB2:()=>kt(100,92,Th(!0,'<path d="M50 28 58.500 40H54v11h13.500v5H54v18h-8V56H32.500v-5H46V40h-4.500z" fill="#111"/>')),AB3a:()=>kt(100,92,Th(!1)),AB4:()=>kt(100,100,`<path d="M30.200 1.500h39.600l28.700 28.700v39.600L69.800 98.500H30.200L1.500 69.800V30.200z" fill="#fff"/><path d="M31.300 4.200h37.400l27.100 27.100v37.400L68.700 95.800H31.300L4.200 68.700V31.300z" fill="${Sn.red}"/><text x="50" y="62.500" font-size="35" ${ts} fill="#fff" letter-spacing="0">STOP</text>`),AB6:()=>kt(100,100,'<path d="M50 2.500 97.500 50 50 97.500 2.500 50z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M50 21 79 50 50 79 21 50z" fill="#ffcc00" stroke="#ffcc00" stroke-width="3" stroke-linejoin="round"/><path d="M50 2.500 97.500 50 50 97.500 2.500 50z" fill="none" stroke="#111" stroke-width="1.200" stroke-linejoin="round"/>'),AB7:()=>kt(100,100,'<path d="M50 2.500 97.500 50 50 97.500 2.500 50z" fill="#fff" stroke="#111" stroke-width="1.200" stroke-linejoin="round"/><path d="M50 21 79 50 50 79 21 50z" fill="#ffcc00" stroke="#ffcc00" stroke-width="3" stroke-linejoin="round"/><path d="M24.500 71 71 24.500M29 75.500 75.500 29" stroke="#111" stroke-width="5"/>'),AB25:()=>kt(100,92,Th(!0,`<g fill="none" stroke="#111" stroke-width="5.500">${[0,120,240].map(s=>`<path d="M50 44.500a13.500 13.500 0 0 1 11.700 6.750" transform="rotate(${s} 50 58)"/>`).join("")}</g>${[0,120,240].map(s=>`<path d="M66.500 47.500 64.500 59.500 55 52.500z" fill="#111" transform="rotate(${s} 50 58)"/>`).join("")}`)),B1:()=>kt(100,100,`<circle cx="50" cy="50" r="49" fill="#fff"/><circle cx="50" cy="50" r="47.500" fill="${Sn.red}"/><rect x="16" y="40" width="68" height="20" fill="#fff"/>`),B6a1:()=>kt(100,100,`<circle cx="50" cy="50" r="49" fill="#fff"/><circle cx="50" cy="50" r="47.500" fill="${Sn.red}"/><circle cx="50" cy="50" r="38" fill="${Sn.blue}"/><path d="M23.500 23.500l53 53" stroke="${Sn.red}" stroke-width="9.500"/>`),B6d:()=>kt(100,100,`<circle cx="50" cy="50" r="49" fill="#fff"/><circle cx="50" cy="50" r="47.500" fill="${Sn.red}"/><circle cx="50" cy="50" r="38" fill="${Sn.blue}"/><path d="M23.500 23.500l53 53M76.500 23.500l-53 53" stroke="${Sn.red}" stroke-width="9.500"/>`),B14:s=>kt(100,100,k0(Eh(s,String(s).length>2?36:44,String(s).length>2?63:65.5))),B33:s=>kt(100,100,`<circle cx="50" cy="50" r="49" fill="#fff"/><circle cx="50" cy="50" r="48" fill="none" stroke="#111" stroke-width="1.200"/>${Eh(s,44,65.5,"#8a8d8f")}<path d="M22 71 71 22M25.500 74.500 74.500 25.500M29 78 78 29" stroke="#111" stroke-width="2.400"/>`),B31:()=>kt(100,100,'<circle cx="50" cy="50" r="49" fill="#fff"/><circle cx="50" cy="50" r="48" fill="none" stroke="#111" stroke-width="1.200"/><path d="M16.500 73 73 16.500M20 76.500 76.500 20M23.500 80 80 23.500M27 83.500 83.500 27" stroke="#111" stroke-width="2.400"/>'),B30:()=>kt(100,122,`<rect x="1" y="1" width="98" height="120" rx="5" fill="#fff" stroke="#111" stroke-width="1"/><g transform="translate(13 9) scale(.74)">${k0(Eh(30,44,65.5))}</g><text x="50" y="108" font-size="22" ${ts} fill="#111">ZONE</text>`),B51:()=>kt(100,122,`<rect x="1" y="1" width="98" height="120" rx="5" fill="#fff" stroke="#111" stroke-width="1"/><g transform="translate(13 9) scale(.74)" opacity=".55"><circle cx="50" cy="50" r="47.500" fill="#777"/><circle cx="50" cy="50" r="35" fill="#fff"/>${Eh(30,44,65.5,"#777")}</g><text x="50" y="108" font-size="22" ${ts} fill="#777">ZONE</text><path d="M8 116 92 6" stroke="#111" stroke-width="5"/>`),EB10:s=>kt(200,60,`<rect x="1" y="1" width="198" height="58" rx="5" fill="#fff"/><rect x="3.500" y="3.500" width="193" height="53" rx="3.500" fill="none" stroke="${Sn.red}" stroke-width="5"/><text x="100" y="40" font-size="28" ${ts} fill="#111" letter-spacing=".5">${s}</text>`),EB20:s=>kt(200,60,`<rect x="1" y="1" width="198" height="58" rx="5" fill="#fff" stroke="#111" stroke-width="1"/><text x="100" y="40" font-size="28" ${ts} fill="#111" letter-spacing=".5">${s}</text><path d="M6 56 194 4" stroke="${Sn.red}" stroke-width="5"/>`),C207:()=>kt(100,100,`<rect x="1" y="1" width="98" height="98" rx="7" fill="#fff"/><rect x="3.500" y="3.500" width="93" height="93" rx="5" fill="${Sn.blue}"/><path d="M41 14h5.500L43 86H24zM53.500 14H59l17 72H57z" fill="#fff"/><rect x="18" y="33" width="64" height="8" fill="#fff"/><path d="M50 14v72" stroke="${Sn.blue}" stroke-width="2" stroke-dasharray="9 7"/>`),C20a:()=>kt(100,100,`<rect x="1" y="1" width="98" height="98" rx="7" fill="#fff"/><rect x="4" y="4" width="92" height="92" rx="4" fill="${Sn.blue}"/><path d="M50 12 92 84H8z" fill="#fff"/><g fill="#111"><path d="M22.500 65.500 15 81h7.700l6-15.500zM35 65.500 31 81h8l2-15.500zM47 65.500 46 81h8l-1-15.500zM59 65.500 61 81h8l-4-15.500zM71.300 65.500 77.300 81H85l-7.500-15.500z"/><path d="M50 37 45 40.500 38 49M52 37.500 59 43 61 51M51 38l.500 12M51.500 50 44 59 37 74M51.500 50 56 61 65.500 73.500" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 37 45 40.500 38 49M52 37.500 59 43 61 51M44 59 37 74M56 61 65.500 73.500" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M48 36h5.500l1.200 14L58 61l-3.500 1-4-9-5 7-3.500-2 6.500-9.500z" stroke="#111" stroke-width="1.500" stroke-linejoin="round"/><circle cx="50.500" cy="31" r="4"/></g>`),CE2a:()=>kt(100,100,`<rect x="1" y="1" width="98" height="98" rx="7" fill="#fff"/><rect x="6" y="6" width="88" height="88" fill="${Sn.blue}"/><rect x="15" y="15" width="70" height="70" fill="#fff"/><path d="M25 32.500c.500-4 5-10 9-11 4-.500 8 .500 12 2.500 10 5 22 14 28 27 3 6 4.500 12 3.500 17-1.500 5-9 9-13.500 7L57 62l6.500-6.500c-4-7-11-13-17.500-17.500L41 44z" fill="#111"/><text x="37" y="81" font-size="19" ${ts} fill="#111">SOS</text>`),Dp1:s=>{let[e,t]=s.split("/"),n=e==="l";return kt(300,60,`<rect width="300" height="60" fill="#fff"/><path d="${n?"M0 0h72v60H0z":"M228 0h72v60h-72z"}" fill="#111"/><path d="${n?"M16 30 44 9v14h14v14H44v14z":"M284 30 256 9v14h-14v14h14v14z"}" fill="#fff"/><g transform="translate(${t?n?80:158:n?150:88} 1) scale(.62)"><path d="M25 32.500c.500-4 5-10 9-11 4-.500 8 .500 12 2.500 10 5 22 14 28 27 3 6 4.500 12 3.500 17-1.500 5-9 9-13.500 7L57 62l6.500-6.500c-4-7-11-13-17.500-17.500L41 44z" fill="#111"/></g>${t?`<text x="${n?212:88}" y="45" font-size="44" ${ts} fill="#111">${t} m</text>`:""}`)},C6:()=>kt(100,100,`<rect x="1" y="1" width="98" height="98" rx="7" fill="#fff"/><rect x="3.500" y="3.500" width="93" height="93" rx="5" fill="${Sn.blue}"/><rect x="21" y="20" width="58" height="60" rx="4" fill="#fff"/><path d="M30 28h40a5 5 0 0 1 5 5v31H25V33a5 5 0 0 1 5-5z" fill="#111"/><rect x="29" y="34" width="42" height="16" rx="1.500" fill="#fff"/><path d="M29 64h9v8h-9zM62 64h9v8h-9z" fill="#111"/><circle cx="33" cy="57.500" r="2.800" fill="#fff"/><circle cx="67" cy="57.500" r="2.800" fill="#fff"/>`),GARAGE:()=>kt(200,80,`<rect x="1" y="1" width="198" height="78" rx="5" fill="#fff" stroke="#111" stroke-width="1.500"/><text x="100" y="35" font-size="21" ${ts} fill="#c4122f">SORTIE</text><text x="100" y="62" font-size="21" ${ts} fill="#c4122f">DE GARAGE</text>`),feuR:()=>hf("r"),feuO:()=>hf("o"),feuV:()=>hf("v"),ambulance:()=>kt(100,100,'<circle cx="50" cy="50" r="47" fill="#0b4ea2"/><path d="M50 18v64M22.300 34l55.400 32M22.300 66l55.400-32" stroke="#fff" stroke-width="13"/>')};function hf(s){let e=(t,n,i)=>`<circle cx="50" cy="${n}" r="17" fill="${s===t?i:"#33383b"}"/>`;return kt(100,150,`<rect x="24" y="4" width="52" height="142" rx="12" fill="#15181a"/>${e("r",29,"#ff3b30")}${e("o",75,"#ffb300")}${e("v",121,"#19c37d")}`)}var B0={AB1:"up",AB2:"up",AB25:"up",AB3a:"down",AB4:"oct",AB6:"dia",AB7:"dia",B1:"round",B14:"round",B31:"round",B33:"round",B6a1:"round",B6d:"round",B30:"rect",B51:"rect",EB10:"wide",EB20:"wide",C207:"square",C6:"square",GARAGE:"wide",C20a:"square",CE2a:"square",Dp1:"wide"},Qo=s=>{let[e,t]=s.split(":");return aM[e](t)};var Rh=new Map;function oM(s){if(Rh.has(s))return Rh.get(s);let e=Qo(s),[,t,n]=e.match(/viewBox="0 0 (\d+) (\d+)"/).map(Number),i=512/Math.max(t,n),r=document.createElement("canvas");r.width=Math.round(t*i),r.height=Math.round(n*i);let a=new ri(r);a.colorSpace=Ot,a.anisotropy=8,a.userData={ratio:n/t};let o=new Image;return a.userData.ready=new Promise(l=>{o.onload=()=>{r.getContext("2d").drawImage(o,0,0,r.width,r.height),a.needsUpdate=!0,l()},o.onerror=l}),o.src="data:image/svg+xml;utf8,"+encodeURIComponent(e.replace("<svg ",`<svg width="${r.width}" height="${r.height}" `)),Rh.set(s,a),a}var uf=()=>Promise.all([...Rh.values()].map(s=>s.userData.ready)),ec=(s,e,t)=>{let n=new oi;return s.forEach(([i,r],a)=>a?n.lineTo((i-.5)*e,(.5-r)*t):n.moveTo((i-.5)*e,(.5-r)*t)),n.closePath(),n};function cM(s,e,t){if(s==="up")return ec([[.5,.03],[.985,.94],[.94,.965],[.06,.965],[.015,.94]],e,t);if(s==="down")return ec([[.5,.97],[.985,.06],[.94,.035],[.06,.035],[.015,.06]],e,t);if(s==="oct")return ec([[.3,.015],[.7,.015],[.985,.3],[.985,.7],[.7,.985],[.3,.985],[.015,.7],[.015,.3]],e,t);if(s==="dia")return ec([[.5,.01],[.99,.5],[.5,.99],[.01,.5]],e,t);if(s==="round"){let n=new oi;return n.absarc(0,0,e/2*.985,0,Math.PI*2),n}return ec([[0,0],[1,0],[1,1],[0,1]],e,t)}var lM={up:1,down:1,oct:.8,dia:.9,round:.85,rect:.7,wide:1.6,square:.7};function Nr(s,e=1){let t=B0[s.split(":")[0]]??"square",n=oM(s),i=lM[t]*e,r=i*n.userData.ratio,a=new Ie,o=new xs(cM(t,i,r),{depth:.03,bevelEnabled:!1,curveSegments:40}),l=o.attributes.position,c=o.attributes.uv;for(let b=0;b<l.count;b++)c.setXY(b,l.getX(b)/i+.5,l.getY(b)/r+.5);let h=o.groups[0].count,u=o.groups[1];o.clearGroups(),o.addGroup(0,h/2,1),o.addGroup(h/2,h/2,0),o.addGroup(u.start,u.count,1);let d=new at({map:n,roughness:.55,emissiveMap:n,emissive:new Ue(16777215),emissiveIntensity:.12});d.userData.sign=!0;let f=ft().steel,p=new oe(o,[d,f]);return p.castShadow=!0,a.add(p),a.userData={w:i,h:r,face:d},a}function Bt(s,{x:e,z:t,rot:n=0,clear:i=2.3,size:r=1}){let a=new Ie,o=i,l=[];for(let u of[...s].reverse()){let d=Nr(u,r);d.position.set(0,o+d.userData.h/2,.06),o+=d.userData.h+.05,a.add(d),l.unshift(d)}let c=o+.02,h=new oe(new Mt(.045,.045,c,12),ft().steel);return h.position.y=c/2,h.castShadow=!0,a.add(h),a.position.set(e,0,t),a.rotation.y=n,a.userData={plates:l,top:c},a}function Di(s,e=oi){let t=s.map(([r,a])=>new ae(r,-a)),n=t.length,i=new e;for(let r=0;r<n;r++){let a=s[r][2]??0,o=t[r],l=t[(r+n-1)%n].clone().sub(o),c=t[(r+1)%n].clone().sub(o);if(!a){r?i.lineTo(o.x,o.y):i.moveTo(o.x,o.y);continue}let h=l.length(),u=c.length();l.divideScalar(h),c.divideScalar(u);let d=Math.acos(Math.min(1,Math.max(-1,l.dot(c)))),f=Math.min(a/Math.tan(d/2),h*.499,u*.499),p=f*Math.tan(d/2),b=o.clone().addScaledVector(l,f),g=o.clone().addScaledVector(c,f),m=o.clone().addScaledVector(l.clone().add(c).normalize(),p/Math.sin(d/2)),x=Math.atan2(b.y-m.y,b.x-m.x),M=Math.atan2(g.y-m.y,g.x-m.x)-x;for(;M>Math.PI;)M-=2*Math.PI;for(;M<-Math.PI;)M+=2*Math.PI;let y=Math.max(4,Math.ceil(Math.abs(M)*p/.5));for(let S=0;S<=y;S++){let w=m.x+p*Math.cos(x+M*S/y),_=m.y+p*Math.sin(x+M*S/y);r||S?i.lineTo(w,_):i.moveTo(w,_)}}return i.closePath(),i}function df(s,e,t,n=oi){let i=new n;return i.absarc(s,-e,t,0,Math.PI*2),i}function Ch(s,e=0,t=48){let n=new Ro(s,t);return n.rotateX(-Math.PI/2),n.translate(0,e,0),ff(n),n}function ns(s,e,t,n=.02,i=48){let r=t-e-n,a=new xs(s,{depth:r,bevelEnabled:n>0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:2,curveSegments:i});return a.rotateX(-Math.PI/2),a.translate(0,e,0),ff(a),a}function ff(s){let e=s.attributes.position,t=new Float32Array(e.count*2),n=s.attributes.normal;for(let i=0;i<e.count;i++){let r=n&&Math.abs(n.getY(i))<.5;t[2*i]=r&&Math.abs(n.getX(i))>Math.abs(n.getZ(i))?e.getZ(i):e.getX(i),t[2*i+1]=r?e.getY(i):e.getZ(i)}return s.setAttribute("uv",new xt(t,2)),s}var wn=class{constructor(e=.008){this.y=e,this.pos=[],this.idx=[]}quad(e,t,n,i){let r=this.pos.length/3;for(let a of[e,t,n,i])this.pos.push(a[0],this.y,a[1]);return this.idx.push(r,r+1,r+2,r,r+2,r+3),this}rect(e,t,n,i,r=0){let a=Math.cos(r),o=Math.sin(r),l=(c,h)=>[e+c*a-h*o,t+c*o+h*a];return this.quad(l(-n/2,i/2),l(n/2,i/2),l(n/2,-i/2),l(-n/2,-i/2))}line(e,t,{dash:n=null,from:i=0,to:r=e.length,side:a=0,phase:o=0}={}){let l=(c,h)=>{let u=Math.max(1,Math.ceil((h-c)/.4)),d=null;for(let f=0;f<=u;f++){let p=c+(h-c)*f/u,b=e.at(p),g=e.heading(p),m=Math.cos(g),x=Math.sin(g),M=[b.x+m*(a-t/2),b.y+x*(a-t/2)],y=[b.x+m*(a+t/2),b.y+x*(a+t/2)];d&&this.quad(d[0],d[1],y,M),d=[M,y]}};if(!n)l(i,r);else for(let c=i-o;c<r;c+=n[0]+n[1]){let h=Math.max(i,c),u=Math.min(r,c+n[0]);u-h>.05&&l(h,u)}return this}poly(e){let t=this.pos.length/3;for(let n of e)this.pos.push(n[0],this.y,n[1]);for(let n=1;n<e.length-1;n++)this.idx.push(t,t+n,t+n+1);return this}geometry(){let e=new gt,t=this.pos,n=this.idx;for(let r=0;r<n.length;r+=3){let[a,o,l]=[n[r]*3,n[r+1]*3,n[r+2]*3];if((t[o+2]-t[a+2])*(t[l]-t[a])-(t[o]-t[a])*(t[l+2]-t[a+2])<0){let h=n[r+1];n[r+1]=n[r+2],n[r+2]=h}}e.setAttribute("position",new xt(new Float32Array(t),3));let i=new Float32Array(t.length);for(let r=1;r<i.length;r+=3)i[r]=1;return e.setAttribute("normal",new xt(i,3)),e.setIndex(n),ff(e),e}};var Ts=class{constructor(){this.g=new Map}add(e,t,n){let i=t.index?t.toNonIndexed():t.clone();for(let r of Object.keys(i.attributes))["position","normal","uv"].includes(r)||i.deleteAttribute(r);return n&&i.applyMatrix4(n),this.g.has(e)||this.g.set(e,[]),this.g.get(e).push(i),this}box(e,t,n,i,r,a,o,l){let c=new Wt(t,n,i);return c.translate(r,a,o),this.add(e,c,l)}into(e,{cast:t=!0,receive:n=!0}={}){let i=ft();for(let[r,a]of this.g){let o=new oe(Fa(a),typeof r=="string"?i[r]:r);o.castShadow=t,o.receiveShadow=n,e.add(o)}return e}},Ph=(s,e,t=0,n=0)=>new We().compose(new F(s,n,e),new Cn().setFromEuler(new ii(0,t,0)),new F(1,1,1));function Lt(s,{x:e,z:t,rot:n=0,w:i=9,d:r=8,floors:a=2,wall:o="wall",seed:l=1,shop:c=!1}){let h=Ph(e,t,n),u=Lr(l*977),d=a*2.9+.5,f=r*.23,p=.45,b=new Wt(i,d,r);b.translate(0,d/2,0),s.add(o,b,h);let g=new gt,m=i/2,x=r/2;g.setAttribute("position",new xt(new Float32Array([m,d,x,m,d,-x,m,d+f,0,-m,d,-x,-m,d,x,-m,d+f,0]),3)),g.setAttribute("uv",new xt(new Float32Array(12),2)),g.computeVertexNormals(),s.add(o,g,h);let M=i+.5,y=Math.hypot(x,f),S=p/y,w=.16;for(let v of[1,-1]){let R=d-f*S,P=v*(x+x*S),A=d+f,I=0,D=[],E=new F(0,x,v*f).normalize().multiplyScalar(w),N=[[-M/2,R,P],[M/2,R,P],[M/2,A,I],[-M/2,A,I]],O=N.map(H=>[H[0],H[1]+E.y,H[2]+E.z]),B=(H,j,$,ie)=>D.push(...H,...j,...$,...H,...$,...ie);v>0?(B(O[0],O[1],O[2],O[3]),B(N[1],N[0],N[3],N[2]),B(N[0],N[1],O[1],O[0]),B(N[1],N[2],O[2],O[1]),B(N[3],N[0],O[0],O[3])):(B(O[1],O[0],O[3],O[2]),B(N[0],N[1],N[2],N[3]),B(N[1],N[0],O[0],O[1]),B(N[2],N[1],O[1],O[2]),B(N[0],N[3],O[3],O[0]));let K=new gt;K.setAttribute("position",new xt(new Float32Array(D),3)),K.computeVertexNormals();let V=[];for(let H=0;H<D.length;H+=3)V.push(D[H],Math.hypot(D[H+2],D[H+1]-d-f));K.setAttribute("uv",new xt(new Float32Array(V),2)),s.add("roof",K,h)}s.box(o,.7,1.5,.55,(u()-.5)*i*.6,d+f*.85,(u()>.5?1:-1)*r*.12,h),s.shade?.(e,t,i+.6,r+.6,n);let _=(v,R,P,A)=>{let I=h.clone().multiply(new We().makeRotationY(R)),D=Math.max(1,Math.round(v/3.1));for(let E=0;E<a;E++)for(let N=0;N<D;N++){let O=(N-(D-1)/2)*(v/D),B=E*2.9+1.75;if(!A&&u()<.45)continue;if(E===0&&A&&N===l%D){s.box("trim",1.25,2.35,.1,O,1.2,P+.03,I).box("shutter",.95,2.1,.1,O,1.08,P+.06,I);continue}if(E===0&&A&&c){s.box("trim",v/D-.5,2.3,.1,O,1.35,P+.02,I).box("pane",v/D-.8,1.95,.1,O,1.35,P+.05,I);continue}let K=E===a-1&&a>2?.95:1.4;if(s.box("trim",1.12,K+.2,.08,O,B,P+.02,I).box("pane",.88,K,.08,O,B,P+.04,I),s.box("trim",.05,K,.1,O,B,P+.05,I).box("trim",1.24,.08,.2,O,B-K/2-.12,P+.08,I),u()>.18)for(let V of[-1,1])s.box("shutter",.5,K+.06,.05,O+V*.84,B,P+.05,I)}};_(i,0,r/2,!0),_(i,Math.PI,r/2,!1),_(r,Math.PI/2,i/2,!1),_(r,-Math.PI/2,i/2,!1)}function z0(s,e,t=.42,n=.84){let i=Lr(e),r=Math.round(150*s*s),a=[],o=[],l=[],c=new F,h=new F,u=new F,d=new F,f=new F,p=Array.from({length:11},()=>new F(i()-.5,i()-.5,i()-.5).normalize());for(let g=0;g<r;g++){let m=1-2*(g+.5)/r,x=Math.sqrt(1-m*m),M=g*2.39996;h.set(Math.cos(M)*x,m,Math.sin(M)*x);let y=.8;for(let v of p)y=Math.max(y,.8+.24*Math.max(0,(h.dot(v)-.72)/.28));y*=.93+.14*i(),c.copy(h).multiplyScalar(s*y),c.y*=n,f.set(i()-.5,i()-.5,i()-.5).multiplyScalar(1.5).add(h).normalize(),u.set(i()-.5,i()-.5,i()-.5).cross(f).normalize(),d.crossVectors(f,u);let S=t*(.7+.6*i()),w=[[1,0],[.18,.62],[-1,0],[.18,-.62]].map(([v,R])=>c.clone().addScaledVector(u,v*S).addScaledVector(d,R*S)),_=h.clone().lerp(f,.28).normalize();for(let v of[0,1,2,0,2,3])a.push(w[v].x,w[v].y,w[v].z),o.push(_.x,_.y,_.z)}let b=new gt;return b.setAttribute("position",new xt(new Float32Array(a),3)),b.setAttribute("normal",new xt(new Float32Array(o),3)),b.setAttribute("uv",new xt(new Float32Array(a.length/3*2),2)),b}function Pt(s,{x:e,z:t,h:n=8,r:i=2.7,seed:r=1}){let a=Ph(e,t,r),o=Lr(r*131),l=n*.46,c=new Mt(.13,.24,l,9);c.translate(0,l/2,0),s.add("bark",c,a);for(let u=0;u<4;u++){let d=u*1.6+o(),f=new Mt(.05,.11,n*.34,6);f.translate(0,n*.17,0),f.rotateZ(.5+o()*.2),f.rotateY(d),f.translate(0,l-.15,0),s.add("bark",f,a)}let h=z0(i*.86,r*7+1);h.translate(0,n*.74,0),s.add("leaf",h,a);for(let u=0;u<4;u++){let d=u*1.57+o()*.8,f=z0(i*(.5+o()*.16),r*11+u);f.translate(Math.cos(d)*i*.66,n*(.6+o()*.16),Math.sin(d)*i*.66),s.add("leaf",f,a)}}function Xt(s,e,t,n,i,r=1.1,a=.9){let o=Math.hypot(n-e,i-t),l=Ph((e+n)/2,(t+i)/2,-Math.atan2(i-t,n-e)),c=new Wt(o-.15,r-.12,a-.2);c.translate(0,r/2-.05,0),s.add("leaf",c,l);let h=Lr(e*13+t*7|0||1),u=[],d=[],f=Math.round(o*(2*r+a)*26);for(let b=0;b<f;b++){let g=h()*(2*r+a),m=(h()-.5)*o,x,M,y;g<r?(x=g,M=a/2,y=new F(0,.25,1)):g<r+a?(x=r,M=g-r-a/2,y=new F(0,1,0)):(x=g-r-a,M=-a/2,y=new F(0,.25,-1)),y.normalize();let S=new F(h()-.5,h()-.5,h()-.5).add(y).normalize(),w=new F(h()-.5,h()-.5,h()-.5).cross(S).normalize(),_=new F().crossVectors(S,w),v=.13+h()*.09,R=[[1,0],[.18,.62],[-1,0],[.18,-.62]].map(([P,A])=>new F(m,x,M).addScaledVector(y,-.03+h()*.07).addScaledVector(w,P*v).addScaledVector(_,A*v));y.lerp(S,.35).normalize();for(let P of[0,1,2,0,2,3])u.push(R[P].x,R[P].y,R[P].z),d.push(y.x,y.y,y.z)}let p=new gt;p.setAttribute("position",new xt(new Float32Array(u),3)),p.setAttribute("normal",new xt(new Float32Array(d),3)),p.setAttribute("uv",new xt(new Float32Array(u.length/3*2),2)),s.add("leaf",p,l)}function Es(s,{x:e,z:t,rot:n=0,h:i=6.5,arm:r=1.5}){let a=Ph(e,t,n),o=new Mt(.055,.09,i,10);return o.translate(0,i/2,0),s.add("steel",o,a),s.box("steel",.07,.07,r,0,i-.05,r/2,a).box("dark",.22,.09,.55,0,i-.04,r,a),new F(0,i-.1,r).applyMatrix4(a)}var Dt=class extends Ie{constructor({w:e,d:t,cx:n=0,cz:i=0,ground:r="grass",low:a=-.05,r:o=1.2}){super(),Object.assign(this,{w:e,d:t,cx:n,cz:i,low:a});let l=ft(),c=u=>[[n-e/2-u,i-t/2-u,o],[n+e/2+u,i-t/2-u,o],[n+e/2+u,i+t/2+u,o],[n-e/2-u,i+t/2+u,o]],h=(u,d)=>{let f=new oe(u,l[d]);return f.receiveShadow=!0,this.add(f),f};h(ns(Di(c(0)),a-.35,a,.03,8),r),h(ns(Di(c(0)),a-.95,a-.35,0,8),"base"),h(ns(Di(c(0)),a-2.3,a-.95,0,8),"soil"),this.bin=new Ts,this.bin.shade=(u,d,f,p,b)=>{let g=new oe(new dn(f+1.8,p+1.8).rotateX(-Math.PI/2),Ks());g.position.set(u,.15,d),g.rotation.y=b,g.renderOrder=2,this.add(g)},this.white=new wn(.008),this.yellow=new wn(.009),this.green=new wn(.005)}road(e,t=[]){let n=Di(e);n.holes.push(...t);let i=new oe(ns(n,this.low-.02,0,0,64),ft().asphalt);return i.receiveShadow=!0,this.add(i),this}pavement(e,{top:t=.14,mat:n="pavement",kerb:i=.16}={}){let r=ft(),a=new oe(ns(Di(e),this.low-.02,t,.025,32),r.kerb);a.receiveShadow=!0,a.castShadow=!0,this.add(a);let o=hM(e,i),l=new oe(Ch(Di(o),t+.003,32),r[n]);return l.receiveShadow=!0,this.add(l),this}done(){let e=ft();for(let[t,n]of[[this.white,"paint"],[this.yellow,"paintYellow"],[this.green,"paintGreen"]])if(t.idx.length){let i=new oe(t.geometry(),e[n]);i.receiveShadow=!0,i.renderOrder=1,this.add(i)}return this.bin.into(this),this}};function hM(s,e){let t=s.length,n=0;for(let a=0;a<t;a++){let[o,l]=s[a],[c,h]=s[(a+1)%t];n+=o*h-c*l}let i=Math.sign(n),r=a=>{let[o,l]=s[a],[c,h]=s[(a+1)%t],u=Math.hypot(c-o,h-l);return{nx:-(h-l)/u*i,nz:(c-o)/u*i,x:o,z:l,dx:(c-o)/u,dz:(h-l)/u}};return s.map((a,o)=>{let l=r((o+t-1)%t),c=r(o),h=l.x+l.nx*e,u=l.z+l.nz*e,d=c.x+c.nx*e,f=c.z+c.nz*e,p=l.dx*c.dz-l.dz*c.dx;if(Math.abs(p)<1e-6)return[a[0]+l.nx*e,a[1]+l.nz*e,a[2]??0];let b=((d-h)*c.dz-(f-u)*c.dx)/p,g=p*i;return[h+l.dx*b,u+l.dz*b,a[2]?Math.max(.02,a[2]+(g>0?-e:e)):0]})}var Zs=(s,e,t,n,i,r,a=!1)=>{let o=ft(),l=new Ie,c=new Ie,h=new Ie,u=new Mt(n,n,i,28);u.rotateZ(Math.PI/2);let d=new oe(u,o.rubber),f=new oe(new Mt(n*.6,n*.6,i+.02,20).rotateZ(Math.PI/2),o.steel);d.castShadow=!0,h.add(d,f);for(let p=0;p<5;p++){let b=new oe(new Wt(i+.03,n*.16,n*.95).rotateX(p*Math.PI/5),o.dark);h.add(b)}c.add(h),l.add(c),l.position.set(e,n,t),s.add(l),s.wheels.push(h),r&&s.steer.push(c)};function pf(s,e,t,n=.09){let i=new oi;s.forEach(([o,l],c)=>c?i.lineTo(o,l):i.moveTo(o,l)),i.closePath();let r=new xs(i,{depth:e-2*n,bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelOffset:-n,bevelSegments:4});r.translate(0,0,-(e/2-n)),r.rotateY(-Math.PI/2);let a=new oe(r,t);return a.castShadow=a.receiveShadow=!0,a}var je=(s,e,t,n,i,r,a,o=.03)=>{let l=new oe(o?new $i(s,e,t,2,o):new Wt(s,e,t),n);return l.position.set(i,r,a),l.castShadow=!0,l},Ih=s=>new At({color:s,toneMapped:!1});function tc(s,e,t,n,i,r){for(let[a,o]of[["l",1],["r",-1]]){let l=je(.16,.1,.06,Ih(16751130),o*(e-.16),i,t,.02),c=je(.12,.16,.06,Ih(16751130),o*(e-.14),r+.2,n,.02),h=je(.14,.18,.06,Ih(16722460),o*(e-.14),r,n,.02);l.visible=c.visible=h.visible=!1,s.body.add(l,c,h),s.blinkers[a].push(l,c),s.brakes.push(h)}}function li(s,e=15856110){if(s==="tractor")return dM(e===15856110?4160058:e);let t=ft(),n=Js(e),i=t.dark,r=t.glass;if(s==="van"||s==="ambulance"){let c=new es({length:5.6,width:2,front:.95,wheelbase:3.3,radius:.35,height:2.55}),h=2.8;c.body.add(pf([[-h,.42],[-h,2.35],[-h+.12,2.5],[1.05,2.5],[1.28,2.42],[1.98,1.42],[h-.12,1.14],[h,.98],[h,.42]],2,n)),c.body.add(je(1.72,.05,1.12,r,0,1.92,1.66,0));let u=c.body.children[c.body.children.length-1];u.rotation.x=Math.atan2(1,.7);for(let d of[1,-1])c.body.add(je(.03,.62,.95,r,d*.995,1.8,.95)),s==="van"&&c.body.add(je(.03,.62,1.4,r,d*.995,1.85,-.6)),c.body.add(je(.16,.26,.1,i,d*1.12,1.5,1.45)),c.body.add(je(.3,.16,.05,t.steel,d*.72,.92,h-.02));if(c.body.add(je(1.7,.24,.06,i,0,.55,h+.01),je(1.9,.2,.05,i,0,.5,-h),je(1.62,.62,.04,r,0,1.85,-h+0)),s==="ambulance"){let d=Ih(3111935),f=new at({color:2310298,roughness:.3}),p=new at({color:1791669,roughness:.5}),b=new at({color:15258141,roughness:.5}),g=[1,-1].map(x=>{let M=je(.42,.13,.24,f,x*.52,2.58,.86,.05);return c.body.add(M),M});for(let x of[1,-1])c.body.add(je(.02,.2,4.7,p,x*1.002,1.18,-.38,0),je(.02,.1,4.7,b,x*1.003,1,-.38,0));let m=c.signal.bind(c);c.signal=x=>{m(x);let M=Math.floor((x.t??0)*6)%4;g[0].material=M===0||M===1?d:f,g[1].material=M>1?d:f}}for(let d of[.86,-.86])Zs(c,d,h-.95,.35,.22,!0),Zs(c,d,h-4.25,.35,.22,!1);return tc(c,1,h+.02,-h-.01,.8,1.05),c}if(s==="lorry"){let c=new es({length:9.5,width:2.5,front:1.35,wheelbase:5.3,radius:.5,height:3.75}),h=4.75;c.body.add(pf([[h-2.15,.62],[h-2.15,2.9],[h-2,3.02],[h-.55,3.02],[h-.12,2.1],[h,1.5],[h,.42],[h-.6,.42]],2.4,n));let u=je(2.05,.05,1,r,0,2.5,h-.31,0);u.rotation.x=Math.atan2(1,.47),c.body.add(u);for(let d of[1,-1])c.body.add(je(.03,.75,.95,r,d*1.195,2.35,h-1.1),je(.2,.62,.12,i,d*1.42,2.35,h-.35),je(.34,.2,.05,t.steel,d*.9,.85,h));c.body.add(je(1.9,.42,.06,i,0,1.2,h),je(2.1,.22,.08,i,0,.5,h),je(2.5,2.7,7.05,new at({color:14606300,roughness:.6}),0,2.4,-1.2,.04),je(.9,.3,8.2,i,0,.85,-.6,0),je(2.4,.12,.1,i,0,.55,-h+.1),je(.05,.4,3,i,1.2,.72,-.2),je(.05,.4,3,i,-1.2,.72,-.2));for(let d of[1.02,-1.02])Zs(c,d,h-1.35,.5,.3,!0),Zs(c,d,h-6.65,.5,.42,!1);return tc(c,1.25,h+.02,-h+.08,1.02,.95),c}let a=new es({length:12,width:2.55,front:2.7,wheelbase:5.9,radius:.48,height:3.05}),o=6;a.body.add(pf([[-o,.36],[-o,2.9],[-o+.15,3.02],[o-.3,3.02],[o-.06,2.7],[o,1.2],[o,.34]],2.55,n));for(let c of[1,-1]){a.body.add(je(.02,1.15,11.1,r,c*1.272,2.05,-.2,0));for(let h=-4;h<=4;h++)a.body.add(je(.03,1.15,.07,i,c*1.275,2.05,h*1.24,0));a.body.add(je(.12,.5,.1,i,c*1.42,2.3,o+.12))}for(let c of[o-.75,.4,-3.4])a.body.add(je(.03,2.05,1.15,r,-1.28,1.45,c,0),je(.04,2.05,.05,i,-1.285,1.45,c,0));let l=je(2.3,.04,1.6,r,0,1.95,o-.025,0);l.rotation.x=Math.atan2(1,.04),a.body.add(l),a.body.add(je(2.2,1,.04,r,0,2.2,-o,0),je(1.5,.26,.05,new At({color:16760906}),0,2.83,o-.14,0));for(let c of[1.08,-1.08])Zs(a,c,o-2.7,.48,.28,!0),Zs(a,c,o-8.6,.48,.4,!1);return tc(a,1.27,o+.03,-o-.01,.75,1),a}var Fr=(s,e,t,n)=>{let i=Math.hypot(e[0]-s[0],e[1]-s[1],e[2]-s[2]),r=new oe(new Mt(t,t,i,8),n);return r.position.set((s[0]+e[0])/2,(s[1]+e[1])/2,(s[2]+e[2])/2),r.lookAt(e[0],e[1],e[2]),r.rotateX(Math.PI/2),r.castShadow=!0,r},an=(s,e,t,n)=>{let i=Math.hypot(e[0]-s[0],e[1]-s[1],e[2]-s[2]),r=new oe(new bs(t,i,4,10),n);return r.position.set((s[0]+e[0])/2,(s[1]+e[1])/2,(s[2]+e[2])/2),r.lookAt(e[0],e[1],e[2]),r.rotateX(Math.PI/2),r.castShadow=!0,r};function uM(s,e,t){let n=e[1]-s[1],i=e[2]-s[2],r=Math.min(Math.hypot(n,i),2*t-.001),a=Math.sqrt(t*t-r*r/4);return[(s[0]+e[0])/2,(s[1]+e[1])/2+-i/r*-a,(s[2]+e[2])/2+n/r*-a]}function Oa(s=14278689){let e=ft(),t=new es({length:1.75,width:.6,front:.34,wheelbase:1.05,radius:.34,height:1.75}),n=e.dark,i=new at({color:14202780,roughness:.8}),r=new at({color:s,roughness:.8}),a=new at({color:4871520,roughness:.9}),o=new at({color:15790316,roughness:.4});for(let f of[.535,-.515]){let p=new Ie;p.add(new oe(new Wi(.325,.018,8,40).rotateY(Math.PI/2),e.rubber));for(let b=0;b<8;b++)p.add(new oe(new Mt(.003,.003,.64,4).rotateX(b*Math.PI/8),e.steel));p.children[0].castShadow=!0,p.position.set(0,.34,f),t.body.add(p),t.wheels.push(p)}let l=[0,.3,-.06],c=[0,.88,.36],h=[0,.86,-.2];for(let[f,p]of[[l,c],[l,h],[h,[0,.8,.36]],[l,[0,.34,-.515]],[h,[0,.34,-.515]],[c,[0,.34,.535]],[h,[0,.97,-.24]],[c,[0,1.05,.34]],[[-.27,1.05,.36],[.27,1.05,.36]]])t.body.add(Fr(f,p,.018,n));t.body.add(je(.15,.06,.25,e.dark,0,.99,-.24,.02),an([0,1.06,-.2],[0,1.44,.03],.135,r),an([0,1.6,.1],[0,1.66,.12],.095,i),an([0,1.7,.05],[0,1.7,.15],.108,o));for(let f of[.17,-.17])t.body.add(an([f,1.42,.03],[f*1.45,1.2,.16],.045,r),an([f*1.45,1.2,.16],[f*1.4,1.07,.35],.036,i));let u=[1,-1].map(f=>{let p=new Ie;return t.body.add(p),{g:p,x:f}}),d=t.put.bind(t);return t.put=(f,p,b=0,g=0)=>(d(f,p,b,g),t.pedal(p),t),t.pedal=f=>{let p=f/.34*.42;for(let{g:b,x:g}of u){let m=p+(g>0?0:Math.PI),x=[g*.1,.3+.17*Math.cos(m),-.06+.17*Math.sin(m)],M=[g*.09,.99,-.18],y=uM(M,x,.42);b.clear(),b.add(an(M,y,.068,a),an(y,x,.05,a),je(.09,.07,.24,e.dark,x[0],x[1]-.02,x[2]+.05,.02))}},t.pedal(0),t.under.material=t.under.material.clone(),t.under.material.opacity=.25,t}function G0(s=11871020){let e=ft(),t=new es({length:2.1,width:.8,front:.32,wheelbase:1.42,radius:.31,height:1.7}),n=Js(s),i=new at({color:3949384,roughness:.8}),r=new at({color:15658730,roughness:.3});for(let a of[.73,-.69]){let o=new Ie,l=new oe(new Wi(.255,.06,12,36).rotateY(Math.PI/2),e.rubber);l.castShadow=!0,o.add(l,new oe(new Mt(.12,.12,.09,18).rotateZ(Math.PI/2),e.steel));for(let c=0;c<5;c++)o.add(new oe(new Wt(.03,.03,.4).rotateX(c*Math.PI/5),e.steel));o.position.set(0,.31,a),t.body.add(o),t.wheels.push(o)}t.body.add(je(.3,.3,.5,e.dark,0,.5,.02,.06),je(.34,.24,.52,n,0,.83,.2,.1),je(.3,.12,.72,e.dark,0,.82,-.36,.05),je(.24,.13,.34,n,0,.88,-.78,.05),je(.32,.3,.2,n,0,.92,.62,.08)),t.body.add(Fr([.09,.95,.5],[.09,.31,.75],.025,e.steel),Fr([-.09,.95,.5],[-.09,.31,.75],.025,e.steel),Fr([-.36,1.05,.42],[.36,1.05,.42],.018,e.dark),Fr([.13,.4,-.1],[.15,.45,-.85],.05,e.steel)),t.body.add(an([0,.98,-.28],[0,1.4,.02],.16,i),an([0,1.56,.08],[0,1.58,.12],.135,r),je(.2,.08,.05,e.dark,0,1.58,.24,.02));for(let a of[1,-1])t.body.add(an([a*.2,1.36,0],[a*.33,1.12,.16],.055,i),an([a*.33,1.12,.16],[a*.31,1.06,.4],.045,i),an([a*.12,.93,-.25],[a*.19,.78,.2],.08,i),an([a*.19,.78,.2],[a*.17,.4,-.06],.06,i),je(.1,.09,.27,e.dark,a*.18,.36,0,.03));return tc(t,.3,.72,-.98,.98,.9),t.under.material=t.under.material.clone(),t.under.material.opacity=.3,t}function dM(s){let e=ft(),t=Js(s),n=new es({length:4.2,width:2.2,front:.7,wheelbase:2.5,radius:.8,height:2.75}),i=2.1;n.body.add(je(.85,.62,1.9,t,0,1.3,i-1.05,.12),je(.7,.45,2.6,e.dark,0,.85,i-1.6,.05),je(1.5,.12,1.5,t,0,2.7,-i+1.25,.06),je(1.3,1.45,1.25,e.glass,0,1.95,-i+1.25,.06),Fr([.28,1.6,i-.7],[.28,2.5,i-.7],.045,e.dark));for(let r of[1,-1]){n.body.add(je(.5,.1,1.5,t,r*.86,1.72,-i+.85,.05));for(let a of[-i+.66,-i+1.85])n.body.add(Fr([r*.68,1.3,a],[r*.68,2.68,a],.045,e.dark));Zs(n,r*.72,i-.7,.47,.3,!0),Zs(n,r*.86,i-3.2,.8,.45,!1)}for(let r of[n.wheels[0],n.wheels[2]])Object.defineProperty(r.rotation,"fast",{value:.8/.47});return tc(n,.95,i-.1,-i+.1,1.3,1.5),n}var Tt=class s{constructor(e){this.p=e,this.d=[0];for(let t=1;t<e.length;t++)this.d.push(this.d[t-1]+e[t].distanceTo(e[t-1]));this.length=this.d[this.d.length-1]}static through(e){let t=e.map(([i,r])=>new ae(i,r)),n=[t[0].clone()];for(let i=1;i<t.length-1;i++){let r=t[i-1].clone().sub(t[i]),a=t[i+1].clone().sub(t[i]),o=r.length(),l=a.length();r.divideScalar(o),a.divideScalar(l);let c=Math.acos(Math.min(1,Math.max(-1,r.dot(a))));if(Math.PI-c<1e-4){n.push(t[i].clone());continue}let h=e[i][2]??6,u=Math.min(h/Math.tan(c/2),o*.98,l*.98);h=u*Math.tan(c/2);let d=t[i].clone().addScaledVector(r,u),f=t[i].clone().addScaledVector(a,u),p=r.clone().add(a).normalize(),b=t[i].clone().addScaledVector(p,h/Math.sin(c/2)),g=Math.atan2(d.y-b.y,d.x-b.x),m=Math.atan2(f.y-b.y,f.x-b.x)-g;for(;m>Math.PI;)m-=2*Math.PI;for(;m<-Math.PI;)m+=2*Math.PI;let x=Math.max(6,Math.ceil(Math.abs(m)*h/.25));for(let M=0;M<=x;M++)n.push(new ae(b.x+h*Math.cos(g+m*M/x),b.y+h*Math.sin(g+m*M/x)))}return n.push(t[t.length-1].clone()),new s(mf(n,.2))}at(e,t=new ae){let{p:n,d:i}=this,r=n.length;if(e<=0)return t.copy(n[0]).addScaledVector(n[1].clone().sub(n[0]).normalize(),e);if(e>=this.length)return t.copy(n[r-1]).addScaledVector(n[r-1].clone().sub(n[r-2]).normalize(),e-this.length);let a=0,o=r-1;for(;o-a>1;){let l=a+o>>1;i[l]<=e?a=l:o=l}return t.lerpVectors(n[a],n[o],(e-i[a])/(i[o]-i[a]||1))}heading(e){let t=this.at(e-.15),n=this.at(e+.15);return Math.atan2(n.x-t.x,-(n.y-t.y))}nearest(e,t){let n=1e9,i=0;for(let r=0;r<this.p.length;r++){let a=this.p[r],o=(a.x-e)**2+(a.y-t)**2;o<n&&(n=o,i=this.d[r])}return i}};function mf(s,e){let t=[0];for(let o=1;o<s.length;o++)t.push(t[o-1]+s[o].distanceTo(s[o-1]));let n=t[t.length-1],i=Math.max(1,Math.round(n/e)),r=[],a=0;for(let o=0;o<=i;o++){let l=n*o/i;for(;a<s.length-2&&t[a+1]<l;)a++;r.push(new ae().lerpVectors(s[a],s[a+1],Math.min(1,(l-t[a])/(t[a+1]-t[a]||1))))}return r}var Hn=class{constructor(e,t,n=[]){this.k=[{t:0,s:e,v:t,a:0}];for(let i of n)this.add(i.t,i.a)}get end(){return this.k[this.k.length-1]}add(e,t){if(e<=1e-6)return this;let n=this.end;return n.a=t,this.k.push({t:n.t+e,s:n.s+n.v*e+t*e*e/2,v:Math.max(0,n.v+t*e),a:0}),this}hold(e){return this.add(e,0)}holdUntil(e){return this.add(e-this.end.t,0)}to(e,t=2){let n=this.end;return this.add(Math.abs(e-n.v)/t,Math.sign(e-n.v)*t)}stopAt(e,t=2.4){let n=this.end,i=n.v*n.v/(2*t),r=e-n.s-i;return r>=0?(n.v>0&&this.hold(r/n.v),this.add(n.v/t,-t)):n.v>0&&this.add(n.v/(n.v*n.v/(2*(e-n.s))),-(n.v*n.v)/(2*(e-n.s))),this.end.v=0,this.end.s=e,this}run(e){return this.hold(e/this.end.v)}at(e){let t=this.k,n=0;for(;n<t.length-1&&t[n+1].t<=e;)n++;let i=t[n],r=(n===t.length-1,e-i.t);return{s:i.s+i.v*r+i.a*r*r/2,v:i.v+i.a*r,a:i.a}}when(e){let t=this.k;for(let n=0;n<t.length;n++){let i=t[n],r=n===t.length-1,a=e-i.s;if(a<=0)return i.t;if(!r&&t[n+1].s<e)continue;if(Math.abs(i.a)<1e-9)return i.v>0?i.t+a/i.v:1/0;let o=i.v*i.v+2*i.a*a;return o<0?1/0:i.t+(-i.v+Math.sqrt(o))/i.a}return 1/0}};var jt=class{constructor(e,{from:t=0,to:n=e.length+12,v0:i=8,vmax:r=8.3,lat:a=2.4,acc:o=1.9,dec:l=2.6,front:c=.8,start:h=0,stops:u=[],limits:d=[]}={}){this.path=e,this.start=h;let f=.2,p=Math.ceil((n-t)/f),b=this.S=new Float64Array(p+1),g=new Float64Array(p+1);for(let S=0;S<=p;S++){let w=b[S]=t+S*f,_=w-c,v=r;for(let R of d)w>=R.from&&w<=R.to&&(v=Math.min(v,R.v));if(_>1&&_<e.length-1){let R=e.heading(_+.8)-e.heading(_-.8);R=Math.abs(Math.atan2(Math.sin(R),Math.cos(R)))/1.6,R>.001&&(v=Math.min(v,Math.sqrt(a/R)))}g[S]=v*v}let m=new Map;for(let S of u){let w=Math.round((S.s-t)/f);w>=0&&w<=p&&(g[w]=0,m.set(w,S))}g[0]=Math.min(g[0],i*i);for(let S=p-1;S>=0;S--)g[S]=Math.min(g[S],g[S+1]+2*l*f);for(let S=1;S<=p;S++)g[S]=Math.min(g[S],g[S-1]+2*o*f);let x=this.T=new Float64Array(p+1),M=this.V=new Float64Array(p+1);this.wait=[];for(let S=0;S<=p;S++)M[S]=Math.sqrt(g[S]);x[0]=h;let y=this.K=[[x[0],b[0],M[0]]];for(let S=1;S<=p;S++){let w=(M[S]+M[S-1])/2;x[S]=x[S-1]+f/Math.max(w,.05),y.push([x[S],b[S],M[S]]);let _=m.get(S);if(_){let v=Math.max(x[S]+(_.min??0),_.until??0);this.wait.push([x[S],v]),v>x[S]&&(x[S]=v,y.push([v,b[S],0]))}}this.end=x[p]}at(e){let t=this.K;if(e<=t[0][0])return{s:t[0][1]+(e-t[0][0])*t[0][2],v:t[0][2],a:0};let n=0,i=t.length-1;if(e>=t[i][0])return{s:t[i][1]+(e-t[i][0])*t[i][2],v:t[i][2],a:0};for(;i-n>1;){let p=n+i>>1;t[p][0]<=e?n=p:i=p}let[r,a,o]=t[n],[l,c,h]=t[i],u=l-r,d=(e-r)/(u||1),f=(h-o)/(u||1);return{s:u?a+(c-a)*(o+h>1e-6?(o*d+(h-o)*d*d/2)/((o+h)/2):d):c,v:o+(h-o)*d,a:f}}when(e){let{S:t,K:n}=this;if(e<=t[0])return n[0][0];for(let i=1;i<n.length;i++)if(n[i][1]>=e){let[r,a]=n[i-1],[o,l]=n[i];return l===a?o:r+(o-r)*(e-a)/(l-a)}return 1/0}};var Dh=["S","E","N","W"],bf=s=>Dh.indexOf(s),H0=s=>Dh[(bf(s)+1)%4],gf=s=>Dh[(bf(s)+2)%4],Lh=s=>Dh[(bf(s.arm)+{s:2,l:3,r:1}[s.turn])%4],V0=s=>s==="stop"||s==="yield";function fM(s,e){if(s.arm===e.arm)return!1;let t=Lh(s),n=Lh(e);return t===n?!0:e.arm===gf(s.arm)?s.turn==="l"!=(e.turn==="l")&&(s.turn==="l"?e.turn!=="r"||t===n:s.turn!=="r"||t===n):s.turn==="r"||e.turn==="r"?!1:(s.turn==="l"&&e.turn==="l"||e.arm===H0(s.arm),!0)}function pM(s,e,t){if(s.arm===e.arm||e.arm===gf(s.arm)&&!fM(s,e))return null;let n=(a,o,l)=>({first:a.id,second:o.id,why:l});if(s.kind==="urgent"||e.kind==="urgent")return s.kind==="urgent"?n(s,e,"urgent"):n(e,s,"urgent");if(s.kind==="tram"!=(e.kind==="tram"))return s.kind==="tram"?n(s,e,"tram"):n(e,s,"tram");let i=V0(t[s.arm]),r=V0(t[e.arm]);return i!==r?i?n(e,s,t[s.arm]):n(s,e,t[e.arm]):e.arm===gf(s.arm)?s.turn==="l"&&e.turn!=="l"?n(e,s,"left"):e.turn==="l"&&s.turn!=="l"?n(s,e,"left"):null:e.arm===H0(s.arm)?n(e,s,"right"):n(s,e,"right")}function W0(s,e){let t=[];for(let r=0;r<s.length;r++)for(let a=r+1;a<s.length;a++){let o=pM(s[r],s[a],e);o&&t.push(o)}let n=new Set(s.map(r=>r.id)),i=[];for(;n.size;){let r=[...n].filter(a=>!t.some(o=>o.second===a&&n.has(o.first)));if(!r.length)return{order:i,blocked:[...n],pairs:t};i.push(r),r.forEach(a=>n.delete(a))}return{order:i,blocked:[],pairs:t}}var Et=3,on=34,Zt=28,ka=5,nc=8.6,Ur=1.5,vi=14.6,Ba={S:[0,1],E:[1,0],N:[0,-1],W:[-1,0]},_f=s=>{let[e,t]=Ba[s];return[t*Ur,-e*Ur]},mM=s=>{let[e,t]=Ba[s];return[-t*Ur,e*Ur]};function gM(s){let e=s.arm==="S"||s.arm==="N"?Zt:on,t=Lh(s),n=t==="S"||t==="N"?Zt:on,[i,r]=_f(s.arm),[a,o]=mM(t),[l,c]=Ba[s.arm],[h,u]=Ba[t],d=[l*(e+14)+i,c*(e+14)+r],f=[h*(n+14)+a,u*(n+14)+o];if(s.turn==="s")return Tt.through([d,f]);let p=[l?a:i,c?o:r];return Tt.through([d,[p[0],p[1],s.turn==="l"?9:5.4],f])}var xf={none:{control:{S:"none",E:"none",N:"none",W:"none"},signs:{}},AB1:{control:{S:"none",E:"none",N:"none",W:"none"},signs:{S:"AB1",E:"AB1",N:"AB1",W:"AB1"}},AB4:{control:{S:"stop",E:"prio",N:"stop",W:"prio"},signs:{S:"AB4",E:"AB2",N:"AB4",W:"AB2"}},AB3a:{control:{S:"yield",E:"prio",N:"yield",W:"prio"},signs:{S:"AB3a",E:"AB6",N:"AB3a",W:"AB6"}},AB2:{control:{S:"prio",E:"stop",N:"prio",W:"yield"},signs:{S:"AB2",E:"AB4",N:"AB2",W:"AB3a"}},AB6:{control:{S:"prio",E:"yield",N:"prio",W:"yield"},signs:{S:"AB6",E:"AB3a",N:"AB6",W:"AB3a"}}};function vf(){let s=new Dt({w:2*on,d:2*Zt,ground:"pavement"});s.road([[-on,-Et],[-Et,-Et,ka],[-Et,-Zt],[Et,-Zt],[Et,-Et,ka],[on,-Et],[on,Et],[Et,Et,ka],[Et,Zt],[-Et,Zt],[-Et,Et,ka],[-on,Et]]);for(let[m,x]of[[-1,1],[1,-1],[-1,-1]])s.pavement([[m*Et,x*Et,ka],[m*on,x*Et],[m*on,x*Zt],[m*Et,x*Zt]]);s.road([[vi-2.3,Et-.1],[vi+2.3,Et-.1],[vi+2.3,14.8],[on-2.5,14.8],[on-2.5,Zt],[8.6,Zt],[8.6,14.8],[vi-2.3,14.8]]),s.pavement([[Et,Et,ka],[vi-2.2,Et,1.4],[vi-2.2,14.9],[8.7,14.9],[8.7,Zt],[Et,Zt]]),s.pavement([[vi+2.2,Et,1.4],[on,Et],[on,Zt],[on-2.6,Zt],[on-2.6,14.9],[vi+2.2,14.9]]);for(let m=19;m<on-3;m+=2.6)s.white.rect(m,Zt-2.6,.1,4.8);for(let m of[8.9+.2,11.7])s.white.rect(m,Zt-2.6,.1,4.8);let e=s.bin;Lt(e,{x:13,z:-12,w:11,d:9,floors:2,seed:3,shop:!0}),Lt(e,{x:25,z:-12.4,w:9.5,d:9,floors:3,seed:4,wall:"wall2"}),Lt(e,{x:-12.6,z:-13,w:10.5,d:10,floors:2,seed:7,wall:"wall3"}),Lt(e,{x:-24,z:-12.4,w:9,d:9,floors:2,seed:8}),Lt(e,{x:-22,z:14.6,w:12,d:9,floors:2,seed:5,wall:"wall2",rot:Math.PI}),Lt(e,{x:12.8,z:-23,w:8,d:7,floors:2,seed:12,wall:"wall3",rot:-Math.PI/2});for(let[m,x,M,y]of[[9.4,9.4,1,7],[20.4,9.4,2,6.6],[28,9.4,3,7.2],[-9.4,12.2,4,6.6],[-9.4,20.5,6,7]])Pt(e,{x:m,z:x,seed:M,h:y,r:2.3});Xt(e,8,14,vi-2.9,14),Xt(e,vi+2.9,14,31,14),Es(e,{x:5.6,z:23.5,rot:-Math.PI/2}),Es(e,{x:-5.6,z:-19,rot:Math.PI/2}),Es(e,{x:19,z:-5.4,rot:0}),s.done();let t={};for(let m of["S","E","N","W"]){let[x,M]=Ba[m],[y,S]=_f(m),w=x?Math.PI/2:0,_=x*nc+y,v=M*nc+S,R=new wn,P=new wn,A=new wn;R.rect(_,v,2.7,.5,w);for(let E=0;E<3;E++){let N=-1+E;P.rect(_+(x?0:N),v+(x?N:0),.5,.5,w)}let I=x?on:Zt;for(let E=nc+1.2;E<I-.5;E+=13)A.rect(x*(E+1.5),M*(E+1.5),.12,Math.min(3,I-E),w);let D=E=>{let N=new oe(E.geometry(),ft().paint);return N.receiveShadow=!0,s.add(N),N};t[m]={stop:D(R),yield:D(P)},D(A)}let n={},i={S:0,E:Math.PI/2,N:Math.PI,W:-Math.PI/2};for(let[m,{signs:x}]of Object.entries(xf))n[m]=Object.entries(x).map(([M,y])=>{let[S,w]=Ba[M],[_,v]=_f(M),R=nc+(y==="AB1"||y==="AB2"||y==="AB6"?3.4:.9),P=4.1/Ur,A=Bt([y],{x:S*R+_*P,z:w*R+v*P,rot:i[M],size:1.15});return A.userData.arm=M,s.add(A),A});let r={me:qe(He.me),A:qe(He.a),B:qe(He.b),C:qe(He.c),U:li("ambulance")};for(let m of Object.values(r))s.add(m);for(let[m,x]of[[20.3,8227471],[25.5,12170406],[28.1,4936279]]){let M=qe(x);m>28?M.pose(m,Zt-.6,Math.PI):M.pose(m,Zt-4.7,0),s.add(M)}let a={sign:"none",turn:"s",extra:"none",exit:"no"},o=5,l=[],c=null,h=10,u=10,d=[],f={route:()=>Tt.through([[vi,27],[vi,Ur,5],[on+14,Ur]]),line:27-Et-1.2,from:27-Et-13};function p(){let{control:m}=xf[a.sign],x=[{id:"me",arm:"S",turn:a.turn,kind:"car"},{id:"A",arm:"E",turn:"s",kind:"car"},{id:"C",arm:"W",turn:"s",kind:"car"}];a.extra==="facing"&&x.push({id:"B",arm:"N",turn:"l",kind:"car"}),a.extra==="four"&&x.push({id:"B",arm:"N",turn:"s",kind:"car"}),a.extra==="urgent"&&(x[2]={id:"U",arm:"W",turn:"s",kind:"urgent"});let M=a.exit==="park";l=[],c=M?{order:[["A","C"],["me"]],blocked:[],pairs:["A","C"].map(w=>({first:w,second:"me",why:"park"}))}:W0(x,m),d=c.blocked.length?["C","U","B","A","me"].filter(w=>c.blocked.includes(w)):[];let y={},S=d.length?[...c.order,...d.map(w=>[w])]:c.order;for(let w of S)for(let _ of w){let v=x.find(G=>G.id===_),R=M&&_==="me",P=R?f.route():gM(v),A=v.arm==="S"||v.arm==="N"?Zt:on,I=R?f.line:A+14-nc-.35,D=r[_],E=d.length?d.slice(0,d.indexOf(_)).filter(G=>y[G]).map(G=>({first:G})):c.pairs.filter(G=>G.second===_&&y[G.first]),N=Math.max(d[0]===_?o+1.3:0,...E.map(G=>{let se=y[G.first];return g(se,P,I,R?9:26)})),O=m[v.arm],B=3+{me:0,A:.35,C:.2,B:.5,U:.9}[_],V={from:R?f.from:I-26,v0:R?3.4:8,vmax:v.kind==="urgent"?9.5:8.3,front:D.fo},H=new jt(P,b(V,0)),j=B-(H.when(I)-H.start),$=d.includes(_)||R?[{s:I,until:N,min:.8}]:O==="stop"?[{s:I,until:N,min:1.1}]:N>B-.2?[{s:I,until:N}]:[],ie=y[_]=new jt(P,{...b(V,j),stops:$});ie.v=v,ie.body=D,l.push(ie)}for(let[w,_]of Object.entries(r))_.visible=!!y[w];u=Math.max(...l.map(w=>w.when(w.path.length-14+w.body.len))),h=Math.max(...l.map(w=>{let _=w.path.length-14,v=w.path.at(_);return w.when(_-(Math.abs(v.x)>on-1?17:9))}));for(let[w,_]of Object.entries(n))for(let v of _)v.visible=w===a.sign;for(let w of["S","E","N","W"])t[w].stop.visible=m[w]==="stop",t[w].yield.visible=m[w]==="yield"}let b=(m,x)=>({...m,start:x});function g(m,x,M,y){let S=-1;for(let v=0;v<m.path.length;v+=.4){let R=m.path.at(v);for(let P=M;P<M+y;P+=.6){let A=x.at(P);if((R.x-A.x)**2+(R.y-A.y)**2<5.3){S=v;break}}}if(S>=0)return m.when(S+m.body.len+.4)-1.1;let w=x.at(M+5),_=1e9;for(let v=0;v<m.path.length;v+=.4){let R=m.path.at(v),P=(R.x-w.x)**2+(R.y-w.y)**2;P<_&&(_=P,S=v)}return m.when(S+m.body.len/2)}return p(),{group:s,radius:40,state:a,only:{exit:"no"},set(m,x){a[m]=x,m!=="exit"&&(a.exit="no"),p()},get duration(){return h},get gone(){return u},seat:()=>{let m=l.find(x=>x.v.id==="me");return m.when(m.path.length-(a.exit==="park"?18:30))},at(m){for(let x of l){let M=x.at(m);x.body.put(x.path,M.s,M.v,M.a),x.body.signal({t:m,blink:x.v.kind==="urgent"?null:x.v.turn==="l"?"l":x.v.turn==="r"?"r":null,brake:M.a<-.5||M.v<.05})}},controls:[{key:"sign",type:"choice",options:["none","AB1","AB4","AB3a","AB2","AB6"],signs:{AB1:"AB1",AB4:"AB4",AB3a:"AB3a",AB2:"AB2",AB6:"AB6"}},{key:"turn",type:"choice",options:["s","l","r"]},{key:"extra",type:"choice",options:["none","facing","four","urgent"]}],info:()=>c,read(){let m=[];return c.order.forEach((x,M)=>x.forEach(y=>{let S=c.pairs.filter(_=>_.second===y),w=S.find(_=>_.why!=="right")??S[0];m.push({badge:M+1,main:y==="me",key:w?"wait_"+w.why:"free",names:{x:y,y:w&&S.filter(_=>_.why===w.why).map(_=>_.first).sort()}})})),c.blocked.length&&m.push({badge:"?",key:"blocked",tone:"warn",main:!0}),m},labels:m=>{let x={};return m>=o&&d.forEach((M,y)=>{x[M]=y+1}),c.order.forEach((M,y)=>M.forEach(S=>{x[S]=y+1})),[...l.map(M=>({id:M.v.id,...d.length&&M.v.id==="me"&&m>=o&&m<o+2.6?{key:"wave"}:{},at:M.body,rank:x[M.v.id]??null})),...n[a.sign].map(M=>({id:M.userData.arm,kind:"sign",key:a.sign+M.userData.arm,sign:xf[a.sign].signs[M.userData.arm],at:M,hide:M.userData.arm==="N"}))]},begin:1.2,views:{oblique:{from:[25,33,43],to:[0,0,1],fov:26},plan:{from:[0,104,.01],to:[0,0,0],fov:26},driver:{of:()=>r.me}}}}function $s(s,e){for(let t of s){let n=t.drive.at(e),i=typeof t.blink=="function"?t.blink(n.s,e):t.blink??null;t.body.put(t.path,n.s,n.v,n.a),t.body.signal({t:e,blink:i,brake:n.a<-.5||n.v<.05}),t.now=n}}function q0(s,e,t,n,i=2.3){let r=-1;for(let a=0;a<s.path.length;a+=.4){let o=s.path.at(a);for(let l=t;l<n;l+=.6){let c=e.at(l);if((o.x-c.x)**2+(o.y-c.y)**2<i*i){r=a;break}}}return r<0?0:s.drive.when(r+s.body.len+.4)}var za=(s,e="paint")=>{let t=new oe(s.geometry(),ft()[e]);return t.receiveShadow=!0,t.renderOrder=1,t},ic=(s,e,t,n)=>Tt.through([[s,e],[t,n]]),An=class extends oe{constructor(e,t=.72,n=.018){super(new dn(1,1).rotateX(-Math.PI/2),new At({color:e,transparent:!0,opacity:t,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.position.y=n,this.renderOrder=3}span(e,t,n,i){return this.visible=t-e>.01&&i-n>.01,this.position.x=(e+t)/2,this.position.z=(n+i)/2,this.scale.set(Math.max(.01,t-e),1,Math.max(.01,i-n)),this}},vt={yellow:15905792,red:13837882,blue:3108832,green:2071907,white:16777215},zt=(s,e,t)=>new F(s,e,t),_t=(s,e,t)=>{let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)};function Qs(s,e,t){for(let n of[1,-1])for(let i=-e/2+.3;i<e/2-.3;i+=6.5)s.white.rect(i+1.5,n*(t-.25),Math.min(3,e/2-i),.14)}var cn=7,Tn=34,sc=6,Ni=13;function yf(){let s=new Dt({w:2*Tn,d:2*Tn,ground:"pavement"}),e=s.bin;s.road([[-Tn,-cn],[-cn,-cn,sc],[-cn,-Tn],[cn,-Tn],[cn,-cn,sc],[Tn,-cn],[Tn,cn],[cn,cn,sc],[cn,Tn],[-cn,Tn],[-cn,cn,sc],[-Tn,cn]]);for(let[x,M]of[[1,1],[-1,1],[1,-1],[-1,-1]])s.pavement([[x*cn,M*cn,sc],[x*Tn,M*cn],[x*Tn,M*Tn],[x*cn,M*Tn]]);Lt(e,{x:20,z:-18,w:14,d:10,floors:3,seed:3,shop:!0}),Lt(e,{x:-20,z:-18,w:13,d:10,floors:3,seed:6,wall:"wall2"}),Lt(e,{x:-23,z:21,w:12,d:10,floors:2,seed:9,wall:"wall3",rot:Math.PI});for(let[x,M,y]of[[14,13,1],[22,13,2],[30,13,3],[14,22,5]])Pt(e,{x,z:M,seed:y,h:7,r:2.2});Es(e,{x:9.2,z:30,rot:-Math.PI/2}),Es(e,{x:-9.2,z:-28,rot:Math.PI/2});for(let[x,M]of[[0,1],[0,-1],[1,0],[-1,0]]){let y=x?Math.PI/2:0,S=(w,_,v,R)=>{let P=(w+_)/2;s.white.rect(x*P+M*v,M*P-x*v,R,_-w,y)};S(Ni,Tn,0,.15);for(let w of[3.5,-3.5])for(let _=Ni;_<Tn-1;_+=4.33)S(_,Math.min(Tn,_+3),w,.12);S(Ni,Ni+.5,3.5,6.7)}s.done();for(let[x,M,y,S]of[[8,Ni+.6,0,"feuV"],[-8,-Ni-.6,Math.PI,"feuV"],[Ni+.6,-8,Math.PI/2,"feuR"],[-Ni-.6,8,-Math.PI/2,"feuR"]])s.add(Bt([S],{x,z:M,rot:y,size:1.3}));let t=Tn+12,n=Tt.through([[1.75,t],[1.75,-5.2,4.6],[-t,-5.2]]),i=Tt.through([[1.75,t],[1.75,-1.75,10.5],[-t,-1.75]]),r=x=>new Tt(x.p.map(M=>M.clone().multiplyScalar(-1))),a=new wn(.01);for(let x of[i,r(i)])a.line(x,.12,{dash:[.5,.5],from:t-8.8,to:t+7.7});let o=za(a);s.add(o);let l=(x,M)=>{let y=new wn(.02);y.line(x,.26,{from:t-Ni,to:x.length-t+Ni});let S=new oe(y.geometry(),new At({color:M,transparent:!0,opacity:.85,depthWrite:!1,toneMapped:!1}));return S.renderOrder=2,s.add(S),S},c={fr:[l(n,vt.blue),l(r(n),vt.yellow)],ind:[l(i,vt.blue),l(r(i),vt.yellow)]},h=qe(He.me),u=qe(He.a),d=qe(He.c);s.add(h,u,d);let f={style:"fr",extra:"none"},p=[],b=0,g=0;function m(){let x=f.style==="fr"?n:i,M=t-Ni-.4,y={from:M-20,v0:7,vmax:7,front:.8},S={id:"B",body:u,path:r(x),drive:new jt(r(x),y),blink:"l"},w=[S],_=0;if(f.extra==="straight"){let R=Tt.through([[-5.25,-t],[-5.25,t]]);w.push({id:"A",body:d,path:R,drive:new jt(R,{...y,from:M-32,vmax:8})}),_=Math.max(0,q0(w[1],x,M+6,M+34)-.9)}let v=M+(f.style==="fr"?14.2:8);w.push({id:"me",body:h,path:x,drive:new jt(x,{...y,stops:_?[{s:v,until:_}]:[]}),blink:"l"}),p=w,g=Math.max(...w.map(R=>R.drive.when(R.path.length-14+R.body.len))),b=Math.max(...w.map(R=>R.drive.when(R.path.length-20))),d.visible=f.extra==="straight",o.visible=f.style==="ind";for(let[R,P]of Object.entries(c))for(let A of P)A.visible=R===f.style}return m(),{group:s,radius:46,state:f,still:4.4,set(x,M){f[x]=M,m()},get duration(){return b},get gone(){return g},at(x){$s(p,x)},controls:[{key:"style",type:"choice",options:["fr","ind"]},{key:"extra",type:"choice",options:["none","straight"]}],read:()=>[{key:f.style,main:!0},...f.extra==="straight"?[{key:"straight",names:{x:"A"},main:!0}]:[]],labels:()=>p.map(x=>({id:x.id,at:x.body})),run:()=>p,views:{oblique:{from:[30,44,48],to:[0,0,0],fov:26},plan:{from:[0,88,.01],to:[0,0,0],fov:26},driver:{of:()=>h}}}}var hi=18,X0=9,j0=15.7,K0=11.3,Or=1.75,bM=3.5,Pn=44,yi=13,Mf=s=>s*Math.PI/180;function J0(s,e,t){let n=t(0),i=t(e-s),r=Math.acos((Or+yi)/(n+yi)),a=Math.acos((Or+yi)/(i+yi)),o=[],l=(n+yi)*Math.sin(r),c=(i+yi)*Math.sin(a);o.push([Or,Pn+14],[Or,l]);for(let y=1;y<=16;y++){let S=r*y/16;o.push([Or+yi-yi*Math.cos(S),l-yi*Math.sin(S)])}let h=Math.PI/2-r,u=Mf(e-s)-(Math.PI/2-a),d=Math.ceil((u-h)*20);for(let y=1;y<=d;y++){let S=h+(u-h)*y/d,w=t(S*180/Math.PI);o.push([w*Math.sin(S),w*Math.cos(S)])}let f=[];for(let y=15;y>=0;y--){let S=a*y/16;f.push([-(Or+yi-yi*Math.cos(S)),c-yi*Math.sin(S)])}f.push([-Or,Pn+14]);let p=Mf(e-s),b=Math.cos(p),g=Math.sin(p);for(let[y,S]of f)o.push([y*b+S*g,-y*g+S*b]);let m=Mf(s),x=Math.cos(m),M=Math.sin(m);return new Tt(mf(o.map(([y,S])=>new ae(y*x+S*M,-y*M+S*x)),.2))}function Sf(){let s=new Dt({w:2*Pn,d:2*Pn,ground:"grass"}),e=s.bin,t=ft(),n=7,i=bM,r=Math.sqrt(hi*hi-i*i);s.road([[-i,-Pn],[i,-Pn],[i,Pn],[-i,Pn]]),s.road([[-Pn,-i],[Pn,-i],[Pn,i],[-Pn,i]]);let a=9,o=Math.sqrt((hi+a)**2-(i+a)**2),l=Math.atan2(o,i+a),c=[];for(let A=0;A<=14;A++){let I=Math.PI+l*A/14;c.push([i+a+a*Math.cos(I),o+a*Math.sin(I)])}for(let A=0;A<4;A++)for(let I of[1,-1]){let D=A*Math.PI/2,E=Math.cos(D),N=Math.sin(D),O=[[0,o],...c,[0,0]].map(([K,V])=>{let H=I*K;return[H*E+V*N,-H*N+V*E]}),B=new oe(ns(Di(O),-.07,-.001,0),t.asphalt);B.receiveShadow=!0,s.add(B)}let h=new oe(ns(df(0,0,hi),-.07,0,0,96),t.asphalt);h.receiveShadow=!0,s.add(h);for(let[A,I,D]of[[.14,X0,"kerb"],[.3,X0-1.4,"grass"]]){let E=new oe(ns(df(0,0,I),-.05,A,.04,72),t[D]);E.receiveShadow=E.castShadow=!0,s.add(E)}Pt(e,{x:0,z:0,h:8.5,r:2.9,seed:4});for(let[A,I,D]of[[3.6,2.2,5],[-3.2,2.8,6],[.4,-4.2,7]])Pt(e,{x:A,z:I,h:4.2,r:1.4,seed:D});Lt(e,{x:31,z:-31,w:13,d:10,seed:2,rot:0}),Lt(e,{x:-31,z:-30,w:12,d:10,seed:5,wall:"wall2"}),Lt(e,{x:-33,z:30,w:10,d:9,seed:8,wall:"wall3",rot:Math.PI/2});for(let[A,I,D]of[[24,22,11],[33,20,12],[22,33,13],[-20,24,14],[-21,-20,15],[20,-20,16]])Pt(e,{x:A,z:I,h:7,r:2.3,seed:D});Xt(e,8,40,38,40);let u=new Tt(Array.from({length:200},(A,I)=>new ae(13.5*Math.sin(I/199*2*Math.PI),13.5*Math.cos(I/199*2*Math.PI))));s.white.line(u,.13,{dash:[1.5,2.6]});let d=new wn(.01);for(let A=0;A<4;A++){let I=A*Math.PI/2,D=Math.cos(I),E=Math.sin(I),N=(K,V)=>[K*D+V*E,-K*E+V*D],[O,B]=N(0,(hi+5+Pn)/2);s.white.rect(O,B,.14,Pn-hi-5,-I);for(let K=.45;K<i;K+=1){let[V,H]=N(K,hi+1.2);d.rect(V,H,.5,.5,-I)}}let f=za(d);s.add(f),s.done();let p=[];for(let A=0;A<4;A++){let I=A*Math.PI/2,D=Math.cos(I),E=Math.sin(I),N=($,ie)=>[$*D+ie*E,-$*E+ie*D],[O,B]=N(i+1.6,hi+1.6),[K,V]=N(i+1.6,hi+12),H=Bt(["AB3a"],{x:O,z:B,rot:I,size:1.2}),j=Bt(["AB25"],{x:K,z:V,rot:I,size:1.2});H.userData.i=j.userData.i=A,H.userData.id="AB3a",j.userData.id="AB25",p.push(H,j),s.add(H,j)}let b=qe(He.me),g=qe(He.a);s.add(b,g);let m={kind:"gira",exit:"left"},x=[],M=0,y=0,S=0,w=()=>j0,_=A=>I=>K0+(j0-K0)*_t(A-88,A-52,I),v={right:[90,w],ahead:[180,w],left:[270,_(270)],back:[360,_(360)]};function R(){let[A,I]=v[m.exit],D=J0(0,A,I),E=J0(270,450,w),N=.8,O=Pn+14-hi-1.7,B={from:O-20,v0:8,vmax:8.3,front:N,lat:3},K={from:Pn+14-hi-9,v0:6,vmax:7,front:N,lat:3},V=G=>{let se=D.at(G),ge=Math.atan2(se.x,se.y)*180/Math.PI;return(ge<-20||ge<0&&G>D.length/2)&&(ge+=360),Math.hypot(se.x,se.y)>hi+3?G<D.length/2?-1:999:ge},H=G=>{let se=V(G-1);if(m.exit==="right")return"r";let ge=A-90;return se===-1?A>180?"l":null:se>ge+4?se<990||G<D.length-Pn+6?"r":null:A>180?"l":null},j=E.nearest(-6,15.2),$,ie;if(m.kind==="gira"){ie=new jt(E,{...K,start:.4});let G=ie.when(E.nearest(6.5,14.5)+4);$=new jt(D,{...B,stops:[{s:O,until:G}]}),S=0}else{$=new jt(D,{...B});let G=$.when(D.nearest(13.5,8)+3);ie=new jt(E,{...K,start:.4,stops:[{s:j,until:G}]}),S=1}x=[{id:"me",body:b,path:D,drive:$,blink:H},{id:"A",body:g,path:E,drive:ie,blink:G=>{let se=E.at(G);return G>E.length/2&&se.x>6&&Math.hypot(se.x,se.y)<hi+12?"r":null}}],y=Math.max(...x.map(G=>G.drive.when(G.path.length-14+G.body.len))),M=Math.max(...x.map(G=>G.drive.when(G.path.length-(G.id==="me"&&m.exit==="right"?28:20))));for(let G of p)G.visible=m.kind==="gira";f.visible=m.kind==="gira"}R();let P=()=>b.blinking??"none";return{group:s,radius:58,state:m,still:3.4,set(A,I){m[A]=I,R()},get duration(){return M},get gone(){return y},at(A){$s(x,A)},liveRead:!0,run:()=>x,controls:[{key:"exit",type:"choice",options:["right","ahead","left","back"]},{key:"kind",type:"choice",options:["gira","place"]}],read:()=>[{key:S?"place":"gira",names:{x:"A"},main:!0},{key:"lane_"+m.exit},{key:"lamp_"+P(),main:!0}],labels:()=>[...x.map(A=>({id:A.id,at:A.body})),...p.filter(A=>A.visible&&A.userData.i!==2).map(A=>({id:A.userData.id,kind:"sign",key:A.userData.id+A.userData.i,sign:A.userData.id,at:A,hide:A.userData.i!==0}))],views:{oblique:{from:[34,58,62],to:[0,0,1],fov:26},plan:{from:[0,116,.01],to:[0,0,0],fov:26},driver:{of:()=>b}}}}var Rs=(s,e=.85,t=0)=>new at({color:s,roughness:e,emissive:s,emissiveIntensity:t}),Y0=(s,e,t,n=1)=>{let i=[e[0]-s[0],e[1]-s[1],e[2]-s[2]],r=Math.min(Math.hypot(...i),2*t-.001),a=Math.sqrt(t*t-r*r/4),o=Math.hypot(i[1],i[2])||1;return[(s[0]+e[0])/2,(s[1]+e[1])/2+i[2]/o*a*n,(s[2]+e[2])/2-i[1]/o*a*n]},kr=class extends Ie{constructor({top:e=4876938,leg:t=3817542,skin:n=14202780,hair:i=3813160,hat:r=null,vest:a=null,height:o=1.72,glow:l=0}={}){super(),this.c={top:Rs(e),leg:Rs(t),skin:Rs(n,.75),hair:Rs(i),shoe:Rs(2106150),glove:Rs(16053488,.8,.15),vest:a&&Rs(a,.7,.25),band:Rs(15330800,.4,l||.2),hat:r&&Rs(r,.6)},this.high=o,this.k=o/1.72,this.fig=new Ie,this.fig.scale.setScalar(this.k),this.add(this.fig);let c=new oe(new dn(.9,.9).rotateX(-Math.PI/2),Ks());c.position.y=.016,c.renderOrder=2,this.add(c),this.under=c,this.set({})}set({walk:e=null,arms:t={},head:n=0}){let i=this.c,r=this.fig;r.traverse(f=>f.isMesh&&f.geometry.dispose()),r.clear();let a=(...f)=>{for(let p of f)p.castShadow=!0;r.add(...f)},o=e==null?0:.018*Math.cos(e*Math.PI*2),l=.93+o;for(let f of[1,-1]){let p=e==null?0:e*Math.PI+(f>0?0:Math.PI),b=[f*.1,.06+(e==null?0:.11*Math.max(0,Math.cos(p))),e==null?0:.31*Math.sin(p)],g=[f*.095,l,0],m=Y0(g,b,.45);a(an(g,m,.078,i.leg),an(m,b,.056,i.leg));let x=je(.1,.09,.26,i.shoe,b[0],b[1]-.015,b[2]+.05,.035);a(x);let M=[f*.2,1.42+o,0],y=[f*.27,.86+o,.06+(e==null?0:-.24*Math.sin(p))],S=t[f>0?"l":"r"]??y,w=Y0(M,S,.292,-1);a(an(M,w,.052,i.top),an(w,S,.042,i.top));let _=new oe(new fn(.056,14,10),i.vest?i.glove:i.skin);_.position.set(...S),_.scale.set(.75,1.15,1),a(_)}let c=an([0,1+o,0],[0,1.36+o,0],.155,i.vest??i.top);if(c.scale.x=1.22,a(c),i.vest)for(let f of[1.1,1.28]){let p=new oe(new Mt(.16,.16,.05,24),i.band);p.position.y=f+o,p.scale.x=1.22,a(p)}a(an([0,1.5+o,0],[0,1.55+o,0],.05,i.skin));let h=new Ie;h.position.set(0,1.62+o,0),h.rotation.y=n;let u=new oe(new fn(.105,22,16),i.skin);u.scale.set(.86,1.12,.98);let d=new oe(new fn(.018,8,6),i.skin);if(d.position.set(0,-.005,.104),h.add(u,d),i.hat){let f=new oe(new Mt(.115,.104,.085,24),i.hat),p=new oe(new Mt(.112,.112,.012,24),i.shoe);f.position.y=.105,p.position.set(0,.066,.05),h.add(f,p)}else{let f=new oe(new fn(.112,20,12,0,Math.PI*2,0,Math.PI*.55),i.hair);f.position.set(0,.022,-.014),f.rotation.x=-.3,h.add(f)}return h.traverse(f=>{f.isMesh&&(f.castShadow=!0)}),r.add(h),this}stand(e,t,n){return this.position.set(e,this.floor??0,t),this.rotation.y=Math.PI-n,this}top(e){return e.set(0,this.high+.18,0).applyMatrix4(this.matrixWorld)}};var Gt=3.5,$t=28,rc=5,Cs=9;function wf(){let s=new Dt({w:2*$t,d:2*$t,ground:"pavement"}),e=s.bin;s.road([[-$t,-Gt],[-Gt,-Gt,rc],[-Gt,-$t],[Gt,-$t],[Gt,-Gt,rc],[$t,-Gt],[$t,Gt],[Gt,Gt,rc],[Gt,$t],[-Gt,$t],[-Gt,Gt,rc],[-$t,Gt]]);for(let[p,b]of[[1,1],[-1,1],[1,-1],[-1,-1]])s.pavement([[p*Gt,b*Gt,rc],[p*$t,b*Gt],[p*$t,b*$t],[p*Gt,b*$t]]);Lt(e,{x:15,z:-15,w:13,d:9,floors:2,seed:13,shop:!0}),Lt(e,{x:-16,z:-15,w:13,d:9,floors:3,seed:16,wall:"wall2"}),Lt(e,{x:-18,z:16,w:11,d:9,floors:2,seed:19,wall:"wall3",rot:Math.PI});for(let[p,b,g]of[[11,10,1],[19,10,2],[11,19,3]])Pt(e,{x:p,z:b,seed:g+100,h:6.6,r:2.1});for(let[p,b]of[[0,1],[0,-1],[1,0],[-1,0]]){let g=p?Math.PI/2:0,m=(Cs+$t)/2;s.white.rect(p*m,b*m,.14,$t-Cs,g);for(let x=.4;x<Gt-.2;x+=.95)s.white.rect(p*Cs+b*x,b*Cs-p*x,.55,.15,g)}s.done();for(let[p,b,g,m]of[[4.6,Cs+.3,0,"feuR"],[-4.6,-Cs-.3,Math.PI,"feuR"],[Cs+.3,-4.6,Math.PI/2,"feuV"],[-Cs-.3,4.6,-Math.PI/2,"feuV"]])s.add(Bt([m],{x:p,z:b,rot:g,size:1.2}));let t=new kr({top:1911882,leg:1778224,vest:14278689,hat:1911882,glow:.4,height:1.8});s.add(t);let n=qe(He.me),i=qe(He.a);s.add(n,i);let r={pose:"side"},a,o,l,c=(p,b,g,m)=>Tt.through([[p,b],[g,m]]),h=c(Gt/2,$t+14,Gt/2,-$t-14),u=c($t+14,-Gt/2,-$t-14,-Gt/2),d={side:{h:Math.PI/2,arms:"out",me:1,A:0},front:{h:Math.PI,arms:"out",me:0,A:1},back:{h:0,arms:"out",me:0,A:1},up:{h:Math.PI,arms:"up",me:0,A:0}};function f(){let p=d[r.pose],b=$t+14-Cs-.45,g={from:b-14.5,v0:8,vmax:8,front:.8},m=(M,y,S,w)=>({id:M,body:y,path:S,drive:new jt(S,{...g,stops:w?[]:[{s:b,until:1e4}]}),go:w});a=[m("me",n,h,p.me),m("A",i,u,p.A)];let x=a.filter(M=>M.go);l=x.length?Math.max(...x.map(M=>M.drive.when(M.path.length-14+M.body.len))):7.5,o=x.length?Math.max(...x.map(M=>M.drive.when(M.path.length-20))):7.5}return f(),{group:s,radius:38,state:r,still:6,set(p,b){r[p]=b,f()},get duration(){return o},get gone(){return l},at(p){$s(a,p);let b=d[r.pose],g=Math.min(1,p/.7),m=.27+.48*g,x=.86+.54*g;t.set({arms:b.arms==="up"?{r:[-.22,.86+1.1*g,.08]}:{l:[m,x,.02],r:[-m,x,.02]}}).stand(0,0,b.h)},controls:[{key:"pose",type:"choice",options:["side","front","back","up"]}],read:()=>[{key:r.pose,main:!0,tone:r.pose==="side"?null:"bad"}],labels:()=>[...a.map(p=>({id:p.id,at:p.body})),{id:"cop",at:t}],views:{oblique:{from:[9.5,11,24],to:[.5,.2,2.2],fov:32},plan:{from:[0,70,.01],to:[0,0,0],fov:26},driver:{of:()=>n,fov:50}}}}var Af=[{id:"town",x:62,plates:["EB10:VERNAY"]},{id:"z30",x:150,plates:["B30"]},{id:"z30end",x:205,plates:["B51"]},{id:"out",x:270,plates:["EB20:VERNAY"]},{id:"b70",x:296,plates:["B14:70"]}];function Tf(s){return s<62?80:s<150?50:s<205?30:s<270?50:s<296?80:s<334?70:80}var Nh=384,Fi=3.25,Kt=-Nh/2;function Ef(){let s=new Dt({w:Nh,d:34,ground:"grass"}),e=s.bin,t=Kt+62,n=Kt+270,i=[Kt+110,Kt+330];s.road([[Kt,-Fi],[-Kt,-Fi],[-Kt,Fi],[Kt,Fi]]);for(let p of i)s.road([[p-2.6,-17],[p+2.6,-17],[p+2.6,17],[p-2.6,17]]);for(let p of[1,-1])for(let[b,g]of[[t+6,i[0]-2.6],[i[0]+2.6,n-6]])s.pavement([[b,p*Fi],[g,p*Fi,3],[g,p*(Fi+13)],[b,p*(Fi+13)]].map(m=>m));for(let p=Kt+.5;p<-Kt-3;p+=13)i.some(b=>Math.abs(p+1.5-b)<6)||s.white.rect(p+1.5,0,3,.12);let r=0;for(let p=t+16;p<n-10;p+=14.5)Math.abs(p-i[0])<9||(r++,Lt(e,{x:p,z:-11.6,w:10+r%3,d:8,floors:r%4===1?3:2,seed:r,wall:["wall","wall2","wall3"][r%3],shop:r%3===0}),r%3!==1&&Pt(e,{x:p+3,z:13.2,h:5,r:1.6,seed:r+120}));for(let p of[Kt+12,Kt+30,Kt+48,n+14,n+34,n+78,n+98])Pt(e,{x:p,z:-9-p%3,h:7,r:2.2,seed:Math.round(p)+300});Xt(e,Kt+4,8.5,t-4,8.5),Xt(e,n+6,8.5,i[1]-5,8.5),s.done();let a=Af.map(p=>{let b=Bt(p.plates,{x:Kt+p.x,z:Fi+1.5,rot:-Math.PI/2,size:1.15});return s.add(b),{...p,p:b}}),o=qe(He.me);s.add(o);let l=ic(Kt-10,Fi/2,-Kt+10,Fi/2),c={},h,u=0,d=()=>{let p=[];for(let b=0;b<Nh;b+=1)p.push({from:b+10,to:b+11,v:Math.min(26,Tf(b)/3.6*1.05)});h=[{id:"me",body:o,path:l,drive:new jt(l,{from:26,to:Nh-2,v0:20,vmax:26,limits:p,acc:3,dec:4})}]};d();let f=()=>u-10;return{group:s,radius:60,state:c,still:9,liveRead:!0,set(p,b){c[p]=b,d()},focus:()=>[Kt+f(),0],seek:p=>h[0].drive.when(p+10),get duration(){return h[0].drive.end-.5},at(p){$s(h,p),u=h[0].now.s},controls:[],read:()=>{let p=Tf(f()),b=[...Af].reverse().find(m=>m.x<=f()&&!m.cut),g=f()>334?"cut":null;return[{key:"now",badge:p,main:!0},{key:g??"why_"+(b?.id??"start")}]},labels:()=>[{id:"me",at:o},...a.filter(p=>Math.abs(p.x-f()-12)<34).map(p=>({id:p.id,kind:"sign",key:p.id,sign:p.plates[0],at:p.p}))],views:{oblique:{moving:()=>({from:[Kt+f()-18,20,34],to:[Kt+f()+10,0,0]}),fov:32},plan:{moving:()=>({from:[Kt+f()+10,74,.01],to:[Kt+f()+10,0,0]}),fov:30},driver:{of:()=>o}}}}function Rf(s){let e=ft(),t=new Map,n=new F,i=new Je,r=new Ie;s.updateMatrixWorld(!0),s.traverse(a=>{if(!a.isMesh)return;for(let g=a;g&&g!==s;g=g.parent)if(!g.visible)return;let o=a.geometry.index?a.geometry.toNonIndexed():a.geometry,l=o.attributes.position.count,c=new Float32Array(l*3),h=new Float32Array(l*3),u=new Float32Array(l*2),d=o.attributes;i.getNormalMatrix(a.matrixWorld);for(let g=0;g<l;g++)n.fromBufferAttribute(d.position,g).applyMatrix4(a.matrixWorld).toArray(c,g*3),n.fromBufferAttribute(d.normal,g).applyMatrix3(i).normalize().toArray(h,g*3),d.uv&&(u[g*2]=d.uv.getX(g),u[g*2+1]=d.uv.getY(g));if(a.matrixWorld.determinant()<0)for(let g=0;g<l;g+=3)for(let[m,x]of[[c,3],[h,3],[u,2]])for(let M=0;M<x;M++){let y=m[(g+1)*x+M];m[(g+1)*x+M]=m[(g+2)*x+M],m[(g+2)*x+M]=y}let f=new gt;f.setAttribute("position",new tt(c,3)),f.setAttribute("normal",new tt(h,3)),f.setAttribute("uv",new tt(u,2));let p=a.material.uuid;t.has(p)||t.set(p,{mat:a.material,list:[],cast:!1,receive:!1,order:a.renderOrder});let b=t.get(p);b.list.push(f),b.cast||=a.castShadow,b.receive||=a.receiveShadow});for(let{mat:a,list:o,cast:l,receive:c,order:h}of t.values()){let u=new oe(Fa(o),a);u.castShadow=l&&a!==e.glass,u.receiveShadow=c,u.renderOrder=h,r.add(u)}return r}function Z0(s){let e=ft(),t=[];s.traverse(n=>{if(!n.isMesh)return;let i=n;for(;i&&!/^(interior|underbody|wheel_..)/.test(i.name)&&i!==s;)i=i.parent;/^(interior|underbody)/.test(i?.name??"")&&t.push(n)});for(let n of t)n.visible=!1;for(let n of s.wheels){n.traverse(a=>{a.isMesh&&(a.castShadow=!1,a.material===e.rubber&&(a.visible=!1))});let i=Math.sign(n.getWorldPosition(new F).applyMatrix4(s.matrixWorld.clone().invert()).x)||1,r=new oe(new Mt(s.rad,s.rad,.2,26).rotateZ(Math.PI/2),e.rubber);r.position.x=-i*.012,r.castShadow=!0,n.add(r)}return s}function $0(s){let e=new Set([...s.blinkers.l,...s.blinkers.r,...s.brakes]),t=s.body.children.filter(i=>i.isMesh&&!e.has(i)),n=new Ie;return n.add(...t),s.body.add(Rf(n)),s}var ig=.93,Ga=.45,er=.292,sg=.06,Cf=1.72,xM=14278689,_M=15330800,On=(s,e,t)=>Math.min(t,Math.max(e,s)),Uh=s=>s*s*(3-2*s),vM=new F(0,-1,0),Ps=new F,Q0=new F,eg=new F,tg=new F,yM=new Cn,ac=new ii;function MM({top:s,leg:e,skin:t,hair:n,bag:i}){let r=[],a=new Ue,o=new Ue,l=(h,u,d,{vest:f=null,glow:p=0}={})=>{let b=u.index?u.toNonIndexed():u,g=b.attributes.position.count;b.deleteAttribute("uv"),a.set(d),o.set(f??d);let m=(M,y)=>{let S=new Float32Array(g*y.length);for(let w=0;w<S.length;w++)S[w]=y[w%y.length];b.setAttribute(M,new tt(S,y.length))};m("color",[a.r,a.g,a.b]),m("wear",[o.r,o.g,o.b,f==null?0:1]),m("glow",[p]),m("skinWeight",[1,0,0,0]);let x=new Uint16Array(g*4);for(let M=0;M<g;M++)x[M*4]=h;b.setAttribute("skinIndex",new gr(x,4)),r.push(b)},c=(h,u,d,f=1)=>new bs(h,u,4,12).scale(f,1,1).translate(0,d,0);l(0,c(.155,.36,.25,1.22),s,{vest:xM,glow:.22}),l(0,c(.05,.05,.595),t),l(0,c(.125,.06,.02,1.28),e);for(let h of[.17,.35])l(0,new Mt(.16,.16,.05,24,1,!0).scale(1.22,1,1).translate(0,h,0),s,{vest:_M,glow:.3});i&&l(0,new $i(.27,.36,.15,2,.05).translate(0,.3,-.2),i),l(1,new fn(.105,22,16).scale(.86,1.12,.98),t),l(1,new fn(.018,8,6).translate(0,-.005,.104),t),l(1,new fn(.112,20,12,0,Math.PI*2,0,Math.PI*.55).rotateX(-.3).translate(0,.022,-.014),n);for(let h of[0,1]){let u=2+h*5;l(u,c(.078,Ga,-Ga/2),e),l(u+1,c(.056,Ga,-Ga/2),e),l(u+2,new $i(.1,.09,.26,2,.035).translate(0,-.015,.05),2106150),l(u+3,c(.052,er,-er/2),s),l(u+4,c(.042,er,-er/2),s),l(u+4,new fn(.056,14,10).scale(.75,1.15,1).translate(0,-er-.01,0),t)}return Fa(r)}function SM(){let s=new at({vertexColors:!0,roughness:.85}),e=s.userData.vest={value:0};return s.onBeforeCompile=t=>{t.uniforms.vest=e,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 wear; attribute float glow; uniform float vest; varying float vGlow;`).replace("#include <color_vertex>",`#include <color_vertex>
vColor.rgb = mix(vColor.rgb, wear.rgb, wear.a * vest); vGlow = glow * wear.a * vest;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vColor.rgb * vGlow;`)},s.customProgramCacheKey=()=>"walker",s}var tr=class extends Ie{constructor({top:e=4876938,leg:t=3817542,skin:n=14202780,hair:i=3813160,height:r=Cf,bag:a=null}={}){super(),this.k=r/Cf,this.high=r,this.fig=new Ie,this.fig.scale.setScalar(this.k),this.add(this.fig),this.bones=Array.from({length:12},()=>new Hs),this.fig.add(...this.bones),this.cloth=SM();let o=this.mesh=new br(MM({top:e,leg:t,skin:n,hair:i,bag:a}),this.cloth);o.castShadow=!0,o.receiveShadow=!1,o.frustumCulled=!1,this.fig.add(o),o.bind(new xr(this.bones,this.bones.map(()=>new We)),new We);let l=this.under=new oe(new dn(.9,.9).rotateX(-Math.PI/2),Ks());l.position.y=.016,l.renderOrder=2,this.add(l),this.hand=[new F,new F],this.crown=new F(0,Cf,0),this.acts=[],this.pose({x:0,z:0,h:0})}set vest(e){this.cloth.userData.vest.value=e?1:0}play(e){return this.acts=e,this}at(e){let t=this.acts[0];for(let n of this.acts)n.from<=e&&(t=n);return this.pose(t.at(On(e,t.from,t.to)))}pose({x:e,z:t,h:n,y:i=0,hip:r=ig,lean:a=0,tilt:o=0,feet:l,hands:c=[],head:h=0,nod:u=0,knees:d=0}){let f=this.k,p=Math.sin(n),b=Math.cos(n),g=this.bones;this.position.set(e,i,t),this.rotation.y=Math.PI-n,this.x=e,this.z=t,this.h=n;let m=(y,S)=>S.set((-(y[0]-e)*b-(y[2]-t)*p)/f,(y[1]-i)/f,((y[0]-e)*p-(y[2]-t)*b)/f),x=[0,1].map(y=>l?m(l[y],new F):new F(y?-.1:.1,sg,0));for(let y of x){let S=(2*Ga-.006)**2-y.z*y.z-(Math.abs(y.x)-.095)**2;S>0&&(r=Math.min(r,y.y+Math.sqrt(S)))}let M=yM.setFromEuler(ac.set(a,0,o));g[0].position.set(0,r,0),g[0].quaternion.copy(M),Ps.set(0,.69,0).applyQuaternion(M),g[1].position.set(Ps.x,Ps.y+r,Ps.z),g[1].quaternion.setFromEuler(ac.set(a*.45+u,h,0,"YXZ")),ac.order="XYZ",this.crown.set(Ps.x,Ps.y+r+.12,Ps.z);for(let y of[0,1]){let S=y?-1:1,w=2+y*5,_=x[y],v=l?.[y][3]==null?0:n-l[y][3],R=Ps.set(S*.095,r,0),P=ng(R,_,Ga,Q0.set(S*d*1.6,d*.4,1),eg);Fh(g[w],R,P),Fh(g[w+1],P,_),g[w+2].position.copy(_),g[w+2].quaternion.setFromEuler(ac.set(l?.[y][4]??0,v,0,"YXZ")),ac.order="XYZ";let A=Ps.set(S*.2,.49,0).applyQuaternion(M);A.y+=r;let I=c[y],D=I?tg.set(...I):tg.set(S*.27,r-.07,.06-On(_.z,-.5,.5)*.62);I||(D.z+=Math.sin(a)*.4);let E=D.distanceTo(A);E>2*er-.004&&D.sub(A).multiplyScalar((2*er-.004)/E).add(A);let N=ng(A,D,er,Q0.set(S*.35,-.25,-1),eg);Fh(g[w+3],A,N),Fh(g[w+4],N,D),this.hand[y].copy(D)}return this.hip=r,this}grip(e,t){let n=this.hand[e],i=this.k,r=Math.sin(this.h),a=Math.cos(this.h);return t.set(this.x+(-n.x*a+n.z*r)*i,this.position.y+n.y*i,this.z+(-n.x*r-n.z*a)*i)}top(e){return e.set(this.crown.x*this.k,this.crown.y*this.k+.16,this.crown.z*this.k).applyMatrix4(this.matrixWorld)}};function ng(s,e,t,n,i){let r=e.x-s.x,a=e.y-s.y,o=e.z-s.z,l=Math.max(1e-4,Math.hypot(r,a,o)),c=Math.min(l,2*t-.001),h=Math.sqrt(t*t-c*c/4),u=(n.x*r+n.y*a+n.z*o)/(l*l);return i.copy(n).addScaledVector(rg.set(r,a,o),-u).normalize().multiplyScalar(h),i.set(i.x+(s.x+e.x)/2,i.y+(s.y+e.y)/2,i.z+(s.z+e.z)/2)}var rg=new F,Fh=(s,e,t)=>{s.position.copy(e),s.quaternion.setFromUnitVectors(vM,rg.subVectors(t,e).normalize())},Pf=()=>0,If=(s,e,t,n,i,r,a=.1)=>{let o=(n?-a:a)*i,l=s-Math.cos(t)*o,c=e-Math.sin(t)*o;return[l,r(l,c)+sg*i,c,t,0]};function Ui(s,{from:e,v:t=1.3,acc:n=1.5,run:i=0,k:r=1,floor:a=Pf,look:o=null,arms:l=null}){let c=s instanceof Tt?s:Tt.through(s),h=c.length;t=Math.min(t,Math.sqrt(h*n)*.96);let u=new Hn(0,0).to(t,n).stopAt(h,n),d=(i?1.32:.52+.14*t)*r,f=Math.max(0,Math.round(h/d-1.5)),p=h/(f+1.5),b=[0,0];for(let S=0;S<=f;S++)b.push((.75+S)*p);b.push(h,h);let g=.3*r,m=b.map((S,w)=>w<2?0:i&&w<b.length-2?Math.max(.2*p,S-g):(b[w-1]+S)/2),x=S=>S<2?0:i?Math.max(0,Math.min(m[S]-.25*p,b[S-2]+g)):m[S-1]+.2*(m[S]-m[S-1]),M=e+u.end.t,y=(S,w)=>{let _=S;for(;_+2<b.length&&m[_+2]<=w;)_+=2;let v=K=>{let V=c.at(b[K]),H=c.heading(On(b[K],.2,h-.2));return If(V.x,V.y,H,S,r,a,i?.07:.1)},R=v(_),P=_+2<b.length,A=P?x(_+2):1/0,I=(w-b[_])/r,D=On((I-.12)/.3,0,1)*(i?.75:.5);if(w<=A){R[4]=D,R[1]+=Math.sin(D)*.16*r;let K=On((w-m[_])/(.14*p),0,1);return _>1&&(R[4]-=.22*(1-K)*(D?0:1)),R}let E=v(_+2),N=On((w-A)/(m[_+2]-A),0,1),O=Uh(N),B=(1-N)*(i?.75:.5)-.22*N*N;return[R[0]+(E[0]-R[0])*O,R[1]+(E[1]-R[1])*Uh(On(N*1.7,0,1))+Math.sin(Math.PI*N)*(i?.2:.075)*r+Math.sin(Math.max(0,B))*.16*r,R[2]+(E[2]-R[2])*O,R[3]+ag(R[3],E[3])*O,B]};return{from:e,to:M,L:h,when:S=>e+u.when(S),at(S){let w=u.at(S-e),_=On(w.s,0,h),v=c.at(_),R=c.heading(On(_,.2,h-.2)),P=i*Math.min(1,w.v/t),A=(a(v.x,v.y)+a(c.at(On(_+.18,0,h)).x,c.at(On(_+.18,0,h)).y)+a(c.at(On(_-.18,0,h)).x,c.at(On(_-.18,0,h)).y))/3,I=[y(0,_),y(1,_)],D=N=>((I[N][0]-v.x)*Math.sin(R)-(I[N][2]-v.y)*Math.cos(R))/r,E=l?l(S):P?[0,1].map(N=>[(N?-1:1)*(.27-.05*P),.86+.24*P,.06+.12*P-On(D(N),-.5,.5)*.6]):[];return{x:v.x,z:v.y,h:R,y:A,hip:ig-.05*P,lean:.03+.15*P+.02*w.a,feet:I,hands:E,head:o?o(S):0}}}}var ag=(s,e)=>Math.atan2(Math.sin(e-s),Math.cos(e-s));function Va(s,e,t,{from:n,to:i=n,k:r=1,floor:a=Pf,extra:o=null}){return{from:n,to:i,at:l=>({x:s,z:e,h:t,y:a(s,e),feet:[0,1].map(c=>If(s,e,t,c,r,a)),...o?.(l)??{}})}}function Mi(s,e,t,n,{from:i,dur:r=.8,k:a=1,floor:o=Pf,hands:l=null}){let c=ag(t,n);return{from:i,to:i+r,at(h){let u=(h-i)/r;return{x:s,z:e,h:t+c*Uh(u),y:o(s,e),hands:l?.(h)??[],feet:[0,1].map(d=>{let f=On((u-(d===(c>0?1:0)?.05:.5))/.45,0,1),p=If(s,e,t+c*Uh(f),d,a,o);return p[1]+=Math.sin(Math.PI*f)*.06*a,p})}}}}function Ha(s,{from:e,y:t=0}){let n=s.map(o=>o[0]),i=[];for(let[,o]of s)i.push({...i[i.length-1],...o});let r=Object.keys(i[0]),a=(o,l,c,h,u,d)=>{if(typeof l!="number")return l.map((x,M)=>a(o[M],l[M],c[M],h[M],u,d));let f=n[u+1]-n[u],p=u&&(c-l)*(l-o)>0?(c-o)/(n[u+1]-n[u-1]):0,b=u<n.length-2&&(h-c)*(c-l)>0?(h-l)/(n[u+2]-n[u]):0,g=d*d,m=g*d;return(2*m-3*g+1)*l+(m-2*g+d)*f*p+(3*g-2*m)*c+(m-g)*f*b};return{from:e,to:e+n[n.length-1],at(o){let l=o-e,c=0;for(;c<n.length-2&&n[c+1]<=l;)c++;let h=On((l-n[c])/(n[c+1]-n[c]),0,1),u={y:t};for(let d of r)u[d]=a((i[c-1]??i[c])[d],i[c][d],i[c+1][d],(i[c+2]??i[c+1])[d],c,h);return u}}}function og(s,e){return e==="dash"?{ok:!0,why:"dash"}:e==="mixed"?{ok:!0,why:"mixed"}:s==="velo"?{ok:!0,why:"straddle"}:{ok:!1,why:e}}var oc=(s,e=1)=>s/3.6*e,Oh=(s,e)=>(s/3.6)**2/(2*e);function cg(s,e,t,n=1){let i=e-oc(s,n);if(i<=0)return s;let r=(s/3.6)**2-2*t*i;return r<=0?0:Math.sqrt(r)*3.6}function cc(s,e,t){let n=0,i=1;for(let[r,a,o,l]of[[s[0],e[0]-s[0],t.x0,t.x1],[s[1],e[1]-s[1],t.z0,t.z1]]){if(Math.abs(a)<1e-9){if(r<=o||r>=l)return!1;continue}let c=(o-r)/a,h=(l-r)/a;n=Math.max(n,Math.min(c,h)),i=Math.min(i,Math.max(c,h))}return i-n>1e-6}function wM(s,e){let t=[[e.x0,e.z0],[e.x1,e.z0],[e.x1,e.z1],[e.x0,e.z1]],n=Math.atan2((e.z0+e.z1)/2-s[1],(e.x0+e.x1)/2-s[0]),i=r=>{let a=Math.atan2(r[1]-s[1],r[0]-s[0])-n;return Math.atan2(Math.sin(a),Math.cos(a))};return t.sort((r,a)=>i(r)-i(a)),[t[0],t[3]]}function lg(s,e,t){let[n,i]=wM(s,e),r=(o,l)=>[s[0]+(o[0]-s[0])*l,s[1]+(o[1]-s[1])*l],a=[n,r(n,60),r(i,60),i];for(let[o,l,c]of[[0,1,t.x0],[0,-1,t.x1],[1,1,t.z0],[1,-1,t.z1]]){let h=d=>l*(d[o]-c)>=0,u=[];if(a.forEach((d,f)=>{let p=a[(f+1)%a.length],b=h(d),g=h(p);if(b&&u.push(d),b!==g){let m=(c-d[o])/(p[o]-d[o]);u.push([d[0]+(p[0]-d[0])*m,d[1]+(p[1]-d[1])*m])}}),a=u,!a.length)return[]}return a}var hg=(s,e,t=1)=>oc(s,t)+Oh(s,e),ug={walker:{first:"walker",article:"R415-11",fine:135,points:6},child:{first:"child",article:"R415-11",fine:135,points:6},bus:{first:"bus",article:"R412-11",fine:35,points:0},velo:{first:"velo",article:"R415-3",fine:135,points:0}};var Qt=3.1,Is=1.55,Oi=30/3.6,ui=69,Wn=-66,Si=4,nr=-46,is=26.5,Lf=5.95,lc=-Math.PI/2,In=100,Br={x0:3.2,x1:5.2,z0:27.8,z1:33.4},hc=[[69,3.1],[48.2,3.1],[47.2,5.3],[14,5.3],[13,3.1],[-4,3.1],[-9,5.9],[-31,5.9],[-38,3.1],[-66,3.1]],AM=s=>{for(let e=1;e<hc.length;e++){let[t,n]=hc[e-1],[i,r]=hc[e];if(s>=i)return n+(r-n)*(t-s)/(t-i)}return Qt},kh=(s,e)=>s>=-Qt?s<AM(e)||s>7.9&&s<10.3||e<nr+3&&e>nr-3?0:.143:e>24.9&&e<28.1?.033:s>-6.4?.143:-.05;function TM(){let s=new Dt({w:37,d:ui-Wn,cx:3.5,cz:(ui+Wn)/2,ground:"grass"}),e=s.bin,t=nr;s.road([[-Qt,ui],[-Qt,Wn],[Qt,Wn],[Qt,t-3,3],[22,t-3],[22,t+3],[Qt,t+3,4],...hc.slice(1,-1).reverse().map(([a,o])=>[o,a]),[Qt,ui]]),s.road([[7.9,Wn],[10.3,Wn],[10.3,ui],[7.9,ui]]),s.pavement([[7.9,ui],...hc.slice(0,-1).map(([a,o])=>[o,a]),[Qt,t+3,4],[7.9,t+3]]),s.pavement([[Qt,t-3,3],[7.9,t-3],[7.9,Wn],[Qt,Wn]]),s.pavement([[10.3,ui],[22,ui],[22,t+3],[10.3,t+3,2.5]]),s.pavement([[10.3,t-3,2.5],[22,t-3],[22,Wn],[10.3,Wn]]),s.pavement([[-6.4,Wn],[-Qt,Wn],[-Qt,24.9],[-6.4,24.9]]),s.pavement([[-6.4,28.1],[-Qt,28.1],[-Qt,ui],[-6.4,ui]]),s.pavement([[-6.4,24.9],[-Qt,24.9],[-Qt,28.1],[-6.4,28.1]],{top:.03}),s.pavement([[-15,24.9],[-6.4,24.9],[-6.4,28.1],[-15,28.1]],{top:.03,kerb:.08});for(let[a,o,l]of[[51,66,4.4],[35,46.4,5.9],[14.8,22.6,5.9],[-59,-64.5,4.4]])s.pavement([[l,a],[7.4,a],[7.4,o],[l,o]],{top:.2,mat:"grass",kerb:.07});for(let a=ui-1;a>Wn+3;a-=13)Math.abs(a-1.5-Si)>3.6&&s.white.rect(0,a-1.5,.12,3);for(let a=0;a<6;a++)s.white.rect(-2.65+a*1.06,Si,.5,3);for(let a=0;a<4;a++)s.white.rect(8.2+a*.6,Si,.25,3);for(let[a,o]of[[1,Si+4.5],[-1,Si-4.5]])for(let l=0;l<3;l++)s.white.rect(a*(.55+l),o,.5,.15);for(let a of[47,40.9,35,26.5,20.4,14.2])s.white.rect(4.2,a,2.05,.1);for(let a=-10,o=0;a>-29.5;a-=2,o^=1)s.yellow.rect(4.5,a-1,.12,Math.hypot(2,1.7),(o?1:-1)*Math.atan2(1.7,2));for(let a=ui-1;a>Wn+2;a-=4.5)Math.abs(a-.75-Si)>2.4&&s.white.rect(9.1,a-.75,.06,1.5);s.green.rect(9.1,t,2.4,6.02);for(let a of[7.9,10.3])for(let o=t+2.75;o>t-3;o-=1)s.white.rect(a,o,.15,.5);for(let a of[56,38,12,-34,-56])dg(s.white,9.7,a,1),dg(s.white,8.5,a-3.4,-1);for(let a=0;a<5;a++)s.white.rect(12.6,t+2.4-a*1.2,2.6,.5);for(let a=0;a<8;a++)Lt(e,{x:17.6,z:61.4-a*13.4,rot:lc,w:12.8,d:8,floors:[2,3,2,2,3,2,2,3][a],seed:a+41,wall:["wall","wall2","wall3"][a%3],shop:a%2===1});Lt(e,{x:17.6,z:-58,rot:lc,w:13,d:8,floors:2,seed:52,wall:"wall2"});for(let[a,o]of[[67,29.3],[23.7,-22],[-24.5,-64]])Xt(e,-7.2,a,-7.2,o,.75,.7);for(let[a,o,l,c,h]of[[6.65,58.5,5,1.5,1],[6.65,40.5,4.6,1.3,2],[6.65,18.4,4.6,1.3,3],[5.9,-62,4.8,1.4,4],[-11.4,51,6,1.8,5],[-11.6,9,5.4,1.7,6],[-11.2,-12,6,1.9,7],[-11.6,-34,6.2,1.9,8],[-11,-55,6,1.8,9]])Pt(e,{x:a,z:o,h:l,r:c,seed:h+400});for(let a of[47,10.4,-25.5])Es(e,{x:6.9,z:a,rot:lc,h:6.2,arm:1.7});for(let a of[-16.2,-20.8])e.box("dark",.07,2.35,.07,7.62,1.31,a).box("dark",.07,2.35,.07,6.5,1.31,a).box("glass",.03,1.7,.02,7.05,1.3,a),e.box("glass",1.05,1.7,.02,7.06,1.3,a);e.box("glass",.02,1.7,4.5,7.62,1.3,-18.5).box("dark",1.6,.09,5.1,6.95,2.5,-18.5).box("trim",.4,.06,3,7.3,.62,-18.5).box("dark",.06,.46,.06,7.3,.36,-17.4).box("dark",.06,.46,.06,7.3,.36,-19.6),s.done(),s.add(Bt(["C20a"],{x:3.95,z:Si+1.95,rot:0,size:1}),Bt(["C20a"],{x:-3.95,z:Si-1.95,rot:Math.PI,size:1}),Bt(["C6"],{x:6.45,z:-28.4,rot:0,size:1}),Bt(["B30"],{x:3.8,z:50,rot:0,size:1.1}));let n=new Ie,i=[[li("van",15329247),Br.z0],[qe(He.c),20.94],[qe(He.a),15.2]],r;for(let[a,o]of i)a.pose(4.2,o,0),a.signal({brake:!1}),n.add(a),a.mat&&(a.updateMatrixWorld(!0),Z0(a),r??=a.mat,a.traverse(l=>{l.material===a.mat.lf?l.material=r.lf:l.material===a.mat.lr&&(l.material=r.lr)}));return s.add(Rf(n)),s}function dg(s,e,t,n){let i=(a,o)=>[e+a*n,t-o*n],r=(a,o,l=.05)=>{let[c,h]=i(...a),[u,d]=i(...o);s.rect((c+u)/2,(h+d)/2,l,Math.hypot(u-c,d-h),-Math.atan2(u-c,d-h))};for(let a of[-.33,.33])for(let o=0;o<12;o++){let l=o/12*2*Math.PI,c=(o+1)/12*2*Math.PI,h=.21;r([a+h*Math.cos(l),h*1.6*Math.sin(l)],[a+h*Math.cos(c),h*1.6*Math.sin(c)])}for(let[a,o]of[[[-.33,0],[-.12,.42]],[[-.12,.42],[.22,.42]],[[.33,0],[.18,.62]],[[-.12,.42],[-.02,0]],[[-.33,0],[-.02,0]],[[-.02,0],[.22,.42]],[[-.22,.58],[-.06,.58]],[[.08,.66],[.2,.62]]])r(a,o)}var Df=class extends oe{constructor(e,t){let n=new gt;n.setAttribute("position",new tt(new Float32Array(360),3).setUsage(od)),super(n,new At({color:e,transparent:!0,opacity:t,depthWrite:!1,toneMapped:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.renderOrder=3,this.frustumCulled=!1,this.guide=!0}put(e){let t=this.geometry.attributes.position,n=0;for(let[i,r]of e)for(let a=1;a<r.length-1;a++)for(let[o,l]of[r[0],r[a],r[a+1]])t.setXYZ(n++,o,i,l);return this.geometry.setDrawRange(0,n),t.needsUpdate=!0,this.visible=n>0,this}},Bh=class extends oe{constructor(){super(new Mt(.045,.045,1,8).rotateX(Math.PI/2),new At({color:vt.red,toneMapped:!1})),this.frustumCulled=!1,this.guide=!0}put(e,t,n){return this.position.lerpVectors(e,t,.5),this.scale.set(1,1,e.distanceTo(t)),this.lookAt(t.clone().applyMatrix4(this.parent.matrixWorld)),this.material.color.set(n),this}};function Nf(){let s=TM(),e=ft(),t=qe(He.me),n=$0(li("bus",15198950)),i=Oa();s.add(t,n,i);let r=new tr({top:8208184,leg:3752524,hair:5851195}),a=new tr({height:1.18,top:14256442,leg:4151416,hair:4863015,bag:3107698});s.add(r,a);let o=.13,l=new Ie,c=new oe(new fn(o,24,16),new at({color:14829613,roughness:.5}));c.castShadow=!0,l.add(c);for(let v of[0,Math.PI/2])l.add(new oe(new Wi(o*.985,.011,6,28).rotateY(v),e.trim));s.add(l);let h=new Df(vt.red,.5),u=[new Bh,new Bh];s.add(h,...u);let d={who:"walker"},f,p={},b=!1,g=!1,m=ic(Is,In,Is,-In),x=v=>[Is-.36,v+2.01],M={walker(){let R=Si+4.95,P=4,A=Ui([[3.72,Si],[-4.9,Si,1.2],[-4.9,-30]],{from:P,v:1.3,floor:kh}),I=A.when(3.72+Qt+.35),D=new jt(m,{from:In-R-22,v0:Oi,vmax:Oi,dec:2.4,acc:1.6,stops:[{s:In-R,until:I+.4}]});return r.play([Va(3.72,Si,lc,{from:0,to:P,floor:kh,extra:E=>({head:1.05*_t(0,.5,E+.5)*(1-.75*_t(P-.7,P,E)),lean:.05+.04*Math.sin(E*1.7)})}),A]),{car:E=>D.at(E),path:m,end:D.when(In+27),say:E=>E<2.6?"slow":E<P?"stop":E<I?"wait":"go"}},child(){let v=a.k,R=.9,P=$=>{let ie=Math.min(Math.max(0,$-R),7.6);return{x:5.45-4.2*ie+.276*ie*ie,v:4.2-.552*ie}},A=R+.75,I=Ui([[Lf,is],[-7.6,is]],{from:A,v:3,acc:3.4,run:1,k:v,floor:kh}),D=($,ie)=>{for(let G=R;G<12;G+=.01)if(!cc(x(ie-Oi*G),[$(G),is],Br))return G},E=63,N=2;for(let $=0;$<4;$++)N=D(ie=>P(ie).x,E),E=is+20.5+Oi*N;let O=D($=>I.at($).x-.16,E),B=is+20.5+Oi*N-Oi*O-is,K=I.when(Lf+Qt+.9),V=new Hn(In-E,Oi).hold(N+1).to(0,4.5);V.holdUntil(Math.max(V.end.t+.5,K+.9)),V.to(Oi,1.4).hold(20);let H=Va(Lf,is,lc,{from:0,to:A,k:v,floor:kh}),j=$=>$<R-.3?0:$<R?-.8*_t(R-.3,R-.08,$)+1.7*_t(R-.08,R+.06,$):.9-.9*_t(R+.12,R+.5,$);return a.play([{from:0,to:A,at($){let ie=H.at($),G=j($);return ie.feet[1][0]-=G*.3,ie.feet[1][1]+=Math.abs(G)*.07,ie}},I]),{car:$=>V.at($),path:m,end:V.when(In-3),roll:P,tk:R,ts:N,tc:O,late:B,say:$=>$<N?"c_look":$<N+2.9?"c_ball":$<K+.9?"c_wait":"c_go"}},bus(){let v=Tt.through([[4.45,30],[4.45,-26,45],[Is,-45,45],[Is,-In]]),R=v.nearest(4.45,-22),P=3.1,A=new Hn(R,0).hold(P).to(Oi,.95).hold(20),I=-5.6,D=new jt(m,{from:In-I-23,v0:Oi,vmax:Oi,dec:2.4,acc:1.1,stops:[{s:In-I,until:A.when(R+9)}]});return{car:E=>D.at(E),path:m,bus:E=>A.at(E),lane:v,end:A.when(v.nearest(Is,Wn+1.2)),say:E=>E<D.when(In-I)-.4?"b_slow":E<A.when(R+9)?"b_stop":"b_go"}},velo(){let v=Tt.through([[Is,In],[Is,nr+1.5,5.4],[60,nr+1.5]]),R=v.nearest(7.35,nr+1.5),P=-13.5,A=4.2,I=(P-(nr-2.2))/A,D=new jt(v,{from:In+12,v0:6.6,vmax:6.6,dec:1.9,acc:1.5,lat:2.4,stops:[{s:R,until:I}]});return{car:E=>D.at(E),path:v,velo:E=>({s:In-P+A*E,v:A}),end:D.when(v.nearest(24,nr+1.5)),clear:I,blink:"r",say:E=>E<D.when(R-6)?"v_look":E<I?"v_wait":"v_go"}}},y=ic(9.7,In,9.7,-In);function S(){f=M[d.who](),r.visible=d.who==="walker",a.visible=l.visible=d.who==="child",n.visible=d.who==="bus",i.visible=d.who==="velo",h.visible=!1;for(let v of u)v.visible=!1}S();let w={walker:()=>{let v=_t(.2,4.2,p.t);return[[-13,21-3*v,50-13*v],[4,0,16.5-9.5*v]]},child:()=>{let v=_t(.2,3.4,p.t);return[[-20+6*v,38-14*v,75-29*v],[3.4,0,45.5-17.5*v]]},bus:()=>{let v=_t(0,4,p.t),R=_t(6,13,p.t);return[[-17+2*v,25-5*v,41-19*v-17*R],[3.4,0,0-11*v-17*R]]},velo:()=>{let v=_t(0,6,p.t);return[[-13,21,14-28*v],[5.4,0,-14-28*v]]}},_=()=>{let v=t.head,R=9.7-t.position.x,P=i.position.z-t.position.z,A=Math.atan2(R,-P)-v,I=_t(.8,2,p.t)*(1-_t(f.clear,f.clear+1.2,p.t));return-Math.max(0,Math.min(1.3,Math.atan2(Math.sin(A),Math.cos(A))))*I};return{group:s,radius:40,state:d,still:5,liveRead:!0,set(v,R){d[v]=R,S()},get duration(){return f.end},focus:()=>[0,Math.round(w[d.who]()[1][2]/5)*5],at(v,R){p.t=v,b=R?.view==="driver",g=!!R&&R.w<R.h;let P=f.car(v);if(p.v=P.v,t.put(f.path,P.s,P.v,P.a),t.signal({t:v,blink:f.blink??null,brake:P.a<-.5||P.v<.05}),d.who==="walker"&&r.at(v),d.who==="bus"){let A=f.bus(v);n.put(f.lane,A.s,A.v,A.a),n.signal({t:v,blink:A.s<f.lane.nearest(Is,-50)?"l":null,brake:!1})}if(d.who==="velo"){let A=f.velo(v);i.put(y,A.s,A.v,0),i.signal({t:v,brake:!1})}if(d.who==="child"){a.at(v);let A=f.roll(v),I=f.tk+.0357,D=A.x>5.3?.143:Math.max(A.x>-Qt?0:.033*_t(0,.12,-Qt-A.x),.143-4.9*(v-I)**2);l.position.set(A.x,D+o,is),l.rotation.z=(5.45-A.x)/o;let E=In-P.s,N=x(E),O=!cc(N,[a.x-.1,a.z],Br),B=!cc(N,[A.x,is],Br);Object.assign(p,{open:O,sees:B});let K=!b&&E>Br.z0-2;h.put(K&&v<f.tc+1.2?[[.022,3.1,5.3],[.166,5.3,7.9],[.022,7.9,10.3],[.166,10.3,13.55]].map(([$,ie,G])=>[$,lg(N,Br,{x0:ie,x1:G,z0:14.2,z1:47})]):[]);let V=zt(N[0],1.2,N[1]),H=($,ie,G,se)=>{if($.visible=se,!se)return;let ge=ie;if(!G){let Pe=0,le=1;for(let Oe=0;Oe<14;Oe++){let ct=(Pe+le)/2;cc(N,[N[0]+(ie.x-N[0])*ct,N[1]+(ie.z-N[1])*ct],Br)?le=ct:Pe=ct}ge=V.clone().lerp(ie,Pe)}$.put(V,ge,G?vt.green:vt.red)},j=K&&P.v+(v<f.end-3?1:0)>0;H(u[0],zt(a.x,.95,a.z),O,j),H(u[1],zt(A.x,o+D,is),B,j&&B&&!O)}},controls:[{key:"who",type:"choice",options:["walker","child","bus","velo"]}],read:v=>{let R=ug[d.who],P=Math.round(p.v*3.6),A=[{key:d.who,main:!0},{key:f.say(v),args:{v:P},main:!0}];return d.who==="child"?A.push({key:"late",args:{a:Math.round(f.late),b:Math.round(hg(30,7))}}):A.push({key:R.points?"fine_p":"fine",args:{f:R.fine,p:R.points}}),A},labels:()=>{let v=[{id:"me",at:t}];return d.who==="walker"&&v.push({id:"walker",at:r}),d.who==="bus"&&v.push({id:"bus",at:n}),d.who==="velo"&&v.push({id:"velo",at:i}),d.who==="child"&&(v.push({id:"child",key:p.open||p.t>f.tc?"child":"hidden",at:a,hide:b&&!p.open}),p.sees&&!p.open&&p.t<f.tk+4&&v.push({id:"ball",at:{top:R=>R.copy(l.position).setY(.4).applyMatrix4(s.matrixWorld)}})),v},views:{get oblique(){return{moving:()=>{let[v,R]=w[d.who]();return{from:v,to:R}},fov:30,aspect:g?1.02:1.4,squeeze:.9}},get plan(){let v=w[d.who]()[1][2];return{from:[3,62,v+.01],to:[3,0,v],fov:32}},get driver(){return d.who==="velo"?{of:()=>t,yaw:_()}:{of:()=>t}}},cast:()=>({me:t,man:r,kid:a,ball:l,bus:n,velo:i,c:f})}}var uc=[{id:"bay",a:6,b:24,fine:0},{id:"gate",a:28,b:33,fine:35},{id:"yellow",a:35,b:45,fine:35},{id:"before",a:47,b:52,fine:135},{id:"cross",a:52,b:56,fine:135},{id:"hydrant",a:60.5,b:63.5,fine:135},{id:"bus",a:66,b:78,fine:35},{id:"corner",a:82,b:95,fine:135,points:3},{id:"no",a:97,b:112,fine:35}];function fg(s,e){let t=uc.filter(i=>i.b>s+.15&&i.a<e-.15).sort((i,r)=>r.fine-i.fine||(r.points??0)-(i.points??0)),n=t.find(i=>i.fine)??(t[0]?.id==="bay"&&s>=5.9&&e<=24.1?t[0]:null);return n?{id:n.id,fine:n.fine,points:n.points??0,part:n}:{id:"free",fine:0,points:0}}var zh=112,ki=-zh/2;var en=3.2;function Ff(){let s=new Ie,e=new Dt({w:zh,d:30,ground:"pavement"}),t=e.bin,n=ki+90,i=ki;e.road([[ki,-4],[-ki,-4],[-ki,en+2],[ki,en+2]]),e.road([[n-3,-15],[n+3,-15],[n+3,15],[n-3,15]]);for(let[S,w,_,v]of[[0,6,en],[6,24,en+2],[24,28,en],[28,33,en,.045],[33,n-i-3,en]])e.pavement([[i+S,_],[i+w,_,w>80?3:0],[i+w,15],[i+S,15]],v?{top:v}:{});e.pavement([[n+3,en,3],[-ki,en],[-ki,15],[n+3,15]]),e.pavement([[i,-4],[n-3,-4,3],[n-3,-15],[i,-15]]),e.pavement([[n+3,-4,3],[-ki,-4],[-ki,-15],[n+3,-15]]);for(let[S,w,_]of[[0,7.6,12.6],[1,20.9,12.8],[2,40.2,13],[3,53.4,12.4],[4,66.4,12.6],[5,79.6,12.2],[6,101.6,12]])Lt(t,{x:i+w,z:11.4,w:_,d:7,rot:Math.PI,floors:2+S%2,seed:S+30,wall:["wall","wall2","wall3"][S%3],shop:S%2===0});Xt(t,i+3,-8,n-5,-8,.9);let r=i+(uc.find(S=>S.id==="gate").a+uc.find(S=>S.id==="gate").b)/2;t.box("wall3",4.9,3,6.8,r,1.5,11.5).box("trim",5.2,.2,7.1,r,3.08,11.5).box("trim",3.5,2.55,.1,r,1.28,8.08);for(let S=0;S<5;S++)t.box("shutter",3.2,.44,.1,r,.3+S*.48,8.02);for(let S=i+.5;S<n-8;S+=4.33)e.white.rect(S+1.5,-.4,3,.12);for(let S of[6,12,18,24])e.white.rect(i+S,en+1,.12,1.9);let a=Object.fromEntries(uc.map(S=>[S.id,S])),o=S=>i+(S.a+S.b)/2;for(let S=a.cross.a+.25;S<a.cross.b;S+=0){for(let w=-3.6;w<en;w+=1.1)e.white.rect(i+(a.cross.a+a.cross.b)/2,w+.25,a.cross.b-a.cross.a,.5);break}let l=a.bus;for(let S=l.a,w=0;S<l.b-.1;S+=2,w^=1){let _=Math.hypot(2,1.6);e.yellow.rect(i+S+1,en-1.1,_,.12,w?-Math.atan2(1.6,2):Math.atan2(1.6,2))}for(let S=a.yellow.a;S<a.yellow.b-.4;S+=1)e.yellow.rect(i+S+.3,en-.08,.6,.14);e.done();let c=ft(),h=new oe(new Mt(.13,.16,.85,16),c.red??new c.rubber.constructor({color:12853291,roughness:.5}));h.position.set(o(a.hydrant),.56,en+.8),h.castShadow=!0,e.add(h);let u=Bt(["C6"],{x:i+a.bus.b-1,z:en+.9,rot:-Math.PI/2,size:1}),d=Bt(["B6d"],{x:i+a.no.a,z:en+.9,rot:-Math.PI/2,size:1.1});e.add(u,d);let f=Nr("GARAGE",.9);f.position.set(o(a.gate),1.55,7.93),f.rotation.y=Math.PI,e.add(f);let p=qe(He.me),b=qe(He.a);e.add(p,b);let g=new An(vt.red,.62);e.add(g);let m={x:15},x,M=()=>{x=fg(m.x,m.x+4.06)};M(),s.add(e),e.rotation.y=Math.PI;let y=()=>-(i+m.x+2);return{group:s,radius:40,state:m,duration:0,still:0,focus:()=>[y(),0],set(S,w){m[S]=w,M()},at(){let S=x.id==="bay";p.pose(i+m.x+4.06,S?en+1:en-1.12,Math.PI/2,{run:m.x}),p.signal({brake:!1}),b.pose(i+11.2,en+1,Math.PI/2),b.signal({brake:!1}),g.visible=x.fine>0,g.material.color.set(x.fine>=135?vt.red:vt.yellow),g.visible&&g.span(i+x.part.a,i+x.part.b,en-2.25,en-.02)},held:()=>[y(),0],drag(S,w){m.x=Math.max(12,Math.min(zh-6,-w.x-ki-2)),M()},nudge(S,[w]){m.x=Math.max(12,Math.min(zh-6,m.x-w*.5)),M()},controls:[],read:()=>[{key:x.id,main:!0,tone:x.fine?"bad":null},...x.fine?[{key:x.points?"fine_p":"fine",args:{f:x.fine,p:x.points},main:!0}]:[]],labels:()=>[{id:"me",kind:"handle",drag:"x",key:"me",up:!0,aria:"drag",at:{top:S=>S.set(0,1.5,0).applyMatrix4(p.matrixWorld)}},...[["C6",u],["B6d",d]].map(([S,w])=>({id:S,kind:"sign",key:S,sign:S,at:w,hide:Math.abs(w.position.x-i-m.x-2)>16}))],views:{oblique:{moving:()=>({from:[y()+11,15,25],to:[y()-2.5,.6,-3.6]}),fov:32},plan:{moving:()=>({from:[y(),52,-1.49],to:[y(),0,-1.5]}),fov:32},driver:{of:()=>p}}}}var Uf=380,qn=3.5,ln=-Uf/2;function Of(){let s=new Dt({w:Uf,d:26,ground:"grass"}),e=s.bin;s.road([[ln,-qn],[-ln,-qn],[-ln,qn],[ln,qn]]),Qs(s,Uf,qn);let t=new Ts,n=new Ts,i=new Ie,r=new Ie;n.shade=e.shade;let a=new Set(s.children);for(let v=0;v<20;v++){let R=ln+8+v*19;Pt(t,{x:R+v%3*2,z:-8.4-v%2*1.2,h:6.6+v%4*.4,r:2,seed:v+1})}Xt(t,ln+4,10.6,-46,10.6),Xt(t,10,10.6,-ln-4,10.6),t.into(i);for(let v=0,R=ln+36;R<-ln-8;v++){let P=10+v*7%4;Lt(n,{x:R+P/2,z:-9.2,w:P,d:7,floors:2+(v%3===1?1:0),seed:v+50,wall:["wall","wall2","wall3"][v%3],shop:v%3===0}),R+=P+(v%4===3?4:.6)}for(let v of[1,-1])s.pavement([[ln+30,v*qn,1],[-ln,v*qn],[-ln,v*12.9],[ln+30,v*12.9]]);n.into(r);for(let v of[...s.children])a.has(v)||r.add(v);s.done(),s.add(i,r);let o=v=>{let R=new wn(.01);for(let A=ln+.5;A<-ln-3;A+=13)v(R,A);let P=za(R);return s.add(P),P},l=(v,R,P,A,I=.13)=>v.rect(R+P/2,A,P,I),c=v=>(R,P)=>l(R,P,Math.min(13,-ln-P),v),h={dash:[o((v,R)=>l(v,R,3,0))],solid:[o(c(0))],mixed:[o(c(-.14)),o((v,R)=>l(v,R,3,.14))],mixedno:[o((v,R)=>l(v,R,3,-.14)),o(c(.14))]},u=[Bt(["EB10:VERNAY"],{x:ln+26,z:qn+1.9,rot:-Math.PI/2,size:1.2})];u.forEach(v=>s.add(v));let d=qe(He.me),f=qe(He.a),p={velo:Oa(),auto:qe(He.b),tract:li("tractor")};s.add(d,f,...Object.values(p));let b=new An(vt.yellow,.78),g=new An(vt.red,.6);s.add(b,g);let m={target:"velo",line:"solid",place:"out",way:"busy"},x,M,y=14,S={};function w(){x=og(m.target,m.line);let v={velo:5,auto:m.place==="out"?15:9,tract:7}[m.target],R=m.place==="out"?20:13.5,P={velo:.3,auto:.88,tract:1.1}[m.target],A={velo:qn-.75,auto:qn/2,tract:qn/2+.2}[m.target],I=m.place==="out"?1.5:1,D=ln+34,E=4.4,N=m.place==="out"?18:12,O=p[m.target].len,B=m.target==="velo"?I:.9,K=Math.min(qn/2,A-P-B-.98),V=Math.max(8,v*1.4),H=new Hn(D-O-V,v,[{t:E+.2,a:0}]),j=1e9,$=1e9;if(x.ok){H.to(R,3),j=E+.3;let ie=se=>D+v*se,G=j;for(;H.at(G).s-4.06<ie(G)+Math.max(6,v*.55)&&G<30;)G+=.05;$=G,y=$+2.6,H.hold(20)}else H.hold(30),y=10;M={vT:v,vMe:R,half:P,z:A,zMe:K,x0:D,tc:E,vC:N,len:O,need:B,m:H,out:j,back:$,room:I};for(let[ie,G]of Object.entries(p))G.visible=ie===m.target;for(let[ie,G]of Object.entries(h))G.forEach(se=>{se.visible=ie===m.line});u[0].visible=r.visible=m.place==="town",i.visible=!r.visible}w();let _=v=>qn/2+(M.zMe-qn/2)*(_t(M.out,M.out+1.7,v)-_t(M.back,M.back+1.9,v));return{group:s,radius:46,state:m,only:{way:"busy"},still:6.6,set(v,R){m[v]=R,w()},get duration(){return y},focus:()=>[S.x??0,0],at(v){let R=M.m.at(v),P=R.s,A=_(v),I=(_(v+.05)-_(v-.05))/.1,D=Math.PI/2+Math.atan2(I,Math.max(1,R.v));S={x:P},d.pose(P,A,D,{v:R.v,a:R.a,run:P}),d.signal({t:v,blink:v>M.out-1.2&&v<M.out+1.8?"l":v>M.back-.3&&v<M.back+1.7?"r":null,brake:!1});let E=M.x0+M.vT*v;p[m.target].pose(E,M.z,Math.PI/2,{v:M.vT,run:E}),p[m.target].signal({t:v,brake:!1});let N=M.x0+M.vT*M.tc+(M.tc-v)*M.vC-4;f.pose(N,-qn/2,-Math.PI/2,{v:M.vC,run:-N}),f.signal({t:v,brake:!1}),f.visible=m.way!=="free"&&N<-ln&&N>ln+4;let O=M.z-M.half;b.visible=m.target==="velo",b.visible&&b.span(E-M.len-.6,E+.6,O-M.room,O),g.visible=!1,S.tx=E,S.edge=O},controls:[{key:"target",type:"choice",options:["velo","auto","tract"]},{key:"line",type:"choice",options:["dash","solid","mixed","mixedno"]},{key:"place",type:"choice",options:["out","town"]}],read:()=>[{key:(x.ok?"yes_":"no_")+x.why,tone:x.ok?null:"bad",main:!0},...m.target==="velo"?[{key:"room",args:{m:m.place==="out"?"1.5":"1"},main:!0}]:[]],labels:()=>[{id:"me",at:d},{id:"B",key:m.target,at:p[m.target]},{id:"C",at:f,hide:!f.visible},...m.target==="velo"?[{id:"gap",kind:"dim",key:"gap",args:{m:M.room},at:zt(S.tx-M.len/2,.1,S.edge-M.room/2)}]:[]],views:{oblique:{moving:()=>({from:[S.x-16,17,32],to:[S.x+9,0,-.5]}),fov:27},plan:{moving:()=>({from:[S.x+9,52,.01],to:[S.x+9,0,0]}),fov:27},driver:{of:()=>d}}}}function Wa(s,{ramp:e=null,d:t=34}={}){let n=new Dt({w:s,d:t,ground:"grass"}),i=n.bin,r=-s/2,a=s/2,o=3.5+3;n.road([[r,-4.6],[a,-4.6],[a,o+.3],[r,o+.3]]);for(let c=r+.5;c<a-3;c+=13)n.white.rect(c+1.5,0,3,.15);if(n.white.rect(0,-3.6,s-.6,.22),!e)for(let c=r;c<a;c+=52){let h=Math.min(c+39,a-.3);h>c&&n.white.rect((c+h)/2+.15,3.6,h-c-.3,.225)}let l=(c,h=r+.5,u=a-.5)=>{i.box("steel",u-h,.31,.06,(h+u)/2,.62,c);for(let d=h+1;d<u;d+=4)i.box("steel",.09,.75,.12,d,.37,c+.09)};l(-5.1),e||l(o+.9);for(let c=0;c<s/24;c++)Pt(i,{x:r+10+c*24+c%3*3,z:-11.5-c%2*1.5,h:6.5+c%4*.6,r:2.1,seed:c+40});return{block:n,x0:r,x1:a,lane:c=>1.75-c*3.5,shoulder:o,rail:l,finish:()=>n.done(),...e?{}:(n.done(),{})}}var EM=640;function kf(){let s=Wa(EM,{ramp:!0,d:40}),e=s.block,t=e.bin,n=s.x0,i=n+120,r=i+200,a=5.4;e.road([[n,17],[n+60,13.6,60],[i-6,7.2,60],[r,7.2],[r+40,3.6],[r+40,3.2],[i-10,3.2],[i-26,5.6],[n+62,10.1,60],[n,13.2]]),e.white.rect((n+i)/2,3.6,i-n-1,.225);for(let A=i;A<r+38;A+=6.5)e.white.rect(A+1.5,3.62,3,.375);for(let A=r+42;A<s.x1-3;A+=52)e.white.rect(A+Math.min(39,s.x1-A)/2,3.6,Math.min(39,s.x1-A)-.5,.225);e.white.rect((i+r)/2,7.05,r-i,.15),s.rail(9,i+6,r+60),s.finish();let o=Bt(["AB3a"],{x:i-2,z:8.6,rot:-Math.PI/2,size:1.3});e.add(o);let l=qe(He.me),c=qe(He.a),h=qe(He.b),u=li("van",14342610),d=qe(He.c),f=qe(He.a),p=qe(He.b),b={A:c,B:h,C:u,D:d,E:f,F:p},g=474;e.add(l,...Object.values(b));let m={how:"fast"},x=Tt.through([[n-30,16.7],[n+60,11.9,90],[i-6,a,90],[r+220,a]]),M=x.nearest(i,a),y=110/3.6,S=60/3.6,w,_={x:0},v,R={fast:{A:18,B:86,D:-104},slow:{A:34,B:-28,C:-104,D:-196,E:-270,F:-352}};function P(){let A=[],D=R[m.how],E=M-45,N=S,O=0,B=null,K=null,V=45/S,H=j=>i+D[j]-y*V;for(;O<24;O+=.05){let j=x.at(E).x,$=0;if(m.how==="fast")j>i-20&&($=N<y?2.4:0),j>r-130&&K==null&&N>y*.93&&(K=O);else{let ie=r-6-j;if(K==null){let G=N*N/4.4;if(j>i+40&&G>=ie&&($=-Math.min(3,N*N/(2*Math.max(.5,ie)))),N<.05&&(B??=O,O>B+5)){A.push([O,E,0,0]);break}}}if(A.push([O,E,N,$]),N=Math.max(0,N+$*.05),E+=N*.05,x.at(E).x>r+130)break}w={T:A,out:K??1e9,car0:H,g:D,tN:V,dur:m.how==="fast"?3:5},v=O;for(let[j,$]of Object.entries(b))$.on=j in D}return P(),{group:e,radius:80,state:m,still:9,set(A,I){m[A]=I,P()},focus:()=>[_.x,0],get duration(){return v},liveRead:!0,at(A){let{T:I}=w,D=Math.min(I.length-1,Math.max(0,Math.floor(A/.05))),E=I[D],N=I[Math.min(I.length-1,D+1)],O=Math.min(1,A/.05-D),B=E[1]+(N[1]-E[1])*O,K=E[2]+(N[2]-E[2])*O,V=x.at(B),H=x.heading(B),j=_t(w.out+.6,w.out+.6+w.dur,A),$=_t(w.out+.6,w.out+.6+w.dur,A+.1),ie=($-j)*(1.75-a)/.1;_={x:V.x,v:K,q:j,a:E[3]},l.pose(V.x,V.y+(1.75-a)*j,H+(j>0&&j<1?Math.atan2(ie,Math.max(2,K)):0),{v:K,a:E[3],run:B}),l.signal({t:A,blink:V.x>i-30&&j<.98?"l":null,brake:E[3]<-.5||K<.1});for(let[G,se]of Object.entries(b)){let ge=se.on?w.car0(G)+y*A:0;m.how==="slow"&&(ge=n+((ge-n)%g+g)%g),se.visible=se.on&&ge<n+g-1&&ge-se.len>n+1,se.on&&(se.pose(ge,1.75,Math.PI/2,{v:y,run:ge}),se.signal({t:A,brake:!1}))}},controls:[{key:"how",type:"choice",options:["fast","slow"]}],read:()=>[{key:m.how,main:!0,tone:m.how==="slow"?"warn":null},{key:"speed",args:{v:Math.round((_.v??0)*3.6/5)*5}}],labels:()=>[{id:"me",key:"mev",args:{v:Math.round((_.v??0)*3.6/5)*5},at:l},...Object.entries(b).filter(([,A])=>A.on).map(([A,I])=>({id:A,key:"other",at:I,hide:!I.visible})),{id:"give",kind:"sign",key:"give",sign:"AB3a",at:o}],views:{oblique:{moving:()=>({from:[_.x-34,30,48],to:[_.x+12,0,2.5]}),fov:30,aspect:1.4,squeeze:.9},plan:{moving:()=>({from:[_.x+12,92,2.01],to:[_.x+12,0,2]}),fov:28,squeeze:.9},driver:{of:()=>l}}}}function Bf(){let s=Wa(420),e=s.block,t=qe(He.me),n=qe(He.a),i=li("lorry",14342610);e.add(t,n,i);let r={speed:130,gap:1},a=new An(vt.yellow,.8);e.add(a);let o=s.x0+117+39,l={x:0},c;function h(){let u=r.speed/3.6,d=r.gap===1?39:r.gap===2?91:24,f=2*u;c={v:u,g:d,t:d/u,need:f,ok:d>=f}}return h(),{group:e,radius:70,state:r,loop:!0,still:2.2,set(u,d){r[u]=u==="gap"?+d:d,h()},focus:()=>[l.x,0],get duration(){return 210/c.v},liveRead:!1,at(u){let d=s.x0+62+c.v*u,f=s.lane(0);l={x:d},t.pose(d,f,Math.PI/2,{v:c.v,run:d}),n.pose(d+c.g+n.len,f,Math.PI/2,{v:c.v,run:d}),t.signal({t:u,brake:!1}),n.signal({t:u,brake:!1});let p=s.x0+150+c.v*.62*u;i.pose(p,-s.lane(0)-1.2,-Math.PI/2,{v:22,run:-p}),i.visible=!1,a.span(d,d+c.g,f-.5,f+.5),a.material.color.set(c.ok?vt.green:vt.red)},controls:[{key:"speed",type:"range",min:80,max:130,step:10,unit:"km/h"},{key:"gap",type:"choice",options:["0","1","2"]}],read:()=>[{key:c.ok?"ok":"short",tone:c.ok?null:"bad",args:{t:c.t.toFixed(1),g:Math.round(c.g),need:Math.round(c.need)},main:!0}],labels:()=>[{id:"me",at:t},{id:"A",at:n},{id:"g",kind:"dim",key:"g",args:{m:Math.round(c.g),t:c.t.toFixed(1)},at:zt(l.x+c.g/2,.1,s.lane(0))}],views:{oblique:{moving:()=>{let u=Math.max(1,(c.g+18)/44),d=l.x+c.g/2;return{from:[d-27*u,30*u,52*u],to:[d,0,1.5]}},fov:30,aspect:1.5,squeeze:1},plan:{moving:()=>({from:[l.x+c.g*.5,118,.01],to:[l.x+c.g*.5,0,0]}),fov:28,squeeze:1},driver:{of:()=>t,fov:46}}}}var Qn=330,En=3.5,Xn=-Qn/2+70,zf=225,RM={dry:7,wet:3.92};function Gf(){let s=new Dt({w:Qn,d:24,ground:"grass"}),e=s.bin;s.road([[-Qn/2,-En],[Qn/2,-En],[Qn/2,En],[-Qn/2,En]]),Qs(s,Qn,En);for(let p=-Qn/2+.5;p<Qn/2-3;p+=13)s.white.rect(p+1.5,0,3,.13);for(let p=0;p<=zf;p+=10)e.box(p%50?"trim":"dark",.12,p%50?.7:1.3,.12,Xn+p,p%50?.35:.65,-En-.7);for(let p=0;p<16;p++)Pt(e,{x:-Qn/2+9+p*20.5+p%3*2,z:-8.6-p%2,h:6.4+p%4*.5,r:1.9,seed:p+20});Xt(e,-Qn/2+4,9.6,Qn/2-4,9.6,.8),s.done();let t=new An(2765888,.45,.006);t.renderOrder=1,t.span(-Qn/2,Qn/2,-En,En),s.add(t);let n=qe(He.me),i=qe(He.red),r=new An(vt.yellow,.85),a=new An(vt.red,.8);s.add(n,i,r,a);let o={speed:50,road:"dry",react:1,room:36},l={d:0,v:0},c;function h(){let p=o.speed/3.6,b=RM[o.road],g=oc(o.speed,o.react),m=Oh(o.speed,b),x=cg(o.speed,o.room,b,o.react);c={v:p,a:b,r:g,k:m,all:g+m,hit:x},t.visible=o.road==="wet"}h();let u=11,d=()=>u/c.v,f=()=>Math.max(c.all,o.room+4)+6;return{group:s,radius:60,state:o,still:99,liveRead:!0,set(p,b){o[p]=p==="react"?+b:b,h()},focus:()=>[Xn+l.d,0],get duration(){return d()+o.react+(c.hit?Math.min(c.v/c.a,(c.v-c.hit/3.6)/c.a):c.v/c.a)+1.2},at(p){let b=p-d(),g=b-o.react,m=b<0||g<0?c.v*b:c.r+c.v*Math.min(g,c.v/c.a)-c.a*Math.min(g,c.v/c.a)**2/2,x=g<0?c.v:Math.max(0,c.v-c.a*g),M=!1;m>=o.room&&(m=o.room,M=!0,x=0),l={d:m,v:x,tb:g,hit:M,u:b},n.pose(Xn+m,En/2,Math.PI/2,{v:x,a:g>0&&x>0?-c.a:0,run:m}),n.signal({t:p,brake:g>0}),i.pose(Xn+o.room+i.len,En/2,Math.PI/2),i.signal({t:p,blink:"both",brake:!1}),r.span(Xn,Xn+Math.min(Math.max(0,m),c.r),En+.15,En+1.35),a.span(Xn+c.r,Xn+Math.max(c.r,m),En+.15,En+1.35)},controls:[{key:"speed",type:"range",min:30,max:130,step:10,unit:"km/h"},{key:"road",type:"choice",options:["dry","wet"]},{key:"react",type:"choice",options:["1","2"]}],held:()=>[Xn+o.room,0],drag(p,b){o.room=Math.round(Math.min(zf-6,Math.max(8,b.x-Xn))),h()},nudge(p,[b]){o.room=Math.min(zf-6,Math.max(8,o.room+b)),h()},read:()=>{let p={all:Math.round(c.all),r:Math.round(c.r),k:Math.round(c.all)-Math.round(c.r),left:Math.round(o.room-c.all),hit:Math.round(c.hit)};return[{key:"sum",args:p,main:!0},c.hit?{key:"hit",args:p,tone:"bad",main:!0}:{key:"ok",args:p,main:!0}]},labels:()=>[{id:"me",at:n},{id:"D",kind:"handle",drag:"room",key:"D",up:!0,args:{m:o.room},aria:"drag",at:zt(Xn+o.room+2,1.5,En/2)},...l.d>1?[{id:"r",kind:"dim",key:"r",args:{m:Math.round(Math.min(l.d,c.r))},at:zt(Xn+Math.min(l.d,c.r)/2,0,En+2.3)}]:[],...l.d>c.r+2?[{id:"k",kind:"dim",key:"k",args:{m:Math.round(l.d-c.r)},at:zt(Xn+(c.r+l.d)/2,0,En+2.3)}]:[],...l.hit?[{id:"x",kind:"dim",key:"x",args:{m:Math.round(c.all-o.room)},at:zt(Xn+o.room-f()*.06,0,En+2.3+f()*.13)}]:[]],views:{oblique:{moving:()=>{let p=-u-4.5,b=(f()-p)*1.1,g=Xn+p+b*.43;return{from:[g-b*.5,b*.48+5,b*.8+8],to:[g,0,2.4]}},fov:26,aspect:1.35,squeeze:1},driver:{of:()=>n}}}}var qa={half:.88,len:4.06,front:1.95},Jt={half:1.25,len:9.5,front:1.2},Xa=34,Gh=(s,e)=>[1,-1].map(t=>e.map(([n,i])=>[n,t*(s+i)])),Vf={car:[...Gh(qa.half,[[4,0],[4,1],[20,4],[Xa,4],[Xa,0]]).map((s,e)=>({id:e?"left":"right",poly:s})),{id:"inside",poly:[[6,-1.6],[Xa,-6],[Xa,6],[6,1.6]]},...Gh(qa.half,[[-.35,.5],[-.35,3],[qa.len-qa.front+3,3],[qa.len-qa.front+3,.5]]).map(s=>({id:"blind",blind:!0,poly:s}))],lorry:[...Gh(Jt.half,[[4,0],[4,1],[30,5],[Xa,5],[Xa,0]]).map((s,e)=>({id:e?"left":"right",poly:s})),...Gh(Jt.half,[[1.5,0],[1.5,4.5],[10,15],[25,15],[25,0]]).map((s,e)=>({id:e?"wideL":"wideR",poly:s})),{id:"near",poly:[[-1,Jt.half],[-1,Jt.half+1.5],[1.75,Jt.half+1.5],[1.75,Jt.half]]},{id:"front",poly:[[-1.2,-1.25],[-3.2,-1.25],[-3.2,3.25],[-1.2,3.25]]},{id:"blind",blind:!0,poly:[[-1,Jt.half+1.5],[-1,Jt.half+3],[1.5,Jt.half+3],[1.5,Jt.half+1.5]]},{id:"blind",blind:!0,poly:[[Jt.len-Jt.front,-Jt.half],[Jt.len-Jt.front,Jt.half],[Jt.len-Jt.front+18,Jt.half],[Jt.len-Jt.front+18,-Jt.half]]}]};function pg(s,e,t){let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++){let[a,o]=s[i],[l,c]=s[r];o>t!=c>t&&e<(l-a)*(t-o)/(c-o)+a&&(n=!n)}return n}function mg(s,e,t){let n=Vf[s];return n.some(i=>i.blind&&pg(i.poly,e,t))?"blind":n.some(i=>!i.blind&&pg(i.poly,e,t))?"mirror":e<1?"window":"edge"}var Hf=74,ir=5.25;function Wf(){let s=new Dt({w:Hf,d:30,ground:"grass"}),e=-Hf/2;s.road([[e,-ir],[-e,-ir],[-e,ir],[e,ir]]);for(let f of[-1.75,1.75])for(let p=e+.5;p<-e-3;p+=13)s.white.rect(p+1.5,f,3,.14);for(let f of[-ir+.2,ir-.2])s.white.rect(0,f,Hf-.6,.16);s.done();let t=[10.5,-10.5].map(f=>{let p=new Ts,b=new Ie;for(let g=0;g<5;g++)Pt(p,{x:e+8+g*15,z:f,h:6.5,r:2,seed:g+60});return p.into(b),s.add(b),b}),n={car:qe(He.me),lorry:li("lorry",3105464)},i=G0(),r=Oa();s.add(n.car,n.lorry,i,r);let a=6,o={car:a-1.95,lorry:a-1.2},l={};for(let f of["car","lorry"]){let p=new Ie;for(let b of Vf[f]){let g=new oe(Ch(Di(b.poly.map(([m,x])=>[Math.max(e+.3,Math.min(-e-.3,o[f]-m)),x])),0),new At({color:b.blind?vt.red:vt.blue,transparent:!0,opacity:b.blind?.62:.3,depthWrite:!1,toneMapped:!1}));g.position.y=b.blind?.022:.016,g.renderOrder=b.blind?4:3,p.add(g)}s.add(p),l[f]=p}let c={who:"car",x:1.6,z:-3.1},h=()=>c.who==="car"?i:r,u,d=()=>{for(let f of["car","lorry"])n[f].visible=l[f].visible=f===c.who;i.visible=t[0].visible=c.who==="car",t[1].visible=!i.visible,r.visible=!i.visible,u=mg(c.who,o[c.who]-c.x,c.z)};return d(),{group:s,radius:26,state:c,duration:0,still:0,set(f,p){c[f]=p,f==="who"&&(c.x=p==="car"?1.6:4.6,c.z=p==="car"?-3.1:3.3),d()},at(){n[c.who].pose(a,0,Math.PI/2),n[c.who].signal({brake:!1});let f=h();f.pose(c.x+f.len/2,c.z,Math.PI/2,{run:c.x}),f.signal({brake:!1})},held:()=>[c.x,c.z],drag(f,p){c.x=Math.max(e+3,Math.min(18,p.x)),c.z=Math.max(-ir+.6,Math.min(ir-.5,p.z));let b=c.who==="car"?1.5:1.9,g=a-n[c.who].len;c.x>g-1.4&&c.x<a+1.4&&Math.abs(c.z)<b&&(c.z=c.z<0?-b:b),d()},nudge(f,[p,b]){this.drag(f,{x:c.x+p*.5,z:c.z+b*.3})},controls:[{key:"who",type:"choice",options:["car","lorry"]}],read:()=>[{key:(c.who==="car"?"c_":"l_")+u,tone:u==="blind"?"bad":null,main:!0}],labels:()=>[{id:"me",key:c.who==="car"?"me":"lorry",at:n[c.who]},{id:"m",kind:"handle",drag:"m",key:c.who==="car"?"moto":"velo",aria:"drag",at:{top:f=>f.set(c.x+1,0,c.z+(c.who==="car"?-2.1:2.1)).applyMatrix4(s.matrixWorld)}}],views:{get oblique(){return c.who==="car"?{from:[-20,24,-25],to:[-1.5,0,0],fov:30}:{from:[-20,25,25],to:[-1.5,0,0],fov:30}},plan:{from:[-1,52,.01],to:[-1,0,0],fov:30},get driver(){return c.who==="car"?{of:()=>n.car,yaw:.42}:null}}}}var ei=230,bn=3.5,jn=-ei/2+40,dc={pos:0,cro:30,rou:100,fog:14};function qf(){let s=new Dt({w:ei,d:24,ground:"grass"}),e=s.bin;s.road([[-ei/2,-bn],[ei/2,-bn],[ei/2,bn],[-ei/2,bn]]),Qs(s,ei,bn);for(let w=-ei/2+.5;w<ei/2-3;w+=13)s.white.rect(w+1.5,0,3,.13);for(let w=0;w<12;w++)Pt(e,{x:-ei/2+9+w*19+w%3*2,z:-8.4-w%2,h:6.4+w%4*.5,r:1.9,seed:w+80}),w%2&&-ei/2+16+w*19>jn+150&&Pt(e,{x:-ei/2+16+w*19,z:8.8,h:6,r:1.8,seed:w+95});Xt(e,-ei/2+4,11.2,ei/2-4,11.2,.7),s.done();let t=Bt(["B14:80"],{x:jn+62,z:bn+1.4,rot:-Math.PI/2,size:1.1});s.add(t);let n=qe(He.me),i=qe(He.a);s.add(n,i),n.pose(jn,bn/2,Math.PI/2),n.lights("on"),i.lights("on");let r=new kr({top:2764083,leg:2106409}),a=new kr({top:2764083,leg:2106409,vest:14278689,glow:1.4});s.add(r,a);let o=[.62,-.62].map(w=>{let _=new Ss(16773330,0,0,.4,.55,1.35),v=new It;return _.position.set(jn-.1,.66,bn/2+w),s.add(_,v),_.target=v,_}),l=new Ss(16773330,0,60,.35,.7,1.4),c=new It;s.add(l,c),l.target=c;let h=document.createElement("canvas");h.width=h.height=128;let u=h.getContext("2d"),d=u.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,"rgba(255,248,230,1)"),d.addColorStop(.12,"rgba(255,240,205,.75)"),d.addColorStop(.4,"rgba(255,225,170,.16)"),d.addColorStop(1,"rgba(255,220,160,0)"),u.fillStyle=d,u.fillRect(0,0,128,128);let f=new ri(h),p=[.62,-.62].map(()=>{let w=new oe(new dn(1,1),new At({map:f,transparent:!0,depthWrite:!1,toneMapped:!1}));return s.add(w),w}),b=new An(16768906,.9);s.add(b);let g={lamp:"cro",who:"dark",meet:"none",dist:34},m,x=()=>{let w={pos:[0,30,.3,.9],cro:[520,27,.36,.7],rou:[3400,105,.3,.8]}[g.lamp];for(let v of o)v.intensity=w[0],v.angle=w[2],v.penumbra=w[3],v.target.position.set(jn+w[1],g.lamp==="rou"?.45:-.35,bn/2-(v.position.z-bn/2)*.2+.4),v.distance=g.lamp==="rou"?170:46;let _=dc[g.lamp];b.span(jn+.4,jn+.4+_,bn+.2,bn+.42),i.visible=l.visible=g.meet==="car",p.forEach(v=>{v.visible=i.visible}),r.visible=g.who==="dark",a.visible=!r.visible,m={lit:g.dist<=_,near:_}};x();let M=jn+78,y=()=>Math.max(g.dist,dc[g.lamp],g.meet==="car"?82:0,30)+8,S=()=>(y()/2+6)/.4;return{group:s,radius:60,state:g,night:!0,duration:0,still:0,focus:()=>[jn+45,0],set(w,_){g[w]=_,x()},at(w,_){n.signal({brake:!1}),i.pose(M,-bn/2,-Math.PI/2),i.signal({brake:!1}),l.intensity=420,l.position.set(M-.2,.66,-bn/2),c.position.set(M-30,-.3,-bn/2+.3),p.forEach((R,P)=>{R.position.set(M+.05-.2,.67,-bn/2+(P?-.62:.62));let A=g.lamp==="rou"?2.6:2.2;R.scale.setScalar(A),_&&R.quaternion.copy(_.stage.camera.quaternion)}),(r.visible?r:a).stand(jn+g.dist,bn-.55,Math.PI/2)},held:()=>[jn+g.dist,0],drag(w,_){g.dist=Math.round(Math.max(6,Math.min(140,_.x-jn))),x()},nudge(w,[_]){g.dist=Math.max(6,Math.min(140,g.dist+_)),x()},controls:[{key:"lamp",type:"choice",options:["pos","cro","rou"]},{key:"who",type:"choice",options:["dark","vest"]},{key:"meet",type:"choice",options:["none","car"]}],read:()=>[{key:"lamp_"+g.lamp,main:!(g.meet==="car"&&g.lamp==="rou")},...g.meet==="car"&&g.lamp==="rou"?[{key:"glare",tone:"bad",main:!0}]:[],{key:g.lamp==="pos"?"p_none":g.who==="vest"?"p_vest":m.lit?"p_lit":"p_dark",args:{m:g.dist},tone:g.lamp!=="pos"&&(m.lit||g.who==="vest")?null:"bad",main:!0}],labels:()=>[{id:"p",kind:"handle",drag:"dist",key:"p",args:{m:g.dist},aria:"drag",up:!0,at:zt(jn+g.dist,1.85,bn-.55)},{id:"me",at:n},...dc[g.lamp]?[{id:"n",kind:"dim",key:"n",args:{m:dc[g.lamp]},at:zt(jn+dc[g.lamp],.1,bn+.9)}]:[]],views:{oblique:{moving:()=>{let w=S(),_=jn+y()/2-5;return{from:[_-w*.42,w*.4,w*.81],to:[_,0,1]}},fov:32,aspect:1.4,squeeze:.8},driver:{of:()=>n,fov:40,down:.035}}}}var Vh={autoroute:["pull","hazard","vest","out","over","walk","call"],route:["pull","hazard","vest","out","carry","place","away"]},fc=30;function gg(s,e,t){let n=Vh[s][0];for(let i of Vh[s])e[i]<=t+1e-6&&(n=i);return n}var xc=20,CM=xc-2.03,Ls=xc-4.06,sr=200,Bi=Math.PI,v3=Bi/2,rs=Bi,zr=-Bi/2,pc=0,Gr=[.2,8.35],PM={autoroute:{z:5.4,v:45/3.6,floor:(s,e)=>e<6.8?0:Math.abs(s-Gr[0])<.75&&e>Gr[1]-.5&&e<Gr[1]+1.4?.03:-.05},route:{z:2.95,v:45/3.6,floor:(s,e)=>e<3.5?0:-.05}},Xf=7.4,Hh=.72,mc=12.9,gc=14.55,ss=[Ls-fc-.6,2.85];function IM(){let s=Wa(sr,{ramp:!0}),e=s.block,t=e.bin;for(let h=s.x0;h<s.x1;h+=52){let u=Math.min(h+39,s.x1-.3);e.white.rect((h+u)/2+.15,3.6,u-h-.3,.225)}t.box("steel",sr-1,.31,.05,0,Hh-.155,Xf);for(let h=s.x0+3.5;h<s.x1;h+=4)t.box("steel",.09,Hh+.05,.12,h,Hh/2-.035,Xf+.085);for(let[h,u,d,f]of[[-62,13.6,5.6,1],[-41,12.6,5,2],[38,13.4,5.6,3],[58,12.8,5,4],[80,13.8,5.8,5]])Pt(t,{x:h,z:u,h:d,r:1.8,seed:f+500});let n=new at({color:15888399,roughness:.55,emissive:15888399,emissiveIntensity:.12}),[i,r]=Gr;t.box("kerb",1.5,.1,1.9,i,-.02,r+.45).box(n,.46,1.5,.34,i,.78,r).add(n,new Mt(.17,.17,.46,24).rotateZ(Bi/2).translate(i,1.53,r)).box("dark",.3,.2,.03,i,1.36,r+.17).box("steel",.3,.24,.03,i,1.02,r+.17).box("dark",.07,.07,.05,i,1.02,r+.19),t.box("steel",.07,2.7,.07,i,1.3,r-.28),s.finish();let a=Nr("CE2a",1.05);a.position.set(i-.06,2.35,r-.28),a.rotation.y=-Bi/2;let o=Nr("CE2a",.42);o.position.set(i,.62,r+.16),e.add(a,o);let l=new Ie,c=new oe(new Wt(.09,1.15,.06),ft().trim);c.position.y=.5,c.castShadow=!0,l.add(c);for(let[h,u]of[["Dp1:l",0],["Dp1:r",Bi]]){let d=Nr(h,.6);d.position.set(0,.98,u?-.035:.035),d.rotation.y=u,l.add(d)}return l.position.set(8.6,0,7.95),e.add(l),e.arrow=l,e}function LM(){let s=new Dt({w:sr,d:32,ground:"grass"}),e=s.bin,t=-sr/2,n=sr/2;s.road([[t,-3.5],[n,-3.5],[n,3.5],[t,3.5]]);for(let i=t+1;i<n-3;i+=13)s.white.rect(i+1.5,0,3,.12);Qs(s,sr,3.5),Xt(e,-92,-9.5,-34,-9.5,1.2,1),Xt(e,-22,-9.5,40,-9.5,1.2,1),Xt(e,52,-9.5,94,-9.5,1.2,1);for(let[i,r,a,o]of[[-70,-12.5,7,1],[-28,-12,6.4,2],[-8,-13,7.2,3],[16,-12.6,6.6,4],[46,-12.2,7,5],[72,-13,6.6,6],[-86,12.4,6,7],[36,12,5.8,9],[66,12.6,6,10]])Pt(e,{x:i,z:r,h:a,r:2,seed:o+520});return s.done(),s}function DM(s){let e=ft(),t=b=>b<=.93?-.892:-.892+(b-.93)*.6,n=new Ie,i=new Ie;i.position.set(-.9,0,.72),n.add(i);let r=(b,g,m,x)=>{let M=[];for(let w=1;w<b.length-1;w++)for(let[_,v]of[b[0],b[w],b[w+1]])M.push(t(v)+m,v,_+x);let y=new gt;y.setAttribute("position",new tt(M,3)),y.computeVertexNormals();let S=new oe(y,g);return S.castShadow=!0,S},a=[[.72,.27],[.72,.93],[-.36,.95],[-.36,.27]],o=[[.72,.93],[.24,1.36],[-.36,1.39],[-.36,.95]],l=new at({color:1316634,roughness:1,side:rn}),c=Js(He.me);c.side=rn;let h=new at({color:2830388,roughness:.9,side:rn}),u=e.glass.clone();u.side=rn;let d=new Ie,f=new at({color:3818056,roughness:.95,side:rn});d.add(r(a,l,-.004,0),r(o,l,-.004,0),r([[.1,.4],[.12,.53],[-.36,.5],[-.36,.38]],f,-.008,0),r([[-.2,.5],[-.26,.93],[-.36,.93],[-.36,.5]],f,-.008,0),r([[-.26,.93],[-.29,1.12],[-.36,1.12],[-.36,.93]],f,-.008,0)),n.add(d),i.add(r(a,c,.9-.03,-.72),r(a,h,.9+.03,-.72),r([[.6,.96],[.2,1.31],[-.3,1.34],[-.3,.98]],u,.9,-.72));let p=(b,g,m,x)=>{let M=Math.hypot(m-b,x-g,t(x)-t(g)),y=new oe(new Wt(.06,.06,M+.04),h),S=zt(t(g)+.9,g,b-.72),w=zt(t(x)+.9,x,m-.72);y.position.lerpVectors(S,w,.5),y.quaternion.setFromUnitVectors(zt(0,0,1),w.sub(S).normalize()),y.castShadow=!0,i.add(y)};return p(.7,.94,.22,1.35),p(.22,1.35,-.34,1.38),p(-.34,1.38,-.34,.95),p(-.34,.95,-.34,.27),p(-.34,.27,.72,.27),p(.72,.27,.72,.93),s.body.add(n),(b,g)=>{n.visible=b>.01&&!g,i.rotation.y=-b*1.13}}function NM(){let s=new Ie,e=new at({color:14688300,roughness:.4,emissive:14688300,emissiveIntensity:.35}),t=.46,n=.54,i=[[0,t],[n/2,.035],[-n/2,.035]];i.forEach(([r,a],o)=>{let[l,c]=i[(o+1)%3],h=new oe(new Wt(.022,.075,Math.hypot(l-r,c-a)+.03),e);h.position.set(0,(a+c)/2,(r+l)/2),h.rotation.x=-Math.atan2(c-a,l-r),h.castShadow=!0,s.add(h)});for(let r of[.5,-.5]){let a=new oe(new Wt(.42,.014,.03),ft().dark);a.position.y=.012,a.rotation.y=r,a.castShadow=!0,s.add(a)}return s}var bc=(s,e)=>({from:s.from,to:s.to,at(t){let n=s.at(t),i=e.head,r=Math.sin(i),a=Math.cos(i),o=(h,u)=>[e.position.x+u*r-h*a,e.position.z-u*a-h*r],[l,c]=o(n.x,n.z);return{...n,x:l,z:c,h:i+n.h,feet:n.feet.map(([h,u,d,f,p])=>{let[b,g]=o(h,d);return[b,u,g,i+f,p]})}}}),Wh=(s,e)=>({x:s,z:-.24,h:0,hip:.5,lean:-.16,feet:[[s+.1,.25,.42,0,0],[s-.1,.25,.42,0,0]],hands:e,head:0,knees:.1}),_c=[[.14,.62,.34],[-.14,.62,.34]],FM=[[.16,.86,.5],[-.16,.86,.5]],bg=(s,e,t)=>Ha([[0,Wh(s,t)],[.45,{hands:[[.3,1,.16],[-.3,1,.16]],lean:-.02}],[.9,{hands:[[.13,1,.24],[-.13,1,.24]]}],[1.4,{hands:[[.05,.72,.27],[-.05,.72,.27]]}],[1.9,{hands:_c,lean:-.16}]],{from:e}),xg=(s,e)=>Ha([[0,Wh(-.36,_c)],[.5,{h:.75,hip:.52,lean:0,feet:[[-.42,.27,.36,.7,0],[-.68,.42,.2,1,0]],hands:[[.16,.72,.34],[-.3,.75,.2]]}],[.95,{x:-.5,z:-.26,h:1.35,hip:.52,lean:.12,feet:[[-.66,.44,.12,1.2,0],[-1.2,e+.06,-.32,1.5,0]]}],[1.35,{x:-.62,h:Bi/2,hip:.54,lean:.45,feet:[[-1.2,e+.06,-.1,Bi/2,0],[-1.22,e+.06,-.32,Bi/2,0]],hands:[[.24,.7,.4],[-.24,.7,.4]]}],[1.9,{x:-1.08,hip:.8,lean:.35,hands:[[.27,.8,.25],[-.27,.8,.25]]}],[2.4,{x:-1.27,hip:.93,lean:.03,hands:[[.27,.86,.06],[-.27,.86,.06]]}]],{from:s}),UM=s=>Ha([[0,Wh(.36,_c)],[.55,{x:.2,hip:.6,lean:.1,feet:[[.4,.27,.42,0,0],[-.02,.44,.38,0,0]],hands:[[.3,.62,.02],[-.32,.72,.12]]}],[1.1,{x:-.1,hip:.62,feet:[[.1,.44,.38,0,0],[-.42,.27,.42,0,0]]}],[1.7,Wh(-.36,_c)]],{from:s}),_g=(s,e)=>{let t=(r,a)=>[[s+.1+(r[3]??0),r[0],r[1],rs,r[2]??0],[s-.1+(a[3]??0),a[0],a[1],rs,a[2]??0]],i=r=>[[.3,Hh+.09,Xf-r],[-.27,.95,.12]];return Ha([[0,{x:s,z:6.95,h:rs,hip:.93,lean:.03,tilt:0,knees:0,feet:t([.01,6.95],[.01,6.95]),hands:[[.27,.86,.06],[-.27,.86,.06]]}],[.5,{lean:.22,hands:i(6.95),feet:t([.01,6.95],[.12,6.9,.35])}],[.95,{z:6.93,knees:.7,lean:.12,hands:i(6.93),feet:t([.01,6.95],[.84,7.02,.1,-.1])}],[1.35,{z:7.06,feet:t([.01,6.95],[.86,7.5,0,-.14]),hands:i(7.06)}],[1.8,{z:7.34,hip:.9,lean:.06,feet:t([.05,6.97,.3],[.01,7.84,0,-.1]),hands:i(7.34)}],[2.25,{z:7.68,hip:.92,lean:.18,feet:t([.42,6.84,.9],[.01,7.84,0,-.1]),hands:i(7.6)}],[2.6,{z:7.82,lean:.22,feet:t([.84,7.06,.8,.1],[.01,7.84,0,-.1]),hands:[[.34,.86,-.12],[-.27,.9,.12]]}],[2.95,{z:7.86,feet:t([.85,7.5,.3,.12],[.01,7.84,0,-.1]),hands:[[.34,.92,0],[-.27,.9,.1]]}],[3.45,{z:7.9,lean:.05,knees:.1,feet:t([.01,7.96],[.01,7.84,0,-.1]),hands:[[.27,.86,.06],[-.27,.86,.06]]}],[3.8,{z:7.9,hip:.93,lean:.03,knees:0,feet:t([.01,7.96],[.01,7.84,0,-.1])}]],{from:e})};function jf(){let s=new Ie,e=IM(),t=LM(),n=qe(He.me),i=qe(He.a),r=qe(He.b),a=DM(n),o=new tr({top:4612476,leg:3356991}),l=new tr({top:8018506,leg:4935512,hair:7033408,height:1.66}),c=NM(),h=new Ie,u=new An(vt.yellow,.85,.02),d=Array.from({length:4},()=>new An(vt.white,1,.024));s.add(e,t,n,i,r,o,l,c,h,u,...d);let f={place:"autoroute"},p,b={t:0},g=(A,I)=>Tt.through([[-120,A],[-10,A,80],[8,A+I,80],[120,A+I]]);function m(){let A=f.place,{z:I,v:D,floor:E}=PM[A],N=A==="autoroute",O=g(1.75,I-1.75),B=O.nearest(xc,I),K=B+xc-O.at(B).x,V=2.8,H=new Hn(K-D*D/(2*V),D).stopAt(K,V),j=H.end.t,$=E(0,I+1.4),ie=I+1.27,G={pull:0,hazard:j-1.4,vest:j+.2},se=bg(-.36,G.vest,_c),ge=bg(.36,G.vest+.2,FM);G.out=G.vest+1.7;let Pe=xg(G.out+.4,$),le=CM-.24,Oe=G.out,ct=l.k,Be=Mi(le,ie,rs,zr,{from:Pe.to,dur:.7,k:ct,floor:E}),$e=[],nt=UM(Pe.to-.3),ne=xg(nt.to,$),he=Mi(le,ie,rs,zr,{from:ne.to,dur:.7,floor:E}),pe=ne.to+.1,Te=[],xe,Ke,Le=null;if(N){let Ve=Ui([[le,ie],[mc,6.95]],{from:Be.to,k:ct,floor:E}),Ye=Mi(mc,6.95,zr,rs,{from:Ve.to,dur:.6,k:ct,floor:E}),k=_g(mc,Ye.to),lt=Mi(mc,7.9,rs,zr,{from:k.to,dur:.7,k:ct,floor:E}),Ze=Ui([[mc,7.9],[12.2,8.9,1.2],[11.2,9.4]],{from:lt.to,k:ct,floor:E}),ht=Mi(11.2,9.4,-Bi/2-.46,pc+.5,{from:Ze.to,dur:.9,k:ct,floor:E});$e.push(Be,Ve,Ye,k,lt,Ze,ht);let fe=Ui([[le,ie],[gc,6.95]],{from:he.to,floor:E}),St=Mi(gc,6.95,zr,rs,{from:fe.to,dur:.6,floor:E}),De=_g(gc,St.to),ze=Mi(gc,7.9,rs,zr,{from:De.to,dur:.7,floor:E}),[L,T]=Gr,W=Ui([[gc,7.9],[L+1.7,8,1.2],[L+.02,T+.78]],{from:ze.to,v:1.4,floor:E}),re=Math.atan2(-1.68,-(T+.78-8)),ee=Mi(L+.02,T+.78,re,pc,{from:W.to,dur:.7,floor:E}),ue=Z=>{let Q=_t(ee.to,ee.to+.7,Z);return{hands:[[.27,.86,.06],[-.27+.2*Q,.86+.24*Q,.06+.4*Q]],lean:.03+.05*Q,nod:.12*Q}},me=Va(L+.02,T+.78,pc,{from:ee.to,to:ee.to+4,floor:E,extra:ue});Te.push(he,fe,St,De,ze,W,ee,me),Object.assign(G,{over:Ye.from,over2:St.from,walk:De.to,call:W.to}),xe=ee.to+3.4,Ke=De.to}else{let Ve=Ui([[le,ie],[le-2.4,ie+.4,2],[le-4.4,6.9]],{from:Be.to,k:ct,floor:E}),Ye=Math.atan2(-2,-(6.9-ie-.4)),k=Mi(le-4.4,6.9,Ye,-.75,{from:Ve.to,dur:.9,k:ct,floor:E});$e.push(Be,Ve,k);let[lt,Ze]=ss,ht=Ze+.7,fe=()=>[[.27,.86,.06],[-.34,.82,.05]],St=Ui([[le,ie],[le-3,4.5,3],[lt+.9,4.5,.9],[lt,ht]],{from:he.to,v:1.4,floor:E,arms:fe}),De=Va(lt,ht,pc,{from:0,floor:E}).at(0),ze=Ha([[0,{...De,hip:.93,lean:.03,knees:0,hands:fe(),y:void 0}],[.8,{hip:.62,lean:.62,knees:.25,hands:[[.12,.62,.5],[-.05,.62,.62]]}],[1.5,{hip:.52,lean:.8,hands:[[.1,.5,.68],[0,.47,.7]]}],[1.9,{hip:.54,lean:.74,hands:[[.16,.56,.52],[-.14,.6,.5]]}],[2.7,{hip:.93,lean:.03,knees:0,hands:[[.27,.86,.06],[-.27,.86,.06]]}]].map(([ee,ue])=>{let{y:me,...Z}=ue;return[ee,Z]}),{from:St.to}),L=Mi(lt,ht,pc,rs,{from:ze.to-.1,dur:1,floor:E}),T=Ui([[lt,ht],[lt+.7,5.6,1],[lt+2.4,6.9]],{from:L.to,floor:E}),W=Math.atan2(1.7,-1.3),re=Mi(lt+2.4,6.9,W,zr+.7,{from:T.to,dur:.9,floor:E});Te.push(he,St,ze,L,T,re),Object.assign(G,{carry:he.to,place:St.to,away:L.from}),Le=ze.from+1.5,Ke=T.when(2.6)}l.play([bc(se,n),bc(Pe,n),...$e]),o.play([bc(ge,n),bc(nt,n),bc(ne,n),...Te]);let et=[];if(N)for(let[Ve,Ye,k]of[[r,14,0],[i,-99,G.out+1.2],[r,-99,G.over+9.5]])et.push({body:Ve,from:k,path:Ye>0?g(-1.75,0):Tt.through([[-120,1.75],[-66,1.75,300],[-34,-1.75,300],[120,-1.75]]),k:Ye>0?new Hn(120+Ye,33):new Hn(21,31).to(24,2),blink:Ye>0?null:lt=>lt<96?"l":null});else{let Ve=Tt.through([[-120,1.75],[ss[0]-16,1.75,60],[ss[0]-4,-.75,60],[30,-.75,60],[46,1.75,60],[120,1.75]]),Ye=new Hn(22,50/3.6).stopAt(1e4),k=Ve.nearest(ss[0]-14,1.75),lt=new Hn(22,50/3.6),Ze=(50/3.6)**2/4-7.5**2/4;lt.run(k-22-Ze).to(7.5,2).hold(8.6).to(13,1.6).hold(20),et.push({body:i,from:Ke-lt.when(k)+.4,path:Ve,k:lt,blink:ht=>ht>k-26&&ht<k+12?"l":ht>Ve.nearest(24,-.75)&&ht<Ve.nearest(44,1.75)?"r":null}),xe=Math.max(x($e)+1,et[0].from+lt.when(Ve.nearest(xc+18,1.75)))}p={w:A,hwy:N,path:O,blue:H,t0:j,m:G,outP:Pe,outD:ne,slide:nt,open:Oe,shut:pe,cars:et,end:xe,free:Ke,hold:Le,exit:ie,foot:le,driverOut:ne.from+1.2},e.visible=N,t.visible=c.visible=!N,u.visible=!1;for(let Ve of d)Ve.visible=!1}let x=A=>A[A.length-1].to;m();let M=()=>{let A=p.m;return p.hwy?[[0,[-27,19,32],[2,0,1.4]],[p.t0-.3,[6,9,22.5],[16,.4,4.9]],[A.vest+1.2,[10.6,6.4,15.6],[17,.8,5.7]],[p.outP.to+1,[8.4,6.6,17],[15.9,.8,6.2]],[A.walk-.6,[5,7.2,20.5],[13.2,.8,6.8]],[A.walk+3.6,[-5,11,27],[8.8,.2,5.8]],[A.call-.4,[-7.5,10.5,25.5],[7.4,.2,5.8]],[A.call+1.6,[-6,8.6,22],[5.6,.6,6.4]]]:[[0,[-27,19,32],[2,0,.6]],[p.t0-.3,[6,9,20.5],[16,.4,2.8]],[A.vest+1.2,[10.6,6.4,13.2],[17,.8,3.3]],[p.outP.to+1,[8,6.8,16.6],[15.8,.8,4]],[A.carry+1,[1,10,24],[12.4,.2,3.2]],[A.carry+9,[-16,12,24],[5,0,2]],[A.place-2.5,[-31,7.4,14.6],[-5,0,2.4]],[A.away,[-29.4,6,12.6],[-7.6,.2,2.4]],[p.free+2.4,[-36,9.4,17],[-4,0,1.6]]]},y=A=>{let I=M(),D=0;for(;D<I.length-2&&I[D+1][0]<=A;)D++;let[E,N,O]=I[D],[B,K,V]=I[D+1],H=_t(E,B,A),j=($,ie)=>$.map((G,se)=>G+(ie[se]-G)*H);return{from:j(N,K),to:j(O,V)}},S=A=>{let I=p.m,D=[[0,6,44],[p.t0-.4,17,30],[p.hwy?I.walk:I.carry,14,28],[p.hwy?I.walk+4:I.place-6,p.hwy?9:2,p.hwy?40:66],[p.end,p.hwy?7:2,p.hwy?40:66]],E=0;for(;E<D.length-2&&D[E+1][0]<=A;)E++;let N=_t(D[E][0],D[E+1][0],A);return[1,2].map(O=>D[E][O]+(D[E+1][O]-D[E][O])*N)},w=(A,I,D)=>_t(I-.6,I+.3,A)*(1-_t(D-.3,D+.8,A)),_=A=>{let I=p.m;return .12+(p.hwy?.26*w(A,I.over2+.4,I.walk)+.44*w(A,I.call+.6,1e4):.2*v(A))},v=A=>w(A,p.m.place+.5,p.m.place+2.6),R=zt(0,0,0),P={top:A=>o.top(A)};return{group:s,radius:40,state:f,still:9,liveRead:!0,set(A,I){f[A]=I,m()},get duration(){return p.end},focus:()=>{let[A,,I]=y(b.t).to;return[A,Math.round(I/5)*5]},seek:A=>[...Vh[f.place].map(I=>p.m[I]),p.end][Math.max(0,A)]??p.end,at(A,I){b.t=A,b.view=I?.view,b.tall=!!I&&I.w<I.h;let D=p.m,E=p.blue.at(Math.min(A,p.t0)),N=A<p.t0,O=I?.view==="driver",B=A>=p.driverOut;b.out=B,n.put(p.path,E.s,N?E.v:0,N?E.a:0),n.signal({t:A,blink:A>=D.hazard?"both":"r",brake:N}),l.vest=_t(D.vest+.55,D.vest+1,A)>.5,o.vest=_t(D.vest+.75,D.vest+1.2,A)>.5,l.at(A),o.at(A),o.mesh.visible=!O,o.under.visible=B&&!O,l.under.visible=A>p.outP.from+1.2,a(_t(p.open,p.open+.8,A)-_t(p.shut,p.shut+.9,A),O&&!B);for(let V of[i,r])V.visible=!1;for(let V of p.cars){let H=V.k.at(Math.max(0,A-V.from)),j=H.s-120;A<V.from||j>sr/2-1||j-4<-sr/2+1||(V.body.visible=!0,V.body.put(V.path,H.s,H.v,H.a),V.body.signal({t:A,blink:typeof V.blink=="function"?V.blink(H.s):null,brake:H.a<-.5}))}if(!p.hwy){c.visible=A>p.outD.from,A<p.hold?(o.grip(1,R),c.position.set(R.x,Math.max(o.position.y,R.y-.46),R.z),c.rotation.y=-o.h):(c.position.set(ss[0],0,b.tz??ss[1]),c.rotation.y=0);let V=A>=p.hold?Ls-ss[0]:Math.min(Ls-Math.min(Ls,o.x),Ls-ss[0]),H=A>D.carry;b.far=V,u.span(Ls-(H?V:0),Ls,2.4,2.62),d.forEach((j,$)=>{let ie=Ls-($===3?fc:($+1)*10);j.span(ie-.05,ie+.05,2.2,2.82),j.visible=$<3?H&&V>($+1)*10:!1})}let K=o.crown;if(h.position.set(o.position.x+Math.sin(o.h)*(K.z+.08),o.position.y+K.y-.1,o.position.z-Math.cos(o.h)*(K.z+.08)),h.rotation.y=Bi-o.h,!p.hwy){let V=v(A);h.position.x-=1.5*V,h.position.z+=.25*V,h.position.y+=(1.15-h.position.y)*V}},controls:[{key:"place",type:"choice",options:["autoroute","route"]}],read:A=>{let I=gg(f.place,p.m,A),D=[{key:(p.hwy?"a_":"r_")+I,args:{m:Math.floor(b.far??0),b:fc},main:!0}];return D.push({key:p.hwy?"a_no":"r_why",args:{b:fc}}),D},labels:A=>{let I=p.m,D=[{id:"me",at:b.out?P:n}];return A>p.outP.to+.9&&(p.hwy||A<I.carry+6)&&D.push({id:"pass",at:l}),p.hwy?((A>I.walk-1||A<.01)&&D.push({id:"phone",at:zt(Gr[0],2.75,Gr[1]-.28)}),A>I.walk-.5&&o.x>10.4&&b.view!=="plan"&&D.push({id:"arrow",kind:"note",at:zt(8.6,1.15,7.95)})):(A>=I.away+1.4&&D.push({id:"tri",at:zt(ss[0],.6,ss[1])}),b.far>3&&A>I.carry&&D.push({id:"back",kind:"dim",args:{m:Math.floor(b.far+.01)},at:zt(Ls-b.far*.4,.05,2.5)})),D},views:{oblique:{moving:A=>y(A),fov:30,get aspect(){let A=p.hwy?p.m.walk:p.m.carry+4;return b.tall?1.15+.25*_t(A,A+3,b.t):1.45},squeeze:.9},plan:{moving:A=>{let[I,D]=S(A);return{from:[I,D,3.01],to:[I,0,3]}},fov:32,squeeze:.95},get driver(){return b.out?{of:()=>h,eye:[0,0,0],down:_(b.t),yaw:p.hwy?-.95*w(b.t,p.m.over2+.4,p.m.walk):-1.3*v(b.t),fov:62}:{of:()=>n,eye:Ah}}},cast:()=>({me:n,dr:o,pa:l,A:i,D:r,tri:c,c:p})}}var OM={prio:vf,gauche:yf,rond:Sf,agent:wf,zone:Ef,pieton:Nf,garer:Ff,doubler:Of,inser:kf,ecart:Bf,arreter:Gf,angle:Wf,feux:qf,panne:jf},Kf=Object.fromEntries(Object.entries(OM).map(([s,e],t)=>[s,{order:t,make:e}]));var xn=(s,e,t={})=>{let n=document.createElement(s);e&&(n.className=e);for(let[i,r]of Object.entries(t))i in n&&i!=="role"?n[i]=r:n.setAttribute(i,r);return n},kM=document.documentElement.lang.startsWith("fr"),Jf=(s,e)=>String(s??"").replace(/\{(\w+)\}/g,(t,n)=>kM&&/^\d+\.\d+$/.test(e?.[n]??"")?String(e[n]).replace(".",","):e?.[n]??"").replace(/([\u4e00-\u9fff])([A-Za-z0-9])/g,"$1 $2").replace(/([A-Za-z0-9])([\u4e00-\u9fff])/g,"$1 $2"),BM=s=>s<.5?4*s*s*s:1-(-2*s+2)**3/2,ja=matchMedia("(prefers-reduced-motion: reduce)"),zM=520,GM=[.12,1.26,.5],Yf=class{constructor(e,{assets:t,strings:n,onState:i}={}){Object.assign(this,{el:e,assets:t,t:n,onState:i,built:new Map,time:0,rate:1,playing:!1,view:"oblique",orbit:new wa(0,0,1),goal:{theta:0,phi:0,zoom:1},yaw:0,pitch:0}),this.canvas=xn("canvas","stage-canvas",{tabIndex:0}),this.layer=xn("div","stage-labels"),this.dock=xn("div","stage-dock"),this.read=xn("ol","stage-read"),this.pic=e.querySelector(".stage-pic")??xn("div","stage-pic"),this.pic.append(this.canvas,this.layer),e.append(this.pic,this.read,this.dock)}async start(e,t=""){await O0(this.assets+"/models/petite.glb"),this.stage=new vh(this.canvas),this.theme(),document.addEventListener("guide-theme-change",()=>this.theme()),new ResizeObserver(()=>this.fit()).observe(this.pic),new IntersectionObserver(n=>{this.onscreen=n[n.length-1].isIntersecting,this.wake()},{rootMargin:"80px"}).observe(this.el),document.addEventListener("visibilitychange",()=>this.wake()),this.pointer(),this.controls(),this.fit(),await this.go(e,{fly:!1,put:t}),await uf(),this.draw(),this.el.classList.add("is-live")}theme(){this.dark=document.documentElement.dataset.theme==="dark",this.mood()}mood(){this.stage&&(this.stage.mood(this.sc?.night?"night":this.dark?"dusk":"day"),this.el.classList.toggle("is-night",!!this.sc?.night),this.sc?.group.traverse(e=>{typeof e.lights=="function"&&e.lights(this.dark||this.sc.night?"on":null)}),this.dirty=!0,this.wake())}fit(){let e=this.pic.clientWidth,t=this.pic.clientHeight;!e||!t||!this.stage||(this.w=e,this.h=t,this.dpr=Math.min(devicePixelRatio||1,e<700?2:1.75)*(this.quality??1),this.stage.size(e,t,this.dpr),e!==this._tw&&(this._tw=e,this.el.classList.toggle("is-compact",e<=640||innerWidth<960&&!!this.el.closest(".model")),this.tight()),this.dirty=!0,this.wake())}build(e){if(this.built.has(e))return this.built.get(e);let t=Kf[e].make(),n=Kf[e].order;return t.id=e,t.group.position.x=n*zM,this.stage.scene.add(t.group),this.built.set(e,t),t.group.traverse(i=>{(i.guide||i.material?.isMeshBasicMaterial&&i.material.transparent&&!i.material.map&&!i.lamp)&&i.layers.set(1)}),t}async go(e,{fly:t=!ja.matches,put:n=""}={}){let i=this.sc,r=this.seq=(this.seq??0)+1,a=t&&i&&this.el.classList.contains("is-live");if(i?.id===e)return this.el.classList.remove("is-turning"),this.lay(n);if(a&&(this.el.classList.add("is-turning"),await new Promise(h=>setTimeout(h,150)),r!==this.seq))return;let o=this.build(e);if(o.group.visible=!0,await uf(),r!==this.seq)return;this.sc=o,this.time=o.begin??0,this.playing=!1,this.view="oblique",this.resetOrbit(),this.photo=null,this.assign(n),this.el.classList.toggle("is-photo",!!this.photo),this.panel(),this.mood();let l=o.group.position;this.stage.light(l.x,l.z,o.radius);for(let h of this.built.values())h.group.visible=h===o;this.fly=null,o.at(this.time),this.readout(),this.dirty=!0;let c=a&&!o.views[this.view].of;if(c){let h=this.orbit;this.orbit={theta:h.theta-.42,phi:h.phi-.16,zoom:h.zoom*.8},this.camera(),this.orbit=h}this.move(c?1.2:0,()=>this.play()),this.draw(),this.el.classList.remove("is-turning"),this.wake()}assign(e){let t=new URLSearchParams(e),n=this.sc,i=n.state,r=!1;this.until=null;for(let[l,c]of Object.entries(n.only??{}))!t.has(l)&&i[l]!==c&&(n.set(l,c),r=!0);for(let[l,c]of t){if(/^(view|t|from|to|photo|yaw|tilt|fov)$/.test(l))continue;let h=typeof i[l]=="number"?+c:c;i[l]!==h&&(n.set(l,h),r=!0)}t.has("t")?(this.time=+t.get("t"),this.hold=!0,r=!0):this.hold=!1,t.has("from")&&n.seek&&(this.time=n.seek(+t.get("from")),r=!0),t.has("to")&&n.seek&&(this.until=n.seek(+t.get("to")));let a=t.get("photo")==="out"?{out:!0}:t.has("photo")?{yaw:+(t.get("yaw")??0)*Math.PI/180,tilt:+(t.get("tilt")??0)*Math.PI/180,fov:+(t.get("fov")??40)}:null;a?t.set("view",a.out?"oblique":"driver"):this.photo&&!t.has("view")&&t.set("view","oblique"),JSON.stringify(a)!==JSON.stringify(this.photo??null)&&(r=!0),this.photo=a;let o=t.get("view");return o&&n.views[o]&&o!==this.view&&(this.view=o,this.resetOrbit(),r=!0,this.turned=!0),n.views[this.view]||(this.view="oblique"),r}lay(e){let t=this.view,n=new URLSearchParams(e),i=JSON.stringify(this.photo??null);if(!n.has("t")&&!n.has("from")&&!n.has("photo")&&!this.photo){let r=this.sc.state;if(![...n].some(([a,o])=>a==="view"?o!==t:String(r[a])!==o)&&!Object.entries(this.sc.only??{}).some(([a,o])=>!n.has(a)&&r[a]!==o))return;this.time=this.sc.begin??0}this.assign(e),this.seats();for(let r of this.views.querySelectorAll("[data-view]"))r.setAttribute("aria-pressed",r.dataset.view===this.view);(this.view!==t||i!==JSON.stringify(this.photo))&&this.move(ja.matches||i!==JSON.stringify(this.photo)?0:1.1),this.el.classList.toggle("is-photo",!!this.photo),this.hold?this.playing=!1:this.play(),this.sync(),this.readout(),this.dirty=!0,this.wake()}move(e,t){let n=this.stage.camera;this.fly=e?{t:0,sec:e,p:n.position.clone(),q:n.quaternion.clone(),f:n.fov,done:t}:null,e||t?.(),this.dirty=!0,this.wake()}setView(e){if(this.sc.views[e]){this.view=e,this.photo=null,this.el.classList.remove("is-photo"),this.resetOrbit(),this.move(ja.matches?0:.8);for(let t of this.views.querySelectorAll("[data-view]"))t.setAttribute("aria-pressed",t.dataset.view===e)}}resetOrbit(){let e=this.base&&this.view==="oblique"?this.base(this.w,this.h):1;this.goal={theta:0,phi:0,zoom:e},this.orbit={theta:0,phi:0,zoom:e},this.yaw=this.pitch=0}set(e,t,{keep:n=!1}={}){this.sc.set(e,t),this.dirty=!0,this.sc.views[this.view]||this.setView("oblique"),this.seats(),n||(this.time=this.sc.begin??0,(!ja.matches||this.playing)&&(this.playing=!0)),this.sync(),this.readout(),this.wake(),this.onState?.(this.sc.id,this.sc.state)}user(e,t){this.until=null,this.hold=!1,this.set(e,t),this.onUser?.(this.sc.id)}play(){if(this.hold)return this.sync();ja.matches&&!this.asked?(this.time=Math.min(this.sc.still??this.end*.4,this.end),this.dirty=!0):this.sc.duration&&(this.playing=!0),this.sync(),this.wake()}wake(){this.raf||!this.stage||(this.last=performance.now(),this.raf=requestAnimationFrame(e=>this.tick(e)))}tick(e){if(this.raf=0,!this.onscreen||document.hidden)return;let t=Math.min(.05,(e-this.last)/1e3);this.pace(e-this.last),this.last=e;let n=!1;this.playing&&!this.fly&&(this.time+=t*this.rate,this.until&&this.time>=this.until?(this.time=this.until,this.until=null,this.playing=!1,this.sync()):this.time>=this.end&&(this.sc.loop||this.loop?this.time=this.sc.begin??0:(this.time=this.end,this.playing=!1,this.sync())),n=!0),this.fly&&(this.fly.t+=t/this.fly.sec,n=!0);for(let i of["theta","phi","zoom"]){let r=this.goal[i]-this.orbit[i];Math.abs(r)>1e-4&&(this.orbit[i]+=r*Math.min(1,t*9),n=!0)}if((n||this.dirty||this.sc?.live)&&(this.dirty=!1,this.draw()),this.fly&&this.fly.t>=1){let i=this.fly.done;this.fly=null,i?.(),this.dirty=!0}(n||this.dirty||this.sc?.live)&&this.wake()}pace(e){this.slow=Vn.clamp((this.slow??0)+(e>30&&e<400?1:-.25),0,60),this.slow>24&&(this.quality??1)>.55&&(this.quality=(this.quality??1)*.82,this.slow=0,this.fit())}camera(){if(this.grip)return;let e=this.stage.camera,t=this.sc.views[this.view],n=this.sc.group.position,i=vg,r=VM,a;if(t.of){let l=t.of(),c=this.photo;l.updateWorldMatrix(!0,!1);let h=c?GM:t.eye??Ah,u=c?-c.yaw+this.yaw:(t.yaw??0)+this.yaw,d=c?c.tilt:this.pitch-(t.down??.01),f=c?(l.body.updateWorldMatrix(!0,!1),l.body.matrixWorld):l.matrixWorld;i.set(...h).applyMatrix4(f),r.set(h[0]+Math.sin(u)*Math.cos(d)*10,h[1]+Math.sin(d)*10,h[2]+Math.cos(u)*Math.cos(d)*10).applyMatrix4(f),a=(c?.fov??t.fov??58)/this.orbit.zoom,c&&e.aspect<1.5?a=Math.min(80,2*Math.atan(Math.tan(a*Math.PI/360)*1.5/e.aspect)*180/Math.PI):e.aspect<1&&(a=Math.min(78,a*1.25)),e.near=.08,this.inside!==l&&(this.inside?.cabin?.(!1),l.cabin?.(!0),this.inside=l)}else{this.inside&&(this.inside.cabin?.(!1),this.inside=null);let l=t.moving?t.moving(this.time):t;r.set(...l.to),i.set(...l.from).sub(r);let c=WM.setFromVector3(i),h=this.view==="plan",u=t.aspect??1.5,d=e.aspect<u?Math.min((u/e.aspect)**(t.squeeze??.8),2.1):1;c.theta+=this.orbit.theta,c.phi=Vn.clamp(c.phi+(h?Math.max(0,this.orbit.phi):this.orbit.phi),.02,1.38),c.radius*=d/this.orbit.zoom,i.setFromSpherical(c).add(r),a=l.fov??t.fov??26,e.near=2,i.add(n),r.add(n)}if(this.photo?e.layers.disable(1):e.layers.enable(1),this.el.classList.toggle("is-driver",!!t.of),e.position.copy(i),e.up.set(0,1,0),e.lookAt(r),e.fov=a,this.fly){let l=this.fly,c=BM(Math.min(1,l.t));e.position.lerpVectors(l.p,i,c);let h=e.quaternion.clone();e.quaternion.slerpQuaternions(l.q,h,c),e.fov=Vn.lerp(l.f,a,c),c<.9&&(e.near=.3)}let o=this.cover?.(this.w)??0;o?e.setViewOffset(this.w,this.h,-o/2,this.lift?.()??0,this.w,this.h):e.view?.enabled&&e.clearViewOffset(),e.updateProjectionMatrix(),e.updateMatrixWorld()}rim(){let e=this.sc.group;if(this._rim!==e){this._rim=e,e.updateMatrixWorld(!0);let i;e.traverse(r=>{r.bin&&r.w&&(i??=r),r.blinkers&&r.traverse(a=>{for(let o of Array.isArray(a.material)?a.material:[a.material])o&&o.clippingPlanes!==Vr&&(o.clippingPlanes=Vr,o.clipShadows=!0,o.needsUpdate=!0)})}),this.slab=i&&[new F(i.cx-i.w/2,0,i.cz-i.d/2),new F(i.cx+i.w/2,0,i.cz+i.d/2)].map(r=>r.applyMatrix4(i.matrixWorld))}let t=this.slab,n=!t||this.inside;Vr[0].constant=n?1e5:-Math.min(t[0].x,t[1].x),Vr[1].constant=n?1e5:Math.max(t[0].x,t[1].x),Vr[2].constant=n?1e5:-Math.min(t[0].z,t[1].z),Vr[3].constant=n?1e5:Math.max(t[0].z,t[1].z)}draw(){if(this.sc){if(this.sc.duration&&this.time>this.end&&(this.time=this.end),this.sc.at(this.time,this),this.sc.focus){let[e,t]=this.sc.focus(),n=this.sc.radius/8;this.stage.light(this.sc.group.position.x+Math.round(e/n)*n,t,this.sc.radius)}this.sc.group.updateMatrixWorld(!0),this.camera(),this.rim(),this.stage.render(this.inside),this.pins(),this.bar&&(this.bar.value=this.sc.duration?Math.round(1e3*this.time/this.end):0,this.bar.style.setProperty("--p",this.bar.value/10+"%")),this.sc.liveRead&&this.readout()}}pins(){let e=this.sc.labels?.(this.time)??[],t=this.t.scenes[this.sc.id],n=new Set,i=this.stage.camera;for(let r of e){let a=r.kind==="sign"?"s"+r.key:r.id;n.add(a);let o=this.pin?.get(a);this.pin??=new Map,o||(o=xn(r.press||r.drag?"button":"span","pin pin-"+(r.kind??"car")),(r.press||r.drag)&&(o.type="button"),this.pin.set(a,o),this.layer.append(o),r.press&&o.addEventListener("click",()=>this.user(...o._l.press)),r.drag&&this.grab(o),o.dataset.id=r.id),o._l=r,o.classList.toggle("is-up",!!r.up);let l=r.sign?Qo(r.sign):r.text??Jf(t.labels?.[r.key??r.id]??r.id,r.args),c=r.sign?l:`<span class="tag">${r.rank?`<b>${r.rank}</b>`:""}<i>${l}</i></span>`;o._h!==c&&(o.innerHTML=c,o._h=c),r.aria&&o.setAttribute("aria-label",Jf(t.labels?.[r.aria],r.args));let h=vg;r.at.isVector3?h.copy(r.at).applyMatrix4(this.sc.group.matrixWorld):r.at.top?r.at.top(h):h.set(0,(r.at.userData.top??2)+.25,0).applyMatrix4(r.at.matrixWorld),h.project(i);let u=(h.x+1)/2*this.w,d=(1-h.y)/2*this.h,f=this.photo||h.z>1||h.z<-1||this.view==="driver"&&(r.id==="me"||r.kind==="sign")||r.hide||r.at.blinkers&&Vr.some(b=>b.distanceToPoint(r.at.getWorldPosition(HM))<.4),p=(o._w??=new Map).get(o._h)??o.firstElementChild?.offsetWidth??40;if(o._w.set(o._h,p),!f&&!r.sign){let b=p/2+5;u>-20&&u<this.w+20&&(u=Vn.clamp(u,Math.min(b,this.w/2),Math.max(this.w-b,this.w/2))),d=Math.max(d,r.kind?34:46)}o._x=u,o._y=d,o.style.transform=`translate(${u.toFixed(1)}px,${d.toFixed(1)}px)`,o.classList.toggle("is-off",!!f),o.classList.toggle("is-first",r.rank===1)}if(this.apart(),this.pin)for(let[r,a]of this.pin)n.has(r)||(a.remove(),this.pin.delete(r))}apart(){if(!this.pin)return;let e=this.w<640,t=[],n=e?18:23,i=e?34:44,r=l=>[...this.pin.values()].filter(c=>c.classList.contains(l)&&!c.classList.contains("is-off")),a=l=>(l._w??=new Map).get(l._h)??40;for(let l of r("pin-sign"))t.push([l._x-n,l._y-i-4,l._x+n,l._y-4]);for(let l of r("pin-handle"))t.push([l._x-a(l)/2-3,l._y-(l._l.up?58:24),l._x+a(l)/2+3,l._y+(l._l.up?0:24)]);for(let l of r("pin-car").sort((c,h)=>h._y-c._y)){let c=a(l),h=l._y-12,u=()=>t.find(f=>l._x-c/2-3<f[2]&&l._x+c/2+3>f[0]&&h-30<f[3]&&h>f[1]);for(let f=0,p;f<6&&(p=u());f++)h=p[1]-3;let d=Math.round(l._y-h);d!==l._s&&(l._s=d,l.style.setProperty("--s",d+"px")),t.push([l._x-c/2-3,h-30,l._x+c/2+3,h])}let o=r("pin-handle").map(l=>[l._x-a(l)/2-3,l._y-(l._l.up?56:22),l._x+a(l)/2+3,l._y+(l._l.up?0:22)]);for(let l of["pin-dim","pin-note"])for(let c of r(l)){let h=a(c),u=[c._x-h/2-3,c._y-42,c._x+h/2+3,c._y-12];o.some(d=>u[0]<d[2]&&u[2]>d[0]&&u[1]+16<d[3]&&u[3]+16>d[1])&&c.classList.add("is-off")}}grab(e){e.addEventListener("pointerdown",t=>{t.preventDefault(),t.stopPropagation(),e.setPointerCapture(t.pointerId),e.classList.add("is-held"),this.grip=!0;let n=this.ground(t),i=this.sc.held(e._l.drag),r=o=>{let l=this.ground(o);l&&n&&(l.x+=i[0]-n.x,l.z+=i[1]-n.z,this.sc.drag(e._l.drag,l,this),this.onUser?.(this.sc.id),this.dirty=!0,this.readout(),this.wake())},a=()=>{e.removeEventListener("pointermove",r),e.classList.remove("is-held"),this.grip=!1,this.move(ja.matches?0:.5)};e.addEventListener("pointermove",r),e.addEventListener("pointerup",a,{once:!0}),e.addEventListener("pointercancel",a,{once:!0})}),e.addEventListener("keydown",t=>{let n={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[t.key];n&&(t.preventDefault(),this.sc.nudge?.(e._l.drag,n),this.dirty=!0,this.readout(),this.wake())})}ground(e){let t=this.canvas.getBoundingClientRect();yg.set((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),Mg.setFromCamera(yg,this.stage.camera);let n=Mg.ray.intersectPlane(qM,new F);return n&&n.sub(this.sc.group.position)}pointer(){let e=this.canvas,t=new Map,n=0;e.style.touchAction="pan-y",e.addEventListener("pointerdown",r=>{if(t.set(r.pointerId,[r.clientX,r.clientY]),r.pointerType==="mouse"&&e.setPointerCapture(r.pointerId),t.size===2){let[a,o]=[...t.values()];n=Math.hypot(a[0]-o[0],a[1]-o[1])}}),e.addEventListener("pointermove",r=>{if(!t.has(r.pointerId))return;let a=t.get(r.pointerId),o=r.clientX-a[0],l=r.clientY-a[1];if(t.set(r.pointerId,[r.clientX,r.clientY]),t.size===2){let[c,h]=[...t.values()],u=Math.hypot(c[0]-h[0],c[1]-h[1]);this.goal.zoom=Vn.clamp(this.goal.zoom*u/(n||u),.8,3),n=u}else this.view==="driver"?(this.yaw=Vn.clamp(this.yaw+o*.004,-2.6,2.6),r.pointerType==="mouse"&&(this.pitch=Vn.clamp(this.pitch+l*.003,-.5,.4)),this.dirty=!0):(this.goal.theta-=o*.0055,r.pointerType==="mouse"&&(this.goal.phi=Vn.clamp(this.goal.phi-l*.004,-.9,.6)));this.wake()});let i=r=>t.delete(r.pointerId);e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("wheel",r=>{!r.ctrlKey&&!r.metaKey||(r.preventDefault(),this.goal.zoom=Vn.clamp(this.goal.zoom*Math.exp(-r.deltaY*.004),.8,3),this.wake())},{passive:!1}),e.addEventListener("dblclick",()=>{this.resetOrbit(),this.dirty=!0,this.wake()}),e.addEventListener("keydown",r=>{r.key===" "?(r.preventDefault(),this.toggle()):r.key==="ArrowLeft"?(this.goal.theta+=.2,this.wake()):r.key==="ArrowRight"&&(this.goal.theta-=.2,this.wake())})}get end(){let e=this.loop?this.sc.gone??this.sc.duration:this.sc.duration;return this.view==="driver"&&this.sc.seat?Math.min(e,this.sc.seat()):e}toggle(){this.asked=!0,this.until=null,this.playing?this.playing=!1:(this.time>=this.end-.05&&(this.time=this.sc.begin??0),this.playing=!0),this.sync(),this.wake()}controls(){let e=this.t.ui;this.playBtn=xn("button","st-play",{type:"button"}),this.playBtn.addEventListener("click",()=>this.toggle()),this.bar=xn("input","st-bar",{type:"range",min:0,max:1e3,value:0}),this.bar.setAttribute("aria-label",e.timeline),this.bar.addEventListener("input",()=>{this.asked=!0,this.playing=!1,this.until=null,this.time=this.bar.value/1e3*this.end,this.dirty=!0,this.sync(),this.wake()}),this.row=xn("div","st-row"),this.row.append(this.playBtn,this.bar),this.chips=xn("div","st-chips"),this.views=xn("div","st-views",{role:"group"}),this.views.setAttribute("aria-label",e.view),this.row.append(this.views),this.dock.append(this.chips,this.row)}sync(){let e=this.t.ui;this.playBtn.textContent=this.playing?e.pause:e.play,this.playBtn.dataset.on=this.playing,this.playBtn.hidden=this.bar.hidden=!this.sc.duration,this.el.classList.toggle("is-still",!this.sc.duration);for(let t of this.chips.querySelectorAll("[data-k]"))t.setAttribute("aria-pressed",String(this.sc.state[t.dataset.k])===t.dataset.v);for(let t of this.chips.querySelectorAll("select"))t.value=String(this.sc.state[t.name]);for(let t of this.chips.querySelectorAll("input[type=range]")){t.value=this.sc.state[t.name];let n=this.sc.controls.find(i=>i.key===t.name);t.style.setProperty("--p",(t.value-n.min)/(n.max-n.min)*100+"%"),t.nextElementSibling.textContent=`${t.value} ${n.unit??""}`}}panel(){let e=this.t.scenes[this.sc.id];this.chips.replaceChildren(),this.pin?.forEach(t=>t.remove()),this.pin=new Map;for(let t of this.sc.controls??[]){let n=e.controls[t.key],i=xn("fieldset","st-field"),r=xn("legend");r.textContent=n.label,i.append(r);let a=xn("div","st-options");if(i.append(a),t.type==="range"){let o=xn("input","",{type:"range",name:t.key,min:t.min,max:t.max,step:t.step??1}),l=xn("output");o.setAttribute("aria-label",n.label),o.addEventListener("input",()=>this.user(t.key,+o.value)),a.append(o,l),a.classList.add("is-range")}else{let o=xn("select","st-pick");o.name=t.key,o.setAttribute("aria-label",n.label);for(let l of t.options)o.append(new Option(n.options[l],l));o.addEventListener("change",()=>{this.asked=!0,this.user(t.key,o.value)}),a.append(o);for(let l of t.options){let c=xn("button",t.signs?"st-sign":"st-opt",{type:"button"});c.dataset.k=t.key,c.dataset.v=l;let h=t.signs?.[l];h?(c.innerHTML=Qo(h),c.setAttribute("aria-label",n.options[l]),c.title=n.options[l]):(c.className="st-opt",c.textContent=n.options[l]),c.addEventListener("click",()=>{this.asked=!0,this.user(t.key,l)}),a.append(c)}}this.chips.append(i)}this.seats(),this.tight(),this.sync()}tight(){let e=this.chips;e&&(e.classList.remove("is-tight"),e.classList.toggle("is-tight",e.scrollWidth>e.clientWidth+1))}seats(){let e=Object.keys(this.sc.views).filter(n=>this.sc.views[n]).join(),t=this.t.scenes[this.sc.id];this._seats!==this.sc.id+e&&(this._seats=this.sc.id+e,this.views.replaceChildren(...e.split(",").map(n=>{let i=xn("button","",{type:"button"});return i.dataset.view=n,i.textContent=this.t.ui.views[n]??t.views?.[n],i.setAttribute("aria-pressed",n===this.view),i.addEventListener("click",()=>this.setView(n)),i})))}readout(){let e=this.t.scenes[this.sc.id],n=(this.sc.read?.(this.time)??[]).map(i=>`<li${i.tone?` data-tone="${i.tone}"`:""}${i.main?" data-main":""}>${i.badge!=null?`<b>${i.badge}</b>`:""}<span>${Jf(i.names?.y&&String(i.names.y)==="me"&&e.read[i.key+"_me"]||e.read[i.key],{...i.args,s:i.names?.x==="me"?"":"s",...Object.fromEntries(Object.entries(i.names??{}).map(([r,a])=>[r,[a].flat().map(o=>(r==="x"?null:e.mid?.[o])??e.labels[o]??o).join(this.t.ui.and)]))})}</span></li>`).join("");n!==this._read&&(this.read.innerHTML=n,this._read=n)}},Vr=[[1,0],[-1,0],[0,1],[0,-1]].map(([s,e])=>new Kn(new F(s,0,e),1e5)),vg=new F,VM=new F,HM=new F,WM=new wa,yg=new ae,Mg=new Uo,qM=new Kn(new F(0,1,0),0);export{Yf as Player};
