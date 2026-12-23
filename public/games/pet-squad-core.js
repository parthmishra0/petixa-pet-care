{
(()=>{var vc=0,$o=1,yc=2;var nr=1,ya=2,hs=3,gi=0,ze=1,en=2,Ri=0,us=1,ds=2,Ko=3,Qo=4,Sc=5;var Ii=100,Mc=101,bc=102,wc=103,Tc=104,Ac=200,Ec=201,Cc=202,Rc=203,jo=204,tl=205,Ic=206,Pc=207,Lc=208,Dc=209,Nc=210,Uc=211,Fc=212,Oc=213,Bc=214,Xr=0,qr=1,Yr=2,Qi=3,Zr=4,Jr=5,$r=6,Kr=7,Sa=0,zc=1,kc=2,Fn=0,el=1,nl=2,il=3,ir=4,sl=5,rl=6,al=7;var ol=300,Pi=301,fs=302,Ma=303,ba=304,ji=1e3,In=1001,Qr=1002,Fe=1003,Gc=1004;var sr=1005;var Qe=1006,wa=1007;var $n=1008;var nn=1009,ll=1010,cl=1011,ps=1012,Ta=1013,Tn=1014,gn=1015,An=1016,Aa=1017,Ea=1018,Li=1020,hl=35902,ul=35899,dl=1021,fl=1022,En=1023,Yn=1026,Kn=1027,Ca=1028,Ra=1029,_i=1030,Ia=1031;var Pa=1033,rr=33776,ar=33777,or=33778,lr=33779,La=35840,Da=35841,Na=35842,Ua=35843,Fa=36196,Oa=37492,Ba=37496,za=37488,ka=37489,cr=37490,Ga=37491,Va=37808,Ha=37809,Wa=37810,Xa=37811,qa=37812,Ya=37813,Za=37814,Ja=37815,$a=37816,Ka=37817,Qa=37818,ja=37819,to=37820,eo=37821,no=36492,io=36494,so=36495,ro=36283,ao=36284,hr=36285,oo=36286;var Ds=2300,jr=2301,Hr=2302,Go=2303,Vo=2400,Ho=2401,Wo=2402;var Vc=3200;var ur=0,Hc=1,Qn="",He="srgb",Ns="srgb-linear",Us="linear",ie="srgb";var Wr=7680;var Wc=519,Xc=512,qc=513,Yc=514,pl=515,Zc=516,Jc=517,ml=518,gl=519,$c=35044;var _l="300 es",fn=2e3,ts=2001;function Hh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kc(){let i=Fs("canvas");return i.style.display="block",i}var Xl={},es=null;function xl(...i){let t="THREE."+i.shift();es?es("log",t,...i):console.log(t,...i)}function Qc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ft(...i){i=Qc(i);let t="THREE."+i.shift();if(es)es("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function zt(...i){i=Qc(i);let t="THREE."+i.shift();if(es)es("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Is(...i){let t=i.join(" ");t in Xl||(Xl[t]=!0,Ft(...i))}function jc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var th={[Xr]:Xr,[Yr]:$r,[Zr]:Zr,[Qi]:Jr,[qr]:qr,[$r]:Yr,[Kr]:Kr,[Jr]:Qi},Pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ql=1234567,Ps=Math.PI/180,ns=180/Math.PI;function ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function vl(i,t){return(i%t+t)%t}function Xh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function qh(i,t,e){return i!==t?(e-i)/(t-i):0}function Ls(i,t,e){return(1-e)*i+e*t}function Yh(i,t,e,n){return Ls(i,t,1-Math.exp(-e*n))}function Zh(i,t=1){return t-Math.abs(vl(i,t*2)-t)}function Jh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $h(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Kh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Qh(i,t){return i+Math.random()*(t-i)}function jh(i){return i*(.5-Math.random())}function tu(i){i!==void 0&&(ql=i);let t=ql+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function eu(i){return i*Ps}function nu(i){return i*ns}function iu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function su(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ru(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),u=a((t+n)/2),d=r((t-n)/2),h=a((t-n)/2),f=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*u,c*d,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*d,o*l);break;case"ZXZ":i.set(c*d,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*_,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*_,o*l);break;case"ZYZ":i.set(c*_,c*f,o*u,o*l);break;default:Ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function eh(i,t){if(t.constructor===Float32Array)return i;let e=Sl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function nh(i,t){if(t.constructor===Float32Array)return i;let e=Sl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ml={DEG2RAD:Ps,RAD2DEG:ns,generateUUID:ms,clamp:Qt,euclideanModulo:vl,mapLinear:Xh,inverseLerp:qh,lerp:Ls,damp:Yh,pingpong:Zh,smoothstep:Jh,smootherstep:$h,randInt:Kh,randFloat:Qh,randFloatSpread:jh,seededRandom:tu,degToRad:eu,radToDeg:nu,isPowerOfTwo:iu,ceilPowerOfTwo:su,floorPowerOfTwo:yl,setQuaternionFromProperEuler:ru,normalize:nh,denormalize:eh},El=class El{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};El.prototype.isVector2=!0;var qt=El,pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],_=r[a+2],y=r[a+3];if(d!==y||c!==h||l!==f||u!==_){let m=c*h+l*f+u*_+d*y;m<0&&(h=-h,f=-f,_=-_,y=-y,m=-m);let p=1-o;if(m<.9995){let S=Math.acos(m),E=Math.sin(S);p=Math.sin(p*S)/E,o=Math.sin(o*S)/E,c=c*p+h*o,l=l*p+f*o,u=u*p+_*o,d=d*p+y*o}else{c=c*p+h*o,l=l*p+f*o,u=u*p+_*o,d=d*p+y*o;let S=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=S,l*=S,u*=S,d*=S}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+u*d+c*f-l*h,t[e+1]=c*_+u*h+l*d-o*f,t[e+2]=l*_+u*f+o*h-c*d,t[e+3]=u*_-o*d-c*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),h=c(n/2),f=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*_,this._y=l*f*d-h*u*_,this._z=l*u*_+h*f*d,this._w=l*u*d-h*f*_;break;case"YXZ":this._x=h*u*d+l*f*_,this._y=l*f*d-h*u*_,this._z=l*u*_-h*f*d,this._w=l*u*d+h*f*_;break;case"ZXY":this._x=h*u*d-l*f*_,this._y=l*f*d+h*u*_,this._z=l*u*_+h*f*d,this._w=l*u*d-h*f*_;break;case"ZYX":this._x=h*u*d-l*f*_,this._y=l*f*d+h*u*_,this._z=l*u*_-h*f*d,this._w=l*u*d+h*f*_;break;case"YZX":this._x=h*u*d+l*f*_,this._y=l*f*d+h*u*_,this._z=l*u*_-h*f*d,this._w=l*u*d-h*f*_;break;case"XZY":this._x=h*u*d-l*f*_,this._y=l*f*d-h*u*_,this._z=l*u*_+h*f*d,this._w=l*u*d+h*f*_;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Cl=class Cl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return So.copy(this).projectOnVector(t),this.sub(So)}reflect(t){return this.sub(So.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cl.prototype.isVector3=!0;var O=Cl,So=new O,Yl=new pn,Rl=class Rl{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],_=n[8],y=s[0],m=s[3],p=s[6],S=s[1],E=s[4],b=s[7],A=s[2],T=s[5],g=s[8];return r[0]=a*y+o*S+c*A,r[3]=a*m+o*E+c*T,r[6]=a*p+o*b+c*g,r[1]=l*y+u*S+d*A,r[4]=l*m+u*E+d*T,r[7]=l*p+u*b+d*g,r[2]=h*y+f*S+_*A,r[5]=h*m+f*E+_*T,r[8]=h*p+f*b+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,_=e*d+n*h+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=d*y,t[1]=(s*l-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=h*y,t[4]=(u*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mo.makeScale(t,e)),this}rotate(t){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mo.makeRotation(-t)),this}translate(t,e){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Rl.prototype.isMatrix3=!0;var Gt=Rl,Mo=new Gt,Zl=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jl=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function au(){let i={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ie&&(s.r=qn(s.r),s.g=qn(s.g),s.b=qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ie&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Us:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ns]:{primaries:t,whitePoint:n,transfer:Us,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}var Kt=au();function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Oi,ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Oi===void 0&&(Oi=Fs("canvas")),Oi.width=t.width,Oi.height=t.height;let s=Oi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Oi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Fs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ou=0,is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bo(s[a].image)):r.push(bo(s[a]))}else r=bo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function bo(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var lu=0,wo=new O,je=class i extends Pn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=In,s=In,r=Qe,a=$n,o=En,c=nn,l=i.DEFAULT_ANISOTROPY,u=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=ms(),this.name="",this.source=new is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wo).x}get height(){return this.source.getSize(wo).y}get depth(){return this.source.getSize(wo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ji:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case Qr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ji:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case Qr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=ol;je.DEFAULT_ANISOTROPY=1;var Il=class Il{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],_=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(_+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,b=(f+1)/2,A=(p+1)/2,T=(u+h)/4,g=(d+y)/4,M=(_+m)/4;return E>b&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=g/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=g/r,s=M/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-_)*(m-_)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(d-y)/S,this.z=(h-u)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Il.prototype.isVector4=!0;var ge=Il,ea=class extends Pn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new is(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends ea{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Os=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var va=class va{constructor(t,e,n,s,r,a,o,c,l,u,d,h,f,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,d,h,f,_,y,m)}set(t,e,n,s,r,a,o,c,l,u,d,h,f,_,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=_,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new va().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Bi.setFromMatrixColumn(t,0).length(),r=1/Bi.setFromMatrixColumn(t,1).length(),a=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,_=o*u,y=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=f+_*l,e[5]=h-y*l,e[9]=-o*c,e[2]=y-h*l,e[6]=_+f*l,e[10]=a*c}else if(t.order==="YXZ"){let h=c*u,f=c*d,_=l*u,y=l*d;e[0]=h+y*o,e[4]=_*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-_,e[6]=y+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*u,f=c*d,_=l*u,y=l*d;e[0]=h-y*o,e[4]=-a*d,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*u,e[9]=y-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*u,f=a*d,_=o*u,y=o*d;e[0]=c*u,e[4]=_*l-f,e[8]=h*l+y,e[1]=c*d,e[5]=y*l+h,e[9]=f*l-_,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,f=a*l,_=o*c,y=o*l;e[0]=c*u,e[4]=y-h*d,e[8]=_*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=f*d+_,e[10]=h-y*d}else if(t.order==="XZY"){let h=a*c,f=a*l,_=o*c,y=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=h*d+y,e[5]=a*u,e[9]=f*d-_,e[2]=_*d-f,e[6]=o*u,e[10]=y*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cu,t,hu)}lookAt(t,e,n){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),ii.crossVectors(n,an),ii.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ii.crossVectors(n,an)),ii.normalize(),yr.crossVectors(an,ii),s[0]=ii.x,s[4]=yr.x,s[8]=an.x,s[1]=ii.y,s[5]=yr.y,s[9]=an.y,s[2]=ii.z,s[6]=yr.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],_=n[2],y=n[6],m=n[10],p=n[14],S=n[3],E=n[7],b=n[11],A=n[15],T=s[0],g=s[4],M=s[8],U=s[12],P=s[1],N=s[5],B=s[9],X=s[13],R=s[2],H=s[6],Y=s[10],V=s[14],tt=s[3],q=s[7],j=s[11],et=s[15];return r[0]=a*T+o*P+c*R+l*tt,r[4]=a*g+o*N+c*H+l*q,r[8]=a*M+o*B+c*Y+l*j,r[12]=a*U+o*X+c*V+l*et,r[1]=u*T+d*P+h*R+f*tt,r[5]=u*g+d*N+h*H+f*q,r[9]=u*M+d*B+h*Y+f*j,r[13]=u*U+d*X+h*V+f*et,r[2]=_*T+y*P+m*R+p*tt,r[6]=_*g+y*N+m*H+p*q,r[10]=_*M+y*B+m*Y+p*j,r[14]=_*U+y*X+m*V+p*et,r[3]=S*T+E*P+b*R+A*tt,r[7]=S*g+E*N+b*H+A*q,r[11]=S*M+E*B+b*Y+A*j,r[15]=S*U+E*X+b*V+A*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],h=t[10],f=t[14],_=t[3],y=t[7],m=t[11],p=t[15],S=c*f-l*h,E=o*f-l*d,b=o*h-c*d,A=a*f-l*u,T=a*h-c*u,g=a*d-o*u;return e*(y*S-m*E+p*b)-n*(_*S-m*A+p*T)+s*(_*E-y*A+p*g)-r*(_*b-y*T+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10];return e*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],h=t[10],f=t[11],_=t[12],y=t[13],m=t[14],p=t[15],S=e*o-n*a,E=e*c-s*a,b=e*l-r*a,A=n*c-s*o,T=n*l-r*o,g=s*l-r*c,M=u*y-d*_,U=u*m-h*_,P=u*p-f*_,N=d*m-h*y,B=d*p-f*y,X=h*p-f*m,R=S*X-E*B+b*N+A*P-T*U+g*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/R;return t[0]=(o*X-c*B+l*N)*H,t[1]=(s*B-n*X-r*N)*H,t[2]=(y*g-m*T+p*A)*H,t[3]=(h*T-d*g-f*A)*H,t[4]=(c*P-a*X-l*U)*H,t[5]=(e*X-s*P+r*U)*H,t[6]=(m*b-_*g-p*E)*H,t[7]=(u*g-h*b+f*E)*H,t[8]=(a*B-o*P+l*M)*H,t[9]=(n*P-e*B-r*M)*H,t[10]=(_*T-y*b+p*S)*H,t[11]=(d*b-u*T-f*S)*H,t[12]=(o*U-a*N-c*M)*H,t[13]=(e*N-n*U+s*M)*H,t[14]=(y*E-_*A-m*S)*H,t[15]=(u*A-d*E+h*S)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,_=r*d,y=a*u,m=a*d,p=o*d,S=c*l,E=c*u,b=c*d,A=n.x,T=n.y,g=n.z;return s[0]=(1-(y+p))*A,s[1]=(f+b)*A,s[2]=(_-E)*A,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(h+p))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(_+E)*g,s[9]=(m-S)*g,s[10]=(1-(h+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Bi.set(s[0],s[1],s[2]).length(),o=Bi.set(s[4],s[5],s[6]).length(),c=Bi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);let l=1/a,u=1/o,d=1/c;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=d,Sn.elements[9]*=d,Sn.elements[10]*=d,e.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=fn,c=!1){let l=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),_,y;if(c)_=r/(a-r),y=a*r/(a-r);else if(o===fn)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ts)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=fn,c=!1){let l=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s),_,y;if(c)_=1/(a-r),y=a/(a-r);else if(o===fn)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===ts)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};va.prototype.isMatrix4=!0;var se=va,Bi=new O,Sn=new se,cu=new O(0,0,0),hu=new O(1,1,1),ii=new O,yr=new O,an=new O,$l=new se,Kl=new pn,mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $l.makeRotationFromQuaternion(t),this.setFromRotationMatrix($l,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kl.setFromEuler(this),this.setFromQuaternion(Kl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},uu=0,Ql=new O,zi=new pn,Gn=new se,Sr=new O,ws=new O,du=new O,fu=new pn,jl=new O(1,0,0),tc=new O(0,1,0),ec=new O(0,0,1),nc={type:"added"},pu={type:"removed"},ki={type:"childadded",child:null},To={type:"childremoved",child:null},Ce=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new mn,n=new pn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Gt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(jl,t)}rotateY(t){return this.rotateOnAxis(tc,t)}rotateZ(t){return this.rotateOnAxis(ec,t)}translateOnAxis(t,e){return Ql.copy(t).applyQuaternion(this.quaternion),this.position.add(Ql.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jl,t)}translateY(t){return this.translateOnAxis(tc,t)}translateZ(t){return this.translateOnAxis(ec,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sr.copy(t):Sr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(ws,Sr,this.up):Gn.lookAt(Sr,ws,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(Gn),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nc),ki.child=t,this.dispatchEvent(ki),ki.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pu),To.child=t,this.dispatchEvent(To),To.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nc),ki.child=t,this.dispatchEvent(ki),ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,t,du),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,fu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ce.DEFAULT_UP=new O(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ee=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},mu={type:"move"},ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,_=.005;l.inputState.pinching&&h>f+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mu)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function Ao(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=vl(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ao(a,r,t+1/3),this.g=Ao(a,r,t),this.b=Ao(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=ih[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return Kt.workingToColorSpace(Ve.copy(this),t),Math.round(Qt(Ve.r*255,0,255))*65536+Math.round(Qt(Ve.g*255,0,255))*256+Math.round(Qt(Ve.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=He){Kt.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(Mr);let n=Ls(si.h,Mr.h,e),s=Ls(si.s,Mr.s,e),r=Ls(si.l,Mr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Lt;Lt.NAMES=ih;var zs=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ei=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mn=new O,Vn=new O,Eo=new O,Hn=new O,Gi=new O,Vi=new O,ic=new O,Co=new O,Ro=new O,Io=new O,Po=new ge,Lo=new ge,Do=new ge,li=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mn.subVectors(t,e),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mn.subVectors(s,e),Vn.subVectors(n,e),Eo.subVectors(t,e);let a=Mn.dot(Mn),o=Mn.dot(Vn),c=Mn.dot(Eo),l=Vn.dot(Vn),u=Vn.dot(Eo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-o*u)*h,_=(a*u-o*c)*h;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hn.x),c.addScaledVector(a,Hn.y),c.addScaledVector(o,Hn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Po.setScalar(0),Lo.setScalar(0),Do.setScalar(0),Po.fromBufferAttribute(t,e),Lo.fromBufferAttribute(t,n),Do.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Po,r.x),a.addScaledVector(Lo,r.y),a.addScaledVector(Do,r.z),a}static isFrontFacing(t,e,n,s){return Mn.subVectors(n,e),Vn.subVectors(t,e),Mn.cross(Vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),Mn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Gi.subVectors(s,n),Vi.subVectors(r,n),Co.subVectors(t,n);let c=Gi.dot(Co),l=Vi.dot(Co);if(c<=0&&l<=0)return e.copy(n);Ro.subVectors(t,s);let u=Gi.dot(Ro),d=Vi.dot(Ro);if(u>=0&&d<=u)return e.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(n).addScaledVector(Gi,a);Io.subVectors(t,r);let f=Gi.dot(Io),_=Vi.dot(Io);if(_>=0&&f<=_)return e.copy(r);let y=f*l-c*_;if(y<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(n).addScaledVector(Vi,o);let m=u*_-f*d;if(m<=0&&d-u>=0&&f-_>=0)return ic.subVectors(r,s),o=(d-u)/(d-u+(f-_)),e.copy(s).addScaledVector(ic,o);let p=1/(m+y+h);return a=y*p,o=h*p,e.copy(n).addScaledVector(Gi,a).addScaledVector(Vi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ln=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(t.matrixWorld),this.union(br)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ts),wr.subVectors(this.max,Ts),Hi.subVectors(t.a,Ts),Wi.subVectors(t.b,Ts),Xi.subVectors(t.c,Ts),ri.subVectors(Wi,Hi),ai.subVectors(Xi,Wi),bi.subVectors(Hi,Xi);let e=[0,-ri.z,ri.y,0,-ai.z,ai.y,0,-bi.z,bi.y,ri.z,0,-ri.x,ai.z,0,-ai.x,bi.z,0,-bi.x,-ri.y,ri.x,0,-ai.y,ai.x,0,-bi.y,bi.x,0];return!No(e,Hi,Wi,Xi,wr)||(e=[1,0,0,0,1,0,0,0,1],!No(e,Hi,Wi,Xi,wr))?!1:(Tr.crossVectors(ri,ai),e=[Tr.x,Tr.y,Tr.z],No(e,Hi,Wi,Xi,wr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wn=[new O,new O,new O,new O,new O,new O,new O,new O],bn=new O,br=new Ln,Hi=new O,Wi=new O,Xi=new O,ri=new O,ai=new O,bi=new O,Ts=new O,wr=new O,Tr=new O,wi=new O;function No(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){wi.fromArray(i,r);let o=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),c=t.dot(wi),l=e.dot(wi),u=n.dot(wi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var we=new O,Ar=new qt,gu=0,Ue=class extends Pn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=t!==void 0?Sl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):eh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nh(t,this.array)}};var ks=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Gs=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},_u=new Ln,As=new O,Uo=new O,Zn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_u.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);let e=As.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(As,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(Uo)),this.expandByPoint(As.copy(t.center).sub(Uo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xu=0,dn=new se,Fo=new Ce,qi=new O,on=new Ln,Es=new Ln,Ne=new O,Be=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hh(t)?Gs:ks)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return Fo.lookAt(t),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(on.min,Es.min),on.expandByPoint(Ne),Ne.addVectors(on.max,Es.max),on.expandByPoint(Ne)):(on.expandByPoint(Es.min),on.expandByPoint(Es.max))}on.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ne));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ne.fromBufferAttribute(o,l),c&&(qi.fromBufferAttribute(t,l),Ne.add(qi)),s=Math.max(s,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new O,c[U]=new O;let u=new O,d=new O,h=new O,f=new qt,_=new qt,y=new qt,m=new O,p=new O;function S(U,P,N){l[U]=l[P]=l[N]=1,u.fromBufferAttribute(n,U),d.fromBufferAttribute(n,P),h.fromBufferAttribute(n,N),f.fromBufferAttribute(r,U),_.fromBufferAttribute(r,P),y.fromBufferAttribute(r,N),d.sub(u),h.sub(u),_.sub(f),y.sub(f);let B=1/(_.x*y.y-y.x*_.y);isFinite(B)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(h,-_.y).multiplyScalar(B),p.copy(h).multiplyScalar(_.x).addScaledVector(d,-y.x).multiplyScalar(B),o[U].add(m),o[P].add(m),o[N].add(m),c[U].add(p),c[P].add(p),c[N].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let U=0,P=E.length;U<P;++U){let N=E[U],B=N.start,X=N.count;for(let R=B,H=B+X;R<H;R+=3)S(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let b=new O,A=new O,T=new O,g=new O;function M(U){T.fromBufferAttribute(s,U),g.copy(T);let P=o[U];b.copy(P),b.sub(T.multiplyScalar(T.dot(P))).normalize(),A.crossVectors(g,P);let B=A.dot(c[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,B)}for(let U=0,P=n.count;U<P;++U)l[U]&&M(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,u=new O,d=new O;if(t)for(let h=0,f=t.count;h<f;h+=3){let _=t.getX(h+0),y=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),f=0,_=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*u;for(let p=0;p<u;p++)h[_++]=l[f++]}return new Ue(h,u,d)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=t(h,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Oo=new O,vu=new O,yu=new Gt,wn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oo.subVectors(n,e).cross(vu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Oo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||yu.getNormalMatrix(t),s=this.coplanarPoint(Oo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Su=0,Dn=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=us,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jo,this.blendDst=tl,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Xn=new O,Bo=new O,Er=new O,Cr=new O,Vs=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Bo.copy(t).add(e).multiplyScalar(.5),Er.copy(e).sub(t).normalize(),Cr.copy(this.origin).sub(Bo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Er),o=Cr.dot(this.direction),c=-Cr.dot(Er),l=Cr.lengthSq(),u=Math.abs(1-a*a),d,h,f,_;if(u>0)if(d=a*c-o,h=a*o-c,_=r*u,d>=0)if(h>=-_)if(h<=_){let y=1/u;d*=y,h*=y,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-_?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=_?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Bo).addScaledVector(Er,h),f}intersectSphere(t,e){if(t.radius<0)return null;Xn.subVectors(t.center,this.origin);let n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,_=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=n.x-a.x,S=n.y-a.y,E=n.z-a.z,b=Math.abs(c),A=Math.abs(l),T=Math.abs(u),g,M,U,P,N,B,X,R,H,Y,V,tt;if(b>=A&&b>=T?(U=c,B=d,H=_,tt=p,c>=0?(g=l,M=u,P=h,N=f,X=y,R=m,Y=S,V=E):(g=u,M=l,P=f,N=h,X=m,R=y,Y=E,V=S)):A>=T?(U=l,B=h,H=y,tt=S,l>=0?(g=u,M=c,P=f,N=d,X=m,R=_,Y=E,V=p):(g=c,M=u,P=d,N=f,X=_,R=m,Y=p,V=E)):(U=u,B=f,H=m,tt=E,u>=0?(g=c,M=l,P=d,N=h,X=_,R=y,Y=p,V=S):(g=l,M=c,P=h,N=d,X=y,R=_,Y=S,V=p)),U===0)return null;let q=g/U,j=M/U,et=1/U,Tt=P-q*B,kt=N-j*B,K=X-q*H,gt=R-j*H,bt=Y-q*tt,Ut=V-j*tt,_t=bt*gt-Ut*K,Ot=Tt*Ut-kt*bt,ce=K*kt-gt*Tt;if(s){if(_t<0||Ot<0||ce<0)return null}else if((_t<0||Ot<0||ce<0)&&(_t>0||Ot>0||ce>0))return null;let Rt=_t+Ot+ce;if(Rt===0)return null;let ne=et*(_t*B+Ot*H+ce*tt);return(Rt>0?ne<0:ne>0)?null:this.at(ne/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nn=class extends Dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},sc=new se,Ti=new Vs,Rr=new Zn,rc=new O,Ir=new O,Pr=new O,Lr=new O,zo=new O,Dr=new O,ac=new O,Nr=new O,yt=class extends Ce{constructor(t=new Be,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Dr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(zo.fromBufferAttribute(d,t),a?Dr.addScaledVector(zo,u):Dr.addScaledVector(zo.sub(e),u))}e.add(Dr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(Rr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Rr,rc)===null||Ti.origin.distanceToSquared(rc)>(t.far-t.near)**2))&&(sc.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(sc),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=h.length;_<y;_++){let m=h[_],p=a[m.materialIndex],S=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,A=E;b<A;b+=3){let T=o.getX(b),g=o.getX(b+1),M=o.getX(b+2);s=Ur(this,p,t,n,l,u,d,T,g,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=_,p=y;m<p;m+=3){let S=o.getX(m),E=o.getX(m+1),b=o.getX(m+2);s=Ur(this,a,t,n,l,u,d,S,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,y=h.length;_<y;_++){let m=h[_],p=a[m.materialIndex],S=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,A=E;b<A;b+=3){let T=b,g=b+1,M=b+2;s=Ur(this,p,t,n,l,u,d,T,g,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=_,p=y;m<p;m+=3){let S=m,E=m+1,b=m+2;s=Ur(this,a,t,n,l,u,d,S,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Mu(i,t,e,n,s,r,a,o){let c;if(t.side===ze?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===gi,o),c===null)return null;Nr.copy(o),Nr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Nr);return l<e.near||l>e.far?null:{distance:l,point:Nr.clone(),object:i}}function Ur(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Ir),i.getVertexPosition(c,Pr),i.getVertexPosition(l,Lr);let u=Mu(i,t,e,n,Ir,Pr,Lr,ac);if(u){let d=new O;li.getBarycoord(ac,Ir,Pr,Lr,d),s&&(u.uv=li.getInterpolatedAttribute(s,o,c,l,d,new qt)),r&&(u.uv1=li.getInterpolatedAttribute(r,o,c,l,d,new qt)),a&&(u.normal=li.getInterpolatedAttribute(a,o,c,l,d,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new O,materialIndex:0};li.getNormal(Ir,Pr,Lr,h.normal),u.face=h,u.barycoord=d}return u}var Hs=class extends je{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Fe,u=Fe,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ws=class extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Yi=new se,oc=new se,Fr=[],lc=new Ln,bu=new se,Cs=new yt,Rs=new Zn,ci=class extends yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),lc.copy(t.boundingBox).applyMatrix4(Yi),this.boundingBox.union(lc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),Rs.copy(t.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Rs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(n),t.ray.intersectsSphere(Rs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yi),oc.multiplyMatrices(n,Yi),Cs.matrixWorld=oc,Cs.raycast(t,Fr);for(let a=0,o=Fr.length;a<o;a++){let c=Fr[a];c.instanceId=r,c.object=this,e.push(c)}Fr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hs(new Float32Array(s*this.count),s,this.count,Ca,gn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ai=new Zn,wu=new qt(.5,.5),Or=new O,hi=class{constructor(t=new wn,e=new wn,n=new wn,s=new wn,r=new wn,a=new wn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],_=r[8],y=r[9],m=r[10],p=r[11],S=r[12],E=r[13],b=r[14],A=r[15];if(s[0].setComponents(l-a,f-u,p-_,A-S).normalize(),s[1].setComponents(l+a,f+u,p+_,A+S).normalize(),s[2].setComponents(l+o,f+d,p+y,A+E).normalize(),s[3].setComponents(l-o,f-d,p-y,A-E).normalize(),n)s[4].setComponents(c,h,m,b).normalize(),s[5].setComponents(l-c,f-h,p-m,A-b).normalize();else if(s[4].setComponents(l-c,f-h,p-m,A-b).normalize(),e===fn)s[5].setComponents(l+c,f+h,p+m,A+b).normalize();else if(e===ts)s[5].setComponents(c,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){Ai.center.set(0,0,0);let e=wu.distanceTo(t.center);return Ai.radius=.7071067811865476+e,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Or.x=s.normal.x>0?t.max.x:t.min.x,Or.y=s.normal.y>0?t.max.y:t.min.y,Or.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Or)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cc=new se,ia=class i{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hi),n[s].setFromProjectionMatrix(cc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new hi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var sa=class extends Dn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hc=new se,Xo=new Vs,Br=new Zn,zr=new O,rs=class extends Ce{constructor(t=new Be,e=new sa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(s),Br.radius+=r,t.ray.intersectsSphere(Br)===!1)return;hc.copy(s).invert(),Xo.copy(t.ray).applyMatrix4(hc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let _=h,y=f;_<y;_++){let m=l.getX(_);zr.fromBufferAttribute(d,m),uc(zr,m,c,s,t,e,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let _=h,y=f;_<y;_++)zr.fromBufferAttribute(d,_),uc(zr,_,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function uc(i,t,e,n,s,r,a){let o=Xo.distanceSqToPoint(i);if(o<e){let c=new O;Xo.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Xs=class extends je{constructor(t=[],e=Pi,n,s,r,a,o,c,l,u){super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ui=class extends je{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jn=class extends je{constructor(t,e,n=Tn,s,r,a,o=Fe,c=Fe,l,u=Yn,d=1){if(u!==Yn&&u!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qs=class extends Jn{constructor(t,e=Tn,n=Pi,s,r,a=Fe,o=Fe,c,l=Yn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ys=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},oe=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(d,2));function _(y,m,p,S,E,b,A,T,g,M,U){let P=b/g,N=A/M,B=b/2,X=A/2,R=T/2,H=g+1,Y=M+1,V=0,tt=0,q=new O;for(let j=0;j<Y;j++){let et=j*N-X;for(let Tt=0;Tt<H;Tt++){let kt=Tt*P-B;q[y]=kt*S,q[m]=et*E,q[p]=R,l.push(q.x,q.y,q.z),q[y]=0,q[m]=0,q[p]=T>0?1:-1,u.push(q.x,q.y,q.z),d.push(Tt/g),d.push(1-j/M),V+=1}}for(let j=0;j<M;j++)for(let et=0;et<g;et++){let Tt=h+et+H*j,kt=h+et+H*(j+1),K=h+(et+1)+H*(j+1),gt=h+(et+1)+H*j;c.push(Tt,kt,gt),c.push(kt,K,gt),tt+=6}o.addGroup(f,tt,U),f+=tt,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var as=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new O,u=new qt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(o,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Re=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],_=0,y=[],m=n/2,p=0;S(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new me(d,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(f,2));function S(){let b=new O,A=new O,T=0,g=(e-t)/n;for(let M=0;M<=r;M++){let U=[],P=M/r,N=P*(e-t)+t;for(let B=0;B<=s;B++){let X=B/s,R=X*c+o,H=Math.sin(R),Y=Math.cos(R);A.x=N*H,A.y=-P*n+m,A.z=N*Y,d.push(A.x,A.y,A.z),b.set(H,g,Y).normalize(),h.push(b.x,b.y,b.z),f.push(X,1-P),U.push(_++)}y.push(U)}for(let M=0;M<s;M++)for(let U=0;U<r;U++){let P=y[U][M],N=y[U+1][M],B=y[U+1][M+1],X=y[U][M+1];(t>0||U!==0)&&(u.push(P,N,X),T+=3),(e>0||U!==r-1)&&(u.push(N,B,X),T+=3)}l.addGroup(p,T,0),p+=T}function E(b){let A=_,T=new qt,g=new O,M=0,U=b===!0?t:e,P=b===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,m*P,0),h.push(0,P,0),f.push(.5,.5),_++;let N=_;for(let B=0;B<=s;B++){let R=B/s*c+o,H=Math.cos(R),Y=Math.sin(R);g.x=U*Y,g.y=m*P,g.z=U*H,d.push(g.x,g.y,g.z),h.push(0,P,0),T.x=H*.5+.5,T.y=Y*.5*P+.5,f.push(T.x,T.y),_++}for(let B=0;B<s;B++){let X=A+B,R=N+B;b===!0?u.push(R,R+1,X):u.push(R+1,R,X),M+=3}l.addGroup(p,M,b===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xe=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=t/o,h=e/c,f=[],_=[],y=[],m=[];for(let p=0;p<u;p++){let S=p*h-a;for(let E=0;E<l;E++){let b=E*d-r;_.push(b,-S,0),y.push(0,0,1),m.push(E/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){let E=S+l*p,b=S+l*(p+1),A=S+1+l*(p+1),T=S+1+l*p;f.push(E,b,T),f.push(b,A,T)}this.setIndex(f),this.setAttribute("position",new me(_,3)),this.setAttribute("normal",new me(y,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var os=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new O,h=new O,f=[],_=[],y=[],m=[];for(let p=0;p<=n;p++){let S=[],E=p/n,b=a+E*o,A=t*Math.cos(b),T=Math.sqrt(t*t-A*A),g=0;p===0&&a===0?g=.5/e:p===n&&c===Math.PI&&(g=-.5/e);for(let M=0;M<=e;M++){let U=M/e,P=s+U*r;d.x=-T*Math.cos(P),d.y=A,d.z=T*Math.sin(P),_.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),m.push(U+g,1-E),S.push(l++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let E=u[p][S+1],b=u[p][S],A=u[p+1][S],T=u[p+1][S+1];(p!==0||a>0)&&f.push(E,b,T),(p!==n-1||c<Math.PI)&&f.push(b,A,T)}this.setIndex(f),this.setAttribute("position",new me(_,3)),this.setAttribute("normal",new me(y,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zs=class i extends Be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],d=[],h=new O,f=new O,_=new O;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let p=0;p<=s;p++){let S=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(S),f.y=(t+e*Math.cos(m))*Math.sin(S),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),h.x=t*Math.cos(S),h.y=t*Math.sin(S),_.subVectors(f,h).normalize(),u.push(_.x,_.y,_.z),d.push(p/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,S=(s+1)*(y-1)+m-1,E=(s+1)*(y-1)+m,b=(s+1)*y+m;c.push(p,S,b),c.push(S,E,b)}this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Di(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(dc(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(dc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=Di(i[e]);for(let s in n)t[s]=n[s]}return t}function dc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var sh={clone:Di,merge:Ye},Au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends Dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Au,this.fragmentShader=Eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Di(t.uniforms),this.uniformsGroups=Tu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ra=class extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},di=class extends Dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ur,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Js=class extends Dn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ur,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Sa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},aa=class extends Dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oa=class extends Dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function kr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},la=class extends fi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vo,endingEnd:Vo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ho:r=t,o=2*e-n;break;case Wo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ho:a=t,c=2*n-e;break;case Wo:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),y=_*_,m=y*_,p=-h*m+2*h*y-h*_,S=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*_+1,E=(-1-f)*m+(1.5+f)*y+.5*_,b=f*m-f*y;for(let A=0;A!==o;++A)r[A]=p*a[u+A]+S*a[l+A]+E*a[c+A]+b*a[d+A];return r}},ca=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},ha=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ua=class extends fi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let _=(n-e)/(s-e),y=1-_;for(let m=0;m!==o;++m)r[m]=a[l+m]*y+a[c+m]*_;return r}let h=o*2,f=t-1;for(let _=0;_!==o;++_){let y=a[l+_],m=a[c+_],p=f*h+_*2,S=d[p],E=d[p+1],b=t*h+_*2,A=u[b],T=u[b+1],g=Ru(n,e,S,A,s);r[_]=rh(g,y,E,T,m)}return r}};function rh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Cu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ru(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=rh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Cu(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zi(e,this.TimeBufferType),this.values=Zi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zi(t.times,Array),values:Zi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),kr(t.settings)&&(n.settings={inTangents:Zi(t.settings.inTangents,Array),outTangents:Zi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new la(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ua(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ds:e=this.InterpolantFactoryMethodDiscrete;break;case jr:e=this.InterpolantFactoryMethodLinear;break;case Hr:e=this.InterpolantFactoryMethodSmooth;break;case Go:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ds;case this.InterpolantFactoryMethodLinear:return jr;case this.InterpolantFactoryMethodSmooth:return Hr;case this.InterpolantFactoryMethodBezier:return Go}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;kr(this.settings)&&(fc(this.settings.inTangents,t),fc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;kr(this.settings)&&(pc(this.settings.inTangents,t),pc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){zt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){zt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Wh(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){zt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,h=d-n,f=d+n;for(let _=0;_!==n;++_){let y=e[d+_];if(y!==e[h+_]||y!==e[f+_]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,kr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function pc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=jr;var pi=class extends cn{constructor(t,e,n){super(t,e,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Ds;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends cn{constructor(t,e,n,s){super(t,e,n,s)}};da.prototype.ValueTypeName="color";var fa=class extends cn{constructor(t,e,n,s){super(t,e,n,s)}};fa.prototype.ValueTypeName="number";var pa=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)pn.slerpFlat(r,0,a,l-o,a,l,c);return r}},$s=class extends cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new pa(this.times,this.values,this.getValueSize(),t)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends cn{constructor(t,e,n){super(t,e,n)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Ds;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends cn{constructor(t,e,n,s){super(t,e,n,s)}};ma.prototype.ValueTypeName="vector";var ga=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],_=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ah=new ga,_a=class{constructor(t){this.manager=t!==void 0?t:ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_a.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ci=class extends Ce{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ks=class extends Ci{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ko=new se,mc=new O,gc=new O,Qs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hi,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;mc.setFromMatrixPosition(t.matrixWorld),e.position.copy(mc),gc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ko.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ko,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===ts||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(ko)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Gr=new O,Vr=new pn,Rn=new O,js=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Gr,Vr,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Vr,Rn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Gr,Vr,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Vr,Rn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},oi=new O,_c=new qt,xc=new qt,We=class extends js{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ns*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ns*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,_c,xc),e.subVectors(xc,_c)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ps*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var qo=class extends Qs{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0}},Un=class extends Ci{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},tr=class extends js{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yo=class extends Qs{constructor(){super(new tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ls=class extends Ci{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Yo}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},er=class extends Ci{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ji=-90,$i=1,cs=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(Ji,$i,t,e);s.layers=this.layers,this.add(s);let r=new We(Ji,$i,t,e);r.layers=this.layers,this.add(r);let a=new We(Ji,$i,t,e);a.layers=this.layers,this.add(a);let o=new We(Ji,$i,t,e);o.layers=this.layers,this.add(o);let c=new We(Ji,$i,t,e);c.layers=this.layers,this.add(c);let l=new We(Ji,$i,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},xa=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var wl="\\[\\]\\.:\\/",Iu=new RegExp("["+wl+"]","g"),Tl="[^"+wl+"]",Pu="[^"+wl.replace("\\.","")+"]",Lu=/((?:WC+[\/:])*)/.source.replace("WC",Tl),Du=/(WCOD+)?/.source.replace("WCOD",Pu),Nu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),Uu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),Fu=new RegExp("^"+Lu+Du+Nu+Uu+"$"),Ou=["material","materials","bones","map"],Zo=class{constructor(t,e,n){let s=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Iu,"")}static parseTrackName(t){let e=Fu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ou.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Zo;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q0=new Float32Array(1);var Pl=class Pl{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Pl.prototype.isMatrix2=!0;var Jo=Pl;function Al(i,t,e,n){let s=Bu(n);switch(e){case dl:return i*t;case Ca:return i*t/s.components*s.byteLength;case Ra:return i*t/s.components*s.byteLength;case _i:return i*t*2/s.components*s.byteLength;case Ia:return i*t*2/s.components*s.byteLength;case fl:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case Pa:return i*t*4/s.components*s.byteLength;case rr:case ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case or:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:case Ua:return Math.max(i,16)*Math.max(t,8)/4;case La:case Na:return Math.max(i,8)*Math.max(t,8)/2;case Fa:case Oa:case za:case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ba:case cr:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case to:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case eo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case no:case io:case so:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ro:case ao:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hr:case oo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bu(i){switch(i){case nn:case ll:return{byteLength:1,components:1};case ps:case cl:case An:return{byteLength:2,components:1};case Aa:case Ea:return{byteLength:2,components:4};case Tn:case Ta:case gn:return{byteLength:4,components:1};case hl:case ul:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ch(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ku(i){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,_)=>f.start-_.start);let h=0;for(let f=1;f<d.length;f++){let _=d[h],y=d[f];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++h,d[h]=y)}d.length=h+1;for(let f=0,_=d.length;f<_;f++){let y=d[f];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vu=`#ifdef USE_ALPHAHASH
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
#endif`,Hu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yu=`#ifdef USE_AOMAP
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
#endif`,Zu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ju=`#ifdef USE_BATCHING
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
#endif`,$u=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ku=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ju=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,td=`#ifdef USE_IRIDESCENCE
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
#endif`,ed=`#ifdef USE_BUMPMAP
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
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ad=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,od=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ld=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hd=`#define PI 3.141592653589793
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
} // validated`,ud=`vec3 transformedNormal = objectNormal;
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
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,md=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",_d=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xd=`#ifdef USE_ENVMAP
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
#endif`,vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yd=`#ifdef USE_ENVMAP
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
#endif`,Sd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Md=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Td=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ad=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ed=`#ifdef USE_GRADIENTMAP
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
}`,Cd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ud=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Od=`PhysicalMaterial material;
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
#endif`,Bd=`uniform sampler2D dfgLUT;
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
}`,zd=`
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
#endif`,kd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$d=`#if defined( USE_POINTS_UV )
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
#endif`,Kd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tf=`#if defined( USE_MORPHCOLORS )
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
#endif`,ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nf=`#ifdef USE_MORPHTARGETS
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
#endif`,sf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,af=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hf=`#ifdef USE_NORMALMAP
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
#endif`,uf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,df=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_f=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Af=`float getShadowMask() {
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
}`,Ef=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cf=`#ifdef USE_SKINNING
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
#endif`,Rf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,If=`#ifdef USE_SKINNING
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
#endif`,Pf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Df=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uf=`#ifdef USE_TRANSMISSION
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
#endif`,Ff=`#ifdef USE_TRANSMISSION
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
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vf=`uniform sampler2D t2D;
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
}`,Hf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wf=`uniform float backgroundBlurriness;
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
}`,Xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yf=`#include <common>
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
}`,Zf=`#if DEPTH_PACKING == 3200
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
}`,Jf=`#define DISTANCE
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
}`,$f=`#define DISTANCE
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
}`,Kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jf=`uniform float scale;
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
}`,tp=`uniform vec3 diffuse;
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
}`,ep=`#include <common>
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
}`,np=`uniform vec3 diffuse;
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
}`,ip=`#define LAMBERT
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
}`,sp=`#define LAMBERT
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
}`,rp=`#define MATCAP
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
}`,ap=`#define MATCAP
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
}`,op=`#define NORMAL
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
}`,lp=`#define NORMAL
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
}`,cp=`#define PHONG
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
}`,hp=`#define PHONG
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
}`,up=`#define STANDARD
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
}`,dp=`#define STANDARD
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
}`,fp=`#define TOON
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
}`,pp=`#define TOON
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
}`,mp=`uniform float size;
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
}`,gp=`uniform vec3 diffuse;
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
}`,_p=`#include <common>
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
}`,xp=`uniform vec3 color;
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
}`,vp=`uniform float rotation;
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
}`,yp=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Gu,alphahash_pars_fragment:Vu,alphamap_fragment:Hu,alphamap_pars_fragment:Wu,alphatest_fragment:Xu,alphatest_pars_fragment:qu,aomap_fragment:Yu,aomap_pars_fragment:Zu,batching_pars_vertex:Ju,batching_vertex:$u,begin_vertex:Ku,beginnormal_vertex:Qu,bsdfs:ju,iridescence_fragment:td,bumpmap_pars_fragment:ed,clipping_planes_fragment:nd,clipping_planes_pars_fragment:id,clipping_planes_pars_vertex:sd,clipping_planes_vertex:rd,color_fragment:ad,color_pars_fragment:od,color_pars_vertex:ld,color_vertex:cd,common:hd,defaultnormal_vertex:ud,displacementmap_pars_vertex:dd,displacementmap_vertex:fd,emissivemap_fragment:pd,emissivemap_pars_fragment:md,colorspace_fragment:gd,colorspace_pars_fragment:_d,envmap_fragment:xd,envmap_common_pars_fragment:vd,envmap_pars_fragment:yd,envmap_pars_vertex:Sd,envmap_physical_pars_fragment:Ld,envmap_vertex:Md,fog_vertex:bd,fog_pars_vertex:wd,fog_fragment:Td,fog_pars_fragment:Ad,gradientmap_pars_fragment:Ed,lightmap_pars_fragment:Cd,lights_lambert_fragment:Rd,lights_lambert_pars_fragment:Id,lights_pars_begin:Pd,lights_toon_fragment:Dd,lights_toon_pars_fragment:Nd,lights_phong_fragment:Ud,lights_phong_pars_fragment:Fd,lights_physical_fragment:Od,lights_physical_pars_fragment:Bd,lights_fragment_begin:zd,lights_fragment_maps:kd,lights_fragment_end:Gd,lightprobes_pars_fragment:Vd,logdepthbuf_fragment:Hd,logdepthbuf_pars_fragment:Wd,logdepthbuf_pars_vertex:Xd,logdepthbuf_vertex:qd,map_fragment:Yd,map_pars_fragment:Zd,map_particle_fragment:Jd,map_particle_pars_fragment:$d,metalnessmap_fragment:Kd,metalnessmap_pars_fragment:Qd,morphinstance_vertex:jd,morphcolor_vertex:tf,morphnormal_vertex:ef,morphtarget_pars_vertex:nf,morphtarget_vertex:sf,normal_fragment_begin:rf,normal_fragment_maps:af,normal_pars_fragment:of,normal_pars_vertex:lf,normal_vertex:cf,normalmap_pars_fragment:hf,clearcoat_normal_fragment_begin:uf,clearcoat_normal_fragment_maps:df,clearcoat_pars_fragment:ff,iridescence_pars_fragment:pf,opaque_fragment:mf,packing:gf,premultiplied_alpha_fragment:_f,project_vertex:xf,dithering_fragment:vf,dithering_pars_fragment:yf,roughnessmap_fragment:Sf,roughnessmap_pars_fragment:Mf,shadowmap_pars_fragment:bf,shadowmap_pars_vertex:wf,shadowmap_vertex:Tf,shadowmask_pars_fragment:Af,skinbase_vertex:Ef,skinning_pars_vertex:Cf,skinning_vertex:Rf,skinnormal_vertex:If,specularmap_fragment:Pf,specularmap_pars_fragment:Lf,tonemapping_fragment:Df,tonemapping_pars_fragment:Nf,transmission_fragment:Uf,transmission_pars_fragment:Ff,uv_pars_fragment:Of,uv_pars_vertex:Bf,uv_vertex:zf,worldpos_vertex:kf,background_vert:Gf,background_frag:Vf,backgroundCube_vert:Hf,backgroundCube_frag:Wf,cube_vert:Xf,cube_frag:qf,depth_vert:Yf,depth_frag:Zf,distance_vert:Jf,distance_frag:$f,equirect_vert:Kf,equirect_frag:Qf,linedashed_vert:jf,linedashed_frag:tp,meshbasic_vert:ep,meshbasic_frag:np,meshlambert_vert:ip,meshlambert_frag:sp,meshmatcap_vert:rp,meshmatcap_frag:ap,meshnormal_vert:op,meshnormal_frag:lp,meshphong_vert:cp,meshphong_frag:hp,meshphysical_vert:up,meshphysical_frag:dp,meshtoon_vert:fp,meshtoon_frag:pp,points_vert:mp,points_frag:gp,shadow_vert:_p,shadow_frag:xp,sprite_vert:vp,sprite_frag:yp},vt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Bn={basic:{uniforms:Ye([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ye([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ye([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ye([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ye([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ye([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ye([vt.points,vt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ye([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ye([vt.common,vt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ye([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ye([vt.sprite,vt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:Ye([vt.common,vt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:Ye([vt.lights,vt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Bn.physical={uniforms:Ye([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var lo={r:0,b:0,g:0},Sp=new se,Rh=new Gt;Rh.set(-1,0,0,0,1,0,0,0,1);function Mp(i,t,e,n,s,r){let a=new Lt(0),o=s===!0?0:1,c,l,u=null,d=0,h=null;function f(S){let E=S.isScene===!0?S.background:null;if(E&&E.isTexture){let b=S.backgroundBlurriness>0;E=t.get(E,b)}return E}function _(S){let E=!1,b=f(S);b===null?m(a,o):b&&b.isColor&&(m(b,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(S,E){let b=f(E);b&&b.isCubeTexture?(l===void 0&&(l=new yt(new oe(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:Di(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sp.makeRotationFromEuler(E.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Rh),l.material.toneMapped=Kt.getTransfer(b.colorSpace)!==ie,(u!==b||d!==b.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,h=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new yt(new Xe(2,2),new qe({name:"BackgroundMaterial",uniforms:Di(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(b.colorSpace)!==ie,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,h=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,E){S.getRGB(lo,bl(i)),e.buffers.color.setClear(lo.r,lo.g,lo.b,E,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,E=1){a.set(S),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(a,o)},render:_,addToRenderList:y,dispose:p}}function bp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(N,B,X,R,H){let Y=!1,V=d(N,R,X,B);r!==V&&(r=V,l(r.object)),Y=f(N,R,X,H),Y&&_(N,R,X,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,b(N,B,X,R),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function d(N,B,X,R){let H=R.wireframe===!0,Y=n[B.id];Y===void 0&&(Y={},n[B.id]=Y);let V=N.isInstancedMesh===!0?N.id:0,tt=Y[V];tt===void 0&&(tt={},Y[V]=tt);let q=tt[X.id];q===void 0&&(q={},tt[X.id]=q);let j=q[H];return j===void 0&&(j=h(c()),q[H]=j),j}function h(N){let B=[],X=[],R=[];for(let H=0;H<e;H++)B[H]=0,X[H]=0,R[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:X,attributeDivisors:R,object:N,attributes:{},index:null}}function f(N,B,X,R){let H=r.attributes,Y=B.attributes,V=0,tt=X.getAttributes();for(let q in tt)if(tt[q].location>=0){let et=H[q],Tt=Y[q];if(Tt===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(Tt=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(Tt=N.instanceColor)),et===void 0||et.attribute!==Tt||Tt&&et.data!==Tt.data)return!0;V++}return r.attributesNum!==V||r.index!==R}function _(N,B,X,R){let H={},Y=B.attributes,V=0,tt=X.getAttributes();for(let q in tt)if(tt[q].location>=0){let et=Y[q];et===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(et=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(et=N.instanceColor));let Tt={};Tt.attribute=et,et&&et.data&&(Tt.data=et.data),H[q]=Tt,V++}r.attributes=H,r.attributesNum=V,r.index=R}function y(){let N=r.newAttributes;for(let B=0,X=N.length;B<X;B++)N[B]=0}function m(N){p(N,0)}function p(N,B){let X=r.newAttributes,R=r.enabledAttributes,H=r.attributeDivisors;X[N]=1,R[N]===0&&(i.enableVertexAttribArray(N),R[N]=1),H[N]!==B&&(i.vertexAttribDivisor(N,B),H[N]=B)}function S(){let N=r.newAttributes,B=r.enabledAttributes;for(let X=0,R=B.length;X<R;X++)B[X]!==N[X]&&(i.disableVertexAttribArray(X),B[X]=0)}function E(N,B,X,R,H,Y,V){V===!0?i.vertexAttribIPointer(N,B,X,H,Y):i.vertexAttribPointer(N,B,X,R,H,Y)}function b(N,B,X,R){y();let H=R.attributes,Y=X.getAttributes(),V=B.defaultAttributeValues;for(let tt in Y){let q=Y[tt];if(q.location>=0){let j=H[tt];if(j===void 0&&(tt==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),tt==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let et=j.normalized,Tt=j.itemSize,kt=t.get(j);if(kt===void 0)continue;let K=kt.buffer,gt=kt.type,bt=kt.bytesPerElement,Ut=gt===i.INT||gt===i.UNSIGNED_INT||j.gpuType===Ta;if(j.isInterleavedBufferAttribute){let _t=j.data,Ot=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,ce=j.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Rt=0;Rt<q.locationSize;Rt++)p(q.location+Rt,_t.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Rt=0;Rt<q.locationSize;Rt++)m(q.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Rt=0;Rt<q.locationSize;Rt++)E(q.location+Rt,Tt/q.locationSize,gt,et,Ot*bt,(ce+Tt/q.locationSize*Rt)*bt,Ut)}else{if(j.isInstancedBufferAttribute){for(let _t=0;_t<q.locationSize;_t++)p(q.location+_t,j.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _t=0;_t<q.locationSize;_t++)m(q.location+_t);i.bindBuffer(i.ARRAY_BUFFER,K);for(let _t=0;_t<q.locationSize;_t++)E(q.location+_t,Tt/q.locationSize,gt,et,Tt*bt,Tt/q.locationSize*_t*bt,Ut)}}else if(V!==void 0){let et=V[tt];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(q.location,et);break;case 3:i.vertexAttrib3fv(q.location,et);break;case 4:i.vertexAttrib4fv(q.location,et);break;default:i.vertexAttrib1fv(q.location,et)}}}}S()}function A(){U();for(let N in n){let B=n[N];for(let X in B){let R=B[X];for(let H in R){let Y=R[H];for(let V in Y)u(Y[V].object),delete Y[V];delete R[H]}}delete n[N]}}function T(N){if(n[N.id]===void 0)return;let B=n[N.id];for(let X in B){let R=B[X];for(let H in R){let Y=R[H];for(let V in Y)u(Y[V].object),delete Y[V];delete R[H]}}delete n[N.id]}function g(N){for(let B in n){let X=n[B];for(let R in X){let H=X[R];if(H[N.id]===void 0)continue;let Y=H[N.id];for(let V in Y)u(Y[V].object),delete Y[V];delete H[N.id]}}}function M(N){for(let B in n){let X=n[B],R=N.isInstancedMesh===!0?N.id:0,H=X[R];if(H!==void 0){for(let Y in H){let V=H[Y];for(let tt in V)u(V[tt].object),delete V[tt];delete H[Y]}delete X[R],Object.keys(X).length===0&&delete n[B]}}}function U(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:S}}function wp(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Tp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==En&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==nn&&g!==gn&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(Ft("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:b,maxSamples:A,samples:T}}function Ap(i){let t=this,e=null,n=0,s=!1,r=!1,a=new wn,o=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let _=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||_===null||_.length===0||r&&!m)r?u(null):l();else{let S=r?0:n,E=S*4,b=p.clippingState||null;c.value=b,b=u(_,h,E,f);for(let A=0;A!==E;++A)b[A]=e[A];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,_){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,_!==!0||m===null){let p=f+y*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,b=f;E!==y;++E,b+=4)a.copy(d[E]).applyMatrix4(S,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var pr=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oe(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:Di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:Ri});r.uniforms.tEquirect.value=e;let a=new yt(s,r),o=e.minFilter;return e.minFilter===$n&&(e.minFilter=Qe),new cs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},oh=256,Ep=3,Cp=20,Ih=256,Ph=16,Rp=3,Ip=new O,Pp=new Lt,_s=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cs(1,10,null),this._boxMesh=new yt(new oe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ip}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,_=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(Pp));let m=new cs(n,s,u);return m.position.copy(o),m.update(c,t),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=_,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(oh,yl(t))}_fromTexture(t,e){t.mapping===Pi||t.mapping===fs?this._setSize(t.image.length===0?oh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=lh(t,!1,!1),n=Math.log2(t)-Ep;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Pi||t.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ch()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Lp(),this._integrationMaterial=Dp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ph);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Rp)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Ih*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Np());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function lh(i,t,e){return new pr(i,{minFilter:$n,generateMipmaps:t,type:An,colorSpace:Ns,depthBuffer:e})}function mr(i,t,e){return new qe({name:i,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:ze,blending:Ri,depthTest:!1,depthWrite:!1})}function Lp(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ih}u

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
	`)}function Dp(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ph}},`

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
	`)}function Np(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cp}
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
	`)}function ch(){return mr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hh(){return mr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Up(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Ma||f===ba)if(t.has(h)){let _=t.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let y=new pr(_.height);return y.fromEquirectangularTexture(i,h),t.set(h,y),h.addEventListener("dispose",l),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,_=f===Ma||f===ba,y=f===Pi||f===fs;if(_||y){let m=e.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new _s(i)),m=_?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let S=h.image;return _&&S&&S.height>0||y&&S&&c(S)?(n===null&&(n=new _s(i)),m=_?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Ma?h.mapping=Pi:f===ba&&(h.mapping=fs),h}function c(h){let f=0,_=6;for(let y=0;y<_;y++)h[y]!==void 0&&f++;return f===_}function l(h){let f=h.target;f.removeEventListener("dispose",l);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Fp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Is("WebGLRenderer: "+n+" extension not supported."),s}}}function Op(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function l(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(_){let y=_.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function d(_){let y=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let S=y!==null?y.array.length:m.array.length/3-1,E=m.count>=65535?Gs:ks,b=new E(Math.ceil(S/3)*6,1),A=b.array;if(y!==null){let g=y.array;p=y.version;for(let M=0,U=0;M<S;M+=3){let P=g[M+0],N=g[M+1],B=g[M+2];A[U++]=P,A[U++]=N,A[U++]=N,A[U++]=B,A[U++]=B,A[U++]=P}}else{p=m.version;for(let g=0,M=0;g<S;g+=3){let U=g+0,P=g+1,N=g+2;A[M++]=U,A[M++]=P,A[M++]=P,A[M++]=N,A[M++]=N,A[M++]=U}}b.version=p;let T=r.get(_);T&&t.remove(T),r.set(_,b)}function h(_){let y=r.get(_);if(y){let m=_.index;m!==null&&y.version<m.version&&d(_)}else d(_);return r.get(_)}function f(){for(let _ in s){let y=s[_].deref();y!==void 0&&c(y)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function Bp(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*a),e.update(h,n,1)}function l(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=h[m];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function zp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function kp(i,t,e){let n=new WeakMap,s=new ge;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let U=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],E=0;f===!0&&(E=1),_===!0&&(E=2),y===!0&&(E=3);let b=o.attributes.position.count*E,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*A*4*d),g=new Os(T,b,A,d);g.type=gn,g.needsUpdate=!0;let M=E*4;for(let P=0;P<d;P++){let N=m[P],B=p[P],X=S[P],R=b*A*4*P;for(let H=0;H<N.count;H++){let Y=H*M;f===!0&&(s.fromBufferAttribute(N,H),T[R+Y+0]=s.x,T[R+Y+1]=s.y,T[R+Y+2]=s.z,T[R+Y+3]=0),_===!0&&(s.fromBufferAttribute(B,H),T[R+Y+4]=s.x,T[R+Y+5]=s.y,T[R+Y+6]=s.z,T[R+Y+7]=0),y===!0&&(s.fromBufferAttribute(X,H),T[R+Y+8]=s.x,T[R+Y+9]=s.y,T[R+Y+10]=s.z,T[R+Y+11]=X.itemSize===4?s.w:1)}}h={count:d,texture:g,size:new qt(b,A)},n.set(o,h),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let _=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Gp(i,t,e,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,h=t.get(l,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Vp={[el]:"LINEAR_TONE_MAPPING",[nl]:"REINHARD_TONE_MAPPING",[il]:"CINEON_TONE_MAPPING",[ir]:"ACES_FILMIC_TONE_MAPPING",[rl]:"AGX_TONE_MAPPING",[al]:"NEUTRAL_TONE_MAPPING",[sl]:"CUSTOM_TONE_MAPPING"};function Hp(i,t,e,n,s,r){let a=new ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Be;u.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new me([0,2,0,0,2,0],2));let d=new ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new yt(u,d),f=new tr(-1,1,1,-1,0,1),_=null,y=null,m=!1,p,S=null,E=[],b=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),c!==null&&c.setSize(A,T);for(let g=0;g<E.length;g++){let M=E[g];M.setSize&&M.setSize(A,T)}},this.setEffects=function(A){E=A,b=E.length>0&&E[0].isRenderPass===!0;let T=a.width,g=a.height;E.length>0&&o===null&&(o=new ln(T,g,{type:An,depthBuffer:!1,stencilBuffer:!1}),c=new ln(T,g,{type:An,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&E.some(U=>U.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new Jn(T,g),r===!0&&(l.format=Kn,l.type=Li)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let U=0;U<E.length;U++){let P=E[U];P.setSize&&P.setSize(T,g),M&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(A,T){if(m||A.toneMapping===Fn&&E.length===0)return!1;if(S=T,T!==null){let g=T.width,M=T.height;(a.width!==g||a.height!==M)&&this.setSize(g,M)}return b===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=Fn,!0},this.hasRenderPass=function(){return b},this.end=function(A,T){A.toneMapping=p,m=!0;let g=a,M=o;for(let U=0;U<E.length;U++){let P=E[U];P.enabled!==!1&&(P.render(A,M,g,T),P.needsSwap!==!1&&(g=M,M=M===o?c:o))}if(_!==A.outputColorSpace||y!==A.toneMapping){_=A.outputColorSpace,y=A.toneMapping,d.defines={},Kt.getTransfer(_)===ie&&(d.defines.SRGB_TRANSFER="");let U=Vp[y];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,A.setRenderTarget(S),A.render(h,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Lh=new je,Dh=new Jn(1,1),Nh=new qs(1),Uh=new Os,Fh=new na,Oh=new Xs,uh=[],dh=[],fh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function xs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=uh[s];if(r===void 0&&(r=new Float32Array(s),uh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function uo(i,t){let e=dh[t];e===void 0&&(e=new Int32Array(t),dh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function Yp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function Zp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;mh.set(n),i.uniformMatrix2fv(this.addr,!1,mh),Pe(e,n)}}function Jp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;ph.set(n),i.uniformMatrix3fv(this.addr,!1,ph),Pe(e,n)}}function $p(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;fh.set(n),i.uniformMatrix4fv(this.addr,!1,fh),Pe(e,n)}}function Kp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function em(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function fo(i){return i.version===0&&(i.compareFunction=gl,i.needsUpdate=!0),i}function rm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fo(Dh):r=Lh,e.setTexture2D(t||r,s)}function am(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Fh,s)}function om(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fo(Nh):r=Oh,e.setTextureCube(t||r,s)}function lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Uh,s)}function cm(i){switch(i){case 5126:return Wp;case 35664:return Xp;case 35665:return qp;case 35666:return Yp;case 35674:return Zp;case 35675:return Jp;case 35676:return $p;case 5124:case 35670:return Kp;case 35667:case 35671:return Qp;case 35668:case 35672:return jp;case 35669:case 35673:return tm;case 5125:return em;case 36294:return nm;case 36295:return im;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return am;case 35680:case 36300:case 36308:case 36293:return om;case 36289:case 36303:case 36311:case 36292:return lm}}function hm(i,t){i.uniform1fv(this.addr,t)}function um(i,t){let e=xs(t,this.size,2);i.uniform2fv(this.addr,e)}function dm(i,t){let e=xs(t,this.size,3);i.uniform3fv(this.addr,e)}function fm(i,t){let e=xs(t,this.size,4);i.uniform4fv(this.addr,e)}function pm(i,t){let e=xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mm(i,t){let e=xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gm(i,t){let e=xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _m(i,t){i.uniform1iv(this.addr,t)}function xm(i,t){i.uniform2iv(this.addr,t)}function vm(i,t){i.uniform3iv(this.addr,t)}function ym(i,t){i.uniform4iv(this.addr,t)}function Sm(i,t){i.uniform1uiv(this.addr,t)}function Mm(i,t){i.uniform2uiv(this.addr,t)}function bm(i,t){i.uniform3uiv(this.addr,t)}function wm(i,t){i.uniform4uiv(this.addr,t)}function Tm(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=fo(Dh):a=Lh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Am(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Fh,r[a])}function Em(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=fo(Nh):a=Oh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Cm(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Uh,r[a])}function Rm(i){switch(i){case 5126:return hm;case 35664:return um;case 35665:return dm;case 35666:return fm;case 35674:return pm;case 35675:return mm;case 35676:return gm;case 5124:case 35670:return _m;case 35667:case 35671:return xm;case 35668:case 35672:return vm;case 35669:case 35673:return ym;case 5125:return Sm;case 36294:return Mm;case 36295:return bm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Cm}}var Nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cm(e.type)}},Ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rm(e.type)}},Fl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ll=/(\w+)(\])?(\[|\.)?/g;function gh(i,t){i.seq.push(t),i.map[t.id]=t}function Im(i,t,e){let n=i.name,s=n.length;for(Ll.lastIndex=0;;){let r=Ll.exec(n),a=Ll.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){gh(e,l===void 0?new Nl(o,i,t):new Ul(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Fl(o),gh(e,d)),e=d}}}var gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Im(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function _h(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Pm=37297,Lm=0;function Dm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var xh=new Gt;function Nm(i){Kt._getMatrix(xh,Kt.workingColorSpace,i);let t=`mat3( ${xh.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Us:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Dm(i.getShaderSource(t),o)}else return r}function Um(i,t){let e=Nm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fm={[el]:"Linear",[nl]:"Reinhard",[il]:"Cineon",[ir]:"ACESFilmic",[rl]:"AgX",[al]:"Neutral",[sl]:"Custom"};function Om(i,t){let e=Fm[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var co=new O;function Bm(){Kt.getLuminanceCoefficients(co);let i=co.x.toFixed(4),t=co.y.toFixed(4),e=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function km(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function fr(i){return i!==""}function yh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(i){return i.replace(Vm,Hm)}function Hm(i,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ol(e)}var Wm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mh(i){return i.replace(Wm,Xm)}function Xm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var qm={[nr]:"SHADOWMAP_TYPE_PCF",[hs]:"SHADOWMAP_TYPE_VSM"};function Ym(i){return qm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zm={[fs]:"ENVMAP_MODE_REFRACTION"};function Jm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $m={[Sa]:"ENVMAP_BLENDING_MULTIPLY",[zc]:"ENVMAP_BLENDING_MIX",[kc]:"ENVMAP_BLENDING_ADD"};function Km(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$m[i.combine]||"ENVMAP_BLENDING_NONE"}function Qm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Ym(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Jm(e),d=Km(e),h=zm(e),f=km(r),_=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fr).join(`
`),m.length>0&&(m+=`
`)):(y=[bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),m=[bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Fn?Om("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Um("linearToOutputTexel",e.outputColorSpace),Bm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),a=Ol(a),a=yh(a,e),a=Sh(a,e),o=Ol(o),o=yh(o,e),o=Sh(o,e),a=Mh(a),o=Mh(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===_l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=p+y+a,E=p+m+o,b=_h(s,s.VERTEX_SHADER,S),A=_h(s,s.FRAGMENT_SHADER,E);s.attachShader(_,b),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(b)||"",X=s.getShaderInfoLog(A)||"",R=N.trim(),H=B.trim(),Y=X.trim(),V=!0,tt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,A);else{let q=vh(s,b,"vertex"),j=vh(s,A,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+R+`
`+q+`
`+j)}else R!==""?Ft("WebGLProgram: Program Info Log:",R):(H===""||Y==="")&&(tt=!1);tt&&(P.diagnostics={runnable:V,programLog:R,vertexShader:{log:H,prefix:y},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(b),s.deleteShader(A),g=new gs(s,_),M=Gm(s,_)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(_,Pm)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=A,this}var jm=0,Bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zl(t),e.set(t,n)),n}},zl=class{constructor(t){this.id=jm++,this.code=t,this.usedTimes=0}};function t0(i){return i===_i||i===cr||i===hr}function e0(i,t,e,n,s,r){let a=new Bs,o=new Bl,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return c.add(g),g===0?"uv":`uv${g}`}function _(g,M,U,P,N,B){let X=P.fog,R=N.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,Y=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=t.get(g.envMap||H,Y),tt=h[g.type],q=n.precision;g.precision!==null&&(q=n.getMaxPrecision(g.precision),q!==g.precision&&Ft("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));let j=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,et=j!==void 0?j.length:0,Tt=0;R.morphAttributes.position!==void 0&&(Tt=1),R.morphAttributes.normal!==void 0&&(Tt=2),R.morphAttributes.color!==void 0&&(Tt=3);let kt,K,gt,bt;if(tt){let mt=Bn[tt];kt=mt.vertexShader,K=mt.fragmentShader}else{kt=g.vertexShader,K=g.fragmentShader;let mt=o.getVertexShaderStage(g),jt=o.getFragmentShaderStage(g);o.update(g,mt,jt),gt=mt.id,bt=jt.id}let Ut=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Ot=N.isInstancedMesh===!0,ce=N.isBatchedMesh===!0,Rt=!!g.map,ne=!!g.matcap,ee=!!V,Yt=ee&&V.isPMREMTexture===!0,_e=!!g.aoMap,de=!!g.lightMap,Te=!!g.bumpMap&&g.wireframe===!1,re=!!g.normalMap,Ze=!!g.displacementMap,fe=!!g.emissiveMap,ke=!!g.metalnessMap,Je=!!g.roughnessMap,Oe=g.anisotropy>0,D=g.clearcoat>0,Le=g.diffuseRoughness>0,ae=g.dispersion>0,le=g.retroreflectivity>0,pt=g.iridescence>0,Se=g.sheen>0,Dt=g.transmission>0,Nt=Oe&&!!g.anisotropyMap,w=D&&!!g.clearcoatMap,x=D&&!!g.clearcoatNormalMap,z=D&&!!g.clearcoatRoughnessMap,nt=Le&&!!g.diffuseRoughnessMap,Q=pt&&!!g.iridescenceMap,at=pt&&!!g.iridescenceThicknessMap,ot=Se&&!!g.sheenColorMap,W=Se&&!!g.sheenRoughnessMap,$=!!g.specularMap,ht=!!g.specularColorMap,C=!!g.specularIntensityMap,J=Dt&&!!g.transmissionMap,Z=Dt&&!!g.thicknessMap,lt=!!g.gradientMap,st=!!g.alphaMap,rt=g.alphaTest>0,At=!!g.alphaHash,Wt=!!g.extensions,it=Fn;g.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(it=i.toneMapping);let It=Yt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Vt={shaderID:tt,shaderType:g.type,shaderName:g.name,vertexShader:kt,fragmentShader:K,defines:g.defines,customVertexShaderID:gt,customFragmentShaderID:bt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:ce,batchingColor:ce&&N._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&N.instanceColor!==null,instancingMorph:Ot&&N.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Rt,matcap:ne,envMap:ee,envMapMode:ee&&V.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?It.length-1:null,envMapSize:Yt?It[0].width:null,aoMap:_e,lightMap:de,bumpMap:Te,normalMap:re,displacementMap:Ze,emissiveMap:fe,normalMapObjectSpace:re&&g.normalMapType===Hc,normalMapTangentSpace:re&&g.normalMapType===ur,packedNormalMap:re&&g.normalMapType===ur&&t0(g.normalMap.format),metalnessMap:ke,roughnessMap:Je,anisotropy:Oe,anisotropyMap:Nt,clearcoat:D,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:z,diffuseRoughness:Le,diffuseRoughnessMap:nt,dispersion:ae,retroreflection:le,iridescence:pt,iridescenceMap:Q,iridescenceThicknessMap:at,sheen:Se,sheenColorMap:ot,sheenRoughnessMap:W,specularMap:$,specularColorMap:ht,specularIntensityMap:C,transmission:Dt,transmissionMap:J,thicknessMap:Z,gradientMap:lt,opaque:g.transparent===!1&&g.blending===us&&g.alphaToCoverage===!1,alphaMap:st,alphaTest:rt,alphaHash:At,combine:g.combine,mapUv:Rt&&f(g.map.channel),aoMapUv:_e&&f(g.aoMap.channel),lightMapUv:de&&f(g.lightMap.channel),bumpMapUv:Te&&f(g.bumpMap.channel),normalMapUv:re&&f(g.normalMap.channel),displacementMapUv:Ze&&f(g.displacementMap.channel),emissiveMapUv:fe&&f(g.emissiveMap.channel),metalnessMapUv:ke&&f(g.metalnessMap.channel),roughnessMapUv:Je&&f(g.roughnessMap.channel),anisotropyMapUv:Nt&&f(g.anisotropyMap.channel),clearcoatMapUv:w&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:at&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:W&&f(g.sheenRoughnessMap.channel),specularMapUv:$&&f(g.specularMap.channel),specularColorMapUv:ht&&f(g.specularColorMap.channel),specularIntensityMapUv:C&&f(g.specularIntensityMap.channel),transmissionMapUv:J&&f(g.transmissionMap.channel),thicknessMapUv:Z&&f(g.thicknessMap.channel),alphaMapUv:st&&f(g.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(re||Oe),vertexNormals:!!R.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!R.attributes.uv&&(Rt||st),fog:!!X,useFog:g.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||R.attributes.normal===void 0&&re===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:Tt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:B.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Rt&&g.map.isVideoTexture===!0&&Kt.getTransfer(g.map.colorSpace)===ie,decodeVideoTextureEmissive:fe&&g.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(g.emissiveMap.colorSpace)===ie,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===en,flipSided:g.side===ze,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Wt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&g.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function y(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let U in g.defines)M.push(U),M.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(m(M,g),p(M,g),M.push(i.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function m(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function p(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){let M=h[g.type],U;if(M){let P=Bn[M];U=sh.clone(P.uniforms)}else U=g.uniforms;return U}function E(g,M){let U=u.get(M);return U!==void 0?++U.usedTimes:(U=new Qm(i,M,g,s),l.push(U),u.set(M,U)),U}function b(g){if(--g.usedTimes===0){let M=l.indexOf(g);l[M]=l[l.length-1],l.pop(),u.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:S,acquireProgram:E,releaseProgram:b,releaseShaderCache:A,programs:l,dispose:T}}function n0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function i0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function wh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Th(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,_,y,m,p){let S=i[t];return S===void 0?(S={id:h.id,object:h,geometry:f,material:_,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:p},i[t]=S):(S.id=h.id,S.object=h,S.geometry=f,S.material=_,S.materialVariant=a(h),S.groupOrder=y,S.renderOrder=h.renderOrder,S.z=m,S.group=p),t++,S}function c(h,f,_,y,m,p,S){S.reversedDepth===!0&&(m=-m);let E=o(h,f,_,y,m,p);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):e.push(E)}function l(h,f,_,y,m,p){let S=o(h,f,_,y,m,p);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function u(h,f){e.length>1&&e.sort(h||i0),n.length>1&&n.sort(f||wh),s.length>1&&s.sort(f||wh)}function d(){for(let h=t,f=i.length;h<f;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function s0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Th,i.set(n,[a])):s>=r.length?(a=new Th,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function r0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Lt};break;case"SpotLight":e={position:new O,direction:new O,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function a0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var o0=0;function l0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function c0(i){let t=new r0,e=a0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new se,a=new se;function o(l){let u=0,d=0,h=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,_=0,y=0,m=0,p=0,S=0,E=0,b=0,A=0,T=0,g=0,M=0,U=0,P=0;l.sort(l0);for(let B=0,X=l.length;B<X;B++){let R=l[B],H=R.color,Y=R.intensity,V=R.distance,tt=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===_i?tt=R.shadow.map.texture:tt=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=H.r*Y,d+=H.g*Y,h+=H.b*Y;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],Y);P++}else if(R.isSunLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,et=e.get(R);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[_]=et,n.sunShadowMap[_]=tt;let Tt=j.getViewportCount();for(let kt=0;kt<Tt;kt++)n.sunShadowMatrix[y+kt]=j.getMatrix(kt),n.sunShadowCascade[y+kt]=j._cascadeData[kt];y+=Tt,_++}n.sun[f]=q,f++}else if(R.isDirectionalLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,et=e.get(R);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=tt,n.directionalShadowMatrix[m]=R.shadow.matrix,A++}n.directional[m]=q,m++}else if(R.isSpotLight){let q=t.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(H).multiplyScalar(Y),q.distance=V,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[S]=q;let j=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,j.updateMatrices(R),R.castShadow&&U++),n.spotLightMatrix[S]=j.matrix,R.castShadow){let et=e.get(R);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.spotShadow[S]=et,n.spotShadowMap[S]=tt,g++}S++}else if(R.isRectAreaLight){let q=t.get(R);q.color.copy(H).multiplyScalar(Y),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[E]=q,E++}else if(R.isPointLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let j=R.shadow,et=e.get(R);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,et.shadowCameraNear=j.camera.near,et.shadowCameraFar=j.camera.far,n.pointShadow[p]=et,n.pointShadowMap[p]=tt,n.pointShadowMatrix[p]=R.shadow.matrix,T++}n.point[p]=q,p++}else if(R.isHemisphereLight){let q=t.get(R);q.skyColor.copy(R.color).multiplyScalar(Y),q.groundColor.copy(R.groundColor).multiplyScalar(Y),n.hemi[b]=q,b++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let N=n.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==p||N.spotLength!==S||N.rectAreaLength!==E||N.hemiLength!==b||N.numSunShadows!==_||N.numDirectionalShadows!==A||N.numPointShadows!==T||N.numSpotShadows!==g||N.numSpotMaps!==M||N.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=m,n.spot.length=S,n.rectArea.length=E,n.point.length=p,n.hemi.length=b,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-U,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=P,N.sunLength=f,N.directionalLength=m,N.pointLength=p,N.spotLength=S,N.rectAreaLength=E,N.hemiLength=b,N.numSunShadows=_,N.numDirectionalShadows=A,N.numPointShadows=T,N.numSpotShadows=g,N.numSpotMaps=M,N.numLightProbes=P,n.version=o0++)}function c(l,u){let d=0,h=0,f=0,_=0,y=0,m=0,p=u.matrixWorldInverse;for(let S=0,E=l.length;S<E;S++){let b=l[S];if(b.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),d++}else if(b.isDirectionalLight){let A=n.directional[h];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),h++}else if(b.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),_++}else if(b.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function Ah(i){let t=new c0(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function h0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ah(i),t.set(s,[o])):r>=a.length?(o=new Ah(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var u0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d0=`uniform sampler2D shadow_pass;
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
}`,f0=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],p0=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Eh=new se,dr=new O,Dl=new O;function m0(i,t,e){let n=new hi,s=new qt,r=new qt,a=new ge,o=new aa,c=new oa,l={},u=e.maxTextureSize,d={[gi]:ze,[ze]:gi,[en]:en},h=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:u0,fragmentShader:d0}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let _=new Be;_.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new yt(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nr;let p=this.type;this.render=function(T,g,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===ya&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nr);let U=i.getRenderTarget(),P=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ri),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let X=p!==this.type;X&&g.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(H=>H.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,H=T.length;R<H;R++){let Y=T[R],V=Y.shadow;if(V===void 0){Ft("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let tt=V.getFrameExtents();s.multiply(tt),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/tt.x),s.x=r.x*tt.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/tt.y),s.y=r.y*tt.y,V.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||X===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===hs){if(Y.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ln(s.x,s.y,{format:_i,type:An,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new Jn(s.x,s.y,gn),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=Yn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Fe,V.map.depthTexture.magFilter=Fe}else Y.isPointLight?(V.map=new pr(s.x),V.map.depthTexture=new qs(s.x,Tn)):(V.map=new ln(s.x,s.y),V.map.depthTexture=new Jn(s.x,s.y,Tn)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=Yn,this.type===nr?(V.map.depthTexture.compareFunction=q?ml:pl,V.map.depthTexture.minFilter=Qe,V.map.depthTexture.magFilter=Qe):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Fe,V.map.depthTexture.magFilter=Fe);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,M);let et=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let Tt=0;Tt<j;Tt++){let kt=V.getCamera(Tt);if(Y.isPointLight){let K=V.camera,gt=V.matrix,bt=Y.distance||K.far;bt!==K.far&&(K.far=bt,K.updateProjectionMatrix()),dr.setFromMatrixPosition(Y.matrixWorld),K.position.copy(dr),Dl.copy(K.position),Dl.add(f0[Tt]),K.up.copy(p0[Tt]),K.lookAt(Dl),K.updateMatrixWorld(),gt.makeTranslation(-dr.x,-dr.y,-dr.z),Eh.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Eh,K.coordinateSystem,K.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Tt),i.clear();else{Tt===0&&(i.setRenderTarget(V.map),i.clear());let K=V.getViewport(Tt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),B.viewport(a)}n=V.getFrustum(Tt),b(g,M,kt,Y,et,this.type)}V.isPointLightShadow!==!0&&this.type===hs&&S(V,M),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(U,P,N)};function S(T,g){let M=t.update(y);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new ln(s.x,s.y,{format:_i,type:An}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,M,h,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,M,f,y,null)}function E(T,g,M,U){let P=null,N=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)P=N;else if(P=M.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=P.uuid,X=g.uuid,R=l[B];R===void 0&&(R={},l[B]=R);let H=R[X];H===void 0&&(H=P.clone(),R[X]=H,g.addEventListener("dispose",A)),P=H}if(P.visible=g.visible,P.wireframe=g.wireframe,U===hs?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:d[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let B=i.properties.get(P);B.light=M}return P}function b(T,g,M,U,P,N){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===hs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let R=t.update(T),H=T.material;if(Array.isArray(H)){let Y=R.groups;for(let V=0,tt=Y.length;V<tt;V++){let q=Y[V],j=H[q.materialIndex];if(j&&j.visible){let et=E(T,j,U,N);T.onBeforeShadow(i,T,g,M,R,et,q),i.renderBufferDirect(M,null,R,et,T,q),T.onAfterShadow(i,T,g,M,R,et,q)}}}else if(H.visible){let Y=E(T,H,U,N);T.onBeforeShadow(i,T,g,M,R,Y,null),i.renderBufferDirect(M,null,R,Y,T,null),T.onAfterShadow(i,T,g,M,R,Y,null)}}let X=T.children;for(let R=0,H=X.length;R<H;R++)b(X[R],g,M,U,P,N)}function A(T){T.target.removeEventListener("dispose",A);for(let M in l){let U=l[M],P=T.target.uuid;P in U&&(U[P].dispose(),delete U[P])}}}function g0(i,t){function e(){let C=!1,J=new ge,Z=null,lt=new ge(0,0,0,0);return{setMask:function(st){Z!==st&&!C&&(i.colorMask(st,st,st,st),Z=st)},setLocked:function(st){C=st},setClear:function(st,rt,At,Wt,it){it===!0&&(st*=Wt,rt*=Wt,At*=Wt),J.set(st,rt,At,Wt),lt.equals(J)===!1&&(i.clearColor(st,rt,At,Wt),lt.copy(J))},reset:function(){C=!1,Z=null,lt.set(-1,0,0,0)}}}function n(){let C=!1,J=!1,Z=null,lt=null,st=null;return{setReversed:function(rt){if(J!==rt){let At=t.get("EXT_clip_control");rt?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),J=rt;let Wt=st;st=null,this.setClear(Wt)}},getReversed:function(){return J},setTest:function(rt){rt?_t(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(rt){Z!==rt&&!C&&(i.depthMask(rt),Z=rt)},setFunc:function(rt){if(J&&(rt=th[rt]),lt!==rt){switch(rt){case Xr:i.depthFunc(i.NEVER);break;case qr:i.depthFunc(i.ALWAYS);break;case Yr:i.depthFunc(i.LESS);break;case Qi:i.depthFunc(i.LEQUAL);break;case Zr:i.depthFunc(i.EQUAL);break;case Jr:i.depthFunc(i.GEQUAL);break;case $r:i.depthFunc(i.GREATER);break;case Kr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=rt}},setLocked:function(rt){C=rt},setClear:function(rt){st!==rt&&(st=rt,J&&(rt=1-rt),i.clearDepth(rt))},reset:function(){C=!1,Z=null,lt=null,st=null,J=!1}}}function s(){let C=!1,J=null,Z=null,lt=null,st=null,rt=null,At=null,Wt=null,it=null;return{setTest:function(It){C||(It?_t(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(It){J!==It&&!C&&(i.stencilMask(It),J=It)},setFunc:function(It,Vt,mt){(Z!==It||lt!==Vt||st!==mt)&&(i.stencilFunc(It,Vt,mt),Z=It,lt=Vt,st=mt)},setOp:function(It,Vt,mt){(rt!==It||At!==Vt||Wt!==mt)&&(i.stencilOp(It,Vt,mt),rt=It,At=Vt,Wt=mt)},setLocked:function(It){C=It},setClear:function(It){it!==It&&(i.clearStencil(It),it=It)},reset:function(){C=!1,J=null,Z=null,lt=null,st=null,rt=null,At=null,Wt=null,it=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,u={},d={},h={},f=new WeakMap,_=[],y=null,m=!1,p=null,S=null,E=null,b=null,A=null,T=null,g=null,M=new Lt(0,0,0),U=0,P=!1,N=null,B=null,X=null,R=null,H=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,tt=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=tt>=1):q.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=tt>=2);let j=null,et={},Tt=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),K=new ge().fromArray(Tt),gt=new ge().fromArray(kt);function bt(C,J,Z,lt){let st=new Uint8Array(4),rt=i.createTexture();i.bindTexture(C,rt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<Z;At++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(J+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return rt}let Ut={};Ut[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(Qi),Te(!1),re($o),_t(i.CULL_FACE),_e(Ri);function _t(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function Ot(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function ce(C,J){return h[C]!==J?(i.bindFramebuffer(C,J),h[C]=J,C===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=J),C===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Rt(C,J){let Z=_,lt=!1;if(C){Z=f.get(J),Z===void 0&&(Z=[],f.set(J,Z));let st=C.textures;if(Z.length!==st.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,At=st.length;rt<At;rt++)Z[rt]=i.COLOR_ATTACHMENT0+rt;Z.length=st.length,lt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,lt=!0);lt&&i.drawBuffers(Z)}function ne(C){return y!==C?(i.useProgram(C),y=C,!0):!1}let ee={[Ii]:i.FUNC_ADD,[Mc]:i.FUNC_SUBTRACT,[bc]:i.FUNC_REVERSE_SUBTRACT};ee[wc]=i.MIN,ee[Tc]=i.MAX;let Yt={[Ac]:i.ZERO,[Ec]:i.ONE,[Cc]:i.SRC_COLOR,[jo]:i.SRC_ALPHA,[Nc]:i.SRC_ALPHA_SATURATE,[Lc]:i.DST_COLOR,[Ic]:i.DST_ALPHA,[Rc]:i.ONE_MINUS_SRC_COLOR,[tl]:i.ONE_MINUS_SRC_ALPHA,[Dc]:i.ONE_MINUS_DST_COLOR,[Pc]:i.ONE_MINUS_DST_ALPHA,[Uc]:i.CONSTANT_COLOR,[Fc]:i.ONE_MINUS_CONSTANT_COLOR,[Oc]:i.CONSTANT_ALPHA,[Bc]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(C,J,Z,lt,st,rt,At,Wt,it,It){if(C===Ri){m===!0&&(Ot(i.BLEND),m=!1);return}if(m===!1&&(_t(i.BLEND),m=!0),C!==Sc){if(C!==p||It!==P){if((S!==Ii||A!==Ii)&&(i.blendEquation(i.FUNC_ADD),S=Ii,A=Ii),It)switch(C){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ds:i.blendFunc(i.ONE,i.ONE);break;case Ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",C);break}else switch(C){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ko:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qo:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",C);break}E=null,b=null,T=null,g=null,M.set(0,0,0),U=0,p=C,P=It}return}st=st||J,rt=rt||Z,At=At||lt,(J!==S||st!==A)&&(i.blendEquationSeparate(ee[J],ee[st]),S=J,A=st),(Z!==E||lt!==b||rt!==T||At!==g)&&(i.blendFuncSeparate(Yt[Z],Yt[lt],Yt[rt],Yt[At]),E=Z,b=lt,T=rt,g=At),(Wt.equals(M)===!1||it!==U)&&(i.blendColor(Wt.r,Wt.g,Wt.b,it),M.copy(Wt),U=it),p=C,P=!1}function de(C,J){C.side===en?Ot(i.CULL_FACE):_t(i.CULL_FACE);let Z=C.side===ze;J&&(Z=!Z),Te(Z),C.blending===us&&C.transparent===!1?_e(Ri):_e(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let lt=C.stencilWrite;o.setTest(lt),lt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),fe(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function re(C){C!==vc?(_t(i.CULL_FACE),C!==B&&(C===$o?i.cullFace(i.BACK):C===yc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),B=C}function Ze(C){C!==X&&(V&&i.lineWidth(C),X=C)}function fe(C,J,Z){C?(_t(i.POLYGON_OFFSET_FILL),(R!==J||H!==Z)&&(R=J,H=Z,a.getReversed()&&(J=-J,Z=-Z),i.polygonOffset(J,Z))):Ot(i.POLYGON_OFFSET_FILL)}function ke(C){C?_t(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function Je(C){C===void 0&&(C=i.TEXTURE0+Y-1),j!==C&&(i.activeTexture(C),j=C)}function Oe(C,J,Z){Z===void 0&&(j===null?Z=i.TEXTURE0+Y-1:Z=j);let lt=et[Z];lt===void 0&&(lt={type:void 0,texture:void 0},et[Z]=lt),(lt.type!==C||lt.texture!==J)&&(j!==Z&&(i.activeTexture(Z),j=Z),i.bindTexture(C,J||Ut[C]),lt.type=C,lt.texture=J)}function D(){let C=et[j];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Le(){try{i.compressedTexImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function ae(){try{i.compressedTexImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function le(){try{i.texSubImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function pt(){try{i.texSubImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function Se(){try{i.compressedTexSubImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function Nt(){try{i.texStorage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function w(){try{i.texStorage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function x(){try{i.texImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function z(){try{i.texImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function nt(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function Q(C,J){d[C]!==J&&(i.pixelStorei(C,J),d[C]=J)}function at(C){K.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),K.copy(C))}function ot(C){gt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),gt.copy(C))}function W(C,J){let Z=l.get(J);Z===void 0&&(Z=new WeakMap,l.set(J,Z));let lt=Z.get(C);lt===void 0&&(lt=i.getUniformBlockIndex(J,C.name),i.uniformBlockBinding(J,lt,lt),Z.set(C,lt))}function $(C,J,Z){let st=l.get(J).get(C);c[st]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,st,Z),c[st]=Z)}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},j=null,et={},h={},c={},f=new WeakMap,_=[],y=null,m=!1,p=null,S=null,E=null,b=null,A=null,T=null,g=null,M=new Lt(0,0,0),U=0,P=!1,N=null,B=null,X=null,R=null,H=null,K.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Ot,bindFramebuffer:ce,drawBuffers:Rt,useProgram:ne,setBlending:_e,setMaterial:de,setFlipSided:Te,setCullFace:re,setLineWidth:Ze,setPolygonOffset:fe,setScissorTest:ke,activeTexture:Je,bindTexture:Oe,unbindTexture:D,compressedTexImage2D:Le,compressedTexImage3D:ae,texImage2D:x,texImage3D:z,pixelStorei:Q,getParameter:nt,updateUBOMapping:W,uniformBlockBinding:$,texStorage2D:Nt,texStorage3D:w,texSubImage2D:le,texSubImage3D:pt,compressedTexSubImage2D:Se,compressedTexSubImage3D:Dt,scissor:at,viewport:ot,reset:ht}}function _0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qt,u=new WeakMap,d=new Set,h,f=new WeakMap,_=new Set,y=new FinalizationRegistry(w=>_.delete(w)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,x){return m?new OffscreenCanvas(w,x):Fs("canvas")}function S(w,x,z){let nt=1,Q=Nt(w);if((Q.width>z||Q.height>z)&&(nt=z/Math.max(Q.width,Q.height)),nt<1)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){let at=Math.floor(nt*Q.width),ot=Math.floor(nt*Q.height);h===void 0&&(h=p(at,ot));let W=x?p(at,ot):h;return W.width=at,W.height=ot,W.getContext("2d").drawImage(w,0,0,at,ot),Ft("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+at+"x"+ot+")."),W}else return"data"in w&&Ft("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function E(w){return w.generateMipmaps}function b(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(w,x,z,nt,Q,at=!1){if(w!==null){if(i[w]!==void 0)return i[w];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ot;nt&&(ot=t.get("EXT_texture_norm16"),ot||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=x;if(x===i.RED&&(z===i.FLOAT&&(W=i.R32F),z===i.HALF_FLOAT&&(W=i.R16F),z===i.UNSIGNED_BYTE&&(W=i.R8),z===i.UNSIGNED_SHORT&&ot&&(W=ot.R16_EXT),z===i.SHORT&&ot&&(W=ot.R16_SNORM_EXT)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(W=i.R8UI),z===i.UNSIGNED_SHORT&&(W=i.R16UI),z===i.UNSIGNED_INT&&(W=i.R32UI),z===i.BYTE&&(W=i.R8I),z===i.SHORT&&(W=i.R16I),z===i.INT&&(W=i.R32I)),x===i.RG&&(z===i.FLOAT&&(W=i.RG32F),z===i.HALF_FLOAT&&(W=i.RG16F),z===i.UNSIGNED_BYTE&&(W=i.RG8),z===i.UNSIGNED_SHORT&&ot&&(W=ot.RG16_EXT),z===i.SHORT&&ot&&(W=ot.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(W=i.RG8UI),z===i.UNSIGNED_SHORT&&(W=i.RG16UI),z===i.UNSIGNED_INT&&(W=i.RG32UI),z===i.BYTE&&(W=i.RG8I),z===i.SHORT&&(W=i.RG16I),z===i.INT&&(W=i.RG32I)),x===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(W=i.RGB8UI),z===i.UNSIGNED_SHORT&&(W=i.RGB16UI),z===i.UNSIGNED_INT&&(W=i.RGB32UI),z===i.BYTE&&(W=i.RGB8I),z===i.SHORT&&(W=i.RGB16I),z===i.INT&&(W=i.RGB32I)),x===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),z===i.UNSIGNED_INT&&(W=i.RGBA32UI),z===i.BYTE&&(W=i.RGBA8I),z===i.SHORT&&(W=i.RGBA16I),z===i.INT&&(W=i.RGBA32I)),x===i.RGB&&(z===i.UNSIGNED_SHORT&&ot&&(W=ot.RGB16_EXT),z===i.SHORT&&ot&&(W=ot.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),x===i.RGBA){let $=at?Us:Kt.getTransfer(Q);z===i.FLOAT&&(W=i.RGBA32F),z===i.HALF_FLOAT&&(W=i.RGBA16F),z===i.UNSIGNED_BYTE&&(W=$===ie?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ot&&(W=ot.RGBA16_EXT),z===i.SHORT&&ot&&(W=ot.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function g(w,x){let z;return w?x===null||x===Tn||x===Li?z=i.DEPTH24_STENCIL8:x===gn?z=i.DEPTH32F_STENCIL8:x===ps&&(z=i.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Tn||x===Li?z=i.DEPTH_COMPONENT24:x===gn?z=i.DEPTH_COMPONENT32F:x===ps&&(z=i.DEPTH_COMPONENT16),z}function M(w,x){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==Fe&&w.minFilter!==Qe?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function U(w){let x=new WeakRef(w);n.get(w).__ref=x,_.add(x),y.register(w,x,x)}function P(w){let x=n.get(w).__ref;x!==void 0&&(_.delete(x),y.unregister(x))}function N(w){X(w.target)}function B(w){R(w.target)}function X(w){w.removeEventListener("dispose",N),P(w),Y(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function R(w){w.removeEventListener("dispose",B),P(w),tt(w)}function H(){for(let w of _){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?R(x):X(x))}_.clear(),d.clear()}function Y(w){let x=n.get(w);if(x.__webglInit===void 0)return;let z=w.source,nt=f.get(z);if(nt){let Q=nt[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(w),Object.keys(nt).length===0&&f.delete(z)}n.remove(w)}function V(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let z=w.source,nt=f.get(z);delete nt[x.__cacheKey],a.memory.textures--}function tt(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let z=w.depthTexture;if(z&&z.renderTarget===w&&X(z),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let at=0;at<x.__webglFramebuffer[Q].length;at++)i.deleteFramebuffer(x.__webglFramebuffer[Q][at]);else i.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[Q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let nt=w.textures;for(let Q=0,at=nt.length;Q<at;Q++){let ot=n.get(nt[Q]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),a.memory.textures--),n.remove(nt[Q])}n.remove(w)}let q=0;function j(){q=0}function et(){return q}function Tt(w){q=w}function kt(){let w=q;return w>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,w}function K(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function gt(w,x){let z=n.get(w);if(w.isVideoTexture&&Se(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){let nt=w.image;if(nt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{de(z,w,x);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function bt(w,x){let z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){de(z,w,x);return}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function Ut(w,x){let z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){de(z,w,x);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function _t(w,x){let z=n.get(w);if(w.version>0&&z.__version!==w.version){Te(z,w,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}let Ot={[ji]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[Qr]:i.MIRRORED_REPEAT},ce={[Fe]:i.NEAREST,[Gc]:i.NEAREST_MIPMAP_NEAREST,[sr]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[wa]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},Rt={[Xc]:i.NEVER,[gl]:i.ALWAYS,[qc]:i.LESS,[pl]:i.LEQUAL,[Yc]:i.EQUAL,[ml]:i.GEQUAL,[Zc]:i.GREATER,[Jc]:i.NOTEQUAL};function ne(w,x){if(x.type===gn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Qe||x.magFilter===wa||x.magFilter===sr||x.magFilter===$n||x.minFilter===Qe||x.minFilter===wa||x.minFilter===sr||x.minFilter===$n)&&Ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Ot[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Ot[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Ot[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ce[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ce[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Rt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Fe||x.minFilter!==sr&&x.minFilter!==$n||x.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ee(w,x){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",N),U(x));let nt=x.source,Q=f.get(nt);Q===void 0&&(Q={},f.set(nt,Q));let at=K(x);if(at!==w.__cacheKey){Q[at]===void 0&&(Q[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[at].usedTimes++;let ot=Q[w.__cacheKey];ot!==void 0&&(Q[w.__cacheKey].usedTimes--,ot.usedTimes===0&&V(x)),w.__cacheKey=at,w.__webglTexture=Q[at].texture}return z}function Yt(w,x,z){return Math.floor(Math.floor(w/z)/x)}function _e(w,x,z,nt){let at=w.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,z,nt,x.data);else{at.sort((C,J)=>C.start-J.start);let ot=0;for(let C=1;C<at.length;C++){let J=at[ot],Z=at[C],lt=J.start+J.count,st=Yt(Z.start,x.width,4),rt=Yt(J.start,x.width,4);Z.start<=lt+1&&st===rt&&Yt(Z.start+Z.count-1,x.width,4)===st?J.count=Math.max(J.count,Z.start+Z.count-J.start):(++ot,at[ot]=Z)}at.length=ot+1;let W=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let C=0,J=at.length;C<J;C++){let Z=at[C],lt=Math.floor(Z.start/4),st=Math.ceil(Z.count/4),rt=lt%x.width,At=Math.floor(lt/x.width),Wt=st,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,At),e.texSubImage2D(i.TEXTURE_2D,0,rt,At,Wt,it,z,nt,x.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,W),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function de(w,x,z){let nt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(nt=i.TEXTURE_3D);let Q=ee(w,x),at=x.source;e.bindTexture(nt,w.__webglTexture,i.TEXTURE0+z);let ot=n.get(at);if(at.version!==ot.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap!="undefined"&&x.image instanceof ImageBitmap)===!1){let it=Kt.getPrimaries(Kt.workingColorSpace),It=x.colorSpace===Qn?null:Kt.getPrimaries(x.colorSpace),Vt=x.colorSpace===Qn||it===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let $=S(x.image,!1,s.maxTextureSize);$=Dt(x,$);let ht=r.convert(x.format,x.colorSpace),C=r.convert(x.type),J=T(x.internalFormat,ht,C,x.normalized,x.colorSpace,x.isVideoTexture);ne(nt,x);let Z,lt=x.mipmaps,st=x.isVideoTexture!==!0,rt=ot.__version===void 0||Q===!0,At=at.dataReady,Wt=M(x,$);if(x.isDepthTexture)J=g(x.format===Kn,x.type),rt&&(st?e.texStorage2D(i.TEXTURE_2D,1,J,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,J,$.width,$.height,0,ht,C,null));else if(x.isDataTexture)if(lt.length>0){st&&rt&&e.texStorage2D(i.TEXTURE_2D,Wt,J,lt[0].width,lt[0].height);for(let it=0,It=lt.length;it<It;it++)Z=lt[it],st?At&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ht,C,Z.data):e.texImage2D(i.TEXTURE_2D,it,J,Z.width,Z.height,0,ht,C,Z.data);x.generateMipmaps=!1}else st?(rt&&e.texStorage2D(i.TEXTURE_2D,Wt,J,$.width,$.height),At&&_e(x,$,ht,C)):e.texImage2D(i.TEXTURE_2D,0,J,$.width,$.height,0,ht,C,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){st&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,J,lt[0].width,lt[0].height,$.depth);for(let it=0,It=lt.length;it<It;it++)if(Z=lt[it],x.format!==En)if(ht!==null)if(st){if(At)if(x.layerUpdates.size>0){let Vt=Al(Z.width,Z.height,x.format,x.type);for(let mt of x.layerUpdates){let jt=Z.data.subarray(mt*Vt/Z.data.BYTES_PER_ELEMENT,(mt+1)*Vt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,mt,Z.width,Z.height,1,ht,jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,$.depth,ht,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,J,Z.width,Z.height,$.depth,0,Z.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,$.depth,ht,C,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,J,Z.width,Z.height,$.depth,0,ht,C,Z.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{st&&rt&&e.texStorage2D(i.TEXTURE_2D,Wt,J,lt[0].width,lt[0].height);for(let it=0,It=lt.length;it<It;it++)Z=lt[it],x.format!==En?ht!==null?st?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ht,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,it,J,Z.width,Z.height,0,Z.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?At&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ht,C,Z.data):e.texImage2D(i.TEXTURE_2D,it,J,Z.width,Z.height,0,ht,C,Z.data)}else if(x.isDataArrayTexture)if(st){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,J,$.width,$.height,$.depth),At)if(x.layerUpdates.size>0){let it=Al($.width,$.height,x.format,x.type);for(let It of x.layerUpdates){let Vt=$.data.subarray(It*it/$.data.BYTES_PER_ELEMENT,(It+1)*it/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,It,$.width,$.height,1,ht,C,Vt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ht,C,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,J,$.width,$.height,$.depth,0,ht,C,$.data);else if(x.isData3DTexture)st?(rt&&e.texStorage3D(i.TEXTURE_3D,Wt,J,$.width,$.height,$.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ht,C,$.data)):e.texImage3D(i.TEXTURE_3D,0,J,$.width,$.height,$.depth,0,ht,C,$.data);else if(x.isFramebufferTexture){if(rt)if(st)e.texStorage2D(i.TEXTURE_2D,Wt,J,$.width,$.height);else{let it=$.width,It=$.height;for(let Vt=0;Vt<Wt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,J,it,It,0,ht,C,null),it>>=1,It>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let it=i.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),$.parentNode!==it){it.appendChild($),d.add(x),it.onpaint=It=>{let Vt=It.changedElements;for(let mt of d)Vt.includes(mt.image)&&(mt.needsUpdate=!0)},it.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let Vt=i.RGBA,mt=i.RGBA,jt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Vt,mt,jt,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(st&&rt){let it=Nt(lt[0]);e.texStorage2D(i.TEXTURE_2D,Wt,J,it.width,it.height)}for(let it=0,It=lt.length;it<It;it++)Z=lt[it],st?At&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ht,C,Z):e.texImage2D(i.TEXTURE_2D,it,J,ht,C,Z);x.generateMipmaps=!1}else if(st){if(rt){let it=Nt($);e.texStorage2D(i.TEXTURE_2D,Wt,J,it.width,it.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,C,$)}else e.texImage2D(i.TEXTURE_2D,0,J,ht,C,$);E(x)&&x.mipmapsAutoUpdate===!0&&b(nt),ot.__version=at.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Te(w,x,z){if(x.image.length!==6)return;let nt=ee(w,x),Q=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+z);let at=n.get(Q);if(Q.version!==at.__version||nt===!0){e.activeTexture(i.TEXTURE0+z);let ot=Kt.getPrimaries(Kt.workingColorSpace),W=x.colorSpace===Qn?null:Kt.getPrimaries(x.colorSpace),$=x.colorSpace===Qn||ot===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ht=x.isCompressedTexture||x.image[0].isCompressedTexture,C=x.image[0]&&x.image[0].isDataTexture,J=[];for(let mt=0;mt<6;mt++)!ht&&!C?J[mt]=S(x.image[mt],!0,s.maxCubemapSize):J[mt]=C?x.image[mt].image:x.image[mt],J[mt]=Dt(x,J[mt]);let Z=J[0],lt=r.convert(x.format,x.colorSpace),st=r.convert(x.type),rt=T(x.internalFormat,lt,st,x.normalized,x.colorSpace),At=x.isVideoTexture!==!0,Wt=at.__version===void 0||nt===!0,it=Q.dataReady,It=M(x,Z);ne(i.TEXTURE_CUBE_MAP,x);let Vt;if(x.isDepthTexture){if(rt=g(x.format===Kn,x.type),Wt)if(At)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,rt,Z.width,Z.height);else for(let mt=0;mt<6;mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,rt,Z.width,Z.height,0,lt,st,null)}else if(ht){At&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,rt,Z.width,Z.height);for(let mt=0;mt<6;mt++){Vt=J[mt].mipmaps;for(let jt=0;jt<Vt.length;jt++){let xe=Vt[jt];x.format!==En?lt!==null?At?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,jt,0,0,xe.width,xe.height,lt,xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,jt,rt,xe.width,xe.height,0,xe.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,jt,0,0,xe.width,xe.height,lt,st,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,jt,rt,xe.width,xe.height,0,lt,st,xe.data)}}}else{if(Vt=x.mipmaps,At&&Wt){Vt.length>0&&It++;let mt=Nt(J[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,rt,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(C){At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,J[mt].width,J[mt].height,lt,st,J[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,rt,J[mt].width,J[mt].height,0,lt,st,J[mt].data);for(let jt=0;jt<Vt.length;jt++){let hn=Vt[jt].image[mt].image;At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,jt+1,0,0,hn.width,hn.height,lt,st,hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,jt+1,rt,hn.width,hn.height,0,lt,st,hn.data)}}else{At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,lt,st,J[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,rt,lt,st,J[mt]);for(let jt=0;jt<Vt.length;jt++){let xe=Vt[jt];At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,jt+1,0,0,lt,st,xe.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,jt+1,rt,lt,st,xe.image[mt])}}}E(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),at.__version=Q.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function re(w,x,z,nt,Q,at){let ot=r.convert(z.format,z.colorSpace),W=r.convert(z.type),$=T(z.internalFormat,ot,W,z.normalized,z.colorSpace),ht=n.get(x),C=n.get(z);if(C.__renderTarget=x,!ht.__hasExternalTextures){let J=Math.max(1,x.width>>at),Z=Math.max(1,x.height>>at);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,at,$,J,Z,x.depth,0,ot,W,null):e.texImage2D(Q,at,$,J,Z,0,ot,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),pt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,Q,C.__webglTexture,0,le(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,Q,C.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(w,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let nt=x.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,at=g(x.stencilBuffer,Q),ot=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(x),at,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(x),at,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,at,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,w)}else{let nt=x.textures;for(let Q=0;Q<nt.length;Q++){let at=nt[Q],ot=r.convert(at.format,at.colorSpace),W=r.convert(at.type),$=T(at.internalFormat,ot,W,at.normalized,at.colorSpace);pt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(x),$,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(x),$,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,$,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(w,x,z){let nt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(x.depthTexture);Q.__renderTarget=x;let at=nt?x.depthTexture.image[0]:x.depthTexture.image;(!Q.__webglTexture||at.width!==x.width||at.height!==x.height)&&(at.width=x.width,at.height=x.height,x.depthTexture.needsUpdate=!0),nt?_t(x.depthTexture,0):gt(x.depthTexture,0);let ot=Q.__webglTexture,W=le(x),$=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ht=x.depthTexture.format===Kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Yn)pt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,$,ot,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,ht,$,ot,0);else if(x.depthTexture.format===Kn)pt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,$,ot,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,ht,$,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(w){let x=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let nt=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),nt){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=nt}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(z)for(let nt=0;nt<6;nt++)fe(x.__webglFramebuffer[nt],w,nt);else w.texture.mipmaps.length>0?fe(x.__webglFramebuffer[0],w,0):fe(x.__webglFramebuffer,w,0);else if(z){x.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[nt]),x.__webglDepthbuffer[nt]===void 0)x.__webglDepthbuffer[nt]=i.createRenderbuffer(),Ze(x.__webglDepthbuffer[nt],w,!1);else{let Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ze(x.__webglDepthbuffer,w,!1);else{let Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(w,x,z){let nt=n.get(w);x!==void 0&&re(nt.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&ke(w)}function Oe(w){let x=w.texture,z=n.get(w),nt=n.get(x);w.addEventListener("dispose",B),U(w);let Q=w.textures,at=w.isWebGLCubeRenderTarget===!0,ot=Q.length>1;if(ot||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=x.version,a.memory.textures++),at){z.__webglFramebuffer=[];for(let W=0;W<6;W++)if(x.mipmaps.length>0){z.__webglFramebuffer[W]=[];for(let $=0;$<x.mipmaps.length;$++)z.__webglFramebuffer[W][$]=i.createFramebuffer()}else z.__webglFramebuffer[W]=i.createFramebuffer()}else{if(x.mipmaps.length>0){z.__webglFramebuffer=[];for(let W=0;W<x.mipmaps.length;W++)z.__webglFramebuffer[W]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ot)for(let W=0,$=Q.length;W<$;W++){let ht=n.get(Q[W]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&pt(w)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let W=0;W<Q.length;W++){let $=Q[W];z.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[W]);let ht=r.convert($.format,$.colorSpace),C=r.convert($.type),J=T($.internalFormat,ht,C,$.normalized,$.colorSpace,w.isXRRenderTarget===!0),Z=le(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,J,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,z.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(z.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),ne(i.TEXTURE_CUBE_MAP,x);for(let W=0;W<6;W++)if(x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)re(z.__webglFramebuffer[W][$],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,$);else re(z.__webglFramebuffer[W],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);E(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let W=0,$=Q.length;W<$;W++){let ht=Q[W],C=n.get(ht),J=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,C.__webglTexture),ne(J,ht),re(z.__webglFramebuffer,w,ht,i.COLOR_ATTACHMENT0+W,J,0),E(ht)&&b(J)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(W=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,nt.__webglTexture),ne(W,x),x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)re(z.__webglFramebuffer[$],w,x,i.COLOR_ATTACHMENT0,W,$);else re(z.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,W,0);E(x)?b(W):x.mipmaps.length>0&&i.texParameteri(W,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&ke(w)}function D(w){let x=w.textures;for(let z=0,nt=x.length;z<nt;z++){let Q=x[z];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let at=A(w),ot=n.get(Q).__webglTexture;e.bindTexture(at,ot),b(at),e.unbindTexture()}}}let Le=[];function ae(w){if(w.samples>0){if(pt(w)===!1){let x=w.textures,z=w.width,nt=w.height,Q=i.COLOR_BUFFER_BIT,at=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(w),W=x.length>1;if(W)for(let ht=0;ht<x.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let ht=0;ht<x.length;ht++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[ht]);let C=n.get(x[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,z,nt,0,0,z,nt,Q,i.NEAREST),c===!0&&(Le.length=0,Le.push(i.COLOR_ATTACHMENT0+ht),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Le.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let ht=0;ht<x.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,ot.__webglColorRenderbuffer[ht]);let C=n.get(x[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,C,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function le(w){return Math.min(s.maxSamples,w.samples)}function pt(w){let x=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Se(w){let x=a.render.frame;u.get(w)!==x&&(u.set(w,x),w.update())}function Dt(w,x){let z=w.colorSpace,nt=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==Ns&&z!==Qn&&(Kt.getTransfer(z)===ie?(nt!==En||Q!==nn)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",z)),x}function Nt(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=kt,this.resetTextureUnits=j,this.getTextureUnits=et,this.setTextureUnits=Tt,this.setTexture2D=gt,this.setTexture2DArray=bt,this.setTexture3D=Ut,this.setTextureCube=_t,this.rebindTextures=Je,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=re,this.useMultisampledRTT=pt,this.dispose=H}function x0(i,t){function e(n,s=Qn){let r,a=Kt.getTransfer(s);if(n===nn)return i.UNSIGNED_BYTE;if(n===Aa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ea)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ul)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ll)return i.BYTE;if(n===cl)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===Ta)return i.INT;if(n===Tn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===dl)return i.ALPHA;if(n===fl)return i.RGB;if(n===En)return i.RGBA;if(n===Yn)return i.DEPTH_COMPONENT;if(n===Kn)return i.DEPTH_STENCIL;if(n===Ca)return i.RED;if(n===Ra)return i.RED_INTEGER;if(n===_i)return i.RG;if(n===Ia)return i.RG_INTEGER;if(n===Pa)return i.RGBA_INTEGER;if(n===rr||n===ar||n===or||n===lr)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===La||n===Da||n===Na||n===Ua)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===La)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fa||n===Oa||n===Ba||n===za||n===ka||n===cr||n===Ga)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fa||n===Oa)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ba)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===za)return r.COMPRESSED_R11_EAC;if(n===ka)return r.COMPRESSED_SIGNED_R11_EAC;if(n===cr)return r.COMPRESSED_RG11_EAC;if(n===Ga)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Va||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===ja||n===to||n===eo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Va)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ya)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Za)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ja)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$a)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ka)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ja)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===to)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===no||n===io||n===so)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===no)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===so)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ro||n===ao||n===hr||n===oo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var v0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y0=`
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

}`,kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ys(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qe({vertexShader:v0,fragmentShader:y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new yt(new Xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gl=class extends Pn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,_=null,y=typeof XRWebGLBinding!="undefined",m=new kl,p={},S=e.getContextAttributes(),E=null,b=null,A=[],T=[],g=new qt,M=null,U=null,P=new We;P.viewport=new ge;let N=new We;N.viewport=new ge;let B=[P,N],X=new xa,R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let gt=A[K];return gt===void 0&&(gt=new ss,A[K]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(K){let gt=A[K];return gt===void 0&&(gt=new ss,A[K]=gt),gt.getGripSpace()},this.getHand=function(K){let gt=A[K];return gt===void 0&&(gt=new ss,A[K]=gt),gt.getHandSpace()};function Y(K){let gt=T.indexOf(K.inputSource);if(gt===-1)return;let bt=A[gt];bt!==void 0&&(bt.update(K.inputSource,K.frame,l||a),bt.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",tt);for(let K=0;K<A.length;K++){let gt=T[K];gt!==null&&(T[K]=null,A[K].disconnect(gt))}R=null,H=null,m.reset();for(let K in p)delete p[K];if(t.setRenderTarget(E),f=null,h=null,d=null,s=null,b=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(g.width,g.height,!1),U!==null){let K=U.camera;K.fov=U.fov,K.zoom=U.zoom,K.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",V),s.addEventListener("inputsourceschange",tt),S.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Ut=null,_t=null;S.depth&&(_t=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=S.stencil?Kn:Yn,Ut=S.stencil?Li:Tn);let Ot={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ot),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new ln(h.textureWidth,h.textureHeight,{format:En,type:nn,depthTexture:new Jn(h.textureWidth,h.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let bt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ln(f.framebufferWidth,f.framebufferHeight,{format:En,type:nn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(K){for(let gt=0;gt<K.removed.length;gt++){let bt=K.removed[gt],Ut=T.indexOf(bt);Ut>=0&&(T[Ut]=null,A[Ut].disconnect(bt))}for(let gt=0;gt<K.added.length;gt++){let bt=K.added[gt],Ut=T.indexOf(bt);if(Ut===-1){for(let Ot=0;Ot<A.length;Ot++)if(Ot>=T.length){T.push(bt),Ut=Ot;break}else if(T[Ot]===null){T[Ot]=bt,Ut=Ot;break}if(Ut===-1)break}let _t=A[Ut];_t&&_t.connect(bt)}}function q(K,gt){gt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(gt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let gt=K.near,bt=K.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),X.near=N.near=P.near=gt,X.far=N.far=P.far=bt,(R!==X.near||H!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),R=X.near,H=X.far),X.layers.mask=K.layers.mask|6,P.layers.mask=X.layers.mask&-5,N.layers.mask=X.layers.mask&-3;let Ut=K.parent,_t=X.cameras;q(X,Ut);for(let Ot=0;Ot<_t.length;Ot++)q(_t[Ot],Ut);X.projectionMatrix.copy(P.projectionMatrix),X.projectionMatrixInverse.copy(P.projectionMatrixInverse),U===null&&K.isPerspectiveCamera&&(U={camera:K,fov:K.fov,zoom:K.zoom}),j(K,X,Ut)};function j(K,gt,bt){bt===null?K.matrix.copy(gt.matrixWorld):(K.matrix.copy(bt.matrixWorld),K.matrix.invert(),K.matrix.multiply(gt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(gt.projectionMatrix),K.projectionMatrixInverse.copy(gt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ns*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(K){c=K,h!==null&&(h.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(K){return p[K]};let et=null;function Tt(K,gt){if(u=gt.getViewerPose(l||a),_=gt,u!==null){let bt=u.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Ut=!1;bt.length!==X.cameras.length&&(X.cameras.length=0,Ut=!0);for(let Rt=0;Rt<bt.length;Rt++){let ne=bt[Rt],ee=null;if(f!==null)ee=f.getViewport(ne);else{let _e=d.getViewSubImage(h,ne);ee=_e.viewport,Rt===0&&(t.setRenderTargetTextures(b,_e.colorTexture,_e.depthStencilTexture),t.setRenderTarget(b))}let Yt=B[Rt];Yt===void 0&&(Yt=new We,Yt.layers.enable(Rt),Yt.viewport=new ge,B[Rt]=Yt),Yt.matrix.fromArray(ne.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(ne.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ee.x,ee.y,ee.width,ee.height),Rt===0&&(X.matrix.copy(Yt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ut===!0&&X.cameras.push(Yt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Rt=d.getDepthInformation(bt[0]);Rt&&Rt.isValid&&Rt.texture&&m.init(Rt,s.renderState)}if(_t&&_t.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Rt=0;Rt<bt.length;Rt++){let ne=bt[Rt].camera;if(ne){let ee=p[ne];ee||(ee=new Ys,p[ne]=ee);let Yt=d.getCameraImage(ne);ee.sourceTexture=Yt}}}}for(let bt=0;bt<A.length;bt++){let Ut=T[bt],_t=A[bt];Ut!==null&&_t!==void 0&&_t.update(Ut,gt,l||a)}et&&et(K,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),_=null}let kt=new Ch;kt.setAnimationLoop(Tt),this.setAnimationLoop=function(K){et=K},this.dispose=function(){}}},S0=new se,Bh=new Gt;Bh.set(-1,0,0,0,1,0,0,0,1);function M0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,bl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,E,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,S,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),E=S.envMap,b=S.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(S0.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Bh),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function b0(i,t,e,n){let s={},r={};function a(S,E){let b=E.program;n.uniformBlockBinding(S,b,s[S.id])}function o(S,E){let b=s[S.id];b===void 0&&(_(S),b=c(S),s[S.id]=b,S.addEventListener("dispose",m));let A=E.program;n.updateUBOMapping(S,A);let T=t.render.frame;r[S.id]!==T&&(l(S),r[S.id]=T)}function c(S){let E=i.createBuffer(),b=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,b,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(S){let E=s[S.id],b=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,g=b.length;T<g;T++){let M=b[T];if(Array.isArray(M))for(let U=0,P=M.length;U<P;U++)u(M[U],T,U,A);else u(M,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,E,b,A){if(h(S,E,b,A)===!0){let T=S.__offset,g=S.value;if(Array.isArray(g)){let M=0;for(let U=0;U<g.length;U++){let P=g[U],N=y(P,!0);d(P,S.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,S.__data)}}function d(S,E,b){typeof S=="number"||typeof S=="boolean"?E[b]=S:S.isMatrix3?(E[b]=S.elements[0],E[b+1]=S.elements[1],E[b+2]=S.elements[2],E[b+3]=0,E[b+4]=S.elements[3],E[b+5]=S.elements[4],E[b+6]=S.elements[5],E[b+7]=0,E[b+8]=S.elements[6],E[b+9]=S.elements[7],E[b+10]=S.elements[8],E[b+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-b),b):S.toArray(E,b)}function h(S,E,b,A){let T=S.value,g=E+"_"+b;if(Array.isArray(T)){A[g]===void 0&&(A[g]=[]);let M=A[g],U=!1;for(let P=0;P<T.length;P++)f(T[P],M,P)===!0&&(U=!0);return U}return f(T,A,g)}function f(S,E,b){if(E[b]===void 0)return typeof S=="number"||typeof S=="boolean"?E[b]=S:ArrayBuffer.isView(S)?E[b]=S.slice():E[b]=S.clone(),!0;{let A=E[b];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return E[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function _(S){let E=S.uniforms,b=0,A=16;for(let g=0,M=E.length;g<M;g++){let U=Array.isArray(E[g])?E[g]:[E[g]];for(let P=0,N=U.length;P<N;P++){let B=U[P],X=Array.isArray(B.value)?B.value:[B.value],R=Array.isArray(E[g])||Array.isArray(B.value),H=b;for(let V=0,tt=X.length;V<tt;V++){let q=X[V],j=y(q,R),et=b%A,Tt=et%j.boundary,kt=et+Tt;b+=Tt,kt!==0&&A-kt<j.storage&&(b+=A-kt),V===0&&(H=b),b+=j.storage}let Y=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Y((b-H)/Float32Array.BYTES_PER_ELEMENT),B.__offset=H}}let T=b%A;return T>0&&(b+=A-T),S.__size=b,S.__cache={},this}function y(S,E){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(S){let E=S.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}var w0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),On=null;function T0(){return On===null&&(On=new Hs(w0,16,16,_i,An),On.name="DFG_LUT",On.minFilter=Qe,On.magFilter=Qe,On.wrapS=In,On.wrapT=In,On.generateMipmaps=!1,On.needsUpdate=!0),On}var ho=class{constructor(t={}){let{canvas:e=Kc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=nn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=f,m=new Set([Pa,Ia,Ra]),p=new Set([nn,Tn,ps,Li,Aa,Ea]),S=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},A=null,T=null,g=[],M=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,B=null,X=null,R=null,H=null;this._outputColorSpace=He;let Y=0,V=0,tt=null,q=-1,j=null,et=new ge,Tt=new ge,kt=null,K=new Lt(0),gt=0,bt=e.width,Ut=e.height,_t=1,Ot=null,ce=null,Rt=new ge(0,0,bt,Ut),ne=new ge(0,0,bt,Ut),ee=!1,Yt=new hi,_e=new ia,de=!1,Te=!1,re=new se,Ze=new O,fe=new ge,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function Oe(){return tt===null?_t:1}let D=n;function Le(v,I){return e.getContext(v,I)}let ae,le,pt,Se,Dt,Nt,w,x,z,nt,Q,at,ot,W,$,ht,C,J,Z,lt,st,rt,At;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),D===null){let I="webgl2";if(D=Le(I,v),D===null)throw Le(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(v){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),zt("WebGLRenderer: "+v.message),v}function Wt(){ae=new Fp(D),ae.init(),st=new x0(D,ae),le=new Tp(D,ae,t,st),pt=new g0(D,ae),le.reversedDepthBuffer&&h&&pt.buffers.depth.setReversed(!0),X=D.createFramebuffer(),R=D.createFramebuffer(),H=D.createFramebuffer(),Se=new zp(D),Dt=new n0,Nt=new _0(D,ae,pt,Dt,le,st,Se),w=new Up(P),x=new ku(D),rt=new bp(D,x),z=new Op(D,x,Se,rt),nt=new Gp(D,z,x,rt,Se),J=new kp(D,le,Nt),$=new Ap(Dt),Q=new e0(P,w,ae,le,rt,$),at=new M0(P,Dt),ot=new s0,W=new h0(ae),C=new Mp(P,w,pt,nt,_,c),ht=new m0(P,nt,le),At=new b0(D,Se,le,pt),Z=new wp(D,ae,Se),lt=new Bp(D,ae,Se),Se.programs=Q.programs,P.capabilities=le,P.extensions=ae,P.properties=Dt,P.renderLists=ot,P.shadowMap=ht,P.state=pt,P.info=Se}y!==nn&&(U=new Hp(y,e.width,e.height,o,s,r));let it=new Gl(P,D);this.xr=it,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let v=ae.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ae.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(v){v!==void 0&&(_t=v,this.setSize(bt,Ut,!1))},this.getSize=function(v){return v.set(bt,Ut)},this.setSize=function(v,I,G=!0){if(it.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=v,Ut=I,e.width=Math.floor(v*_t),e.height=Math.floor(I*_t),G===!0&&(e.style.width=v+"px",e.style.height=I+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(bt*_t,Ut*_t).floor()},this.setDrawingBufferSize=function(v,I,G){bt=v,Ut=I,_t=G,e.width=Math.floor(v*G),e.height=Math.floor(I*G),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(y===nn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(et)},this.getViewport=function(v){return v.copy(Rt)},this.setViewport=function(v,I,G,F){v.isVector4?Rt.set(v.x,v.y,v.z,v.w):Rt.set(v,I,G,F),pt.viewport(et.copy(Rt).multiplyScalar(Oe()).round())},this.getScissor=function(v){return v.copy(ne)},this.setScissor=function(v,I,G,F){v.isVector4?ne.set(v.x,v.y,v.z,v.w):ne.set(v,I,G,F),pt.scissor(Tt.copy(ne).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(v){pt.setScissorTest(ee=v)},this.setOpaqueSort=function(v){Ot=v},this.setTransparentSort=function(v){ce=v},this.getClearColor=function(v){return v.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,G=!0){let F=0;if(v){let k=!1;if(tt!==null){let ut=tt.texture.format;k=m.has(ut)}if(k){let ut=tt.texture.type,St=p.has(ut),ct=C.getClearColor(),xt=C.getClearAlpha(),Et=ct.r,Bt=ct.g,$t=ct.b;St?(S[0]=Et,S[1]=Bt,S[2]=$t,S[3]=xt,D.clearBufferuiv(D.COLOR,0,S)):(E[0]=Et,E[1]=Bt,E[2]=$t,E[3]=xt,D.clearBufferiv(D.COLOR,0,E))}else F|=D.COLOR_BUFFER_BIT}I&&(F|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(F|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&D.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),B=v},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),C.dispose(),ot.dispose(),W.dispose(),Nt.dispose(),Dt.dispose(),w.dispose(),nt.dispose(),z.dispose(),rt.dispose(),At.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",ei),it.removeEventListener("sessionend",ve),sn.stop()};function It(v){v.preventDefault(),xl("WebGLRenderer: Context Lost."),N=!0}function Vt(){xl("WebGLRenderer: Context Restored."),N=!1;let v=Se.autoReset,I=ht.enabled,G=ht.autoUpdate,F=ht.needsUpdate,k=ht.type;Wt(),Se.autoReset=v,ht.enabled=I,ht.autoUpdate=G,ht.needsUpdate=F,ht.type=k}function mt(v){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function jt(v){let I=v.target;I.removeEventListener("dispose",jt),xe(I)}function xe(v){hn(v),Dt.remove(v)}function hn(v){let I=Dt.get(v).programs;I!==void 0&&(I.forEach(function(G){Q.releaseProgram(G)}),v.isShaderMaterial&&Q.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,G,F,k,ut){I===null&&(I=ke);let St=k.isMesh&&k.matrixWorld.determinantAffine()<0,ct=xr(v,I,G,F,k);pt.setMaterial(F,St);let xt=G.index,Et=1;if(F.wireframe===!0){if(xt=z.getWireframeAttribute(G),xt===void 0)return;Et=2}let Bt=G.drawRange,$t=G.attributes.position,wt=Bt.start*Et,L=(Bt.start+Bt.count)*Et;ut!==null&&(wt=Math.max(wt,ut.start*Et),L=Math.min(L,(ut.start+ut.count)*Et)),xt!==null?(wt=Math.max(wt,0),L=Math.min(L,xt.count)):$t!=null&&(wt=Math.max(wt,0),L=Math.min(L,$t.count));let dt=L-wt;if(dt<0||dt===1/0)return;rt.setup(k,F,ct,G,xt);let Mt,Ct=Z;if(xt!==null&&(Mt=x.get(xt),Ct=lt,Ct.setIndex(Mt)),k.isMesh)F.wireframe===!0?(pt.setLineWidth(F.wireframeLinewidth*Oe()),Ct.setMode(D.LINES)):Ct.setMode(D.TRIANGLES);else if(k.isLine){let Ht=F.linewidth;Ht===void 0&&(Ht=1),pt.setLineWidth(Ht*Oe()),k.isLineSegments?Ct.setMode(D.LINES):k.isLineLoop?Ct.setMode(D.LINE_LOOP):Ct.setMode(D.LINE_STRIP)}else k.isPoints?Ct.setMode(D.POINTS):k.isSprite&&Ct.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Ct.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ht=k._multiDrawStarts,ft=k._multiDrawCounts,te=k._multiDrawCount,Jt=xt?x.get(xt).bytesPerElement:1,ye=Dt.get(F).currentProgram.getUniforms();for(let pe=0;pe<te;pe++)ye.setValue(D,"_gl_DrawID",pe),Ct.render(Ht[pe]/Jt,ft[pe])}else if(k.isInstancedMesh)Ct.renderInstances(wt,dt,k.count);else if(G.isInstancedBufferGeometry){let Ht=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ft=Math.min(G.instanceCount,Ht);Ct.renderInstances(wt,dt,ft)}else Ct.render(wt,dt)};function ys(v,I,G,F){B!==null&&v.isNodeMaterial&&B.setObject(F,v),de===!0&&$.setState(v,G,!1),v.transparent===!0&&v.side===en&&v.forceSinglePass===!1?(v.side=ze,v.needsUpdate=!0,tn(v,I,F),v.side=gi,v.needsUpdate=!0,tn(v,I,F),v.side=en):tn(v,I,F)}this.compile=function(v,I,G=null){G===null&&(G=v),B!==null&&B.renderStart(v,I,G),T=W.get(G),T.init(I),M.push(T),G.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),v!==G&&v.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),T.setupLights(),B!==null&&B.updateLights(T.state.lightsArray),Te=this.localClippingEnabled,de=$.init(this.clippingPlanes,Te),de===!0&&$.setGlobalState(this.clippingPlanes,I),B!==null&&ht.render(T.state.shadowsArray,G,I);let F=new Set;return v.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ut=k.material;if(ut)if(Array.isArray(ut))for(let St=0;St<ut.length;St++){let ct=ut[St];ys(ct,G,I,k),F.add(ct)}else ys(ut,G,I,k),F.add(ut)}),T=M.pop(),B!==null&&B.renderEnd(),F},this.compileAsync=function(v,I,G=null){let F=this.compile(v,I,G);return new Promise(k=>{function ut(){if(F.forEach(function(St){let xt=Dt.get(St).currentProgram;(xt===void 0||xt.isReady())&&F.delete(St)}),F.size===0){k(v);return}setTimeout(ut,10)}ae.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let kn=null;function _r(v){kn&&kn(v)}function ei(){sn.stop()}function ve(){sn.start()}let sn=new Ch;sn.setAnimationLoop(_r),typeof self!="undefined"&&sn.setContext(self),this.setAnimationLoop=function(v){kn=v,it.setAnimationLoop(v),v===null?sn.stop():sn.start()},it.addEventListener("sessionstart",ei),it.addEventListener("sessionend",ve),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(v,I);let G=it.enabled===!0&&it.isPresenting===!0,F=U!==null&&(tt===null||G)&&U.begin(P,tt);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(I),I=it.getCamera()),v.isScene===!0&&v.onBeforeRender(P,v,I,tt),T=W.get(v,M.length),T.init(I),T.state.textureUnits=Nt.getTextureUnits(),M.push(T),re.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?_e.setFromArrayCamera(I):Yt.setFromProjectionMatrix(re,fn,I.reversedDepth),Te=this.localClippingEnabled,de=$.init(this.clippingPlanes,Te),A=ot.get(v,g.length),A.init(),g.push(A),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let St=P.xr.getDepthSensingMesh();St!==null&&xi(St,I,-1/0,P.sortObjects)}xi(v,I,0,P.sortObjects),A.finish(),B!==null&&B.updateLights(T.state.lightsArray),P.sortObjects===!0&&A.sort(Ot,ce),Je=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Je&&C.addToRenderList(A,v),this.info.autoReset===!0&&this.info.reset(),de===!0&&$.beginShadows();let k=T.state.shadowsArray;if(ht.render(k,v,I),de===!0&&$.endShadows(),(F&&U.hasRenderPass())===!1){let St=A.opaque,ct=A.transmissive;if(T.setupLights(),I.isArrayCamera){let xt=I.cameras;if(ct.length>0)for(let Et=0,Bt=xt.length;Et<Bt;Et++){let $t=xt[Et];vi(St,ct,v,$t)}Je&&C.render(v);for(let Et=0,Bt=xt.length;Et<Bt;Et++){let $t=xt[Et];Ss(A,v,$t,$t.viewport)}}else ct.length>0&&vi(St,ct,v,I),Je&&C.render(v),Ss(A,v,I)}tt!==null&&V===0&&(Nt.updateMultisampleRenderTarget(tt),Nt.updateRenderTargetMipmap(tt)),F&&U.end(P),v.isScene===!0&&v.onAfterRender(P,v,I),rt.resetDefaultState(),q=-1,j=null,M.pop(),M.length>0?(T=M[M.length-1],Nt.setTextureUnits(T.state.textureUnits),de===!0&&$.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,B!==null&&B.renderEnd()};function xi(v,I,G,F){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){let St=I.isArrayCamera?_e:Yt;if(!v.frustumCulled||v.intersectsFrustum(St)){F&&fe.setFromMatrixPosition(v.matrixWorld).applyMatrix4(re);let ct=nt.update(v),xt=v.material;xt.visible&&A.push(v,ct,xt,G,fe.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let St=I.isArrayCamera?_e:Yt;if(!v.frustumCulled||v.intersectsFrustum(St)){let ct=nt.update(v),xt=v.material;if(F&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),fe.copy(v.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),fe.copy(ct.boundingSphere.center)),fe.applyMatrix4(v.matrixWorld).applyMatrix4(re)),Array.isArray(xt)){let Et=ct.groups;for(let Bt=0,$t=Et.length;Bt<$t;Bt++){let wt=Et[Bt],L=xt[wt.materialIndex];L&&L.visible&&A.push(v,ct,L,G,fe.z,wt,I)}}else xt.visible&&A.push(v,ct,xt,G,fe.z,null,I)}}}let ut=v.children;for(let St=0,ct=ut.length;St<ct;St++)xi(ut[St],I,G,F)}function Ss(v,I,G,F){let{opaque:k,transmissive:ut,transparent:St}=v;T.setupLightsView(G),de===!0&&$.setGlobalState(P.clippingPlanes,G),F&&pt.viewport(et.copy(F)),k.length>0&&Ae(k,I,G),ut.length>0&&Ae(ut,I,G),St.length>0&&Ae(St,I,G),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function vi(v,I,G,F){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[F.id]===void 0){let wt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[F.id]=new ln(1,1,{generateMipmaps:!0,type:wt?An:nn,minFilter:$n,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let ut=T.state.transmissionRenderTarget[F.id],St=F.viewport||et;ut.setSize(St.z*P.transmissionResolutionScale,St.w*P.transmissionResolutionScale);let ct=P.getRenderTarget(),xt=P.getActiveCubeFace(),Et=P.getActiveMipmapLevel();P.setRenderTarget(ut),P.getClearColor(K),gt=P.getClearAlpha(),gt<1&&P.setClearColor(16777215,.5),P.clear(),Je&&C.render(G);let Bt=P.toneMapping;P.toneMapping=Fn;let $t=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),T.setupLightsView(F),de===!0&&$.setGlobalState(P.clippingPlanes,F),Ae(v,G,F),Nt.updateMultisampleRenderTarget(ut),Nt.updateRenderTargetMipmap(ut),ae.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let L=0,dt=I.length;L<dt;L++){let Mt=I[L],{object:Ct,geometry:Ht,material:ft,group:te}=Mt;if(ft.side===en&&Ct.layers.test(F.layers)){let Jt=ft.side;ft.side=ze,ft.needsUpdate=!0,De(Ct,G,F,Ht,ft,te),ft.side=Jt,ft.needsUpdate=!0,wt=!0}}wt===!0&&(Nt.updateMultisampleRenderTarget(ut),Nt.updateRenderTargetMipmap(ut))}P.setRenderTarget(ct,xt,Et),P.setClearColor(K,gt),$t!==void 0&&(F.viewport=$t),P.toneMapping=Bt}function Ae(v,I,G){let F=I.isScene===!0?I.overrideMaterial:null;for(let k=0,ut=v.length;k<ut;k++){let St=v[k],{object:ct,geometry:xt,group:Et}=St,Bt=St.material;Bt.allowOverride===!0&&F!==null&&(Bt=F),ct.layers.test(G.layers)&&De(ct,I,G,xt,Bt,Et)}}function De(v,I,G,F,k,ut){B!==null&&k.isNodeMaterial&&B.setObject(v,k),v.onBeforeRender(P,I,G,F,k,ut),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),k.onBeforeRender(P,I,G,F,v,ut),k.transparent===!0&&k.side===en&&k.forceSinglePass===!1?(k.side=ze,k.needsUpdate=!0,P.renderBufferDirect(G,I,F,k,v,ut),k.side=gi,k.needsUpdate=!0,P.renderBufferDirect(G,I,F,k,v,ut),k.side=en):P.renderBufferDirect(G,I,F,k,v,ut),v.onAfterRender(P,I,G,F,k,ut)}function ni(v){let I=0;for(let G of v)G.texture!==null&&I++;return I}function tn(v,I,G){I.isScene!==!0&&(I=ke);let F=Dt.get(v),k=T.state.lights,ut=T.state.shadowsArray,St=k.state.version,ct=Q.getParameters(v,k.state,ut,I,G,T.state.lightProbeGridArray),xt=Q.getProgramCacheKey(ct),Et=F.programs;F.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,F.fog=I.fog;let Bt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;F.envMap=w.get(v.envMap||F.environment,Bt),F.envMapRotation=F.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Et===void 0&&(v.addEventListener("dispose",jt),Et=new Map,F.programs=Et,F.programVariants=new Map);let $t=Et.get(xt);if($t!==void 0){if(F.currentProgram===$t&&F.lightsStateVersion===St)return Si(v,ct),$t}else ct.uniforms=Q.getUniforms(v),B!==null&&v.isNodeMaterial&&B.build(v,G,ct),v.onBeforeCompile(ct,P),$t=Q.acquireProgram(ct,xt),Et.set(xt,$t),F.uniforms=ct.uniforms;let wt=F.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(wt.clippingPlanes=$.uniform),Si(v,ct),F.needsLights=bs(v),F.lightsStateVersion=St,F.needsLights&&(wt.ambientLightColor.value=k.state.ambient,wt.lightProbe.value=k.state.probe,wt.sunLights.value=k.state.sun,wt.sunLightShadows.value=k.state.sunShadow,wt.directionalLights.value=k.state.directional,wt.directionalLightShadows.value=k.state.directionalShadow,wt.spotLights.value=k.state.spot,wt.spotLightShadows.value=k.state.spotShadow,wt.rectAreaLights.value=k.state.rectArea,wt.ltc_1.value=k.state.rectAreaLTC1,wt.ltc_2.value=k.state.rectAreaLTC2,wt.pointLights.value=k.state.point,wt.pointLightShadows.value=k.state.pointShadow,wt.hemisphereLights.value=k.state.hemi,wt.sunShadowMatrix.value=k.state.sunShadowMatrix,wt.sunShadowCascade.value=k.state.sunShadowCascade,wt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,wt.spotLightMatrix.value=k.state.spotLightMatrix,wt.spotLightMap.value=k.state.spotLightMap,wt.pointShadowMatrix.value=k.state.pointShadowMatrix),F.numLightProbeGrids=ni(T.state.lightProbeGridArray),F.currentProgram=$t,F.uniformsList=null,$t}function yi(v,I,G,F,k){let ut=Dt.get(v),St=ut.currentProgram.id+","+F+","+k,ct=ut.programVariants.get(St);return ct===void 0?(ct=tn(v,I,G),ut.programVariants.set(St,ct)):(ut.currentProgram=ct,ut.uniformsList=null,ut.outputColorSpace=F,ut.toneMapping=k),ct}function Ms(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=gs.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function Si(v,I){let G=Dt.get(v);G.outputColorSpace=I.outputColorSpace,G.batching=I.batching,G.batchingColor=I.batchingColor,G.instancing=I.instancing,G.instancingColor=I.instancingColor,G.instancingMorph=I.instancingMorph,G.skinning=I.skinning,G.morphTargets=I.morphTargets,G.morphNormals=I.morphNormals,G.morphColors=I.morphColors,G.morphTargetsCount=I.morphTargetsCount,G.numClippingPlanes=I.numClippingPlanes,G.numIntersection=I.numClipIntersection,G.vertexAlphas=I.vertexAlphas,G.vertexTangents=I.vertexTangents,G.toneMapping=I.toneMapping}function xr(v,I,G,F,k){I.isScene!==!0&&(I=ke),Nt.resetTextureUnits();let ut=I.fog,St=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?I.environment:null,ct=tt===null?P.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Kt.workingColorSpace,xt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Et=w.get(F.envMap||St,xt),Bt=F.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,$t=!!G.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),wt=!!G.morphAttributes.position,L=!!G.morphAttributes.normal,dt=!!G.morphAttributes.color,Mt=Fn;F.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Mt=P.toneMapping);let Ct=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ht=Ct!==void 0?Ct.length:0,ft=Dt.get(F),te=T.state.lights;if(de===!0&&(Te===!0||v!==j)){let he=v===j&&F.id===q;$.setState(F,v,he)}let Jt=!1,ye=!1;F.version===ft.__version?ft.needsLights&&ft.lightsStateVersion!==te.state.version||k.isBatchedMesh&&ft.batching===!1||!k.isBatchedMesh&&ft.batching===!0||k.isBatchedMesh&&ft.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&ft.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&ft.instancing===!1||!k.isInstancedMesh&&ft.instancing===!0||k.isSkinnedMesh&&ft.skinning===!1||!k.isSkinnedMesh&&ft.skinning===!0||k.isInstancedMesh&&ft.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&ft.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&ft.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&ft.instancingMorph===!1&&k.morphTexture!==null||ft.envMap!==Et||F.fog===!0&&ft.fog!==ut||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==$.numPlanes||ft.numIntersection!==$.numIntersection)||ft.vertexAlphas!==Bt||ft.vertexTangents!==$t||ft.morphTargets!==wt||ft.morphNormals!==L||ft.morphColors!==dt||ft.morphTargetsCount!==Ht||ft.numLightProbeGrids!==ni(T.state.lightProbeGridArray)?Jt=!0:(ft.outputColorSpace!==ct||ft.toneMapping!==Mt)&&(ye=!0):(Jt=!0,ft.__version=F.version);let pe=ft.currentProgram;(Jt===!0||ye===!0)&&(pe=ye===!0?yi(F,I,k,ct,Mt):tn(F,I,k),B&&F.isNodeMaterial&&B.onUpdateProgram(F,pe,ft));let vn=!1,rn=!1,yn=!1,Xt=pe.getUniforms(),be=ft.uniforms;if(pt.useProgram(pe.program)&&(vn=!0,rn=!0,yn=!0),F.id!==q&&(q=F.id,rn=!0),vn||j!==v){pt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Xt.setValue(D,"projectionMatrix",v.projectionMatrix),Xt.setValue(D,"viewMatrix",v.matrixWorldInverse);let Me=Xt.map.cameraPosition;Me!==void 0&&Me.setValue(D,Ze.setFromMatrixPosition(v.matrixWorld)),le.logarithmicDepthBuffer&&Xt.setValue(D,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Xt.setValue(D,"isOrthographic",v.isOrthographicCamera===!0),j!==v&&(j=v,rn=!0,yn=!0)}if(ft.needsLights&&(te.state.sunShadowMap.length>0&&Xt.setValue(D,"sunShadowMap",te.state.sunShadowMap,Nt),te.state.directionalShadowMap.length>0&&Xt.setValue(D,"directionalShadowMap",te.state.directionalShadowMap,Nt),te.state.spotShadowMap.length>0&&Xt.setValue(D,"spotShadowMap",te.state.spotShadowMap,Nt),te.state.pointShadowMap.length>0&&Xt.setValue(D,"pointShadowMap",te.state.pointShadowMap,Nt)),k.isSkinnedMesh){Xt.setOptional(D,k,"bindMatrix"),Xt.setOptional(D,k,"bindMatrixInverse");let he=k.skeleton;he&&(he.boneTexture===null&&he.computeBoneTexture(),Xt.setValue(D,"boneTexture",he.boneTexture,Nt))}k.isBatchedMesh&&(Xt.setOptional(D,k,"batchingTexture"),Xt.setValue(D,"batchingTexture",k._matricesTexture,Nt),Xt.setOptional(D,k,"batchingIdTexture"),Xt.setValue(D,"batchingIdTexture",k._indirectTexture,Nt),Xt.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&Xt.setValue(D,"batchingColorTexture",k._colorsTexture,Nt));let Ke=G.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&J.update(k,G,pe),(rn||ft.receiveShadow!==k.receiveShadow)&&(ft.receiveShadow=k.receiveShadow,Xt.setValue(D,"receiveShadow",k.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&I.environment!==null&&(be.envMapIntensity.value=I.environmentIntensity),be.dfgLUT!==void 0&&(be.dfgLUT.value=T0()),rn){if(Xt.setValue(D,"toneMappingExposure",P.toneMappingExposure),ft.needsLights&&vr(be,yn),ut&&F.fog===!0&&at.refreshFogUniforms(be,ut),at.refreshMaterialUniforms(be,F,_t,Ut,T.state.transmissionRenderTarget[v.id]),ft.needsLights&&ft.numLightProbeGrids>0){let he=b,Me=0;for(let un of T.state.lightProbeGridArray)un.texture!==null&&(he.textures[Me]=un.texture,he.min[Me]=un.boundingBox.min,he.max[Me]=un.boundingBox.max,he.resolution[Me]=un.resolution,Me++);for(let un in he)he[un].length=Me;be.probesSH.value=he.textures,be.probesMin.value=he.min,be.probesMax.value=he.max,be.probesResolution.value=he.resolution}gs.upload(D,Ms(ft),be,Nt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(gs.upload(D,Ms(ft),be,Nt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Xt.setValue(D,"center",k.center),Xt.setValue(D,"modelViewMatrix",k.modelViewMatrix),Xt.setValue(D,"normalMatrix",k.normalMatrix),Xt.setValue(D,"modelMatrix",k.matrixWorld),F.uniformsGroups!==void 0){let he=F.uniformsGroups;for(let Me=0,un=he.length;Me<un;Me++){let Mi=he[Me];At.update(Mi,pe),At.bind(Mi,pe)}}return pe}function vr(v,I){v.ambientLightColor.needsUpdate=I,v.lightProbe.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function bs(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(v,I,G){let F=Dt.get(v);F.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Dt.get(v.texture).__webglTexture=I,Dt.get(v.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:G,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let G=Dt.get(v);G.__webglFramebuffer=I,G.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,G=0){tt=v,Y=I,V=G;let F=null,k=!1,ut=!1;if(v){let ct=Dt.get(v);if(ct.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(D.FRAMEBUFFER,ct.__webglFramebuffer),et.copy(v.viewport),Tt.copy(v.scissor),kt=v.scissorTest,pt.viewport(et),pt.scissor(Tt),pt.setScissorTest(kt),q=-1;return}else if(ct.__webglFramebuffer===void 0)Nt.setupRenderTarget(v);else if(ct.__hasExternalTextures)Nt.rebindTextures(v,Dt.get(v.texture).__webglTexture,Dt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Bt=v.depthTexture;if(ct.__boundDepthTexture!==Bt){if(Bt!==null&&Dt.has(Bt)&&(v.width!==Bt.image.width||v.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(v)}}let xt=v.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ut=!0);let Et=Dt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Et[I])?F=Et[I][G]:F=Et[I],k=!0):v.samples>0&&Nt.useMultisampledRTT(v)===!1?F=Dt.get(v).__webglMultisampledFramebuffer:Array.isArray(Et)?F=Et[G]:F=Et,et.copy(v.viewport),Tt.copy(v.scissor),kt=v.scissorTest}else et.copy(Rt).multiplyScalar(_t).floor(),Tt.copy(ne).multiplyScalar(_t).floor(),kt=ee;if(G!==0&&(F=X),pt.bindFramebuffer(D.FRAMEBUFFER,F)&&pt.drawBuffers(v,F),pt.viewport(et),pt.scissor(Tt),pt.setScissorTest(kt),k){let ct=Dt.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,ct.__webglTexture,G)}else if(ut){let ct=I;for(let xt=0;xt<v.textures.length;xt++){let Et=Dt.get(v.textures[xt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+xt,Et.__webglTexture,G,ct)}}else if(v!==null&&G!==0){let ct=Dt.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ct.__webglTexture,G)}q=-1};function $e(v){let I=Dt.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=le.textureFormatReadable(v.format),I.__typeReadable=le.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,G,F,k,ut,St,ct=0){if(!(v&&v.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Dt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&St!==void 0&&(xt=xt[St],Array.isArray(xt)&&(xt=xt[0])),xt){pt.bindFramebuffer(D.FRAMEBUFFER,xt);try{let Et=v.textures[ct],Bt=Et.format,$t=Et.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ct);let wt=$e(Et);if(wt.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-F&&G>=0&&G<=v.height-k&&D.readPixels(I,G,F,k,st.convert(Bt),st.convert($t),ut)}finally{let Et=tt!==null?Dt.get(tt).__webglFramebuffer:null;pt.bindFramebuffer(D.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(v,I,G,F,k,ut,St,ct=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Dt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&St!==void 0&&(xt=xt[St],Array.isArray(xt)&&(xt=xt[0])),xt)if(I>=0&&I<=v.width-F&&G>=0&&G<=v.height-k){pt.bindFramebuffer(D.FRAMEBUFFER,xt);let Et=v.textures[ct],Bt=Et.format,$t=Et.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ct);let wt=$e(Et);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let L=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,L),D.bufferData(D.PIXEL_PACK_BUFFER,ut.byteLength,D.STREAM_READ),D.readPixels(I,G,F,k,st.convert(Bt),st.convert($t),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let dt=tt!==null?Dt.get(tt).__webglFramebuffer:null;pt.bindFramebuffer(D.FRAMEBUFFER,dt);let Mt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await jc(D,Mt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,L),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ut),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(L),D.deleteSync(Mt),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,G=0){let F=Math.pow(2,-G),k=Math.floor(v.image.width*F),ut=Math.floor(v.image.height*F),St=I!==null?I.x:0,ct=I!==null?I.y:0;Nt.setTexture2D(v,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,St,ct,k,ut),pt.unbindTexture()},this.copyTextureToTexture=function(v,I,G=null,F=null,k=0,ut=0){let St,ct,xt,Et,Bt,$t,wt,L,dt,Mt=v.isCompressedTexture?v.mipmaps[ut]:v.image;if(G!==null)St=G.max.x-G.min.x,ct=G.max.y-G.min.y,xt=G.isBox3?G.max.z-G.min.z:1,Et=G.min.x,Bt=G.min.y,$t=G.isBox3?G.min.z:0;else{let Xt=Math.pow(2,-k);St=Math.floor(Mt.width*Xt),ct=Math.floor(Mt.height*Xt),v.isDataArrayTexture?xt=Mt.depth:v.isData3DTexture?xt=Math.floor(Mt.depth*Xt):xt=1,Et=0,Bt=0,$t=0}F!==null?(wt=F.x,L=F.y,dt=F.z):(wt=0,L=0,dt=0);let Ct=st.convert(I.format),Ht=st.convert(I.type),ft;I.isData3DTexture?(Nt.setTexture3D(I,0),ft=D.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Nt.setTexture2DArray(I,0),ft=D.TEXTURE_2D_ARRAY):(Nt.setTexture2D(I,0),ft=D.TEXTURE_2D),pt.activeTexture(D.TEXTURE0),pt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),pt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),pt.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);let te=pt.getParameter(D.UNPACK_ROW_LENGTH),Jt=pt.getParameter(D.UNPACK_IMAGE_HEIGHT),ye=pt.getParameter(D.UNPACK_SKIP_PIXELS),pe=pt.getParameter(D.UNPACK_SKIP_ROWS),vn=pt.getParameter(D.UNPACK_SKIP_IMAGES);pt.pixelStorei(D.UNPACK_ROW_LENGTH,Mt.width),pt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Mt.height),pt.pixelStorei(D.UNPACK_SKIP_PIXELS,Et),pt.pixelStorei(D.UNPACK_SKIP_ROWS,Bt),pt.pixelStorei(D.UNPACK_SKIP_IMAGES,$t);let rn=v.isDataArrayTexture||v.isData3DTexture,yn=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let Xt=Dt.get(v),be=Dt.get(I),Ke=Dt.get(Xt.__renderTarget),he=Dt.get(be.__renderTarget);pt.bindFramebuffer(D.READ_FRAMEBUFFER,Ke.__webglFramebuffer),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let Me=0;Me<xt;Me++)rn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dt.get(v).__webglTexture,k,$t+Me),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dt.get(I).__webglTexture,ut,dt+Me)),D.blitFramebuffer(Et,Bt,Et+St,Bt+ct,wt,L,wt+St,L+ct,D.DEPTH_BUFFER_BIT,D.NEAREST);pt.bindFramebuffer(D.READ_FRAMEBUFFER,null),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||v.isRenderTargetTexture||Dt.has(v)){let Xt=Dt.get(v),be=Dt.get(I);pt.bindFramebuffer(D.READ_FRAMEBUFFER,R),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let Ke=0;Ke<xt;Ke++)rn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xt.__webglTexture,k,$t+Ke):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Xt.__webglTexture,k),yn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.__webglTexture,ut,dt+Ke):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,be.__webglTexture,ut),k!==0?D.blitFramebuffer(Et,Bt,Et+St,Bt+ct,wt,L,wt+St,L+ct,D.COLOR_BUFFER_BIT,D.NEAREST):yn?D.copyTexSubImage3D(ft,ut,wt,L,dt+Ke,Et,Bt,St,ct):D.copyTexSubImage2D(ft,ut,wt,L,Et,Bt,St,ct);pt.bindFramebuffer(D.READ_FRAMEBUFFER,null),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else yn?v.isDataTexture||v.isData3DTexture?D.texSubImage3D(ft,ut,wt,L,dt,St,ct,xt,Ct,Ht,Mt.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(ft,ut,wt,L,dt,St,ct,xt,Ct,Mt.data):D.texSubImage3D(ft,ut,wt,L,dt,St,ct,xt,Ct,Ht,Mt):v.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ut,wt,L,St,ct,Ct,Ht,Mt.data):v.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ut,wt,L,Mt.width,Mt.height,Ct,Mt.data):D.texSubImage2D(D.TEXTURE_2D,ut,wt,L,St,ct,Ct,Ht,Mt);pt.pixelStorei(D.UNPACK_ROW_LENGTH,te),pt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Jt),pt.pixelStorei(D.UNPACK_SKIP_PIXELS,ye),pt.pixelStorei(D.UNPACK_SKIP_ROWS,pe),pt.pixelStorei(D.UNPACK_SKIP_IMAGES,vn),ut===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&D.generateMipmap(ft),pt.unbindTexture()},this.initRenderTarget=function(v){Dt.get(v).__webglFramebuffer===void 0&&Nt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Nt.setTextureCube(v,0):v.isData3DTexture?Nt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Nt.setTexture2DArray(v,0):Nt.setTexture2D(v,0),pt.unbindTexture()},this.resetState=function(){Y=0,V=0,tt=null,pt.reset(),rt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var gr=new O;function _n(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;gr.copy(t),gr[n]=0,gr.normalize();let l=.5*a/(a+o),u=1-gr.angleTo(i)/c;return Math.sign(gr[e])===1?u*l:o/(a+o)+l+l*(1-u)}var jn=class i extends oe{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new O,l=new O,u=new O(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,_=d.length/6,y=new O,m=.5/a;for(let p=0,S=0;p<d.length;p+=3,S+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[p+0]=u.x*Math.sign(c.x)+l.x*r,d[p+1]=u.y*Math.sign(c.y)+l.y*r,d[p+2]=u.z*Math.sign(c.z)+l.z*r,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/_)){case 0:y.set(1,0,0),f[S+0]=_n(y,l,"z","y",r,n),f[S+1]=1-_n(y,l,"y","z",r,e);break;case 1:y.set(-1,0,0),f[S+0]=1-_n(y,l,"z","y",r,n),f[S+1]=1-_n(y,l,"y","z",r,e);break;case 2:y.set(0,1,0),f[S+0]=1-_n(y,l,"x","z",r,t),f[S+1]=_n(y,l,"z","x",r,n);break;case 3:y.set(0,-1,0),f[S+0]=1-_n(y,l,"x","z",r,t),f[S+1]=1-_n(y,l,"z","x",r,n);break;case 4:y.set(0,0,1),f[S+0]=1-_n(y,l,"x","y",r,t),f[S+1]=1-_n(y,l,"y","x",r,e);break;case 5:y.set(0,0,-1),f[S+0]=_n(y,l,"x","y",r,t),f[S+1]=1-_n(y,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var po=class extends Ei{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new oe;t.deleteAttribute("uv");let e=new di({side:ze}),n=new di,s=new Un(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new yt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ci(t,n,6),o=new Ce;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new yt(t,vs(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new yt(t,vs(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new yt(t,vs(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new yt(t,vs(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new yt(t,vs(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new yt(t,vs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function vs(i){return new Js({color:0,emissive:16777215,emissiveIntensity:i})}var zh=15017249,zn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),go=(i,t,e)=>i+(t-i)*e,Ui=(i,t,e)=>{let n=zn((e-i)/(t-i));return n*n*(3-2*n)},Pt=(()=>{let i=1234567;return()=>((i=Math.imul(i^i>>>15,2246822507)^Math.imul(i^i>>>13,3266489909))>>>0)/4294967296})();function xn(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function ti(i,t){let e=new ui(i);return e.colorSpace=He,e.anisotropy=4,t&&(e.wrapS=e.wrapT=ji,e.repeat.set(t[0],t[1])),e}function _o(i,t,e,n,s,r){for(let a=0;a<n;a++)i.fillStyle=r[a%r.length],i.globalAlpha=s*Pt(),i.fillRect(Pt()*t,Pt()*e,1+Pt()*2,1+Pt()*2);i.globalAlpha=1}function A0(){let[e,n]=xn(1024,1024),s=1024/4;for(let r=0;r<4;r++)for(let a=0;a<4;a++){let o=226+Math.floor(Pt()*10);n.fillStyle=`rgb(${o},${o-3},${o-7})`,n.fillRect(a*s,r*s,s,s),n.save(),n.beginPath(),n.rect(a*s,r*s,s,s),n.clip();for(let l=0;l<5;l++){n.strokeStyle=`rgba(150,140,135,${.05+Pt()*.08})`,n.lineWidth=.6+Pt()*1.6,n.beginPath();let u=a*s+Pt()*s,d=r*s;n.moveTo(u,d);for(let h=0;h<8;h++)u+=(Pt()-.4)*s*.3,d+=s/7,n.lineTo(u,d);n.stroke()}let c=n.createLinearGradient(a*s,r*s,a*s+s,r*s+s);c.addColorStop(0,"rgba(255,255,255,0.06)"),c.addColorStop(1,"rgba(0,0,0,0.04)"),n.fillStyle=c,n.fillRect(a*s,r*s,s,s),n.restore()}_o(n,1024,1024,9e3,.12,["#8c8580","#ffffff"]),n.strokeStyle="rgba(170,162,156,0.9)",n.lineWidth=4;for(let r=0;r<=4;r++)n.beginPath(),n.moveTo(r*s,0),n.lineTo(r*s,1024),n.stroke(),n.beginPath(),n.moveTo(0,r*s),n.lineTo(1024,r*s),n.stroke();return ti(e,[2.5,2.5])}function E0(i){let[e,n]=xn(512,512);n.fillStyle=i,n.fillRect(0,0,512,512),_o(n,512,512,14e3,.08,["#bdb6b0","#ffffff","#d8d2cc"]);for(let s=0;s<40;s++){let r=Pt()*512,a=Pt()*512,o=20+Pt()*80,c=n.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,`rgba(${Pt()<.5?"255,255,255":"150,140,130"},0.035)`),c.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=c,n.fillRect(r-o,a-o,2*o,2*o)}return ti(e,[3,2])}function C0(){let[t,e]=xn(512,512);e.fillStyle="#7a4a2c",e.fillRect(0,0,512,512);for(let n=0;n<160;n++){let s=Pt()*512;e.strokeStyle=`rgba(${Pt()<.5?"40,20,10":"160,110,70"},${.08+Pt()*.18})`,e.lineWidth=.5+Pt()*2.5,e.beginPath(),e.moveTo(0,s);for(let r=0;r<=512;r+=32)e.lineTo(r,s+Math.sin(r/60+n)*3+(Pt()-.5)*2);e.stroke()}return ti(t,[1,1])}function Ni(i,t){let[n,s]=xn(256,256);s.fillStyle=i,s.fillRect(0,0,256,256),s.globalAlpha=.09,s.strokeStyle=t;for(let r=0;r<256;r+=3)s.beginPath(),s.moveTo(r,0),s.lineTo(r,256),s.stroke(),s.beginPath(),s.moveTo(0,r),s.lineTo(256,r),s.stroke();return s.globalAlpha=1,_o(s,256,256,3e3,.1,["#000000","#ffffff"]),ti(n,[2,2])}function R0(){let[t,e]=xn(1024,1024),n=1024/2,s=e.createRadialGradient(n,n,0,n,n,n);return s.addColorStop(0,"#e8302b"),s.addColorStop(.85,"#d9231f"),s.addColorStop(1,"#b81c18"),e.fillStyle=s,e.beginPath(),e.arc(n,n,n-4,0,7),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=14,e.setLineDash([34,30]),e.beginPath(),e.arc(n,n,n*.82,0,7),e.stroke(),e.setLineDash([]),e.lineWidth=6,e.globalAlpha=.85,e.beginPath(),e.arc(n,n,n*.9,0,7),e.stroke(),e.globalAlpha=.12,e.fillStyle="#fff",e.beginPath(),e.ellipse(n,n+40,90,74,0,0,7),e.fill(),[[-110,-60],[-45,-130],[45,-130],[110,-60]].forEach(([r,a])=>{e.beginPath(),e.ellipse(n+r,n+a,36,44,0,0,7),e.fill()}),e.globalAlpha=1,e.globalCompositeOperation="source-atop",_o(e,1024,1024,3e4,.18,["#7a0f0c","#ff6a5e"]),ti(t)}function I0(){let[e,n]=xn(2048,1024),[s,r]=xn(2048,1024);r.fillStyle="#000",r.fillRect(0,0,2048,1024);let a=[],o=-20;for(;o<2048;){let u=120+Pt()*220,d=220+Pt()*420;a.push([o,u,d,Pt()]),o+=u+Pt()*30-10}for(let u of[1,0])for(let[d,h,f,_]of a){let y=u?d+60:d,m=u?f*1.15:f*.8,p=1024-m,S=u?h*.9:h;if(!u&&_<.25)continue;n.fillStyle=u?"rgb(170,170,176)":"rgb(120,118,122)",n.fillRect(y,p,S,m),n.fillStyle=u?"rgb(160,160,166)":"rgb(105,103,108)",n.fillRect(y,p,S,10),_>.4&&(n.fillStyle=u?"rgb(150,150,156)":"rgb(90,88,94)",n.fillRect(y+S*.2,p-34,48,34),n.fillRect(y+S*.2+8,p-40,32,6));let E=Math.max(2,Math.floor(S/46)),b=Math.floor(m/54);for(let A=0;A<E;A++)for(let T=0;T<b;T++){let g=y+14+A*(S-28)/E,M=p+24+T*54;M>1004||(n.fillStyle=u?"rgb(150,152,160)":"rgb(80,82,90)",n.fillRect(g,M,22,28),!u&&Pt()<.35&&(n.fillStyle="rgb(95,95,100)",n.fillRect(g-4,M+28,30,4)),Pt()<.42&&(r.fillStyle=u?"#7a7a7a":Pt()<.6?"#ffffff":"#bbbbbb",r.fillRect(g+2,M+2,18,24)))}}let c=(u,d,h)=>{n.fillStyle="rgb(70,84,66)";for(let f=0;f<70;f++){let _=Pt()*6.28,y=Pt()*150*h;n.beginPath(),n.arc(u+Math.cos(_)*y,d+Math.sin(_)*y*.7,(28+Pt()*30)*h,0,7),n.fill()}n.fillStyle="rgb(60,50,44)",n.fillRect(u-10*h,d+60*h,20*h,1024-d)},l=(u,d)=>{n.strokeStyle="rgb(76,66,56)",n.lineWidth=16,n.beginPath(),n.moveTo(u,1024),n.quadraticCurveTo(u+40,(1024+d)/2,u+10,d),n.stroke(),n.strokeStyle="rgb(62,80,58)";for(let h=0;h<11;h++){let f=-Math.PI/2+(h-5)*.32;n.lineWidth=10,n.beginPath(),n.moveTo(u+10,d),n.quadraticCurveTo(u+10+Math.cos(f)*120,d+Math.sin(f)*60-20,u+10+Math.cos(f)*210,d+Math.sin(f)*90+70),n.stroke()}};return c(330,760,1.25),c(1500,800,1.1),l(980,470),l(1780,520),[ti(e),ti(s)]}function P0(){let[t,e]=xn(512,512);e.clearRect(0,0,512,512);for(let s=0;s<260;s++){let r=Pt()*512,a=Pt()*512,o=1+Pt()*5,c=e.createRadialGradient(r-o*.3,a-o*.3,0,r,a,o);c.addColorStop(0,"rgba(255,255,255,0.9)"),c.addColorStop(.6,"rgba(210,220,230,0.45)"),c.addColorStop(1,"rgba(120,130,140,0)"),e.fillStyle=c,e.beginPath(),e.ellipse(r,a,o,o*1.25,0,0,7),e.fill()}for(let s=0;s<14;s++){let r=Pt()*512;e.strokeStyle="rgba(230,236,240,0.35)",e.lineWidth=1.5,e.beginPath(),e.moveTo(r,Pt()*512*.5),e.lineTo(r+(Pt()-.5)*8,512),e.stroke()}return new ui(t)}function L0(){let[t,e]=xn(256,256),n=256/2;e.fillStyle="#ffffff",e.beginPath(),e.arc(n,n,n-2,0,7),e.fill(),e.strokeStyle="#2b2b30";for(let s=0;s<60;s++){let r=s/60*6.283,a=s%5?8:18;e.lineWidth=s%5?2:5,e.beginPath(),e.moveTo(n+Math.sin(r)*(n-14),n-Math.cos(r)*(n-14)),e.lineTo(n+Math.sin(r)*(n-14-a),n-Math.cos(r)*(n-14-a)),e.stroke()}return e.fillStyle="#E52521",e.font="bold 26px system-ui,sans-serif",e.textAlign="center",e.fillText("PETIXA",n,n+52),ti(t)}function D0(){let[t,e]=xn(256,320);return e.fillStyle="#fbfbfb",e.fillRect(0,0,256,256*1.25),e.fillStyle="#E52521",e.beginPath(),e.ellipse(128,190,52,42,0,0,7),e.fill(),[[-62,130],[-24,96],[24,96],[62,130]].forEach(([n,s])=>{e.beginPath(),e.ellipse(128+n,s,20,25,0,0,7),e.fill()}),ti(t)}var kh="varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",N0=`
precision highp float; varying vec2 vUv;
uniform vec3 uTop,uHor,uSunCol,uCloudCol; uniform vec2 uSun; uniform float uSunSize,uCloud,uStars,uTime,uHaze,uFlash,uMoon;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float s=0.0,a=0.5; for(int i=0;i<5;i++){ s+=a*n(p); p*=2.03; a*=0.5; } return s; }
void main(){
  vec2 uv=vUv; vec3 col=mix(uHor,uTop,pow(clamp(uv.y,0.0,1.0),0.8));
  vec2 d=(uv-uSun)*vec2(2.0,1.0); float r=length(d);
  col+=uSunCol*(smoothstep(uSunSize,uSunSize*0.6,r)*(1.0-uMoon*0.1) + 0.35*exp(-r*6.0) + 0.15*exp(-r*1.8))*(1.0-uCloud*0.85);
  if(uMoon>0.5){ float cr=smoothstep(uSunSize*0.9,uSunSize*0.5,length(d-vec2(0.012,0.01))); col-=uSunCol*cr*0.75*(1.0-uCloud); }
  // stars
  vec2 sp=uv*vec2(260.0,130.0); float st=step(0.996,h(floor(sp)))*smoothstep(0.35,0.0,length(fract(sp)-0.5));
  col+=vec3(st)*uStars*(0.6+0.4*sin(uTime*2.0+h(floor(sp))*40.0))*(1.0-uCloud);
  // clouds
  vec2 cp=vec2(uv.x*3.0+uTime*0.012,uv.y*5.0); float c=fbm(cp)*0.75+fbm(cp*2.3-uTime*0.02)*0.35;
  float cov=smoothstep(1.0-uCloud*0.95-0.25,1.1-uCloud*0.55,c);
  vec3 cc=mix(uCloudCol,uCloudCol*1.25+uSunCol*0.15,smoothstep(0.4,1.0,c));
  col=mix(col,cc,cov*clamp(uCloud*1.4,0.0,1.0));
  col=mix(col,uHor*1.05,uHaze*(1.0-uv.y*0.6));
  col+=vec3(0.75,0.78,0.9)*uFlash;
  gl_FragColor=vec4(col,1.0);
}`,U0=`
precision highp float; varying vec2 vUv; uniform sampler2D uMap,uLights; uniform vec3 uAmb,uHorz; uniform float uHaze,uNight,uTime,uShimmer,uFlash;
void main(){
  vec2 uv=vUv; uv.x+=sin(uv.y*90.0+uTime*7.0)*0.0016*uShimmer*(1.0-uv.y);
  vec4 t=texture2D(uMap,uv); if(t.a<0.02) discard;
  vec3 c=t.rgb*uAmb;
  c=mix(c,uHorz,uHaze*0.7);
  float L=texture2D(uLights,uv).r; c+=vec3(1.0,0.86,0.66)*L*uNight*0.9;
  c+=vec3(0.6,0.62,0.7)*uFlash*0.4;
  gl_FragColor=vec4(c,t.a);
}`,F0=`attribute vec3 seed; uniform float uTime,uSpeed,uSize; varying float vA;
void main(){ vec3 p=seed; p.y=mod(seed.y-uTime*uSpeed*(0.8+fract(seed.x*13.7)*0.4),7.0)-1.0; p.x+=sin(uTime*0.6+seed.z)*0.05;
 vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=uSize*(6.0/-mv.z); vA=0.35+fract(seed.z*7.3)*0.5; }`,O0=`precision mediump float; uniform float uAmt; uniform vec3 uCol; varying float vA;
void main(){ vec2 c=gl_PointCoord-0.5; float a=smoothstep(0.05,0.0,abs(c.x+c.y*0.08))*smoothstep(0.5,0.1,abs(c.y)); if(a<0.01) discard; gl_FragColor=vec4(uCol,a*vA*uAmt); }`,B0="attribute float along; varying float vT; varying vec3 vW; void main(){ vT=along; vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",z0=`precision mediump float; uniform vec3 uCol; uniform float uAmt,uTime; varying float vT; varying vec3 vW;
void main(){ float a=pow(1.0-vT,1.6)*smoothstep(0.0,0.08,vT); a*=0.75+0.25*sin(vW.x*3.0+vW.y*2.0+uTime*0.4); if(vW.y<0.01) discard; gl_FragColor=vec4(uCol*a*uAmt,1.0); }`,k0=`attribute vec3 seed; uniform float uTime; varying float vA; void main(){ vec3 p=seed; p.x+=sin(uTime*0.13+seed.z*9.0)*0.25; p.y+=sin(uTime*0.09+seed.x*7.0)*0.2; p.z+=cos(uTime*0.11+seed.y*5.0)*0.2;
 vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=1.3*(4.0/-mv.z); vA=0.5+0.5*sin(uTime*0.7+seed.x*20.0); }`,G0="precision mediump float; uniform float uAmt; uniform vec3 uCol; varying float vA; void main(){ float d=length(gl_PointCoord-0.5); if(d>0.5) discard; gl_FragColor=vec4(uCol,(1.0-d*2.0)*vA*uAmt); }",V0={summer:{name:"Summer",rise:5.8,set:18.9,sun:1.3,cloud:.12,haze:.34,shimmer:1,rain:0,fan:2.6,mist:0,cool:-.04},monsoon:{name:"Monsoon",rise:5.9,set:18.9,sun:.28,cloud:.96,haze:.22,shimmer:0,rain:1,fan:1.3,mist:.1,cool:.1},autumn:{name:"Post-monsoon",rise:6.1,set:18,sun:1,cloud:.32,haze:.06,shimmer:0,rain:0,fan:1,mist:0,cool:0},winter:{name:"Winter",rise:6.8,set:17.9,sun:.82,cloud:.18,haze:.18,shimmer:0,rain:0,fan:0,mist:1,cool:.08}};function Gh(i){return i>=2&&i<=4?"summer":i>=5&&i<=8?"monsoon":i>=9&&i<=10?"autumn":"winter"}function H0(i){return i>=5&&i<11?"Morning":i>=11&&i<16?"Afternoon":i>=16&&i<19.5?"Evening":"Night"}var Cn=i=>new Lt(i),mo=[[0,{top:"#05070f",hor:"#121a2e",sun:"#8fa6d8",sunI:0,amb:.2,ambSky:"#34436a",ambGr:"#1b1d24",exp:.95,stars:1,lamp:1,city:1}],[4.8,{top:"#0a1022",hor:"#24304e",sun:"#8fa6d8",sunI:0,amb:.22,ambSky:"#3a4a72",ambGr:"#1f2128",exp:.95,stars:.8,lamp:1,city:.9}],[5.7,{top:"#2b3c66",hor:"#d98d79",sun:"#ff9d6e",sunI:.25,amb:.35,ambSky:"#7b86aa",ambGr:"#4a3e3a",exp:1,stars:.1,lamp:.5,city:.4}],[6.6,{top:"#5f88c4",hor:"#f3b08c",sun:"#ffb487",sunI:1.6,amb:.5,ambSky:"#f0c8a8",ambGr:"#7a6a60",exp:1,stars:0,lamp:0,city:0}],[9,{top:"#4f8fd9",hor:"#cfe1f2",sun:"#fff1df",sunI:2.6,amb:.75,ambSky:"#c9dbf2",ambGr:"#9a8a7e",exp:1,stars:0,lamp:0,city:0}],[12,{top:"#3f86dc",hor:"#d9e8f5",sun:"#fffaf0",sunI:3,amb:.85,ambSky:"#d4e3f6",ambGr:"#a5968a",exp:.95,stars:0,lamp:0,city:0}],[15.5,{top:"#4a8bd6",hor:"#e2e6ee",sun:"#fff0d8",sunI:2.6,amb:.75,ambSky:"#cddbef",ambGr:"#a08e80",exp:1,stars:0,lamp:0,city:0}],[17.3,{top:"#5a7fbd",hor:"#f6b388",sun:"#ff9a55",sunI:2.2,amb:.5,ambSky:"#f2b88e",ambGr:"#8a6e60",exp:1.05,stars:0,lamp:.2,city:.1}],[18.1,{top:"#3a4f86",hor:"#ee8a63",sun:"#ff7f4f",sunI:.9,amb:.36,ambSky:"#d9967a",ambGr:"#5e4a44",exp:1.05,stars:.05,lamp:.7,city:.5}],[19.2,{top:"#141d3a",hor:"#4a4462",sun:"#8fa6d8",sunI:0,amb:.26,ambSky:"#3e4a72",ambGr:"#26252c",exp:.95,stars:.6,lamp:1,city:1}],[24,{top:"#05070f",hor:"#121a2e",sun:"#8fa6d8",sunI:0,amb:.2,ambSky:"#34436a",ambGr:"#1b1d24",exp:.95,stars:1,lamp:1,city:1}]];function W0(i,t){if(i>=t.rise&&i<=t.set)return 6+12*(i-t.rise)/(t.set-t.rise);let e=24-(t.set-t.rise);return(18+12*((i-t.set+24)%24/e))%24}function X0(i){let t=0;for(;t<mo.length-2&&mo[t+1][0]<=i;)t++;let[e,n]=mo[t],[s,r]=mo[t+1],a=Ui(0,1,(i-e)/(s-e)),o={};for(let c in n)o[c]=typeof n[c]=="string"?Cn(n[c]).lerp(Cn(r[c]),a):go(n[c],r[c],a);return o}function Vl(i,t){let e=V0[Gh(i.getMonth())],n=i.getHours()+i.getMinutes()/60,s=W0(n,e),r=X0(s),a=Ui(5.6,6.8,s)*(1-Ui(17.6,18.8,s)),o=Cn("#8d949e"),c=e.cool;if(e.cloud>.8&&(r.top.lerp(Cn("#6f7884"),.7*a).multiplyScalar(go(1,.75,1-a)),r.hor.lerp(o,.75*a),r.sun.lerp(Cn("#dfe6ee"),.6),r.ambSky.lerp(Cn("#9fadbf"),.7),r.sun.lerp(Cn("#c9d4e0"),.4)),e.haze>.3&&(r.hor.lerp(Cn("#efe9e2"),.5*a),r.top.lerp(Cn("#8fb3de"),.35*a)),e.mist){let h=Ui(5,7.5,s)*(1-Ui(9.5,11.5,s));r.mist=h*.9,r.hor.lerp(Cn("#d9dbe0"),h*.7)}else r.mist=0;c&&r.ambSky.lerp(Cn("#b8c8e6"),c);let l=zn((s-6)/12,-.1,1.1),u=Math.sin(Math.PI*zn((s-6)/12,0,1)),d=1-a;return{season:e,key:Gh(i.getMonth()),part:H0(n),day:a,sunAz:l,sunEl:u,moon:d,top:r.top,hor:r.hor,sunCol:r.sun,sunI:r.sunI*e.sun*(t?.6:1),amb:r.amb*(e.cloud>.8?.62:1),ambSky:r.ambSky,ambGr:r.ambGr,exp:r.exp,stars:r.stars,lamp:t?.15*r.lamp:r.lamp,tube:t?0:zn(r.lamp*1.2-.2)*.2,city:r.city,cloud:a>.1?e.cloud:Math.min(e.cloud,.6),haze:e.haze*a+(r.mist||0)*.8,shimmer:e.shimmer*Ui(9.5,11,n)*(1-Ui(16,17.5,n)),rain:e.rain,fan:e.fan,mist:r.mist||0,sleep:t}}function Vh(i,t={}){let e;try{let L=document.createElement("canvas");if(!(L.getContext("webgl2")||L.getContext("webgl")))return null;e=new ho({antialias:!0,powerPreference:"low-power",alpha:!1})}catch{return null}let n=e.domElement;n.className="room3d",n.setAttribute("aria-hidden","true"),i.insertBefore(n,i.firstChild);let s=document.createElement("div");s.className="room3d-vig",s.setAttribute("aria-hidden","true"),n.after(s),e.outputColorSpace=He,e.toneMapping=ir,e.shadowMap.enabled=!0,e.shadowMap.type=ya;let r=new Ei;r.background=new Lt("#222");let a=new We(46,1,.05,60);try{let L=new _s(e);r.environment=L.fromScene(new po,.04).texture,L.dispose()}catch{}let o=t.petScale||1,c=6.8,l=6,u=3,d=-2.7,h=L=>new di(L),f=(L,dt,Mt,Ct,Ht=!0,ft=!0,te=r)=>(L.position.set(dt,Mt,Ct),L.castShadow=Ht,L.receiveShadow=ft,te.add(L),L),_=f(new yt(new Xe(c,l),h({map:A0(),roughness:.22,metalness:0,envMapIntensity:.6})),0,0,d+l/2,!1);_.rotation.x=-Math.PI/2;let y=f(new yt(new as(.72,64),h({map:R0(),roughness:.95})),0,.006,0,!1);y.rotation.x=-Math.PI/2,y.scale.set(1.35,1,1);let m=h({map:E0("#f3ece2"),roughness:.92}),p=-2.75,S=-.95,E=.9,b=2.35,A=.18,T=(L,dt,Mt,Ct)=>f(new yt(new oe(dt-L,Ct-Mt,A),m),(L+dt)/2,(Mt+Ct)/2,d-A/2);T(-c/2,p,0,u),T(S,c/2,0,u),T(p,S,0,E),T(p,S,b,u);let g=L=>f(new yt(new oe(A,u,l),m),L,u/2,d+l/2);g(-c/2-A/2),g(c/2+A/2);let M=f(new yt(new Xe(c,l),h({color:"#f4f2ef",roughness:1})),0,u,d+l/2,!0,!0);M.rotation.x=Math.PI/2;let U=h({color:"#b9b6b3",roughness:.6});f(new yt(new oe(c,.1,.02),U),0,.05,d+.01,!1),f(new yt(new oe(.02,.1,l),U),-c/2+.01,.05,d+l/2,!1),f(new yt(new oe(.02,.1,l),U),c/2-.01,.05,d+l/2,!1);let P=(()=>{let[L,dt]=xn(4,128),Mt=dt.createLinearGradient(0,0,0,128);return Mt.addColorStop(0,"rgba(0,0,0,0.55)"),Mt.addColorStop(1,"rgba(0,0,0,0)"),dt.fillStyle=Mt,dt.fillRect(0,0,4,128),new ui(L)})(),N=new Nn({map:P,transparent:!0,depthWrite:!1}),B=(L,dt,Mt,Ct)=>{let Ht=new yt(new Xe(L,.45),N);Ht.rotation.set(-Math.PI/2,0,Ct),Ht.position.set(dt,.004,Mt),r.add(Ht)};B(c,0,d+.22,0),B(l,-c/2+.22,d+l/2,-Math.PI/2),B(l,c/2-.22,d+l/2,Math.PI/2);let X=(L,dt,Mt,Ct,Ht=.5)=>{let[ft,te]=xn(64,64),Jt=te.createRadialGradient(32,32,0,32,32,32);Jt.addColorStop(0,`rgba(0,0,0,${Ht})`),Jt.addColorStop(1,"rgba(0,0,0,0)"),te.fillStyle=Jt,te.fillRect(0,0,64,64);let ye=new yt(new Xe(L,dt),new Nn({map:new ui(ft),transparent:!0,depthWrite:!1}));return ye.rotation.x=-Math.PI/2,ye.position.set(Mt,.005,Ct),r.add(ye),ye},R=h({color:"#f7f7f7",roughness:.45}),H=(L,dt,Mt,Ct,Ht,ft)=>f(new yt(new oe(L,dt,Mt),R),Ct,Ht,ft),Y=(p+S)/2,V=(E+b)/2,tt=S-p,q=b-E;H(tt+.12,.07,.12,Y,b+.03,d-.05),H(tt+.12,.07,.12,Y,E-.03,d-.05),H(.07,q,.12,p-.03,V,d-.05),H(.07,q,.12,S+.03,V,d-.05),H(.05,q,.08,Y,V,d-.12),f(new yt(new oe(tt+.3,.05,.26),h({color:"#d9d6d2",roughness:.3})),Y,E-.04,d+.06);let j=h({color:"#4a4a50",roughness:.5,metalness:.6});for(let L=1;L<8;L++)f(new yt(new Re(.009,.009,q,6),j),p+tt*L/8,V,d-.17,!0,!1);for(let L of[.33,.66]){let dt=f(new yt(new Re(.009,.009,tt,6),j),Y,E+q*L,d-.17,!0,!1);dt.rotation.z=Math.PI/2}let et=new Nn({color:16777215,transparent:!0,opacity:.06,depthWrite:!1});f(new yt(new Xe(tt,q),et),Y,V,d-.1,!1,!1);let Tt=new Nn({map:P0(),transparent:!0,opacity:0,depthWrite:!1});f(new yt(new Xe(tt,q),Tt),Y,V,d-.095,!1,!1);let kt=f(new yt(new Re(.018,.018,tt+1,10),h({color:"#9a9aa2",metalness:.7,roughness:.3})),Y,b+.22,d+.12);kt.rotation.z=Math.PI/2;let K=h({map:Ni("#d92420","#7a0e0b"),color:"#ffffff",roughness:.85,side:en}),gt=[];for(let L of[-1,1]){let dt=new Xe(.62,b+.2,24,20),Mt=dt.attributes.position.array.slice(),Ct=f(new yt(dt,K),L<0?p-.12:S+.12,(b+.2)/2+.02,d+.14);Ct.userData={base:Mt,sgn:L},gt.push(Ct)}let bt=new Nn({color:16777215}),Ut=f(new yt(new oe(1.25,.05,.05),h({color:"#e8e8e8"})),1,2.62,d+.03,!1),_t=f(new yt(new Re(.016,.016,1.15,10),bt),1,2.62,d+.075,!1,!1);_t.rotation.z=Math.PI/2;let Ot=new Un(16774116,0,10,1.4);Ot.position.set(1,2.5,d+.5),r.add(Ot);let ce=h({map:C0(),roughness:.55}),Rt=new Ee;Rt.position.set(.75,0,d+.5),r.add(Rt),f(new yt(new jn(2.1,.32,.85,3,.03),ce),0,.26,0,!0,!0,Rt);for(let L of[-.98,.98])for(let dt of[-.36,.36])f(new yt(new oe(.07,.12,.07),ce),L,.06,dt,!0,!0,Rt);f(new yt(new jn(2.04,.16,.8,4,.06),h({map:Ni("#f1f1f1","#9a9a9a"),roughness:.95})),0,.5,0,!0,!0,Rt),f(new yt(new jn(2,.5,.18,4,.08),h({map:Ni("#e6e6e8","#8a8a8a"),roughness:.95})),0,.82,-.32,!0,!0,Rt);let ne=h({map:Ni("#d8231f","#6e0d0a"),roughness:.8});for(let L of[-.86,.86]){let dt=f(new yt(new Re(.11,.11,.42,20),ne),L,.69,0,!0,!0,Rt);dt.rotation.x=Math.PI/2}f(new yt(new jn(.42,.36,.12,4,.05),h({map:Ni("#9a9aa2","#3a3a40"),roughness:.9})),-.35,.74,-.18,!0,!0,Rt).rotation.z=.12,f(new yt(new jn(.4,.34,.12,4,.05),ne),.25,.74,-.18,!0,!0,Rt).rotation.z=-.08,X(2.6,1.3,.75,d+.5,.45);let ee=new Ee;ee.position.set(2.25,0,d+.38),r.add(ee),f(new yt(new Re(.2,.15,.4,24),h({color:"#a4583a",roughness:.9})),0,.2,0,!0,!0,ee),f(new yt(new Re(.19,.19,.02,24),h({color:"#4a3528",roughness:1})),0,.39,0,!1,!0,ee);let Yt=new os(.075,8,6);Yt.scale(1,.32,1.35);let _e=new ci(Yt,h({color:"#3f7a3a",roughness:.6}),120);_e.castShadow=!0,_e.receiveShadow=!0;let de=new se,Te=new pn,re=new mn,Ze=new O(1,1,1);for(let L=0;L<120;L++){let dt=L%5,Mt=(L/5|0)/24,Ct=dt*1.26+Mt*2,Ht=.08+Mt*.32,ft=.45+Mt*(dt<2?1.3:.7)+Math.sin(Mt*9+dt)*.05;re.set(Pt()*1.2-.6,Pt()*6.28,Pt()*.8-.4),Te.setFromEuler(re),Ze.setScalar(.7+Pt()*.7),de.compose(new O(Math.cos(Ct)*Ht,ft,Math.sin(Ct)*Ht),Te,Ze),_e.setMatrixAt(L,de)}ee.add(_e),X(.8,.8,2.25,d+.38,.5);let fe=new Ee;fe.position.set(-3.05,0,d+.9),r.add(fe);let ke=h({color:"#3c3c42",metalness:.7,roughness:.35});f(new yt(new Re(.16,.18,.03,24),ke),0,.015,0,!0,!0,fe),f(new yt(new Re(.014,.014,1.5,10),ke),0,.77,0,!0,!0,fe);let Je=h({color:"#ffffff",roughness:.9,side:en,emissive:new Lt("#ffdcb0"),emissiveIntensity:0});f(new yt(new Re(.17,.25,.3,28,1,!0),Je),0,1.58,0,!1,!1,fe);let Oe=new Un(16758904,0,8,1.3);Oe.position.set(-3,1.5,d+.9),r.add(Oe),X(.7,.7,-3.05,d+.9,.4);let D=new Ee;D.position.set(1.75,0,-.95),D.rotation.y=-.4,r.add(D),f(new yt(new Zs(.36,.11,14,40),h({map:Ni("#8e8e96","#2e2e34"),roughness:.95})),0,.1,0,!0,!0,D).rotation.x=Math.PI/2,f(new yt(new Re(.34,.34,.08,36),h({map:Ni("#f4f4f4","#9a9a9a"),roughness:1})),0,.05,0,!0,!0,D),X(1.1,1.1,1.75,-.95,.45);let RXb=f(new yt(new os(.095,24,16),h({color:zh,roughness:.4})),-.47,.095,-.12);let Le=new Ee;Le.position.set(-.35,2.25,d+.02),r.add(Le),f(new yt(new Re(.26,.26,.05,40),h({color:"#3a3a40",roughness:.4,metalness:.4})),0,0,.02,!0,!1,Le).rotation.x=Math.PI/2,f(new yt(new as(.235,40),h({map:L0(),roughness:.5})),0,0,.046,!1,!1,Le);let ae=(L,dt,Mt)=>{let Ct=new Ee,Ht=new yt(new oe(dt,L,.008),h({color:Mt}));return Ht.position.y=L/2-.02,Ct.add(Ht),Ct.position.z=.055,Le.add(Ct),Ct},le=ae(.12,.018,"#222226"),pt=ae(.18,.012,"#222226"),Se=ae(.2,.005,zh),Dt=new Ee;Dt.position.set(.75,1.62,d+.02),r.add(Dt),f(new yt(new oe(.5,.62,.035),h({color:"#2f2f34",roughness:.5})),0,0,.018,!0,!1,Dt),f(new yt(new Xe(.42,.54),h({map:D0(),roughness:.6})),0,0,.037,!1,!1,Dt);let Nt=new Ee;Nt.position.set(c/2-.3,0,-.9),Nt.rotation.y=-Math.PI/2,r.add(Nt),f(new yt(new jn(1.7,.45,.42,3,.02),ce),0,.27,0,!0,!0,Nt);for(let L of[-.42,.42])f(new yt(new oe(.8,.34,.01),h({color:"#5c3720",roughness:.6})),L,.27,.215,!1,!1,Nt);f(new yt(new oe(1.3,.75,.05),h({color:"#121216",roughness:.25,metalness:.3})),0,1.25,-.15,!0,!1,Nt),f(new yt(new oe(1.24,.69,.01),h({color:"#1b1c22",roughness:.08,metalness:.6})),0,1.25,-.12,!1,!1,Nt);let w=new Ee;w.position.set(-.35,1.45,d+.13),r.add(w),f(new yt(new oe(.9,.035,.24),ce),0,0,0,!0,!0,w);let x=["#E52521","#f2f2f2","#6c6c74","#b81c18","#d9d9de","#3d3d44"],z=-.4;for(let L=0;L<9;L++){let dt=.03+Pt()*.03,Mt=.17+Pt()*.09,Ct=f(new yt(new oe(dt,Mt,.16),h({color:x[L%6],roughness:.8})),z+dt/2,Mt/2+.018,0,!0,!0,w);L===8&&(Ct.rotation.z=-.35),z+=dt+.004}f(new yt(new Re(.06,.05,.1,16),h({color:"#f4f4f4",roughness:.4})),.3,.068,0,!0,!0,w);let nt=new ci(Yt,h({color:"#4a8a3e",roughness:.6}),14);nt.castShadow=!0;for(let L=0;L<14;L++)re.set(Pt()-.5,Pt()*6.28,Pt()-.5),Te.setFromEuler(re),Ze.setScalar(.45+Pt()*.3),de.compose(new O(.3+(Pt()-.5)*.12,.14+Pt()*.1-(L>9?.15:0),(Pt()-.5)*.12+(L>9?.05:0)),Te,Ze),nt.setMatrixAt(L,de);w.add(nt);let Q=new Ee;Q.position.set(.2,u,-.6),r.add(Q);let at=h({color:"#ececec",roughness:.5,metalness:.2});f(new yt(new Re(.015,.015,.35,8),ke),0,-.175,0,!0,!1,Q);let ot=new Ee;ot.position.y=-.38,Q.add(ot),f(new yt(new Re(.13,.1,.1,24),at),0,0,0,!0,!1,ot);for(let L=0;L<3;L++){let dt=new yt(new oe(.62,.012,.13),at);dt.position.set(Math.cos(L*2.094)*.42,0,Math.sin(L*2.094)*.42),dt.rotation.y=-L*2.094,dt.rotation.x=.08,dt.castShadow=!0,ot.add(dt)}let W={uTop:{value:new Lt},uHor:{value:new Lt},uSunCol:{value:new Lt},uCloudCol:{value:new Lt},uSun:{value:new qt(.5,.5)},uSunSize:{value:.03},uCloud:{value:0},uStars:{value:0},uTime:{value:0},uHaze:{value:0},uFlash:{value:0},uMoon:{value:0}},$=new yt(new Xe(40,18),new qe({uniforms:W,vertexShader:kh,fragmentShader:N0,depthWrite:!1}));$.position.set(-2,5,-16),r.add($);let[ht,C]=I0(),J={uMap:{value:ht},uLights:{value:C},uAmb:{value:new Lt},uHorz:{value:new Lt},uHaze:{value:0},uNight:{value:0},uTime:{value:0},uShimmer:{value:0},uFlash:{value:0}},Z=new yt(new Xe(22,11),new qe({uniforms:J,vertexShader:kh,fragmentShader:U0,transparent:!0}));Z.position.set(-1.6,2.4,-11),r.add(Z);let lt=900,st=new Float32Array(lt*3);for(let L=0;L<lt;L++)st[L*3]=-4.2+Pt()*5.6,st[L*3+1]=Pt()*7,st[L*3+2]=-9+Pt()*5.4;let rt=new Be;rt.setAttribute("position",new Ue(new Float32Array(lt*3),3)),rt.setAttribute("seed",new Ue(st,3));let At={uTime:{value:0},uSpeed:{value:7},uSize:{value:26},uAmt:{value:0},uCol:{value:new Lt("#c9d3de")}},Wt=new rs(rt,new qe({uniforms:At,vertexShader:F0,fragmentShader:O0,transparent:!0,depthWrite:!1}));Wt.frustumCulled=!1,r.add(Wt);let it=new Be;it.setAttribute("position",new Ue(new Float32Array(24),3)),it.setAttribute("along",new Ue(new Float32Array([0,0,0,0,1,1,1,1]),1)),it.setIndex([0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7]);let It={uCol:{value:new Lt},uAmt:{value:0},uTime:{value:0}},Vt=new yt(it,new qe({uniforms:It,vertexShader:B0,fragmentShader:z0,transparent:!0,depthWrite:!1,blending:ds,side:en}));Vt.frustumCulled=!1,r.add(Vt);let mt=160,jt=new Float32Array(mt*3);for(let L=0;L<mt;L++)jt[L*3]=p+Pt()*(tt+1.6),jt[L*3+1]=.2+Pt()*2.2,jt[L*3+2]=d+.2+Pt()*2.6;let xe=new Be;xe.setAttribute("position",new Ue(new Float32Array(mt*3),3)),xe.setAttribute("seed",new Ue(jt,3));let hn={uTime:{value:0},uAmt:{value:0},uCol:{value:new Lt("#fff3e6")}},ys=new rs(xe,new qe({uniforms:hn,vertexShader:k0,fragmentShader:G0,transparent:!0,depthWrite:!1,blending:ds}));ys.frustumCulled=!1,r.add(ys);let kn=new Ks(16777215,8947848,.6);r.add(kn);let _r=new er(16777215,.05);r.add(_r);let ei=new ls(16777215,.5);ei.position.set(1.5,2.5,5),r.add(ei);let ve=new ls(16777215,1);ve.castShadow=!0,ve.shadow.mapSize.set(1024,1024),ve.shadow.bias=-4e-4,ve.shadow.normalBias=.025,ve.shadow.radius=4,Object.assign(ve.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:30}),ve.target.position.set(0,0,-.5),r.add(ve,ve.target);let sn=new Un(16777215,0,6,1.5);sn.position.set(Y,V,d+.6),r.add(sn);let xi=new Un(14673663,0,12,1.2);xi.position.set(Y,V,d-1),r.add(xi);let wT=new Lt("#fff"),cT=new Lt("#fff"),RX={k:{},fan:0,wind:0,lamp:0,o:{clock:[Le,0,0,.34],picture:[Dt,0,0,.42],shelf:[w,-.17,.12,.32],plant:[w,.3,.16,.17],sofa:[Rt,0,.62,.95],ball:[RXb,0,0,.24]},v:new O,spots(){let R=i.getBoundingClientRect(),out=[],P2=(x,y,z,rad,k)=>{let q=this.v.set(x,y,z).project(a),X=R.left+(q.x+1)/2*R.width,Y=R.top+(1-q.y)/2*R.height,q2=this.v.set(x+rad,y,z).project(a),X2=R.left+(q2.x+1)/2*R.width;out.push({k,x:X,y:Y,r:Math.max(26,Math.abs(X2-X)),on:X>R.left+20&&X<R.right-20&&Y>R.top+70&&Y<R.bottom-40})};for(let k in this.o){let[g,dx,dy,rad]=this.o[k];P2(g.position.x+dx,(g.userData.by??g.position.y)+dy,g.position.z,rad,k)}P2(S+.02,V+.05,d,.42,"window");P2(.62,2.62,d,.3,"lamp");return out},step(dt){m.color.lerp(wT,Math.min(1,dt*5));M.material.color.copy(m.color).lerp(cT,.55);this.fan=Math.max(0,this.fan-dt*3);this.wind=Math.max(0,this.wind-dt*2.5);for(let k in this.k){let q=this.k[k],g=this.o[k]&&this.o[k][0];q.t+=dt;if(!g){delete this.k[k];continue}g.userData.by??=g.position.y;g.userData.bz??=g.rotation.z;let e=Math.exp(-3.2*q.t)*q.p,s=Math.sin(q.t*15);if(q.t>1.8){g.rotation.z=g.userData.bz;g.scale.setScalar(1);g.position.y=g.userData.by;delete this.k[k];continue}let hang=k==="clock"||k==="picture"||!1;g.rotation.z=g.userData.bz+(hang?s*e*.32:k==="shelf"||k==="plant"?s*e*.06:0);let sq=hang?0:s*e*(k==="ball"?.1:.13);g.scale.set(1+sq*.5,1-sq,1+sq*.5);if(k==="ball"||k==="shelf")g.position.y=g.userData.by+Math.abs(s)*e*(k==="ball"?.6:.07)}if(this.lamp>0){this.lamp-=dt*.7;Ot.intensity+=9*this.lamp;bt.color.setScalar(1)}}},Ss=!1,vi=0,Ae=0,De=0,ni=null,tn=null,yi=null,Ms=!1,Si=!1,xr=!0,vr=performance.now(),bs=vr,$e=0,v=8+Pt()*10,I=new qt,G=0,F=t.onLabel||(()=>{}),k=t.onThunder||(()=>{}),ut=(L,dt,Mt)=>{if(!L)return dt;let Ct={};for(let Ht in dt){let ft=L[Ht],te=dt[Ht];Ct[Ht]=te&&te.isColor?ft.clone().lerp(te,Mt):typeof te=="number"?go(ft,te,Mt):te}return Ct};function St(){return yi?new Date(yi):new Date}function ct(L){tn=Vl(St(),Ms),(L||!ni)&&(ni=tn),F(tn.season.name+" "+tn.part.toLowerCase(),tn)}function xt(L,dt){e.toneMappingExposure=L.exp*1.12,W.uTop.value.copy(L.top),W.uHor.value.copy(L.hor),W.uSunCol.value.copy(L.day>.05?L.sunCol:new Lt("#cdd7ee")).multiplyScalar(L.day>.05?1:.8),W.uCloudCol.value.copy(L.hor).lerp(new Lt(L.day>.3?"#ffffff":"#3a4256"),.5).multiplyScalar(L.cloud>.8?.82:1);let Mt=L.day>.05?L.sunAz:zn(dt/600%1);W.uSun.value.set(.25+Mt*.5,L.day>.05?.25+L.sunEl*.55:.7),W.uSunSize.value=L.day>.05?.028:.022,W.uMoon.value=L.day>.05?0:1,W.uCloud.value=L.cloud,W.uStars.value=L.stars,W.uHaze.value=L.haze,W.uTime.value=dt,W.uFlash.value=$e;let Ct=L.ambSky.clone().multiplyScalar(.35+L.amb*.9);J.uAmb.value.copy(Ct),J.uHorz.value.copy(L.hor),J.uHaze.value=zn(L.haze+L.mist*.3),J.uNight.value=L.city,J.uTime.value=dt,J.uShimmer.value=L.shimmer,J.uFlash.value=$e;let Ht=go(-9,7,L.sunAz),ft=1.5+L.sunEl*7.5;ve.position.set(Ht,ft,-9),ve.color.copy(L.sunCol),ve.intensity=L.sunI*L.day*(1-L.cloud*.55)+$e*3,kn.color.copy(L.ambSky),kn.groundColor.copy(L.ambGr),kn.intensity=L.amb*1.5+$e*.8,ei.color.copy(L.sunCol).lerp(L.ambSky,.5),ei.intensity=.12+L.day*(.75-L.cloud*.3)+L.lamp*.08,sn.color.copy(L.hor),sn.intensity=(.6+L.cloud*.8)*L.day+.05,xi.intensity=$e*25,Oe.intensity=L.lamp*5.5,s.style.opacity=(.35+(1-L.day)*.65).toFixed(3),Je.emissiveIntensity=L.lamp*1.6,Ot.intensity=L.tube*4.2,r.environmentIntensity=.04+L.day*.16+L.tube*.05,bt.color.setScalar(.55+L.tube*.45);let te=new O().subVectors(ve.target.position,ve.position).normalize(),Jt=[[p,E],[S,E],[S,b],[p,b]],ye=it.attributes.position.array,pe=5.5;Jt.forEach(([rn,yn],Xt)=>{ye[Xt*3]=rn,ye[Xt*3+1]=yn,ye[Xt*3+2]=d-.12,ye[(Xt+4)*3]=rn+te.x*pe,ye[(Xt+4)*3+1]=yn+te.y*pe,ye[(Xt+4)*3+2]=d-.12+te.z*pe}),it.attributes.position.needsUpdate=!0;let vn=L.day*(1-L.cloud*.9)*zn(L.sunI/2.5)*.11;It.uCol.value.copy(L.sunCol),It.uAmt.value=vn,It.uTime.value=dt,hn.uAmt.value=zn(vn*6)*.35,hn.uTime.value=dt,At.uAmt.value=L.rain,At.uTime.value=dt,At.uCol.value.copy(L.hor).lerp(new Lt("#ffffff"),.4),Tt.opacity=L.rain*.85,r.fog=L.mist>.05?r.fog||new zs(14540253,0):null,r.fog&&(r.fog.color.copy(L.hor),r.fog.density=L.mist*.035),r.background.copy(L.hor)}function Et(){let L=i.getBoundingClientRect(),dt=Math.max(1,Math.round(L.width)),Mt=Math.max(1,Math.round(L.height));dt===Ae&&Mt===De||(Ae=dt,De=Mt,e.setPixelRatio(Math.min(window.devicePixelRatio||1,Ae>700?1.5:1.75)),e.setSize(Ae,De,!1),n.style.width=Ae+"px",n.style.height=De+"px",a.aspect=Ae/De,a.updateProjectionMatrix())}function Bt(L){if(!xr)return;if(requestAnimationFrame(Bt),Si||document.hidden){bs=L;return}Et();let dt=L-bs,Mt=Math.min(.05,dt/1e3);bs=L;let Ct=(L-vr)/1e3;Ct>1.5&&!Ss&&(vi=dt>45?vi+1:Math.max(0,vi-1),vi>40&&(Ss=!0,e.setPixelRatio(1),e.shadowMap.type=0,ve.shadow.mapSize.set(512,512),ve.shadow.map&&(ve.shadow.map.dispose(),ve.shadow.map=null),Ae=0)),tn&&(ni=ut(ni,tn,Math.min(1,Mt*1.5)));let Ht=ni;Ht.rain>.5&&(v-=Mt,v<=0&&($e=1,v=9+Pt()*16,setTimeout(()=>k(),400+Pt()*1400))),$e=Math.max(0,$e-Mt*($e>.6?2.5:5)),$e>0&&$e<.5&&Pt()<.03&&($e=.8),xt(Ht,Ct);let ft=Math.min(Ae/400,De/430),te=(Ae-400*ft)/2+200*ft,Jt=De-430*ft+408*ft;G+=Mt;let ye=Math.sin(G*.11)*.05+I.x*.06,pe=.26+Math.sin(G*.07)*.012-I.y*.02,vn=2.35*Math.max(1,.85*(430*ft)/De*(De/Math.max(Ae,De)<.7,1));a.fov=Ae/De<.75?62:52,a.position.set(Math.sin(ye)*vn*Math.cos(pe),Math.sin(pe)*vn,Math.cos(ye)*vn*Math.cos(pe)),a.lookAt(0,0,0),a.setViewOffset(Ae,De,Ae/2-te,De/2-Jt,Ae,De);let rn=300*ft*o,Xt=De/(2*Math.tan(Ml.degToRad(a.fov/2)))*.68/rn;a.position.setLength(Xt),a.lookAt(0,0,0),a.updateProjectionMatrix(),ot.rotation.y+=Mt*(Ht.fan*2.2+RX.fan*3);let be=(Ht.rain?1:Ht.fan>0?.45:.15)+RX.wind;RX.step(Mt);for(let Mi of gt){let xo=Mi.geometry.attributes.position.array,Hl=Mi.userData.base;for(let Fi=0;Fi<xo.length;Fi+=3){let vo=Hl[Fi],yo=Hl[Fi+1],Wl=.5-yo/(b+.2)+.5;xo[Fi+2]=Math.sin(vo*32)*.035+Math.sin(Ct*1.3+vo*4+yo*2)*.03*be*Wl,xo[Fi]=vo+Math.sin(Ct*.9+yo*3)*.015*be*Wl}Mi.geometry.attributes.position.needsUpdate=!0,Mi.geometry.computeVertexNormals()}let Ke=St(),he=Ke.getHours()%12,Me=Ke.getMinutes(),un=Ke.getSeconds()+(yi?0:Date.now()%1e3/1e3);le.rotation.z=-((he+Me/60)/12)*Math.PI*2,pt.rotation.z=-((Me+un/60)/60)*Math.PI*2,Se.rotation.z=-(un/60)*Math.PI*2,e.render(r,a)}let $t=L=>{let dt=i.getBoundingClientRect();I.set(zn((L.clientX-dt.left)/dt.width*2-1,-1,1),zn((L.clientY-dt.top)/dt.height*2-1,-1,1))};matchMedia("(pointer:fine)").matches&&i.addEventListener("pointermove",$t),n.addEventListener("webglcontextlost",L=>{L.preventDefault(),Si=!0}),n.addEventListener("webglcontextrestored",()=>{Si=!1}),ct(!0);let wt=setInterval(()=>{yi||ct(!1)},6e4);return requestAnimationFrame(Bt),{canvas:n,tint(L){wT.set(L)},hit(x,y){let g=null,b=1e9;for(let s of RX.spots()){let d=Math.hypot(x-s.x,y-s.y);if(d<s.r&&d/s.r<b){b=d/s.r;g=s.k}}return g},spots(){return RX.spots()},kick(k,p){RX.k[k]={t:0,p:p||1};k==="window"&&(RX.wind=p?0:2.2);k==="lamp"&&(RX.lamp=1)},setSleep(L){Ms=!!L,ct(!1)},setPaused(L){Si=!!L},setTime(L){yi=L?+L:null,ct(!0)},info(){return tn},_dbg:()=>({scene:r,hemi:kn,bounce:ei,tubeLight:Ot,lampLight:Oe,renderer:e,sun:ve,windowFill:sn,fill:_r}),destroy(){xr=!1,clearInterval(wt),e.dispose(),n.remove(),s.remove()}}}window.PetixaRoom={create:Vh,look:Vl};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

/* ============ BREEDS_DATA: add a new animal by adding one entry here ============
   kind: dog | cat | bigcat   mode (Night Watch): bark | stealth | roar
   unlock: 'starter' or the quest number whose completion unlocks it
   art: colours and shape options read by petSVG() */
const BREEDS_DATA = [
 {id:'sheru',name:'Sheru',breed:'Indian Pariah (Indie) dog',kind:'dog',mode:'bark',unlock:'starter',pitch:1.35,vo:470,trait:'Loyal, alert and street-smart',food:'dog',
  art:{coat:'#c98b55',shade:'#b0713f',light:'#f2dcbf',ear:'#a5663a',earIn:'#e6bf98',line:'#8f5a33',nose:'#2a2220',eye:'#2a2220',pad:'#4a3428',dirt:'#4e3a2c',
   ears:'semi',neck:'bandana',tail:'curl',marks:['indie'],w:100,top:236,hy:150,hrx:92,hry:80,aw:34,cy:228,cw:66}},
 {id:'billu',name:'Billu',breed:'Desi billi (calico-tabby cat)',kind:'cat',mode:'stealth',unlock:'starter',pitch:1.55,vo:640,trait:'Sassy, curious and quick',food:'cat',
  art:{coat:'#f7eee2',shade:'#eadccb',light:'#fffaf4',ear:'#c2683d',ear2:'#3b3a3f',earIn:'#f1cbbb',line:'#cbb59d',nose:'#c86f5c',eye:'#26262a',iris:'#7d9a82',pad:'#c98478',dirt:'#7c6655',patch:'#c2683d',patch2:'#3b3a3f',
   ears:'cat',neck:'collar',tail:'swish',marks:['calico','tabbyhead'],w:86,top:252,hy:168,hrx:86,hry:72,aw:28,cy:238,cw:56}},
 {id:'laddoo',name:'Laddoo',breed:'Indian Spitz',kind:'dog',mode:'bark',unlock:20,pitch:1.5,vo:760,trait:'Cheerful, bouncy and loud',food:'dog',
  art:{coat:'#ffffff',shade:'#eef0f3',light:'#ffffff',ear:'#ffffff',earIn:'#ecdfe2',line:'#cfd2d9',nose:'#232326',eye:'#232326',pad:'#4a4a50',dirt:'#8a8079',
   ears:'point',neck:'collar',tail:'plume',fluffy:1,w:100,top:240,hy:150,hrx:84,hry:76,aw:34,cy:234,cw:62}},
 {id:'veer',name:'Veer',breed:'Mudhol hound',kind:'dog',mode:'bark',unlock:30,pitch:1.18,vo:330,trait:'Proud, fast and protective',food:'dog',
  art:{coat:'#ab9c8d',shade:'#8f8072',light:'#f3efea',ear:'#7c6e62',earIn:'#c8bbad',line:'#75685c',nose:'#2a2422',eye:'#2a2422',pad:'#3a302a',dirt:'#4f4237',
   ears:'drop',neck:'collar',tail:'thin',marks:['blaze'],hound:1,w:74,top:214,hy:112,hrx:60,hry:60,aw:24,cy:194,cw:32}},
 {id:'kiki',name:'Kiki',breed:'Golden Retriever',kind:'dog',mode:'bark',unlock:40,pitch:1.28,vo:420,trait:'Gentle, friendly and loves water',food:'dog',
  art:{coat:'#cf9a64',shade:'#b9814c',light:'#ecc9a0',ear:'#b77a45',earIn:'#d9a978',line:'#98653a',nose:'#3a2a24',eye:'#2a2220',pad:'#4a3428',dirt:'#5a4432',
   ears:'feather',neck:'collar',tail:'feather',marks:['chestfluff'],w:104,top:238,hy:152,hrx:88,hry:80,aw:34,cy:230,cw:66}},
 {id:'barf',name:'Barf',breed:'Siberian Husky',kind:'dog',mode:'bark',unlock:50,pitch:1.22,vo:520,trait:'Dramatic, chatty and loves cool floors',food:'dog',
  art:{coat:'#7d838e',shade:'#676c76',light:'#ffffff',ear:'#5f646d',earIn:'#e9dede',line:'#565b64',nose:'#26262a',eye:'#1d2733',iris:'#5aa7e6',pad:'#3a3a40',dirt:'#5a5048',
   ears:'point',neck:'collar',tail:'sickle',marks:['mask'],w:98,top:236,hy:148,hrx:86,hry:76,aw:32,cy:226,cw:62}},
 {id:'chiku',name:'Chiku',breed:'Bengal cat',kind:'cat',mode:'stealth',unlock:60,pitch:1.48,vo:600,trait:'Wild-looking, agile and nosy',food:'cat',
  art:{coat:'#d39a5f',shade:'#bd824a',light:'#f4e2cc',ear:'#c0864e',earIn:'#ecc3ae',line:'#99683b',nose:'#b9675a',eye:'#1d1d20',iris:'#6f9a6a',pad:'#9a5a4a',dirt:'#5a4535',spot:'#4a2f1d',
   ears:'cat',neck:'collar',tail:'bengal',marks:['rosette','tabbyhead'],w:84,top:252,hy:166,hrx:84,hry:72,aw:28,cy:238,cw:54}},
 {id:'raja',name:'Raja',breed:'Rajapalayam hound',kind:'dog',mode:'bark',unlock:70,pitch:1.15,vo:360,trait:'Noble, calm and brave',food:'dog',
  art:{coat:'#fbfaf7',shade:'#e9e6e0',light:'#ffffff',ear:'#efe9e2',earIn:'#f0d4d2',line:'#cbc5bc',nose:'#d58a86',eye:'#3a2a26',pad:'#d6a4a0',dirt:'#8a7a6a',
   ears:'drop',neck:'collar',tail:'thin',hound:1,w:74,top:214,hy:112,hrx:60,hry:60,aw:24,cy:194,cw:32}},
 {id:'bruno',name:'Bruno',breed:'German Shepherd',kind:'dog',mode:'bark',unlock:80,pitch:1.1,vo:300,trait:'Smart, steady and fearless',food:'dog',
  art:{coat:'#b97c43',shade:'#a06934',light:'#d9a774',ear:'#2c2620',earIn:'#6a5446',line:'#7a5230',nose:'#1d1a18',eye:'#2a2220',pad:'#2a2220',dirt:'#4a3828',dark:'#2c2620',
   ears:'gsd',neck:'collar',tail:'saber',marks:['saddle'],w:100,top:232,hy:140,hrx:80,hry:76,aw:32,cy:222,cw:58}},
 {id:'bagheera',name:'Bagheera',breed:'Indian leopard',kind:'bigcat',mode:'stealth',unlock:90,pitch:.95,vo:260,trait:'Silent, patient and wild',food:'wild',
  art:{coat:'#d6a266',shade:'#c08c52',light:'#f6ead8',ear:'#c99358',earIn:'#f1dcc5',line:'#9a6c3c',nose:'#c98a7a',eye:'#1a1a1c',iris:'#9db08a',pad:'#5a3a2a',dirt:'#5a4535',spot:'#2e241c',
   ears:'round',neck:'badge',tail:'long',marks:['rosette'],big:1,w:110,top:246,hy:158,hrx:90,hry:76,aw:34,cy:236,cw:62}},
 {id:'simha',name:'Simha',breed:'Asiatic lion',kind:'bigcat',mode:'roar',unlock:100,pitch:.82,vo:190,trait:'Mighty, kind and wise',food:'wild',
  art:{coat:'#c99560',shade:'#b07e4c',light:'#efdcc0',ear:'#b4814f',earIn:'#e6c7a5',line:'#8c6238',nose:'#a8665a',eye:'#1a1a1c',iris:'#a07448',pad:'#5a3a2a',dirt:'#5a4535',mane:'#8a5634',mane2:'#6e4126',
   ears:'round',neck:'badge',tail:'tuft',marks:['lionface'],hasMane:1,big:1,w:114,top:246,hy:156,hrx:84,hry:76,aw:36,cy:240,cw:64}}
];

/* ---------- STORY_CHAPTERS: chapters 1 to 5 (quests 1 to 50) ----------
 Quest fields: id, t title, e engine, h story hook, tk takeaway, d difficulty 1-5, c engine config.
 detective c: {clues:[[icon,x%,y%,text]x3], q, o:[3 options], a:answer index, w:hint}
 patrol    c: {who:intruder, goal:what they want, wake:who to wake}
 aasra     c: {n:name, a:'pup'|'kitten', col:coat, tr:trait, steps?:[3 labels], f:[[family,'tag|tag',1 or why-not]x3]}
 run       c: {ob:[obstacles], g:collectible, len:seconds}
 calm      c: {ev:event, acts:[curtain,music,scarf,treat labels]}
 choice    c: {st:[{q, o:[[text,result,ok]x3]}x2]}  */
const STORY_CHAPTERS=[
{n:1,title:"Shanti Niwas Shadow",s:"society",unlock:null,intro:"Strange things keep happening at Shanti Niwas Housing Society after dark.",quests:[
{id:1,t:"The Missing Milk Packets",e:"detective",d:1,
 h:"Every morning at 5, the milk packets outside B-Wing doors vanish before anyone wakes up.",
 tk:"Plastic milk packets hurt birds and animals that peck or chew them. A covered milk box at the door keeps everyone safe.",
 c:{clues:[["packet",22,70,"A packet torn open by a sharp beak, not teeth."],["feather",62,38,"A glossy black feather on the shoe rack."],["wetmark",78,74,"Milk drips lead up to the neem tree, not down the stairs."]],
  q:"Who has been taking the milk?",o:["The newspaper delivery boy","A clever crow family","Mrs. Kapoor's cat"],a:1,w:"Beak marks and a black feather point up into the trees."}},
{id:2,t:"Midnight Scooter Thief",e:"patrol",d:1,
 h:"Someone is quietly wheeling Sharma ji's scooter towards the back gate while the watchman dozes.",
 tk:"A fed, vaccinated community dog is a society's best night guard. Thank them with fresh water.",
 c:{who:"scooter thief",goal:"Sharma ji's scooter",wake:"watchman"}},
{id:3,t:"Puppy in the Parking Lot",e:"aasra",d:1,
 h:"A tiny muddy pup is shivering under a parked car in the basement.",
 tk:"Always check under your car and knock on the bonnet before starting it. Pups and kittens nap there.",
 c:{n:"Chintu",a:"pup",col:"tan",tr:"Playful and loves chasing balls",f:[["The Iyer family","Ground floor with a garden|Kids who play outside",1],["Ms. D'Souza","Tiny studio flat|Away 12 hours a day","A playful pup left alone 12 hours a day gets lonely and chews everything."],["Boys' hostel","No pets allowed|Shared rooms","The hostel doesn't allow pets, so Chintu would lose his home again."]]}},
{id:4,t:"The Morning Water Run",e:"run",d:1,
 h:"It's already hot at 7 am. Fill the water bowls along the society lane before the sun climbs.",
 tk:"Fresh water bowls at the gate save community animals on hot days. Change the water every morning.",
 c:{ob:["scooter","puddle","bucket"],g:"water bowls",len:26}},
{id:5,t:"Cracker Rehearsal Night",e:"calm",d:1,
 h:"The kids of C-Wing are testing crackers in the compound a week before Diwali.",
 tk:"Dogs and cats hear firecrackers far louder than we do. A quiet room and a calm voice help a lot.",
 c:{ev:"crackers",acts:["Shut the curtains","Play soft music","Wrap the red scarf","Give a treat"]}},
{id:6,t:"The Society Meeting",e:"choice",d:1,
 h:"At the monthly meeting, the secretary says the gate dogs must be 'taken away'.",
 tk:"Under India's ABC Rules 2023, community dogs are sterilised, vaccinated and returned to the same area, never relocated.",
 c:{st:[{q:"The secretary wants the gate dogs gone. What do you suggest?",o:[["Call a van to drop them far away","Moved dogs get lost and frightened, and new dogs take their place. It isn't allowed either.",0],["Ask the city's ABC team to sterilise and vaccinate them, then bring them back","The dogs stay healthy, calm and have no new litters every season. Everyone wins.",1],["Stop feeding them so they leave","Hungry dogs get more anxious, not less. The trouble grows.",0]]},
  {q:"Some residents agree to a feeding spot. Where should it be?",o:[["Right at the lift lobby","Food near the lift causes crowding and complaints.",0],["Anywhere, whenever someone feels like it","Random feeding spreads mess and makes dogs crowd the gate.",0],["A quiet corner away from the play area, cleaned after every meal","Fixed times and a clean spot keep dogs and people happy.",1]]}]}},
{id:7,t:"Who Rang the Lift Alarm?",e:"detective",d:2,
 h:"The lift alarm rings at odd hours, but the lift is always empty when the guard arrives.",
 tk:"Keep a name tag with your phone number on your pet's collar so anyone can bring them home.",
 c:{clues:[["paw",50,62,"Tiny paw prints on the lowest button panel."],["ball",24,78,"A chewed rubber ball stuck in the lift door."],["tag",74,46,"A collar tag that reads 'BUNTY, Flat 4'... the rest is scratched."]],
  q:"Who is ringing the lift alarm?",o:["A prankster from A-Wing","Bunty, a puppy who keeps slipping out of Flat 4","A faulty wire"],a:1,w:"Paw prints sit low on the panel, and the tag has a name."}},
{id:8,t:"The Sari Snatcher",e:"patrol",d:2,
 h:"Silk saris drying on the terrace lines keep disappearing on moonless nights.",
 tk:"A neighbourhood that looks out for its animals looks out for each other too.",
 c:{who:"sari snatcher",goal:"the drying saris",wake:"neighbours"}},
{id:9,t:"Kitten in the Shoe Rack",e:"aasra",d:2,
 h:"A soft mewing is coming from the shoe rack outside D-12. A tiny kitten has crawled in.",
 tk:"Adult cats can't digest cow's milk. Give kittens kitten food and fresh water instead.",
 c:{n:"Mishri",a:"kitten",col:"calico",tr:"Shy and loves warm laps",f:[["Saroj Nani","Retired|Home all day, quiet flat",1],["The Guptas","Brand-new baby|Very busy right now","A shy kitten needs slow, patient attention the Guptas can't give just yet."],["The band flat","Drum practice every evening","Loud drums every night would terrify a shy kitten."]]}},
{id:10,t:"Unmask the Shanti Niwas Shadow",e:"detective",d:2,
 h:"The milk, the scooter, the saris: one shadowy figure has been seen near every scene.",
 tk:"When dogs bark at strangers at night, they're doing their job. A kind pat and water say thank you.",
 c:{clues:[["tyre",20,72,"Thin cycle-tyre tracks lead from the back gate."],["ticket",56,50,"A courier slip with no real address on it."],["cloth",80,66,"A torn courier jacket sleeve caught on the wall."]],
  q:"Who is the Shanti Niwas Shadow?",o:["The friendly milkman","A fake courier rider who scouts flats by day","The society secretary"],a:1,w:"The slip, the jacket and the cycle tracks belong together."}}
]},
{n:2,title:"Secrets of Aasra Ghar",s:"shelter",unlock:"laddoo",intro:"The monsoon has arrived, and Aasra Ghar animal shelter needs every paw it can get.",quests:[
{id:11,t:"Monsoon Rescue: Moti",e:"aasra",d:2,
 h:"After a cloudburst, a pup is found clinging to a step beside a flooded drain.",
 tk:"In heavy rain, keep an eye on drains and basements. Small animals shelter there and can get trapped.",
 c:{n:"Moti",a:"pup",col:"white",tr:"Brave but scared of water now",steps:["Wipe off the drain mud","Warm meal","Vet check"],f:[["The Banerjees","Dry ground-floor flat|Lots of patience",1],["Riverside shack","Floods every monsoon","Moti is scared of water, and this home floods each year."],["Uncle Bhalla","Wants a guard dog to chain outside","Chaining a scared pup outside all day isn't a loving home."]]}},
{id:12,t:"The Shrinking Kibble Sacks",e:"detective",d:2,
 h:"Aasra Ghar's storeroom kibble keeps going missing, and some sacks smell musty.",
 tk:"Store pet food in sealed bins. Damp or rat-spoiled food can make animals very sick.",
 c:{clues:[["crumbs",30,76,"A trail of kibble crumbs leads to the wall."],["wetmark",64,30,"A damp patch where the roof drips onto the sacks."],["hole",80,74,"A gnawed hole behind the sacks, about rat-sized."]],
  q:"What is happening to the kibble?",o:["A volunteer is taking it home","Rats get in through a hole, and the leaking roof spoils the rest","The dogs open the door at night"],a:1,w:"Look at the hole and the damp patch together."}},
{id:13,t:"The Umbrella Dash",e:"run",d:2,
 h:"The shelter van broke down. Carry the meal bowls through the flooded lane before the dogs get hungry.",
 tk:"Feeding animals at the same time every day keeps them calm and healthy, even in the rains.",
 c:{ob:["auto","puddle","cart"],g:"meal bowls",len:28}},
{id:14,t:"Vet Camp Day",e:"choice",d:2,
 h:"Aasra Ghar is hosting a free vaccination camp, and you're on volunteer duty.",
 tk:"Free rabies vaccination camps protect street animals and the people who live alongside them.",
 c:{st:[{q:"Three patients are waiting. Who should see the vet first?",o:[["The sleepy, healthy cat who came first","First come is fair, but a hurt animal can't wait.",0],["The dog limping and bleeding from a paw","Right! Injuries go first. The others can wait a few minutes.",1],["The pup with sticky eyes","Sticky eyes need care, but bleeding is more urgent.",0]]},
  {q:"After the shots, a boy wants to hug every dog. What do you say?",o:[["Sure, hug them all!","Some dogs feel trapped when hugged and may snap.",0],["Let the dog sniff your hand first and pat its shoulder gently","Perfect. Calm, gentle greetings keep kids and dogs safe.",1],["Never touch any dog, ever","Being careful is good, but gentle, friendly dogs love kind pats.",0]]}]}},
{id:15,t:"Thunder Over the Kennels",e:"calm",d:2,
 h:"A huge monsoon storm rolls over Aasra Ghar, and the youngest pup is shaking in her kennel.",
 tk:"During storms, a covered den, a familiar blanket and your calm presence help a frightened pet feel safe.",
 c:{ev:"storm",acts:["Close the shutters","Play soft music","Wrap the red blanket","Give a chew treat"]}},
{id:16,t:"The Donation Box Rattler",e:"patrol",d:2,
 h:"Someone is creeping up to steal the shelter's donation box from the front desk.",
 tk:"Shelters run on donations and volunteers. Even an hour of your time helps.",
 c:{who:"donation box thief",goal:"the donation box",wake:"shelter staff"}},
{id:17,t:"Three-Legged Tara",e:"aasra",d:3,
 h:"Tara lost a leg in an accident but wags harder than any dog in the shelter.",
 tk:"Three-legged dogs live full, happy lives. They just need fewer stairs and a healthy weight.",
 c:{n:"Tara",a:"pup",col:"black",tr:"Cheerful and gentle, but stairs are hard",f:[["Fourth-floor flat","No lift|Steep stairs","Climbing four floors every day would hurt Tara's three legs."],["The Menon family","Ground floor|Short daily walks",1],["Marathon runner","Wants a dog for 10 km runs","Long runs would strain Tara's legs."]]}},
{id:18,t:"Whose Collar Is This?",e:"detective",d:3,
 h:"A friendly lost dog arrives at the shelter wearing a muddy collar.",
 tk:"A collar tag and a microchip are the fastest way to get a lost pet back home.",
 c:{clues:[["tag",30,40,"The tag says 'Ginger' and a phone number with two digits rubbed off."],["note",70,70,"A 'LOST DOG' poster from the bakery board, same name."],["chain",50,78,"The collar's red bell matches the poster photo."]],
  q:"How do you get Ginger home?",o:["Keep her at the shelter forever","Call the number on the poster, which has the full phone number","Let her out to find her own way"],a:1,w:"The poster fills in the missing digits."}},
{id:19,t:"The Fake Breeder Ad",e:"choice",d:3,
 h:"A friend shows you an online ad selling 'pure foreign breed' pups for very cheap.",
 tk:"Adopt, don't shop. Indie dogs are healthy, clever and perfectly suited to Indian weather.",
 c:{st:[{q:"The ad shows pups taken from their mother at 3 weeks. What do you think?",o:[["Great deal, buy two!","Pups that young are often sick and miss their mother's care.",0],["That's a red flag. Pups should stay with their mother for at least 8 weeks","Right. Very young pups for cheap often come from cruel puppy mills.",1],["Doesn't matter, a pup is a pup","How a pup is bred affects its health for life.",0]]},
  {q:"Your friend still wants a dog. What do you suggest?",o:[["Visit Aasra Ghar and meet the dogs waiting for a home","Yes! Adopted Indies make loyal, healthy family dogs.",1],["Buy the most expensive breed instead","Price doesn't make a pet happier or healthier.",0],["Get a husky for a hot flat","Thick-coated breeds suffer in Indian heat without lots of care.",0]]}]}},
{id:20,t:"Adoption Day: Golu Goes Home",e:"aasra",d:3,
 h:"It's Aasra Ghar's big adoption day, and shy old Golu has been waiting three years.",
 tk:"Senior dogs are calm, house-trained and full of love. They make wonderful first pets.",
 c:{n:"Golu",a:"pup",col:"brown",tr:"Calm senior who loves naps and short walks",f:[["Retired teacher Mrs. Pillai","Quiet home|Loves gentle walks",1],["Young puppy-lover","Wants a dog to play fetch for hours","Golu is a sleepy senior. Hours of fetch would wear him out."],["Big joint family","Ten cousins, always noisy","A shy senior might feel lost in a very loud home."]]}}
]},
{n:3,title:"The Gully Gang Case",s:"gully",unlock:"veer",intro:"In the narrow lanes of Purani Gali, a gang is fooling people and frightening the dogs.",quests:[
{id:21,t:"The Fake Dog-Catchers",e:"detective",d:3,
 h:"A van has been taking gully dogs, and the men say they're from the city. Are they?",
 tk:"Real ABC teams carry ID, keep records and return every dog to the same street. Report anyone who doesn't.",
 c:{clues:[["note",24,44,"Their 'official' letter has no stamp and no office address."],["rope",60,74,"A rough rope noose instead of a proper net."],["tyre",82,70,"The van number plate is freshly painted over."]],
  q:"What gives the fake catchers away?",o:["They came at lunchtime","No ID, no records, and rough ropes instead of nets","Their van was too clean"],a:1,w:"Real teams carry papers and use gentle nets."}},
{id:22,t:"Chain-Snatcher at Dawn",e:"patrol",d:3,
 h:"A chain-snatcher on a bike is waiting for the early-morning walkers.",
 tk:"Walking with a community dog in the morning keeps walkers safe and the dog happy.",
 c:{who:"chain-snatcher",goal:"Kamla Aunty's chain",wake:"morning walkers"}},
{id:23,t:"Morning Walk Escort",e:"run",d:3,
 h:"Lead the morning walkers' group through the busy gully before the rush begins.",
 tk:"Slow down for animals in narrow lanes. A gentle honk and patience save lives.",
 c:{ob:["auto","cow","cycle"],g:"water bowls",len:30}},
{id:24,t:"Kalu the Black Kitten",e:"aasra",d:3,
 h:"Nobody wants to touch Kalu, a little black kitten, because 'black cats are bad luck'.",
 tk:"Black cats are just as lucky and loving as any other. Superstition leaves them waiting longest for homes.",
 c:{n:"Kalu",a:"kitten",col:"black",tr:"Curious and cuddly",f:[["Aunty Lata","Says black cats bring bad luck","She already believes Kalu is unlucky. He deserves a home that loves him."],["The Khan family","Cat-proofed windows|Loves cuddly cats",1],["Busy shopkeeper","Wants a cat to stay in the shop at night alone","A tiny kitten alone in a shop all night isn't safe."]]}},
{id:25,t:"The Baaraat Boom",e:"calm",d:3,
 h:"A wedding baaraat is dancing down the gully with a loud band and crackers.",
 tk:"Loud noise can make pets panic and run. Keep doors shut and pets indoors during processions.",
 c:{ev:"band",acts:["Pull the shutter down","Play calm music","Wrap the red scarf","Give a treat"]}},
{id:26,t:"The Stone Throwers",e:"choice",d:3,
 h:"Some boys are throwing stones at Raju, the gully's oldest dog.",
 tk:"Most dog bites happen when dogs are scared or hurt. Kindness keeps both kids and dogs safe.",
 c:{st:[{q:"What do you do first?",o:[["Throw stones back at the boys","That makes everyone angrier and Raju is still in danger.",0],["Calmly ask them to stop, and stand between them and Raju","Right. Stay calm and protect Raju without a fight.",1],["Walk away, it's not your business","Raju could get badly hurt. Speaking up matters.",0]]},
  {q:"The boys say Raju 'looked angry'. How do you explain?",o:[["Dogs growl when they're scared. If we're gentle, Raju is gentle","Yes! Understanding why dogs act scared helps kids stay safe.",1],["All dogs are dangerous","That isn't true, and it makes kids hurt friendly dogs.",0],["Dogs can't feel anything","Dogs feel fear and pain just like we do.",0]]}]}},
{id:27,t:"The Vanishing Chappals",e:"detective",d:3,
 h:"Chappals keep vanishing from the temple steps every evening.",
 tk:"Teething pups chew everything. Give them safe chew toys instead of scolding them.",
 c:{clues:[["cloth",22,70,"A chappal strap with tiny tooth marks."],["paw",54,78,"Small muddy paw prints near the steps."],["crumbs",80,44,"A hidden pile of chappals under the peepal tree."]],
  q:"Who is taking the chappals?",o:["A chappal thief gang","A teething puppy hiding them as toys","The temple monkeys"],a:1,w:"Tiny teeth and tiny paws."}},
{id:28,t:"Shutter Breaker of Sabzi Gali",e:"patrol",d:3,
 h:"Late at night, someone is prying open the kirana shop's shutter.",
 tk:"Shopkeepers who share leftovers and water with gully dogs gain loyal night watchers.",
 c:{who:"shutter breaker",goal:"the kirana cash box",wake:"shopkeepers"}},
{id:29,t:"Holi Colour Dodge",e:"run",d:3,
 h:"It's Holi! Race through the gully and keep the dogs safe from colour balloons.",
 tk:"Holi colours can burn animals' eyes and skin. Never put colour on pets or street dogs.",
 c:{ob:["balloon","puddle","cart"],g:"water bowls",len:30}},
{id:30,t:"Boss of the Gully Gang",e:"detective",d:4,
 h:"The fake catchers, the chain-snatcher, the shutter breaker: someone is giving the orders.",
 tk:"Report cruelty or fake rescues to your local animal welfare board or the police. You can make a difference.",
 c:{clues:[["phone",26,52,"A phone left behind with messages to 'Boss Pinky'."],["ticket",58,72,"A scrap-shop receipt for 'rope, paint, bike lock'."],["chain",80,40,"Kamla Aunty's chain, hidden at the scrap shop."]],
  q:"Who is the gang boss?",o:["The tea seller","Pinky, the scrap-shop owner","The temple priest"],a:1,w:"Every clue leads to the scrap shop."}}
]},
{n:4,title:"Lights & Quiet Nights",s:"festival",unlock:"kiki",intro:"Festival season is here: diyas, kites, sweets and a lot of noise.",quests:[
{id:31,t:"Diwali Night Watch",e:"calm",d:3,
 h:"It's Diwali night and the whole colony is bursting crackers until midnight.",
 tk:"Keep pets indoors with windows shut on Diwali. Celebrate with lights instead of loud crackers.",
 c:{ev:"crackers",acts:["Shut the windows","Play soft bhajans","Wrap the red scarf","Give a treat"]}},
{id:32,t:"The Lost Collar Tag",e:"detective",d:3,
 h:"A shiny tag was found near the mela gate after the fireworks. Some pet ran away scared.",
 tk:"Most pets go missing on festival nights. Make sure your pet's tag and microchip details are up to date.",
 c:{clues:[["tag",30,60,"The tag says 'PIXIE' and 'Sector 9'."],["paw",56,74,"Small paw prints heading towards Sector 9."],["note",80,40,"A Sector 9 notice board: 'Pixie missing, small white dog'."]],
  q:"Where should Pixie's tag go?",o:["Keep it as a souvenir","To Pixie's family in Sector 9 so they know where to search","Throw it away"],a:1,w:"The paw prints and the notice point the same way."}},
{id:33,t:"Tangled in Manja",e:"choice",d:3,
 h:"On the rooftop after a kite festival, a pigeon is tangled in sharp kite string.",
 tk:"Glass-coated manja cuts birds, animals and people. Use plain cotton thread for kites.",
 c:{st:[{q:"The pigeon is flapping in the string. What do you do?",o:[["Pull the string hard to free it","Pulling tightens the glass string and cuts the bird.",0],["Gently cover it with a cloth to calm it, then snip the string with scissors","Right. Calm first, then careful snipping.",1],["Leave it, it'll fly free","Tangled birds rarely free themselves.",0]]},
  {q:"The pigeon has a small cut. What next?",o:[["Call a bird rescue group or take it to a vet","Yes. Experts can treat the wound properly.",1],["Give it bread and water and let it go","It needs its wound checked first.",0],["Keep it in a closed box for a week","A box without care can stress the bird more.",0]]}]}},
{id:34,t:"Lantern Lane Dash",e:"run",d:3,
 h:"The lane is full of diyas and lanterns. Rush water to the dogs before the crowds come.",
 tk:"Keep diyas and candles out of reach of curious tails and paws during festivals.",
 c:{ob:["diya","auto","cart"],g:"water bowls",len:30}},
{id:35,t:"The Sweet-Box Burglar",e:"patrol",d:3,
 h:"During the puja, someone is sneaking off with boxes of festival sweets.",
 tk:"Chocolate, raisins and grapes are toxic to dogs. Keep festival sweets away from pets.",
 c:{who:"sweet-box burglar",goal:"the mithai boxes",wake:"family"}},
{id:36,t:"The Pandal Pup",e:"aasra",d:3,
 h:"When the Ganpati pandal packs up, a little pup is found sleeping under the stage.",
 tk:"After festivals, check pandals and stages for animals that sheltered there from the noise.",
 c:{n:"Modak",a:"pup",col:"spotted",tr:"Loves people and music",f:[["The Joshi family","Kids who love music|Home most days",1],["Night-shift guard","Gone every night, sleeps all day","Modak loves people and would be lonely every night."],["Pandal committee","Wants him only for the 10 days","A pet is for life, not just for a festival."]]}},
{id:37,t:"The Midnight Howler",e:"detective",d:4,
 h:"Every night at 11, a dog in the lane howls and wakes everyone up.",
 tk:"Dogs often howl back at sirens and high sounds. It's how they talk, not a bad sign.",
 c:{clues:[["bell",24,40,"The howling starts at exactly 11 every night."],["note",58,64,"The hospital ambulance leaves at 11 for its night round."],["paw",80,74,"The dog is calm and healthy during the day."]],
  q:"Why does the dog howl?",o:["It's a ghost","It's answering the ambulance siren","It's hungry every night"],a:1,w:"Match the time with the siren."}},
{id:38,t:"Lake Fireworks Finale",e:"calm",d:4,
 h:"The big lake fireworks show is tonight, right next to the Petixa squad's street.",
 tk:"Start calming a nervous pet before the noise begins, with a cosy hiding spot and soft sounds.",
 c:{ev:"fireworks",acts:["Close the curtains","Play calm music","Wrap the red scarf","Give a chew"]}},
{id:39,t:"The Kite Fight",e:"choice",d:4,
 h:"Your friend Bunty wants to buy glass manja to win the big kite fight.",
 tk:"Glass and nylon manja injures thousands of birds every year. Plain cotton thread is kinder.",
 c:{st:[{q:"Bunty says glass manja wins every fight. What do you say?",o:[["Buy the sharpest one","Sharp string hurts birds and even people on bikes.",0],["Use cotton thread and fly from an open ground, not near trees","Yes! Fun kites without hurting birds.",1],["Fly from the highest wires","Electric wires are dangerous for you and birds.",0]]},
  {q:"After the fight, broken strings hang from trees. What now?",o:[["Leave them, the wind will take them","Loose string keeps trapping birds for months.",0],["Collect and bin the broken strings safely","Right. Cleaning up string saves birds.",1],["Burn them in the street","Burning string makes smoke and fire risks.",0]]}]}},
{id:40,t:"Silent Night Burglars",e:"patrol",d:4,
 h:"Burglars are using the festival noise to break into an empty house.",
 tk:"Festival nights are busy for pets and homes. A watchful neighbour and a calm dog keep both safe.",
 c:{who:"festival burglar",goal:"the empty house",wake:"colony"}}
]},
{n:5,title:"The Pet Café Heist",s:"cafe",unlock:"barf",intro:"Paws & Pyaar, the city's favourite pet café, has a mystery on the menu.",quests:[
{id:41,t:"The Missing Café Treats",e:"detective",d:3,
 h:"A whole tray of pupcakes vanished from the Paws & Pyaar counter overnight.",
 tk:"Treats should only be a small part of a pet's food. Too many treats cause tummy troubles.",
 c:{clues:[["crumbs",30,72,"Pupcake crumbs lead to the storeroom."],["hair",58,44,"Ginger cat hair on the tray."],["paw",80,70,"Cat paw prints on top of the fridge."]],
  q:"Who ate the pupcakes?",o:["The new waiter","Masala, the café's ginger cat","A delivery dog"],a:1,w:"Ginger hair and cat paw prints on the fridge."}},
{id:42,t:"Summer Heat Water Run",e:"run",d:3,
 h:"It's 44°C outside. Race around the block and fill every water bowl before noon.",
 tk:"In Indian summers, a bowl of clean water in the shade can save a dog, cat or bird from heatstroke.",
 c:{ob:["auto","puddle","cart"],g:"water bowls",len:32}},
{id:43,t:"Heatstroke Rescue: Bholu",e:"aasra",d:3,
 h:"Bholu collapsed on the hot pavement outside the café, panting hard.",
 tk:"For heatstroke, move the animal to shade, cool with damp cloths (not ice) and get to a vet quickly.",
 c:{n:"Bholu",a:"pup",col:"tan",tr:"Easy-going, needs a cool home",steps:["Cool with a damp cloth","Small sips of water","Vet check"],f:[["The Reddys","Cool flat with fans|Walks only at dawn and dusk",1],["Tin-roof shed","Gets very hot in summer","A tin shed would overheat Bholu again."],["Courier rider","Wants a dog on the bike all day in traffic","Long hot rides would bring back the heatstroke."]]}},
{id:44,t:"Blackout Robbery",e:"patrol",d:4,
 h:"The power goes out and thieves creep towards the café's cash counter.",
 tk:"In blackouts, pets get scared too. Keep them close and calm with a torch, not loud noises.",
 c:{who:"blackout thief",goal:"the café cash box",wake:"café owner"}},
{id:45,t:"The Ice Cream Request",e:"choice",d:3,
 h:"A customer wants to share her chocolate ice cream with Kiki, and milk with the café cat.",
 tk:"Chocolate is toxic to dogs, and most adult cats are lactose intolerant. Share pet-safe treats instead.",
 c:{st:[{q:"She wants to give Kiki chocolate ice cream. What do you say?",o:[["Sure, a small lick won't hurt","Chocolate can poison dogs even in small amounts.",0],["Please don't. Chocolate is poisonous to dogs. Try a frozen curd treat","Right! Plain curd treats are a safe cool snack.",1],["Give it but without the cone","The chocolate is the problem, not the cone.",0]]},
  {q:"Now she wants to give Masala the cat a saucer of milk.",o:[["Cats love milk, go ahead","Most adult cats can't digest milk and get tummy aches.",0],["Better to give fresh water or a little cat food","Yes. Water and cat food keep Masala healthy.",1],["Give buttermilk instead","It's still dairy and can upset a cat's tummy.",0]]}]}},
{id:46,t:"Generator Roar",e:"calm",d:3,
 h:"The café's old generator roars to life during a thunderstorm, and the café pets panic.",
 tk:"Sudden loud machines scare pets. Warn them with a calm voice and keep a quiet room ready.",
 c:{ev:"storm",acts:["Close the café shutters","Play soft music","Wrap the red scarf","Give a treat"]}},
{id:47,t:"The Wet Paw Mystery",e:"detective",d:4,
 h:"Wet paw prints appear inside the locked café every morning. How?",
 tk:"Cats squeeze through tiny gaps. Keep vents and ducts covered so they don't get stuck.",
 c:{clues:[["wetmark",26,34,"Water drips from the AC vent."],["paw",54,70,"The wet prints start right under the vent."],["hair",80,46,"A tuft of grey fur on the vent cover."]],
  q:"How does the visitor get in?",o:["Someone has a spare key","A neighbourhood cat crawls in through the leaky AC vent","The prints are painted on"],a:1,w:"Follow the drips back to where they start."}},
{id:48,t:"Café Cat Cinnamon",e:"aasra",d:3,
 h:"Cinnamon wandered into the café in the rain. Time to find her a forever home.",
 tk:"Spaying and vaccinating cats keeps them healthy and stops more kittens ending up on the street.",
 c:{n:"Cinnamon",a:"kitten",col:"orange",tr:"Bold, chatty and loves high shelves",f:[["The Fernandes family","Cat shelves|Netted windows",1],["Eighth-floor flat","Open windows, no nets","A bold climber near open high windows could fall."],["Fish shop owner","Wants a cat to catch rats only","Cinnamon needs care and love, not just a job."]]}},
{id:49,t:"Melting Road Dash",e:"run",d:4,
 h:"The tar road is so hot it's sticky. Get the café dogs' water bowls out fast.",
 tk:"If the road is too hot for your hand, it's too hot for paws. Walk pets early or late.",
 c:{ob:["auto","cart","bucket"],g:"water bowls",len:32}},
{id:50,t:"The Pet Café Heist",e:"detective",d:4,
 h:"The café's charity jar, raised for street dog vaccinations, is gone. The whole squad is on the case.",
 tk:"Money raised for animals saves lives. Support honest local shelters and rescue groups.",
 c:{clues:[["key",22,60,"The jar's cabinet was opened with a key, not broken."],["ticket",56,40,"A movie ticket from last night, left by the cabinet."],["phone",80,72,"CCTV shows a phone light at 11:40, right when the movie ended."]],
  q:"Who took the charity jar?",o:["Masala the cat","Vicky, the manager's nephew, who had a key and the movie ticket","A stranger from the street"],a:1,w:"Who had a key and that ticket?"}}
]}
];

/* ---------- STORY_CHAPTERS: chapters 6 to 10 (quests 51 to 100) ---------- */
STORY_CHAPTERS.push(
{n:6,title:"The Rooftop Phantom",s:"rooftop",unlock:"chiku",intro:"High above the city, a phantom is creeping across the terraces of Gagan Towers.",quests:[
{id:51,t:"The Terrace Jewel Thief",e:"detective",d:4,
 h:"Mrs. Batra's jewellery box vanished from her 18th-floor terrace flat while the door stayed locked.",
 tk:"Terraces are home to birds and cats too. Keep railings and ledges clear of sharp wire and junk.",
 c:{clues:[["rope",22,40,"Fresh rope marks on the terrace railing."],["footprint",54,72,"A sneaker print on the water-tank ladder."],["bangle",82,60,"A dropped bangle on the gap between the two buildings."]],
  q:"How did the thief get in?",o:["Through the front door","By crossing over from the next building's terrace with a rope","Down the chimney"],a:1,w:"The rope and the bangle sit right at the gap between the buildings."}},
{id:52,t:"Water-Tank Kitten",e:"aasra",d:4,
 h:"A thin mew echoes from inside the rooftop water tank. A kitten has slipped in.",
 tk:"Keep water tanks and buckets covered. Kittens and birds fall in and can't climb out.",
 c:{n:"Bubbles",a:"kitten",col:"grey",tr:"Gentle and a little nervous",steps:["Towel her dry","Kitten food, no milk","Vet check"],f:[["Mr. & Mrs. Rao","Quiet flat|Netted balcony",1],["Construction site","Open ledges and loud machines","Open ledges and loud drills aren't safe for a nervous kitten."],["Family going abroad next month","Moving overseas soon","They're leaving soon, so Bubbles would need a new home again."]]}},
{id:53,t:"Balcony Burglar",e:"patrol",d:4,
 h:"A burglar is climbing from balcony to balcony on the 12th floor.",
 tk:"Netted balconies keep cats from falling and stop pigeons nesting in risky spots.",
 c:{who:"balcony burglar",goal:"the open balcony doors",wake:"neighbours"}},
{id:54,t:"Rooftop Bird-Bath Run",e:"run",d:4,
 h:"It's scorching on the rooftops. Fill shallow water dishes for the birds across five terraces.",
 tk:"A shallow dish of water on your terrace saves birds during Indian summers. Add a stone so they can perch.",
 c:{ob:["pipe","dish","puddle"],g:"bird water dishes",len:32}},
{id:55,t:"Thunder on the 20th Floor",e:"calm",d:4,
 h:"Up on the 20th floor, the thunder sounds like it's right inside the flat.",
 tk:"Pets in tall buildings feel storms strongly. A cosy inner room away from windows helps.",
 c:{ev:"storm",acts:["Draw the blinds","Play calm music","Wrap the red scarf","Give a treat"]}},
{id:56,t:"The Pigeon Net Dilemma",e:"choice",d:4,
 h:"The building wants to put nets on every balcony to stop pigeons.",
 tk:"Check for nests before netting. Fine, tight bird nets keep pigeons out without trapping them.",
 c:{st:[{q:"Workers want to net a balcony that has a nest with eggs. What do you suggest?",o:[["Net it right now","The parents would be cut off and the eggs would die.",0],["Wait for the chicks to fly, then net it","Right. A few weeks of patience saves a whole family.",1],["Throw the nest away","That kills the chicks and doesn't solve the problem.",0]]},
  {q:"Which net should they use?",o:[["Loose fishing net from the market","Loose nets tangle birds' feet and wings.",0],["Tight, fine bird net fixed firmly on all sides","Yes. Tight nets keep birds out without trapping them.",1],["Barbed wire","Barbed wire badly injures birds and cats.",0]]}]}},
{id:57,t:"The Phantom's Footprints",e:"detective",d:4,
 h:"Spooky footprints and strange noises on the roof every night. The kids say it's a ghost!",
 tk:"Asian palm civets live in Indian cities. Leave them be, and call wildlife rescuers if one is trapped.",
 c:{clues:[["paw",24,70,"Five-toed prints, like a small cat's but longer."],["leaf",56,42,"Half-eaten papaya and figs left on the parapet."],["hair",82,66,"Coarse grey-brown fur with a dark ringed tail hair."]],
  q:"Who is the 'phantom'?",o:["A ghost","An Asian palm civet looking for fruit","A runaway goat"],a:1,w:"Fruit, five toes and a ringed tail."}},
{id:58,t:"The Copper Pipe Gang",e:"patrol",d:4,
 h:"Two thieves are cutting the copper AC pipes on the roof at night.",
 tk:"Rooftop junk and cut pipes can trap cats and birds. Report broken equipment quickly.",
 c:{who:"copper pipe thief",goal:"the AC copper pipes",wake:"security guard"}},
{id:59,t:"Kitten in the Lift Shaft",e:"aasra",d:4,
 h:"The lift was stopped all morning because a kitten was found on top of the lift car.",
 tk:"Never try to rescue an animal from a lift shaft yourself. Stop the lift and call trained help.",
 c:{n:"Lifty",a:"kitten",col:"white",tr:"Fearless climber who loves heights",f:[["The Saxenas","Cat tree|Netted windows",1],["Penthouse with open terrace","Unfenced roof edges","A fearless climber needs safe heights, not open edges."],["Office manager","Wants a cat to live alone in the office","Lifty would be alone every night and weekend."]]}},
{id:60,t:"Catch the Rooftop Phantom",e:"patrol",d:5,
 h:"The terrace jewel thief is back for one last job. Tonight the squad sets a trap.",
 tk:"Cats are expert climbers but still fall from heights. Net your balconies and windows.",
 c:{who:"rooftop phantom",goal:"the penthouse jewellery",wake:"whole building"}}
]},
{n:7,title:"Platform 4 Mystery",s:"station",unlock:"raja",intro:"At Kalyanpur Junction, trains come and go, and so do secrets.",quests:[
{id:61,t:"Lost Pup Before Departure",e:"detective",d:4,
 h:"A pup is wandering Platform 4, and the 6:15 express leaves in ten minutes.",
 tk:"When travelling with pets, keep them on a leash and in a proper carrier at stations.",
 c:{clues:[["ticket",24,60,"A ticket stub: Coach S4, 6:15 Express."],["ball",54,76,"A squeaky toy with a child's name on it."],["cloth",80,46,"A red dupatta thread caught on the pup's collar."]],
  q:"Where does the pup belong?",o:["To the tea stall","With the family in Coach S4 of the 6:15 Express","To the station master"],a:1,w:"The ticket stub tells you the coach."}},
{id:62,t:"Race Before the Whistle",e:"run",d:4,
 h:"Rush the pup down Platform 4 to Coach S4 before the guard blows the whistle.",
 tk:"Never let pets near the platform edge or tracks. Trains are faster than they look.",
 c:{ob:["trolley","suitcase","puddle"],g:"water bowls",len:30}},
{id:63,t:"Parcel Van Smugglers",e:"patrol",d:4,
 h:"Men are loading cloth-covered cages of wild parakeets into the parcel van at night.",
 tk:"Catching and selling wild parakeets is illegal in India. Report caged wild birds to forest officials.",
 c:{who:"bird smuggler",goal:"the parakeet cages",wake:"railway police"}},
{id:64,t:"Rani's Station Pups",e:"aasra",d:4,
 h:"Rani the station dog had puppies under the footbridge, and one is too weak to keep up.",
 tk:"Mother dogs need extra food and water while nursing. Station staff can help by leaving a bowl out.",
 c:{n:"Chhotu",a:"pup",col:"brown",tr:"Small, sweet and a slow eater",f:[["Station master's family","Quarters next to the station|Can visit Rani",1],["Busy hotel kitchen","Wants a pup to clean up scraps","Scraps aren't a balanced diet for a weak pup."],["Tourist leaving tomorrow","Wants to carry him home on a long trip","A weak pup shouldn't travel far so young."]]}},
{id:65,t:"The Midnight Horn",e:"calm",d:4,
 h:"A goods train blasts its horn all night during a storm, and Rani's pups are trembling.",
 tk:"Some noises we can't stop. A covered den and steady comfort help animals cope.",
 c:{ev:"horn",acts:["Cover the den","Hum a lullaby","Wrap the red scarf","Give a treat"]}},
{id:66,t:"The Tea Stall Choice",e:"choice",d:4,
 h:"Raju the chaiwala feeds the station dogs, but he isn't sure what's best for them.",
 tk:"Salty, spicy and sugary snacks harm dogs. Plain rice with curd, dal or eggs is a far better meal.",
 c:{st:[{q:"What should Raju feed the station dogs?",o:[["Leftover spicy samosas","Spicy, oily food upsets dogs' tummies.",0],["Plain rice with curd or a boiled egg","Yes! Simple, plain food keeps dogs healthy.",1],["Sweet tea and biscuits","Sugary tea isn't good for dogs.",0]]},
  {q:"A dog keeps sleeping near the tracks. What can Raju do?",o:[["Shout at it every time","Shouting doesn't teach it where to go.",0],["Set a soft sack and water bowl in a safe corner away from the tracks","Right. Give the dog a better spot and it'll choose it.",1],["Tie it up all day","Tied dogs get stressed and can't move away from danger.",0]]}]}},
{id:67,t:"Who Opened the Crate?",e:"detective",d:4,
 h:"One parakeet crate was found open and empty in the parcel office. Who freed the birds?",
 tk:"If you find a captured wild bird, don't release it in a strange place. Call forest officials or a bird rescue group.",
 c:{clues:[["feather",26,46,"Green feathers scattered toward the open window."],["crate",56,72,"The crate latch was opened from the outside."],["note",80,40,"A note in a child's writing: 'Birds should fly. Sorry!'"]],
  q:"Who opened the crate?",o:["The smugglers by mistake","A brave kid who wanted the birds to be free","The wind"],a:1,w:"Read the note again."}},
{id:68,t:"Night Shift at the Yard",e:"patrol",d:5,
 h:"The smugglers are back in the railway yard, moving a second van of cages.",
 tk:"Wildlife smuggling is a serious crime. Report it to the police or the forest department.",
 c:{who:"yard smuggler",goal:"the cage van",wake:"station master"}},
{id:69,t:"Overbridge Sprint",e:"run",d:5,
 h:"Race across the overbridge to bring the station master the smugglers' van number.",
 tk:"Crowded places scare pets. Keep them close and on a short leash in busy stations.",
 c:{ob:["suitcase","trolley","vendor"],g:"water bowls",len:32}},
{id:70,t:"Platform 4 Mystery Solved",e:"detective",d:5,
 h:"Someone inside the station keeps letting the smugglers in. Time to find out who.",
 tk:"Real animal lovers speak up. Anyone can report wildlife crime to the authorities.",
 c:{clues:[["key",24,56,"The parcel office was opened with a staff key."],["ticket",56,40,"Parcel slips signed with the same initials, 'K.L.'"],["feather",82,70,"Green feathers in the clerk's drawer."]],
  q:"Who has been helping the smugglers?",o:["Raju the chaiwala","K. Lal, the parcel clerk","The guard of the 6:15 Express"],a:1,w:"Who signs the parcel slips?"}}
]},
{n:8,title:"Highway to the Hills",s:"highway",unlock:"bruno",intro:"The squad heads up the winding ghat road, where trucks, fog and trouble come out at night.",quests:[
{id:71,t:"Night Dhaba Burglar",e:"patrol",d:5,
 h:"At Sher-e-Punjab Dhaba, a burglar is sneaking towards the cash drawer while the drivers sleep.",
 tk:"Highway dhaba dogs keep watch for tired drivers. Share plain food and water with them.",
 c:{who:"dhaba burglar",goal:"the dhaba cash drawer",wake:"truck drivers"}},
{id:72,t:"Tap the Bonnet",e:"detective",d:4,
 h:"On a cold morning, a car won't start and there's a soft mewing from under the bonnet.",
 tk:"In winter, cats sleep in warm car engines. Tap the bonnet and honk before you start.",
 c:{clues:[["paw",24,40,"Tiny paw prints on the bonnet."],["hair",54,66,"Cat fur stuck in the front grille."],["note",82,52,"Last night was the coldest of the year."]],
  q:"What should the driver do before starting the car?",o:["Just start it quickly","Tap the bonnet and honk, then check under it","Pour water on the engine"],a:1,w:"A cold night, fur and paw prints: someone is sleeping in the warm engine."}},
{id:73,t:"The Toll Plaza Pup",e:"aasra",d:5,
 h:"A pup is darting between trucks at the toll plaza. The squad gets her to safety.",
 tk:"If you see an animal on a highway, slow down and call a local rescue group. Don't stop in a fast lane.",
 c:{n:"Toll-ki-Rani",a:"pup",col:"grey",tr:"Smart and fast, needs a fenced yard",f:[["Farm family","Fenced yard|Away from the highway",1],["Truck driver","Wants her riding along every trip","A life on the highway put her in danger in the first place."],["Toll booth staff","Would keep her at the plaza","She'd still be next to fast traffic every day."]]}},
{id:74,t:"Foggy Ghat Dash",e:"run",d:5,
 h:"Thick fog on the ghat road. Carry glowing lanterns down the bends so no one is lost.",
 tk:"Fog makes animals on roads very hard to see. Drive slowly with low beams on hill roads.",
 c:{ob:["rock","truck","puddle"],g:"lanterns",len:32}},
{id:75,t:"Hailstorm at the Hill Stop",e:"calm",d:5,
 h:"A sudden hailstorm hammers the tin roof of the hill rest stop, and the dhaba dogs are terrified.",
 tk:"Give outdoor animals a dry, covered shelter in hail and storms. A simple shed can save them.",
 c:{ev:"hail",acts:["Close the shed door","Play soft music","Wrap the red blanket","Give a treat"]}},
{id:76,t:"The Monkey Snack Stop",e:"choice",d:5,
 h:"Tourists are stopping on the ghat road to throw chips to the monkeys.",
 tk:"Feeding monkeys on highways pulls them onto roads and makes them grab from people. Don't feed wildlife.",
 c:{st:[{q:"A family wants to feed the monkeys chips. What do you say?",o:[["Sure, they look hungry","Chips are bad for monkeys and bring them onto the busy road.",0],["Please don't. Feeding them brings them onto the road where they get hit","Right. Wild monkeys find their own food in the forest.",1],["Throw the chips further into the road","That puts monkeys right in front of traffic.",0]]},
  {q:"A monkey grabs a bag. What should the family do?",o:[["Fight it to get the bag back","Monkeys can bite when cornered.",0],["Stay calm, step back and let it go","Yes. Calm steps keep everyone safe.",1],["Chase it into the forest","Chasing scares it and could hurt you.",0]]}]}},
{id:77,t:"The Landslide Warning",e:"detective",d:5,
 h:"After two days of rain, strange signs appear on the ghat road above the village.",
 tk:"Animals often sense danger first. When herds and birds move away, listen to the warning.",
 c:{clues:[["rock",24,44,"Fresh cracks in the hillside rocks."],["wetmark",54,70,"Muddy water suddenly gushing across the road."],["paw",82,50,"The goat herd and stray dogs are all moving downhill."]],
  q:"What should the squad do?",o:["Wait and see","Warn everyone and stop the traffic. A landslide may be coming","Go up the hill to look closer"],a:1,w:"Cracks, muddy water and animals fleeing all point to one danger."}},
{id:78,t:"The Tyre Thief of Mile 42",e:"patrol",d:5,
 h:"At the Mile 42 truck stop, a thief is stealing spare tyres from sleeping trucks.",
 tk:"Truck stops have many street dogs. A safe, shaded corner with water helps them stay off the road.",
 c:{who:"tyre thief",goal:"the spare tyres",wake:"dhaba owner"}},
{id:79,t:"Pahadi the Mountain Pup",e:"aasra",d:5,
 h:"A fluffy mountain pup was found shivering at the hill temple after the hailstorm.",
 tk:"Thick-coated dogs love the cold, but every dog needs shelter from icy rain and wind.",
 c:{n:"Pahadi",a:"pup",col:"white",tr:"Fluffy and loves the cold hills",f:[["Hill-station family","Cool weather|Big garden",1],["Hot city flat, no AC","Gets very hot in summer","A thick-coated pup would suffer in a hot flat."],["Tourist couple","Will leave the hills next week","Pahadi belongs in the hills he loves."]]}},
{id:80,t:"Race the Landslide",e:"run",d:5,
 h:"The hill is moving! Race down the ghat road with lanterns to stop the traffic in time.",
 tk:"In disasters, plan for your pets too: keep a leash, water and food ready to go.",
 c:{ob:["rock","truck","rock"],g:"lanterns",len:36}}
]},
{n:9,title:"Shadows of the Forest Edge",s:"forest",unlock:"bagheera",intro:"At the edge of the forest, village life and wild animals meet, and poachers lurk in the dark.",quests:[
{id:81,t:"Leopard in the Sugarcane",e:"choice",d:5,
 h:"A leopard was seen in the sugarcane field near Sonpur village, and everyone is panicking.",
 tk:"Leopards and people can share land safely. Secure livestock at night, light the paths and keep kids in at dusk.",
 c:{st:[{q:"A crowd is gathering with sticks near the field. What do you do?",o:[["Join them and chase the leopard","A cornered, scared leopard is far more dangerous.",0],["Ask everyone to step back and call the forest department","Right. Experts handle it safely while people stay away.",1],["Throw crackers into the field","Crackers panic the leopard and could start a fire.",0]]},
  {q:"How can the village stay safe at night?",o:[["Leave goats tied outside","Tied goats attract leopards right to homes.",0],["Keep goats in closed sheds, put up lights, and keep kids inside after dusk","Yes. These simple steps keep both people and leopards safe.",1],["Set traps around the village","Traps hurt leopards, dogs and other animals.",0]]}]}},
{id:82,t:"Poacher Tyre Tracks",e:"detective",d:5,
 h:"Strange jeep tracks appeared on the closed forest road last night.",
 tk:"Poaching is a serious crime. Report anything suspicious in forests to the forest department.",
 c:{clues:[["tyre",22,70,"Jeep tracks with one bald front tyre."],["wrapper",56,52,"A city-brand snack wrapper, not sold in the village."],["snare",82,64,"Coils of new wire in the bushes."]],
  q:"What do the clues tell you?",o:["Tourists got lost","Poachers from the city drove in to set wire snares","Villagers collecting firewood"],a:1,w:"City wrappers and fresh snare wire."}},
{id:83,t:"Silent Night Patrol",e:"patrol",d:5,
 h:"A poacher is creeping along the forest edge with a torch and a bag of snares.",
 tk:"Rangers protect forests day and night. Their work keeps tigers, leopards and deer safe.",
 c:{who:"poacher",goal:"the deer trail",wake:"forest guards"}},
{id:84,t:"The Snare Trap Puzzle",e:"detective",d:5,
 h:"The squad finds three hidden wire snares along the deer trail.",
 tk:"Never try to free an animal from a snare yourself. Mark the spot and call the forest department.",
 c:{clues:[["snare",22,64,"A wire loop at deer-neck height."],["snare",52,78,"A smaller loop near the ground for hares."],["snare",80,50,"A heavy cable loop near the water hole."]],
  q:"What should the squad do with the snares?",o:["Pull them out with bare hands","Mark the spots and report them to the forest department","Leave them alone and forget about it"],a:1,w:"Snares are evidence, and they can hurt you too."}},
{id:85,t:"Bhola's Snare Rescue",e:"aasra",d:5,
 h:"Bhola, a village dog, got his paw stuck in a snare. The forest team freed him, and now he needs a home.",
 tk:"Snares hurt village dogs and cattle too. Removing them protects every animal on the forest edge.",
 c:{n:"Bhola",a:"pup",col:"spotted",tr:"Loyal and gentle, healing a sore paw",steps:["Clean the paw gently","Soft meal","Vet check"],f:[["Forest guard's family","Calm home|Will keep him away from snares",1],["Farmer who wants a chained guard dog","Chained in the field all night","A healing dog chained in the field could get hurt again."],["Hunters' camp","Wants a dog for hunting","Hunting is what hurt Bhola in the first place."]]}},
{id:86,t:"Lantern Path Run",e:"run",d:5,
 h:"Dusk is falling. Run the forest path and hang lanterns outside every hut.",
 tk:"Lights outside homes at night help villagers and leopards keep a safe distance.",
 c:{ob:["root","rock","puddle"],g:"lanterns",len:34}},
{id:87,t:"Forest Storm Night",e:"calm",d:5,
 h:"A storm crashes over the forest, and the village calves and dogs huddle in fear.",
 tk:"Shelter, calm voices and a familiar touch help farm animals through storms too.",
 c:{ev:"storm",acts:["Close the shed","Sing softly","Wrap the red blanket","Give a treat"]}},
{id:88,t:"Who Took the Goat?",e:"detective",d:5,
 h:"Ramu's goat is missing from an open pen, and the village is angry.",
 tk:"Predator-proof, roofed sheds for livestock at night stop most leopard visits before they happen.",
 c:{clues:[["paw",22,66,"Large round pug marks with no claw marks."],["rope",52,42,"The goat's rope was left untied overnight."],["leaf",82,70,"The pen has no roof and a broken fence."]],
  q:"What should the village change?",o:["Hunt the leopard","Build a closed, roofed shed and tie up the goats inside at night","Move the goats to the forest"],a:1,w:"The pen was open, the rope untied, and a leopard came by."}},
{id:89,t:"The Snake in the Shed",e:"choice",d:5,
 h:"A long snake is curled up in the grain shed, and Ramu wants to kill it.",
 tk:"Most snakes in grain sheds are harmless rat snakes that eat pests. Call trained snake rescuers.",
 c:{st:[{q:"Ramu picks up a stick. What do you say?",o:[["Hit it fast","Many bites happen when people attack snakes.",0],["Step back and call a trained snake rescuer","Right. Rescuers safely move it away.",1],["Pick it up yourself","Never handle a snake unless you're trained.",0]]},
  {q:"The rescuer says it's a rat snake. What does it do?",o:[["Eats the grain","Snakes don't eat grain.",0],["Eats the rats that steal the grain","Yes. Rat snakes are farmers' friends.",1],["Chases cows","Rat snakes avoid big animals.",0]]}]}},
{id:90,t:"Catch the Snare Gang",e:"patrol",d:5,
 h:"The snare gang is back for one last night. Wake the rangers before they set the traps.",
 tk:"Forest rangers need villagers' help. Report poaching quickly and quietly.",
 c:{who:"snare gang",goal:"the water hole trail",wake:"rangers"}}
]},
{n:10,title:"Crown of the Sanctuary",s:"sanctuary",unlock:"simha",intro:"In the dry forests of Gir, the last wild home of Asiatic lions, the squad faces its greatest mission.",quests:[
{id:91,t:"The Drought Water-Hole Mission",e:"run",d:5,
 h:"Summer drought has dried up Gir's streams. Help the rangers fill the water holes.",
 tk:"In dry months, forest teams fill water holes for wildlife. Saving water helps forests too.",
 c:{ob:["thorn","rock","jeep"],g:"water pots",len:34}},
{id:92,t:"The Dry Water-Hole Mystery",e:"detective",d:5,
 h:"One water hole keeps drying up overnight, even though the rangers fill it every evening.",
 tk:"Water holes are lifelines in dry forests. Damaging them harms every animal that drinks there.",
 c:{clues:[["pipe",24,56,"The supply pipe has been cut cleanly with a tool."],["tyre",56,74,"Tractor tracks lead away from the water hole."],["bottle",82,44,"A water tanker's cap with a private company name."]],
  q:"Why is the water hole drying up?",o:["The lions drink too much","Someone is cutting the pipe and stealing water with a tanker","The sun is too hot"],a:1,w:"A clean cut, tractor tracks and a tanker cap."}},
{id:93,t:"The Maldhari Herder's Pup",e:"aasra",d:5,
 h:"A Maldhari herder's pup got lost near the lion territory and was found by the rangers.",
 tk:"Gir's Maldhari herders have lived alongside lions for generations. Respect for wildlife keeps both safe.",
 c:{n:"Gopal",a:"pup",col:"tan",tr:"Brave herding pup who loves wide spaces",f:[["The herder's family","His own family|Wide open grasslands",1],["City apartment","Small flat, 10th floor","A herding pup belongs in open spaces with his family."],["Safari tourist","Wants a souvenir puppy","Gopal is a family pup, not a souvenir."]]}},
{id:94,t:"The Lion Show Offer",e:"choice",d:5,
 h:"A shady guide offers tourists a secret 'lion show' at night with a goat tied as bait.",
 tk:"Illegal lion shows with bait are banned. Watch wildlife only on official safaris with trained guides.",
 c:{st:[{q:"The tourists ask if they should go. What do you say?",o:[["Sure, it sounds exciting","It's illegal and teaches lions to come close to people.",0],["No. Bait shows are illegal and dangerous for lions and people","Right. Official safaris are the safe and legal way.",1],["Only if it's cheap","Price doesn't make it legal or safe.",0]]},
  {q:"What should you do about the guide?",o:[["Nothing","Ignoring it puts lions at risk.",0],["Report him to the forest department","Yes. Rangers can stop the illegal shows.",1],["Pay him to stop","Paying him only keeps the shows going.",0]]}]}},
{id:95,t:"Thunder Over Gir",e:"calm",d:5,
 h:"The first monsoon thunder booms over Gir, and the herder's dog and calves are scared.",
 tk:"Monsoon rains bring life back to Gir's forests. Help animals feel safe during the first storms.",
 c:{ev:"storm",acts:["Close the hut door","Hum a folk song","Wrap the red blanket","Give a treat"]}},
{id:96,t:"Tracking the Syndicate Scouts",e:"patrol",d:5,
 h:"Scouts of a poaching syndicate are sneaking along the lion trail at night.",
 tk:"Asiatic lions were once almost gone. Protection by rangers and local people brought them back.",
 c:{who:"syndicate scout",goal:"the lion trail",wake:"rangers"}},
{id:97,t:"The Syndicate Boss's Trail",e:"detective",d:5,
 h:"The scouts were caught, but their boss is still hiding somewhere near the sanctuary.",
 tk:"Wildlife crime is often run by big gangs. Every report from locals helps break them.",
 c:{clues:[["phone",24,52,"A scout's phone shows calls to 'Seth' at the old mango farm."],["torch",56,70,"A torch stamped with the mango farm's name."],["tyre",82,44,"Jeep tracks with the bald tyre from the forest edge!"]],
  q:"Where is the boss hiding?",o:["In the city","At the old mango farm near the sanctuary","Inside the ranger station"],a:1,w:"The phone, the torch and the same bald tyre."}},
{id:98,t:"The Final Clue",e:"detective",d:5,
 h:"At the mango farm, the squad must prove who the boss really is before he escapes.",
 tk:"Evidence matters. Photos, notes and quick reports help rangers stop wildlife crime.",
 c:{clues:[["note",24,44,"A ledger listing snares, cages and the parcel clerk 'K.L.'"],["feather",56,70,"Green parakeet feathers in the storeroom."],["key",82,56,"Keys labelled 'Pinky's scrap shop' and 'Cafe cabinet'."]],
  q:"Who is the syndicate boss?",o:["A tourist","Seth Dhanraj, who ran the gangs from every chapter","The herder"],a:1,w:"The ledger and keys connect the clerk, the scrap shop and the café."}},
{id:99,t:"Race to the Watchtower",e:"run",d:5,
 h:"Seth Dhanraj is escaping toward the forest! Race to the ranger watchtower to raise the alarm.",
 tk:"Watchtowers help rangers spot fires, poachers and animals in trouble across the forest.",
 c:{ob:["thorn","rock","jeep"],g:"water pots",len:36}},
{id:100,t:"Wake the Forest Rangers",e:"patrol",d:5,
 h:"Seth Dhanraj is slipping past the sleeping camp. Wake the rangers and save the Crown of the Sanctuary!",
 tk:"You did it! Every kind act, from a water bowl to a quick report, makes you a true Guardian of animals.",
 c:{who:"Seth Dhanraj",goal:"the sanctuary gate",wake:"rangers"}}
]}
);
const QUESTS_DATA=STORY_CHAPTERS.flatMap(ch=>ch.quests.map(q=>(q.ch=ch.n,q.s=q.s||ch.s,q)));

/* ---------- pet art v3: one parametric SVG for every animal, with soft shading, glossy eyes, eyelids, brows and expression mouths ---------- */
function seeded(n){let s=n*9301+49297;return()=>{s=(s*9301+49297)%233280;return s/233280}}
const _hx=h=>{h=String(h).replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');return[0,2,4].map(i=>parseInt(h.substr(i,2),16)||0)};
const mixc=(a,b,t)=>{const A=_hx(a),B=_hx(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
function petSVG(b,uid,o={}){
 const a=Object.assign({},b.art,o.art||{}),c=a,{w,top,hy,hrx:rx,hry:ry,aw}=a,L=c.line,U=uid;
 const cat=b.kind!=='dog',big=!!a.big,marks=a.marks||[],has=m=>marks.includes(m);
 const g={};
 const f=n=>(+n).toFixed(1);
 /* ---- defs: gradients shared by the shapes ---- */
 const rg=(id,stops,cx=.36,cy=.28,r=.85)=>`<radialGradient id="${U}${id}" cx="${cx}" cy="${cy}" r="${r}" fx="${cx}" fy="${cy}">${stops.map(([o,col,op])=>`<stop offset="${o}" stop-color="${col}"${op!=null?` stop-opacity="${op}"`:''}/>`).join('')}</radialGradient>`;
 const coatG=`url(#${U}C)`,lightG=`url(#${U}Lt)`,earG=`url(#${U}E)`,shadeO=`url(#${U}O)`;
 const deep=mixc(c.eye,'#000000',.15),irisHi=c.iris?mixc(c.iris,'#ffffff',.45):mixc(c.eye,'#8a7a70',.55);
 let defs=rg('C',[[0,mixc(c.coat,'#ffffff',.3)],[.55,c.coat],[1,mixc(c.shade,'#000000',.04)]])
  +rg('Lt',[[0,mixc(c.light,'#ffffff',.55)],[.6,c.light],[1,mixc(c.light,c.shade,.5)]],.4,.3,.9)
  +rg('E',[[0,mixc(c.ear,'#ffffff',.22)],[.6,c.ear],[1,mixc(c.ear,'#000000',.14)]])
  +rg('O',[[0,'#ffffff',.34],[.32,'#ffffff',.06],[.6,'#000000',0],[1,'#000000',.2]],.34,.24,.95)
  +rg('I',[[0,irisHi],[.55,c.iris||mixc(c.eye,'#6b5a50',.3)],[1,deep]],.5,.62,.75)
  +rg('Sc',[[0,'#ffffff'],[.75,'#fbfbfd'],[1,'#dcdce3']],.45,.35,.8)
  +rg('N',[[0,mixc(c.nose,'#ffffff',.38)],[.5,c.nose],[1,mixc(c.nose,'#000000',.25)]],.4,.25,.9)
  +rg('B',[[0,'#E52521',.32],[.6,'#E52521',.12],[1,'#E52521',0]],.5,.5,.5)
  +rg('G',[[0,'#000000',.24],[.6,'#000000',.08],[1,'#000000',0]],.5,.5,.5)
  +rg('M',[[0,'#5a3036'],[.7,'#2c1a1e'],[1,'#1c1013']],.5,.35,.8)
  +rg('T',[[0,'#f2777a'],[.6,'#E52521'],[1,'#b81c18']],.5,.2,.9)
  +`<linearGradient id="${U}K" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0403c"/><stop offset=".55" stop-color="#E52521"/><stop offset="1" stop-color="#b81c18"/></linearGradient>`;
 if(a.hasMane)defs+=rg('Mn',[[0,mixc(c.mane,'#ffffff',.18)],[.6,c.mane],[1,c.mane2]],.45,.35,.75);
 /* fur texture: short soft strokes scattered along an elliptical band */
 const fur=(cx,cy,ax,ay,a0,a1,n,len,col,op,sw=2.2,seed=5)=>{const R=seeded(seed);let s='';for(let i=0;i<n;i++){const t=a0+(a1-a0)*(i+R()*.6)/n,x=cx+Math.cos(t)*ax,y=cy+Math.sin(t)*ay,nx=Math.cos(t),ny=Math.sin(t),l=len*(.7+R()*.6),bend=(R()-.5)*l*.8;s+=`M${f(x)},${f(y)} q${f(-nx*l*.5-ny*bend)},${f(-ny*l*.5+nx*bend)} ${f(-nx*l)},${f(-ny*l)} `}return `<path d="${s}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" fill="none" opacity="${op}"/>`};
 const tp=`M${200-w*.78},405 C${200-w*1.04},330 ${200-w*.8},${top+8} 200,${top} C${200+w*.8},${top+8} ${200+w*1.04},330 ${200+w*.78},405 Z`;
 const hp=`M200,${hy-ry} C${200+rx*.74},${hy-ry} ${200+rx},${hy-ry*.45} ${200+rx},${hy+ry*.05} C${200+rx},${hy+ry*.7} ${200+rx*.6},${hy+ry} 200,${hy+ry} C${200-rx*.6},${hy+ry} ${200-rx},${hy+ry*.7} ${200-rx},${hy+ry*.05} C${200-rx},${hy-ry*.45} ${200-rx*.74},${hy-ry} 200,${hy-ry}Z`;
 const rosettes=(cx,cy,ax,ay,n,seed,r0)=>{const R=seeded(seed);let s='';for(let i=0;i<n;i++){const x=cx+(R()*2-1)*ax,y=cy+(R()*2-1)*ay,r=r0*(.7+R()*.6);s+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r*.55)}" fill="${c.shade}"/><path d="M${f(x-r)},${f(y)} a${f(r)},${f(r)} 0 0 1 ${f(r*1.6)},${f(-r*.6)} M${f(x+r)},${f(y+r*.2)} a${f(r)},${f(r)} 0 0 1 ${f(-r*1.4)},${f(r*.8)}" stroke="${c.spot}" stroke-width="${f(r*.42)}" fill="none" stroke-linecap="round"/>`}return s};
 const fluff=(cx,cy,ax,ay,n,r)=>{let s='';for(let i=0;i<n;i++){const t=i/n*Math.PI*2;s+=`<circle cx="${f(cx+Math.cos(t)*ax)}" cy="${f(cy+Math.sin(t)*ay)}" r="${r}"/>`}return s};
 /* ---- tail ---- */
 const TAILS={curl:[[262,372],'M262,372 C322,372 352,322 332,270 C324,250 300,254 304,276',22],swish:[[250,396],'M250,396 C322,412 362,362 342,302 C334,278 350,258 366,262',17],
  thin:[[232,392],'M232,392 C300,402 336,372 348,318',11],plume:[[268,362],'M268,362 C332,362 348,300 322,262 C302,236 266,250 280,278',42],
  sickle:[[262,368],'M262,368 C326,366 350,312 326,272 C312,252 288,262 296,284',30],feather:[[262,388],'M262,388 C320,396 352,372 364,330',22],
  bengal:[[250,396],'M250,396 C322,412 364,372 350,312 C344,290 356,272 370,272',20],long:[[262,398],'M262,398 C340,416 382,372 368,312 C360,290 372,272 384,276',22],
  tuft:[[256,396],'M256,396 C320,410 358,380 364,330',12],saber:[[264,386],'M264,386 C318,396 344,384 358,352',26]};
 const [tpiv,tail,tw]=TAILS[a.tail]||TAILS.thin; g.tail=tpiv;
 const tailCol=a.tail==='swish'?c.patch:c.coat;
 let tailS=`<g class="tail" data-z="tail"><path d="${tail}" stroke="${L}" stroke-width="${tw+5}" fill="none" stroke-linecap="round"/><path d="${tail}" stroke="${tailCol}" stroke-width="${tw}" fill="none" stroke-linecap="round"/>`;
 if(a.tail==='swish')tailS+=`<path d="${tail}" stroke="${c.patch2}" stroke-width="${tw}" fill="none" stroke-dasharray="9 15" stroke-dashoffset="-20"/>`;
 if(a.tail==='bengal'||a.tail==='long')tailS+=`<path d="${tail}" stroke="${c.spot}" stroke-width="${tw}" fill="none" stroke-dasharray="6 16"/><circle cx="${a.tail==="long"?384:370}" cy="${a.tail==="long"?276:272}" r="${tw/2}" fill="${c.spot}"/>`;
 if(a.tail==='plume')tailS+=`<path d="${tail}" stroke="${c.shade}" stroke-width="${tw*.55}" fill="none" stroke-linecap="round" stroke-dasharray="2 9" opacity=".8"/>`;
 tailS+=`<path d="${tail}" stroke="#ffffff" stroke-width="${f(Math.max(3,tw*.28))}" fill="none" stroke-linecap="round" opacity=".28" transform="translate(-2 -3)"/><path d="${tail}" stroke="#000000" stroke-width="${f(Math.max(2,tw*.22))}" fill="none" stroke-linecap="round" opacity=".08" transform="translate(2 3)"/>`;
 if(a.tail==='curl')tailS+=`<path d="M310,262 C318,258 324,262 326,270" stroke="${c.light}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
 if(a.tail==='sickle')tailS+=`<path d="M304,270 C318,262 328,272 326,286" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/>`;
 if(a.tail==='feather')tailS+=`<path d="M276,398 C318,404 346,388 360,352" stroke="${c.light}" stroke-width="14" fill="none" stroke-linecap="round" stroke-dasharray="3 7"/>`;
 if(a.tail==='saber')tailS+=`<path d="M300,394 C326,394 344,382 356,356" stroke="${c.dark}" stroke-width="14" fill="none" stroke-linecap="round"/>`;
 if(a.tail==='tuft')tailS+=`<ellipse cx="366" cy="322" rx="13" ry="18" fill="${c.mane}" stroke="${L}" stroke-width="2" transform="rotate(20 366 322)"/><path d="M360,312 l6,-10 M368,314 l4,-11 M372,320 l7,-8" stroke="${c.mane2}" stroke-width="2" stroke-linecap="round"/>`;
 tailS+='</g>';
 /* ---- body ---- */
 const hx=w*.66,hr=a.hound?28:w*.42;
 let body=`<ellipse cx="${200-hx}" cy="394" rx="${hr}" ry="22" fill="${coatG}" stroke="${L}" stroke-width="2.6"/><ellipse cx="${200+hx}" cy="394" rx="${hr}" ry="22" fill="${coatG}" stroke="${L}" stroke-width="2.6"/><ellipse cx="${200+hx}" cy="394" rx="${hr}" ry="22" fill="${shadeO}"/>`;
 if(a.hound)body+=`<path d="M176,${hy+30} L164,${top+60} L236,${top+60} L224,${hy+30}Z" fill="${coatG}" stroke="${L}" stroke-width="2.6"/>`+(has('blaze')?`<path d="M190,${hy+40} L184,${top+60} L216,${top+60} L210,${hy+40}Z" fill="${c.light}"/>`:'');
 if(!a.hound)body+=`<rect x="${200-rx*.5}" y="${hy+ry*.4}" width="${rx}" height="${top-hy-ry*.4+40}" rx="${rx*.3}" fill="${c.coat}" stroke="${L}" stroke-width="2.6"/>`;
 if(a.fluffy)body+=`<g fill="${c.coat}" stroke="${L}" stroke-width="2.6">${fluff(200,322,w*.86,86,18,17)}</g><path d="${tp}" fill="${coatG}"/>`;
 else body+=`<path d="${tp}" fill="${coatG}" stroke="${L}" stroke-width="2.6"/>`;
 body+=`<clipPath id="${U}t"><path d="${tp}"/></clipPath><g clip-path="url(#${U}t)">`;
 if(has('calico'))body+=`<path d="M${200-w},300 Q${200-w*.4},280 ${200-w*.3},330 Q${200-w*.5},380 ${200-w},380Z" fill="${c.patch}"/><path d="M${200+w*.2},${top-5} Q${200+w*.9},${top+10} ${200+w},310 Q${200+w*.5},300 ${200+w*.25},280Z" fill="${c.patch2}"/>`;
 if(has('indie'))body+=`<path d="M${200-w},300 Q${200-w*.7},${top+20} ${200-w*.45},${top+30} Q${200-w*.6},320 ${200-w},350Z" fill="${c.shade}" opacity=".7"/>`;
 if(has('saddle'))body+=`<path d="M${200-w*1.1},${top+40} Q200,${top-30} ${200+w*1.1},${top+40} L${200+w*1.1},340 Q${200+w*.6},300 ${200+w*.48},340 L${200-w*.48},340 Q${200-w*.6},300 ${200-w*1.1},340Z" fill="${c.dark}"/>`;
 if(has('mask'))body+=`<path d="M${200-w*.55},405 Q${200-w*.6},${top+20} 200,${top+8} Q${200+w*.6},${top+20} ${200+w*.55},405Z" fill="#fff"/>`;
 body+=`<ellipse class="belly" cx="200" cy="${a.hound?318:340}" rx="${w*.46}" ry="${a.hound?78:54}" fill="${lightG}"/>`;
 /* chest fur notches along the top of the belly patch */
 if(!a.hound)body+=fur(200,340,w*.46,54,Math.PI*1.12,Math.PI*1.88,9,9,c.light,.95,3.2,11);
 if(has('rosette'))body+=rosettes(200,320,w*.9,80,big?22:16,7,big?11:9);
 if(has('chestfluff'))body+=`<g fill="${c.light}">${fluff(200,top+46,w*.3,26,9,13)}</g>`;
 body+=fur(200,330,w*.92,95,Math.PI*.95,Math.PI*1.25,6,11,L,.28,2,3)+fur(200,330,w*.92,95,-Math.PI*.25,Math.PI*.05,6,11,L,.28,2,4);
 body+=`<ellipse cx="200" cy="${top-4}" rx="${rx*.8}" ry="26" fill="url(#${U}G)"/>`;
 body+=`<path d="${tp}" fill="${shadeO}"/>`;
 body+=`<g class="dirt" fill="${c.dirt}" opacity="0"><ellipse cx="${200-w*.5}" cy="318" rx="14" ry="10"/><ellipse cx="${200+w*.45}" cy="356" rx="17" ry="11"/><ellipse cx="${200+w*.15}" cy="300" rx="10" ry="7"/><ellipse cx="${200-w*.2}" cy="372" rx="12" ry="8"/><circle cx="${200+w*.6}" cy="300" r="6"/></g></g>`;
 if(a.hasMane)body+=`<g fill="url(#${U}Mn)" stroke="${c.mane2}" stroke-width="2">${fluff(200,top+30,w*.42,34,9,20)}</g>`;
 /* ---- ears ---- */
 const ear=side=>{
  let s='',col=side==='R'&&c.ear2?c.ear2:earG;
  if(a.ears==='semi'){const x=200-rx*.5;s=`<path d="M${x+18},${hy-ry*.92} Q${x-14},${hy-ry*1.5} ${x-46},${hy-ry*1.42} Q${x-58},${hy-ry*.9} ${x-40},${hy-ry*.35} Z" fill="${col}" stroke="${L}" stroke-width="2.6" stroke-linejoin="round"/><path d="M${x+4},${hy-ry*.85} Q${x-18},${hy-ry*1.28} ${x-38},${hy-ry*1.22} Q${x-44},${hy-ry*.9} ${x-32},${hy-ry*.5}Z" fill="${c.earIn}"/><path d="M${x-8},${hy-ry*.8} q-12,-10 -22,-14 M${x-12},${hy-ry*.66} q-12,-6 -20,-6" stroke="${mixc(c.earIn,'#ffffff',.5)}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/><path d="M${x-46},${hy-ry*1.42} Q${x-22},${hy-ry*1.32} ${x-12},${hy-ry*1.12} Q${x-30},${hy-ry*1.02} ${x-48},${hy-ry*1.06}Z" fill="${c.shade}" stroke="${L}" stroke-width="2.2" stroke-linejoin="round"/>`;g.ear=[x-20,hy-ry*.7]}
  else if(a.ears==='cat'){s=`<path d="M${200-rx*.18},${hy-ry*.84} Q${200-rx*.56},${hy-ry*1.6} ${200-rx*.8},${hy-ry*1.42} Q${200-rx*1.02},${hy-ry*.92} ${200-rx*.94},${hy-ry*.38} Z" fill="${col}" stroke="${L}" stroke-width="2.6" stroke-linejoin="round"/><path d="M${200-rx*.36},${hy-ry*.8} Q${200-rx*.6},${hy-ry*1.32} ${200-rx*.76},${hy-ry*1.22} Q${200-rx*.88},${hy-ry*.9} ${200-rx*.82},${hy-ry*.55} Z" fill="${c.earIn}"/><path d="M${200-rx*.62},${hy-ry*.7} l-4,-16 M${200-rx*.7},${hy-ry*.68} l-9,-12 M${200-rx*.55},${hy-ry*.72} l2,-14" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".85"/>`;g.ear=[200-rx*.6,hy-ry*.65]}
  else if(a.ears==='point'){const fill=c.ear;s=`<path d="M${200-rx*.24},${hy-ry*.84} L${200-rx*.6},${hy-ry*1.42} L${200-rx*.84},${hy-ry*.5} Z" fill="${fill}" stroke="${L}" stroke-width="11" stroke-linejoin="round"/><path d="M${200-rx*.24},${hy-ry*.84} L${200-rx*.6},${hy-ry*1.42} L${200-rx*.84},${hy-ry*.5} Z" fill="${earG}" stroke="${fill}" stroke-width="7" stroke-linejoin="round"/><path d="M${200-rx*.36},${hy-ry*.82} L${200-rx*.6},${hy-ry*1.22} L${200-rx*.74},${hy-ry*.62} Z" fill="${c.earIn}"/><path d="M${200-rx*.58},${hy-ry*.72} l-2,-14 M${200-rx*.64},${hy-ry*.7} l-6,-11" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".8"/>`;g.ear=[200-rx*.55,hy-ry*.7]}
  else if(a.ears==='gsd'){s=`<path d="M${200-rx*.2},${hy-ry*.86} L${200-rx*.66},${hy-ry*1.78} Q${200-rx*.98},${hy-ry*1.1} ${200-rx*.9},${hy-ry*.42} Z" fill="${col}" stroke="${L}" stroke-width="2.6" stroke-linejoin="round"/><path d="M${200-rx*.36},${hy-ry*.86} L${200-rx*.66},${hy-ry*1.5} Q${200-rx*.84},${hy-ry*1.06} ${200-rx*.8},${hy-ry*.6} Z" fill="${c.earIn}"/><path d="M${200-rx*.6},${hy-ry*.8} l-3,-18 M${200-rx*.68},${hy-ry*.78} l-7,-14" stroke="#c9b6a6" stroke-width="2" stroke-linecap="round" opacity=".6"/>`;g.ear=[200-rx*.55,hy-ry*.7]}
  else if(a.ears==='round'){s=`<circle cx="${200-rx*.66}" cy="${hy-ry*.86}" r="${rx*.27}" fill="${col}" stroke="${L}" stroke-width="2.6"/><circle cx="${200-rx*.64}" cy="${hy-ry*.82}" r="${rx*.15}" fill="${c.earIn}"/><path d="M${200-rx*.9},${hy-ry*.98} a${rx*.27},${rx*.27} 0 0 1 ${rx*.38},${-rx*.14}" stroke="${c.spot||c.mane||L}" stroke-width="6" fill="none" stroke-linecap="round"/>`;g.ear=[200-rx*.6,hy-ry*.7]}
  else if(a.ears==='feather'){s=`<path d="M${200-rx*.5},${hy-ry*.82} C${200-rx*1.3},${hy-ry*.72} ${200-rx*1.36},${hy+ry*.4} ${200-rx*1.04},${hy+ry*.82} Q${200-rx*1.1},${hy+ry*.9} ${200-rx*.98},${hy+ry*.92} Q${200-rx*.94},${hy+ry*1.02} ${200-rx*.84},${hy+ry*.9} C${200-rx*.78},${hy+ry*.4} ${200-rx*.68},${hy-ry*.2} ${200-rx*.62},${hy-ry*.25} Z" fill="${col}" stroke="${L}" stroke-width="2.6" stroke-linejoin="round"/><path d="M${200-rx*1.12},${hy+ry*.2} q-4,10 2,18 M${200-rx*1.04},${hy+ry*.45} q-4,10 2,18 M${200-rx*.96},${hy-ry*.2} q-5,10 0,18" stroke="${L}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".7"/><path d="M${200-rx*.7},${hy-ry*.5} C${200-rx*1.05},${hy-ry*.3} ${200-rx*1.1},${hy+ry*.3} ${200-rx*.95},${hy+ry*.6}" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".25"/>`;g.ear=[200-rx*.55,hy-ry*.7]}
  else {s=`<path d="M${200-rx*.5},${hy-ry*.82} C${200-rx*1.35},${hy-ry*.7} ${200-rx*1.42},${hy+ry*.45} ${200-rx*1.08},${hy+ry*.95} C${200-rx*.95},${hy+ry*1.05} ${200-rx*.82},${hy+ry*.4} ${200-rx*.62},${hy-ry*.25} Z" fill="${col}" stroke="${L}" stroke-width="2.6" stroke-linejoin="round"/><path d="M${200-rx*1.12},${hy+ry*.62} l-6,10 M${200-rx*1.02},${hy+ry*.8} l-4,11" stroke="${L}" stroke-width="2.2" stroke-linecap="round"/><path d="M${200-rx*.7},${hy-ry*.55} C${200-rx*1.1},${hy-ry*.4} ${200-rx*1.2},${hy+ry*.3} ${200-rx*1.02},${hy+ry*.7}" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".22"/>`;g.ear=[200-rx*.55,hy-ry*.7]}
  return side==='L'?`<g class="earL" data-z="ear">${s}</g>`:`<g class="earR" data-z="ear"><g transform="matrix(-1 0 0 1 400 0)">${s}</g></g>`;
 };
 const ears=ear('L')+ear('R');
 const back=!['drop','feather'].includes(a.ears);
 /* ---- head ---- */
 let head='';
 if(a.hasMane)head+=`<g class="mane"><g fill="${c.mane2}">${fluff(200,hy+8,rx*1.18,ry*1.2,22,30)}</g><g fill="url(#${U}Mn)">${fluff(200,hy+6,rx*1.02,ry*1.05,20,28)}</g>${fur(200,hy+6,rx*1.12,ry*1.14,0,Math.PI*2,30,16,c.mane2,.55,2.4,8)}</g>`;
 if(back)head+=ears;
 /* cheek tufts sit behind the head outline so the face reads as furry */
 const tufty=!a.hound&&!a.fluffy&&!a.hasMane;
 if(tufty){const tuft=s=>{const x0=200+s*rx*.9,y0=hy+ry*.05,d=s;return `<path d="M${f(x0)},${f(y0-ry*.22)} L${f(x0+d*rx*.2)},${f(y0-ry*.05)} L${f(x0+d*rx*.07)},${f(y0+ry*.06)} L${f(x0+d*rx*.22)},${f(y0+ry*.2)} L${f(x0+d*rx*.04)},${f(y0+ry*.3)} L${f(x0+d*rx*.14)},${f(y0+ry*.45)} L${f(x0-d*rx*.1)},${f(y0+ry*.5)}Z" fill="${s<0&&has('calico')?c.patch:s>0&&has('mask')?'#ffffff':c.coat}" stroke="${L}" stroke-width="2.4" stroke-linejoin="round"/>`};head+=tuft(-1)+tuft(1)}
 if(a.fluffy)head+=`<g fill="${c.coat}" stroke="${L}" stroke-width="2.6">${fluff(200,hy+6,rx*.98,ry*.98,20,17)}</g><path d="${hp}" fill="${coatG}"/>`;
 else head+=`<path d="${hp}" fill="${coatG}" stroke="${L}" stroke-width="2.6"/>`;
 head+=`<clipPath id="${U}h"><path d="${hp}"/></clipPath><g clip-path="url(#${U}h)">`;
 if(has('calico'))head+=`<path d="M${200-rx},${hy-ry*.3} Q${200-rx*.6},${hy-ry*1.1} ${200-rx*.05},${hy-ry*.95} Q${200-rx*.15},${hy-ry*.35} ${200-rx*.42},${hy+ry*.05} Q${200-rx*.8},${hy+ry*.1} ${200-rx},${hy}Z" fill="${c.patch}"/><path d="M${200+rx*.15},${hy-ry} Q${200+rx*.8},${hy-ry*1.05} ${200+rx},${hy-ry*.2} Q${200+rx*.7},${hy-ry*.25} ${200+rx*.55},${hy-ry*.5} Q${200+rx*.3},${hy-ry*.55} ${200+rx*.15},${hy-ry}Z" fill="${c.patch2}"/>`;
 if(has('tabbyhead'))head+=`<path d="M188,${hy-ry*.95} l3,16 M200,${hy-ry} v18 M212,${hy-ry*.95} l-3,16" stroke="${c.patch2||c.spot}" stroke-width="5" stroke-linecap="round"/>`;
 if(has('indie'))head+=`<ellipse cx="200" cy="${hy+ry*.55}" rx="${rx*.7}" ry="${ry*.6}" fill="${lightG}"/><ellipse cx="${200-rx*.34}" cy="${hy-ry*.42}" rx="9" ry="6" fill="${c.light}"/><ellipse cx="${200+rx*.34}" cy="${hy-ry*.42}" rx="9" ry="6" fill="${c.light}"/>`;
 if(has('blaze'))head+=`<path d="M194,${hy-ry} L190,${hy+ry*.4} L210,${hy+ry*.4} L206,${hy-ry}Z" fill="${c.light}"/>`;
 if(has('mask'))head+=`<path d="M${200-rx},${hy+ry*.05} Q${200-rx*.5},${hy-ry*.4} ${200-rx*.12},${hy-ry*.12} L200,${hy-ry*.9} L${200+rx*.12},${hy-ry*.12} Q${200+rx*.5},${hy-ry*.4} ${200+rx},${hy+ry*.05} L${200+rx},${hy+ry} L${200-rx},${hy+ry}Z" fill="#fff"/><ellipse cx="${200-rx*.38}" cy="${hy-ry*.5}" rx="9" ry="6" fill="#fff"/><ellipse cx="${200+rx*.38}" cy="${hy-ry*.5}" rx="9" ry="6" fill="#fff"/>`;
 if(has('saddle'))head+=`<path d="M${200-rx},${hy-ry*.1} Q200,${hy-ry*1.4} ${200+rx},${hy-ry*.1} Q${200+rx*.4},${hy-ry*.3} 200,${hy-ry*.55} Q${200-rx*.4},${hy-ry*.3} ${200-rx},${hy-ry*.1}Z" fill="${c.dark}" opacity=".85"/>`;
 if(has('rosette'))head+=rosettes(200,hy-ry*.62,rx*.62,ry*.22,big?6:5,3,big?5:4.5);
 if(has('lionface'))head+=`<ellipse cx="200" cy="${hy+ry*.5}" rx="${rx*.62}" ry="${ry*.52}" fill="${lightG}"/>`;
 /* fur texture along the crown and jaw, then one soft shading pass over every patch */
 head+=fur(200,hy+ry*.05,rx,ry,Math.PI*1.15,Math.PI*1.85,10,9,L,.3,2,21)+fur(200,hy,rx*.98,ry,Math.PI*.2,Math.PI*.8,7,8,L,.22,2,22);
 head+=`<path d="${hp}" fill="${shadeO}"/><ellipse cx="${200-rx*.32}" cy="${hy-ry*.62}" rx="${rx*.36}" ry="${ry*.18}" fill="#ffffff" opacity=".16"/>`;
 head+=`<g class="dirt" fill="${c.dirt}" opacity="0"><ellipse cx="${200-rx*.45}" cy="${hy-ry*.55}" rx="11" ry="7"/><circle cx="${200+rx*.55}" cy="${hy+ry*.3}" r="7"/></g></g>`;
 /* ---- eyes: .eye > .op (open eye) > .pu (pupil tracking) + .lid / .lid2 (eyelids) ; .sh = happy closed arc ; .brow ---- */
 const ey=hy-(a.hound?ry*.18:ry*.1),edx=rx*(a.hound?.42:.4);
 const ER=c.iris?(cat?[15,16]:[14,15]):a.hound?[11.5,12.5]:[14,16];
 const [R1,R2]=ER;g.eyes=[[200-edx,ey],[200+edx,ey]];g.er=R2;
 const lidC=s=>s==='L'?(c.lidL||c.lid||c.coat):(c.lidR||c.lid||c.coat);
 defs+=`<clipPath id="${U}ec"><ellipse rx="${R1+.4}" ry="${R2+.4}"/></clipPath>`;
 let eyeBase;
 if(c.iris)eyeBase=`<ellipse rx="${R1}" ry="${R2}" fill="url(#${U}Sc)"/><g class="pu"><ellipse rx="${R1-1.6}" ry="${R2-1.4}" fill="url(#${U}I)"/><ellipse rx="${cat?(big?5:4.6):5}" ry="${cat?(big?6.5:10.5):5}" fill="${deep}"/></g>`;
 else eyeBase=`<ellipse rx="${R1}" ry="${R2}" fill="url(#${U}I)"/><g class="pu"><ellipse rx="${R1*.55}" ry="${R2*.55}" fill="${deep}" opacity=".7"/></g>`;
 const eyeLine=mixc(c.eye,'#000000',.2);
 const eye=(x,side)=>`<g class="eye e${side}" transform="translate(${f(x)} ${f(ey)})"><g class="op"><ellipse rx="${R1+2.4}" ry="${R2+2.4}" fill="${L}" opacity=".28"/>${eyeBase}<ellipse cx="${f(-R1*.34)}" cy="${f(-R2*.4)}" rx="${f(R1*.32)}" ry="${f(R2*.28)}" fill="#fff"/><circle cx="${f(R1*.36)}" cy="${f(R2*.34)}" r="${f(R1*.13)}" fill="#fff" opacity=".85"/><path d="M${f(-R1*.6)},${f(R2*.5)} Q0,${f(R2*.95)} ${f(R1*.6)},${f(R2*.5)}" stroke="#ffffff" stroke-width="1.6" fill="none" opacity=".35"/><g clip-path="url(#${U}ec)"><g class="lid"><rect x="${-R1-4}" y="${-R2*3-2}" width="${R1*2+8}" height="${R2*2+2}" fill="${lidC(side)}"/><path d="M${-R1-4},${-R2} Q0,${f(-R2+3)} ${R1+4},${-R2}" stroke="${eyeLine}" stroke-width="3" fill="none"/></g><g class="lid2"><rect x="${-R1-4}" y="${R2}" width="${R1*2+8}" height="${R2*2}" fill="${lidC(side)}"/><path d="M${-R1-4},${R2} Q0,${f(R2-2)} ${R1+4},${R2}" stroke="${eyeLine}" stroke-width="1.6" fill="none" opacity=".6"/></g></g><ellipse rx="${R1}" ry="${R2}" fill="none" stroke="${eyeLine}" stroke-width="1.6" opacity=".55"/></g><path class="sh" d="M-13,3 Q0,-11 13,3" stroke="${eyeLine}" stroke-width="4.5" fill="none" stroke-linecap="round" opacity="0"/><g class="brow" transform="translate(0 ${f(-R2-9)})"><path d="M-8,1 Q0,-4 8,1" stroke="${mixc(L,'#000000',.15)}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55"/></g></g>`;
 if(has('mask')||has('saddle')||a.big)head+=`<g opacity="${has('mask')?.9:.5}"><path d="M${200-edx-14},${ey-16} q14,-8 28,0" stroke="${has('mask')?c.coat:c.spot||c.dark}" stroke-width="3" fill="none"/></g>`;
 head+=eye(200-edx,'L')+eye(200+edx,'R');
 /* ---- muzzle, nose, mouth, cheeks ---- */
 let ny,my;
 if(cat){ny=hy+ry*.28;my=hy+ry*.5;head+=`<circle cx="190" cy="${my-2}" r="${big?17:14}" fill="${lightG}"/><circle cx="210" cy="${my-2}" r="${big?17:14}" fill="${lightG}"/>${big?`<g fill="${c.spot||c.mane2}" opacity=".6"><circle cx="182" cy="${my-6}" r="1.8"/><circle cx="188" cy="${my}" r="1.8"/><circle cx="212" cy="${my}" r="1.8"/><circle cx="218" cy="${my-6}" r="1.8"/></g>`:`<g fill="${L}" opacity=".45"><circle cx="184" cy="${my-6}" r="1.3"/><circle cx="189" cy="${my-1}" r="1.3"/><circle cx="211" cy="${my-1}" r="1.3"/><circle cx="216" cy="${my-6}" r="1.3"/></g>`}<g class="wh" stroke="${big?'#fff':L}" stroke-width="1.8" stroke-linecap="round" opacity=".85" fill="none"><path d="M176,${my-6} q-18,-6 -36,-5 M176,${my} q-18,0 -37,6 M176,${my+4} q-14,4 -28,12 M224,${my-6} q18,-6 36,-5 M224,${my} q18,0 37,6 M224,${my+4} q14,4 28,12"/></g>`}
 else if(a.hound){const mc=hy+ry*.7;ny=mc+16;my=mc+34;head+=`<ellipse cx="200" cy="${mc}" rx="30" ry="44" fill="${lightG}" stroke="${L}" stroke-width="2.6"/><ellipse cx="200" cy="${mc}" rx="30" ry="44" fill="${shadeO}"/>`}
 else{const mc=hy+ry*.48;ny=mc-12;my=mc+8;head+=`<ellipse cx="200" cy="${mc}" rx="${rx*.55}" ry="${ry*.42}" fill="${has('saddle')?c.dark:lightG}" stroke="${L}" stroke-width="2.2"/>`+(has('saddle')?`<ellipse cx="200" cy="${mc+8}" rx="${rx*.4}" ry="${ry*.22}" fill="${c.light}" opacity=".35"/>`:`<ellipse cx="200" cy="${mc}" rx="${rx*.55}" ry="${ry*.42}" fill="${shadeO}"/>`)+`<g fill="${L}" opacity=".4"><circle cx="${200-rx*.3}" cy="${mc+2}" r="1.6"/><circle cx="${200-rx*.36}" cy="${mc+9}" r="1.6"/><circle cx="${200-rx*.24}" cy="${mc+8}" r="1.6"/><circle cx="${200+rx*.3}" cy="${mc+2}" r="1.6"/><circle cx="${200+rx*.36}" cy="${mc+9}" r="1.6"/><circle cx="${200+rx*.24}" cy="${mc+8}" r="1.6"/></g>`}
 g.nose=[200,ny];g.mouth=[200,my];g.cheek=[rx*.62,my-8];
 const chk=side=>{const x=200+(side==='L'?-1:1)*rx*.62;return `<g class="ch${side}" data-z="cheek"><circle cx="${f(x)}" cy="${my-8}" r="26" fill="transparent"/><ellipse class="bl" cx="${f(x)}" cy="${my-8}" rx="17" ry="12" fill="url(#${U}B)"/></g>`};
 head+=chk('L')+chk('R');
 const mk=mixc(c.eye,'#000000',.1);
 /* closed smile */
 head+=`<path class="mc" d="M185,${my} Q192.5,${my+9} 200,${my} Q207.5,${my+9} 215,${my}" stroke="${mk}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path class="ph" d="M200,${ny+6} V${my}" stroke="${mk}" stroke-width="2.8" stroke-linecap="round"/>`;
 /* open mouth (talk, yawn, eat, pant) with a tongue that can hang out */
 const mw=cat?(big?16:12):15;
 head+=`<g class="mo" transform="translate(200 ${my-2})" opacity="0"><g class="ms"><ellipse cx="0" cy="9" rx="${mw}" ry="13" fill="url(#${U}M)" stroke="${mk}" stroke-width="2"/><g class="tg"><path d="M${-mw*.62},12 Q0,4 ${mw*.62},12 L${mw*.6},22 Q0,32 ${-mw*.6},22Z" fill="url(#${U}T)"/><path d="M0,12 V24" stroke="#b81c18" stroke-width="1.5" opacity=".6"/></g>${big?'<path d="M-10,-1 l3,8 l3,-8 M4,-1 l3,8 l3,-8" fill="#fff"/>':'<path d="M-7,-1 h14 v2.5 h-14z" fill="#fff" opacity=".9"/>'}</g></g>`;
 /* big laughing smile */
 head+=`<g class="mh" opacity="0"><path d="M${200-mw-5},${my-2} Q200,${my+3} ${200+mw+5},${my-2} Q${200+mw+2},${my+24} 200,${my+26} Q${200-mw-2},${my+24} ${200-mw-5},${my-2}Z" fill="url(#${U}M)" stroke="${mk}" stroke-width="2.6" stroke-linejoin="round"/><path d="M${200-mw*.7},${my+18} Q200,${my+8} ${200+mw*.7},${my+18} Q${200+mw*.5},${my+26} 200,${my+26} Q${200-mw*.5},${my+26} ${200-mw*.7},${my+18}Z" fill="url(#${U}T)"/><path d="M${200-mw-1},${my} Q200,${my+5} ${200+mw+1},${my}" stroke="#fff" stroke-width="3" fill="none" opacity=".9"/></g>`;
 /* sad frown and surprised o */
 head+=`<path class="md" d="M188,${my+6} Q200,${my-3} 212,${my+6}" stroke="${mk}" stroke-width="3.2" fill="none" stroke-linecap="round" opacity="0"/>`;
 head+=`<g class="mO" opacity="0"><ellipse cx="200" cy="${my+5}" rx="6.5" ry="8.5" fill="url(#${U}M)" stroke="${mk}" stroke-width="2.4"/></g>`;
 head+=`<g class="nose" data-z="nose"><circle cx="200" cy="${ny}" r="24" fill="transparent"/>${cat?`<path d="M${big?189:192},${ny-6} L${big?211:208},${ny-6} L200,${ny+6}Z" fill="url(#${U}N)" stroke="${c.nose}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="197" cy="${ny-5}" rx="3" ry="1.6" fill="#fff" opacity=".6"/>`:`<path d="M183,${ny-6} Q200,${ny-16} 217,${ny-6} Q215,${ny+10} 200,${ny+13} Q185,${ny+10} 183,${ny-6}Z" fill="url(#${U}N)"/><path d="M190,${ny+1} q3,3 6,1 M210,${ny+1} q-3,3 -6,1" stroke="#000" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".45"/><ellipse cx="193" cy="${ny-7}" rx="6.5" ry="3" fill="#fff" opacity=".6"/><circle cx="207" cy="${ny-8}" r="1.6" fill="#fff" opacity=".5"/>`}</g>`;
 if(!back)head+=ears;
 g.neck=a.hound?top+20:hy+ry-6;g.ny=ny;g.my=my;
 /* ---- collar / bandana / badge ---- */
 const cy=a.cy,cw=a.cw,cs=a.hound?8:20,K=`url(#${U}K)`;
 let neck='';
 if(a.neck!=='badge'){
  neck=`<path d="M${200-cw},${cy} Q200,${cy+cs} ${200+cw},${cy} L${200+cw},${cy+13} Q200,${cy+cs+15} ${200-cw},${cy+13} Z" fill="${K}" stroke="#b81c18" stroke-width="2"/><path d="M${200-cw+4},${cy+3} Q200,${cy+cs+3} ${200+cw-4},${cy+3}" stroke="#ffffff" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round"/>`;
  if(a.neck==='bandana')neck+=`<path d="M${200-cw*.82},${cy+10} Q200,${cy+cs+12} ${200+cw*.82},${cy+10} L200,${cy+cs+74} Z" fill="${K}" stroke="#b81c18" stroke-width="2" stroke-linejoin="round"/><path d="M${200-cw*.5},${cy+cs+8} L200,${cy+cs+60}" stroke="#b81c18" stroke-width="1.6" opacity=".45"/><g fill="#fff" opacity=".92"><circle cx="186" cy="${cy+cs+20}" r="3.5"/><circle cx="214" cy="${cy+cs+20}" r="3.5"/><circle cx="200" cy="${cy+cs+40}" r="3.5"/><circle cx="200" cy="${cy+cs+10}" r="2.5"/></g>`;
  else neck+=`<g class="tag"><circle cx="200" cy="${cy+cs+24}" r="${a.hound?10:13}" fill="#fff" stroke="#E52521" stroke-width="3"/><circle cx="${200-(a.hound?3:4)}" cy="${cy+cs+20}" r="${a.hound?2.5:3}" fill="#fff"/><text x="200" y="${cy+cs+29}" text-anchor="middle" font-family="Nunito,Arial,sans-serif" font-weight="900" font-size="${a.hound?12:15}" fill="#E52521">P</text></g>`;
 }
 /* ---- arms ---- */
 const sy=a.hound?top+62:top+58;
 const pawF=has('mask')?'#fff':(c.paw||lightG);
 const arm=side=>{const ax=200+(side==='L'?-1:1)*w*.52;g['arm'+side]=[ax,sy+aw/2];
  return `<g class="arm${side}" data-z="paw"><g class="leg"><rect x="${ax-aw/2}" y="${sy}" width="${aw}" height="${398-sy}" rx="${aw/2}" fill="${coatG}" stroke="${L}" stroke-width="2.6"/><rect x="${ax-aw/2}" y="${sy}" width="${aw}" height="${398-sy}" rx="${aw/2}" fill="${shadeO}"/>${has('rosette')?`<circle cx="${ax-4}" cy="${sy+40}" r="4" fill="${c.spot}"/><circle cx="${ax+5}" cy="${sy+70}" r="3.5" fill="${c.spot}"/>`:''}</g><ellipse cx="${ax}" cy="400" rx="${aw*.78}" ry="14" fill="${pawF}" stroke="${L}" stroke-width="2.6"/><path d="M${ax-aw*.25},392 v9 M${ax+aw*.25},392 v9" stroke="${L}" stroke-width="2.2" stroke-linecap="round"/><g class="pads" opacity="0" fill="${c.pad}"><ellipse cx="${ax}" cy="402" rx="${aw*.3}" ry="6"/><circle cx="${ax-aw*.42}" cy="394" r="3.6"/><circle cx="${ax}" cy="391" r="3.6"/><circle cx="${ax+aw*.42}" cy="394" r="3.6"/></g></g>`};
 /* paws stretched forward, used when lying down */
 const lay=side=>{const ax=200+(side==='L'?-1:1)*w*.34,pw=aw*1.05;return `<g><path d="M${f(ax-pw*.55)},${396} Q${f(ax-pw*.6)},372 ${f(ax)},370 Q${f(ax+pw*.6)},372 ${f(ax+pw*.55)},396Z" fill="${coatG}" stroke="${L}" stroke-width="2.6"/><ellipse cx="${f(ax)}" cy="402" rx="${f(pw*.85)}" ry="15" fill="${pawF}" stroke="${L}" stroke-width="2.6"/><path d="M${f(ax-pw*.3)},393 v10 M${f(ax)},391 v11 M${f(ax+pw*.3)},393 v10" stroke="${L}" stroke-width="2.2" stroke-linecap="round"/></g>`};
 b._g=g;
 const sc=o.scale||1,tf=sc!==1?` transform="translate(200 405) scale(${sc}) translate(-200 -405)"`:'';
 const p3u=o.p3&&window.PET3D_PIC&&PET3D_PIC[b.id];
 return `<svg xmlns="http://www.w3.org/2000/svg"${p3u?' class="p3pic"':''} viewBox="0 0 400 430" preserveAspectRatio="xMidYMax meet"><defs>${defs}</defs><g${tf}>${p3u?`<image href="${p3u}" x="0" y="0" width="400" height="430" preserveAspectRatio="xMidYMax meet"/>`:''}<ellipse class="gsh" cx="200" cy="410" rx="${w*1.45}" ry="16" fill="url(#${U}G)"/><g class="all">${tailS}<g class="bodyg" data-z="belly">${body}</g><g class="head" data-z="head">${head}</g><g class="front">${neck}${arm('L')}${arm('R')}<g class="layp" opacity="0" data-z="paw">${lay('L')}${lay('R')}</g></g><g class="suds"></g>${o.extra||''}</g></g></svg>`;
}
const BADGE=`<svg width="100%" height="100%" viewBox="0 0 60 70"><path d="M30 3 L55 12 V34 C55 50 44 61 30 67 C16 61 5 50 5 34 V12Z" fill="#E52521" stroke="#fff" stroke-width="3"/><path d="M30 20 c-6 0-10 5-8 11 2 6 8 9 8 15 0-6 6-9 8-15 2-6-2-11-8-11z" fill="#fff"/><circle cx="20" cy="20" r="3.5" fill="#fff"/><circle cx="40" cy="20" r="3.5" fill="#fff"/><circle cx="14" cy="28" r="3" fill="#fff"/><circle cx="46" cy="28" r="3" fill="#fff"/></svg>`;
const petURL=(b,o)=>!o&&window.PET3D_PIC&&PET3D_PIC[b.id]?PET3D_PIC[b.id]:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(petSVG(b,'u'+b.id+(o?'x':''),o));

/* ---------- scene art: sceneSVG(setting,{night}) draws a 400x260 backdrop in greys, red and white ---------- */
function sceneSVG(s,o={}){
 const N=!!o.night,R='#E52521';
 const sky=N?['#16171c','#2a2b33']:['#ffffff','#e9e9ee'],g1=N?'#2a2b31':'#d9d9e0',g2=N?'#202126':'#c9c9d1';
 const b1=N?'#34353d':'#d9d9e0',b2=N?'#2b2c33':'#c4c4cc',b3=N?'#3d3e47':'#b4b4bd',ln=N?'#4a4b54':'#9a9aa4';
 const win=(x,y,w,h,lit)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${N?(lit?'#f4f4f6':'#22232a'):'#ffffff'}" stroke="${ln}" stroke-width="1.5"/>`;
 const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-34" width="8" height="34" fill="${N?'#3a3430':'#8a7564'}"/><circle cx="0" cy="-48" r="22" fill="${N?'#2f3a32':'#7fa385'}"/><circle cx="-14" cy="-38" r="15" fill="${N?'#2a352d':'#6f9677'}"/><circle cx="14" cy="-40" r="16" fill="${N?'#2a352d':'#6f9677'}"/></g>`;
 const pine=(x,y,s=1,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-12" width="6" height="12" fill="${N?'#3a3430':'#7a6556'}"/><path d="M0,-70 L18,-30 L8,-30 L22,-10 L-22,-10 L-8,-30 L-18,-30Z" fill="${c||(N?'#26322a':'#5f8a68')}"/></g>`;
 const stars=N?Array.from({length:24},(_,i)=>`<circle cx="${(i*67)%400}" cy="${(i*37)%90+6}" r="${i%3?1:1.6}" fill="#fff" opacity="${.4+(i%4)*.15}"/>`).join('')+`<circle cx="340" cy="38" r="16" fill="#f4f4f6"/><circle cx="348" cy="32" r="14" fill="${sky[0]}"/>`:'';
 const board=(x,y,w,t,fs=13)=>`<rect x="${x}" y="${y}" width="${w}" height="${fs+9}" rx="4" fill="${R}"/><text x="${x+w/2}" y="${y+fs+2}" text-anchor="middle" font-family="Nunito,Arial,sans-serif" font-weight="900" font-size="${fs}" fill="#fff">${t}</text>`;
 let k='';
 const ground=(y,c1=g1,c2=g2)=>`<rect x="0" y="${y}" width="400" height="${260-y}" fill="${c1}"/><rect x="0" y="${y}" width="400" height="4" fill="${c2}"/>`;
 if(s==='society'){
  k+=`<rect x="18" y="40" width="130" height="170" fill="${b1}"/><rect x="12" y="34" width="142" height="9" fill="${b3}"/>`;
  for(let r=0;r<5;r++)for(let c=0;c<4;c++)k+=win(28+c*30,52+r*30,20,18,(r+c)%3===0);
  for(let r=0;r<5;r++)k+=`<rect x="22" y="${72+r*30}" width="122" height="3" fill="${ln}"/>`;
  k+=`<rect x="170" y="70" width="110" height="140" fill="${b2}"/><rect x="165" y="64" width="120" height="8" fill="${b3}"/>`;
  for(let r=0;r<4;r++)for(let c=0;c<3;c++)k+=win(182+c*32,82+r*30,20,18,(r*c)%2===1);
  k+=ground(205)+`<rect x="0" y="196" width="300" height="12" fill="${b3}"/><rect x="300" y="150" width="8" height="58" fill="${ln}"/><rect x="380" y="150" width="8" height="58" fill="${ln}"/>`;
  for(let i=0;i<7;i++)k+=`<rect x="${312+i*10}" y="168" width="3" height="40" fill="${ln}"/>`;
  k+=board(300,132,88,'Shanti Niwas',11)+tree(330,206,.9)+`<rect x="70" y="214" width="40" height="5" rx="2" fill="${R}"/>`;
 }else if(s==='shelter'){
  k+=tree(40,190,1.1)+tree(370,192,1)+`<rect x="70" y="92" width="260" height="104" fill="${b1}"/><path d="M60,96 L200,52 L340,96Z" fill="${R}"/><path d="M80,96 L200,60 L320,96" stroke="#fff" stroke-width="3" fill="none"/>`;
  for(let i=0;i<4;i++)k+=`<rect x="${88+i*62}" y="130" width="44" height="58" rx="22" fill="${N?'#1e1f24':'#6d6e76'}"/><path d="M${92+i*62},150 h36 M${92+i*62},166 h36" stroke="${ln}" stroke-width="2"/>`;
  k+=board(150,102,100,'Aasra Ghar',13)+ground(194);
  for(let i=0;i<20;i++)k+=`<rect x="${i*20+4}" y="200" width="4" height="26" fill="${ln}"/>`;k+=`<rect x="0" y="206" width="400" height="3" fill="${ln}"/><rect x="0" y="218" width="400" height="3" fill="${ln}"/>`;
  k+=`<g transform="translate(330 236)"><path d="M-14,0 h28 a14,8 0 0 1-28,0z" fill="${R}"/></g>`;
 }else if(s==='gully'){
  k+=`<path d="M0,20 L120,70 L120,230 L0,260Z" fill="${b1}"/><path d="M400,20 L280,70 L280,230 L400,260Z" fill="${b2}"/>`;
  for(let i=0;i<3;i++){k+=`<path d="M${10+i*36},${60+i*13} l26,10 v34 l-26,-9z" fill="${N&&i===1?'#f4f4f6':(N?'#24252b':'#fff')}" stroke="${ln}" stroke-width="1.5"/>`;k+=`<path d="M${390-i*36},${60+i*13} l-26,10 v34 l26,-9z" fill="${N&&i===2?'#f4f4f6':(N?'#24252b':'#fff')}" stroke="${ln}" stroke-width="1.5"/>`}
  k+=`<path d="M10,170 L100,198 L100,214 L10,190Z" fill="${R}"/><path d="M20,174 L30,197 M40,180 L50,203 M60,186 L70,209 M80,192 L90,213" stroke="#fff" stroke-width="5"/>`;
  k+=`<path d="M120,230 L280,230 L400,260 L0,260Z" fill="${g1}"/><path d="M200,230 L200,260" stroke="${ln}" stroke-width="2" stroke-dasharray="6 6"/><path d="M0,40 Q200,90 400,36 M0,52 Q200,104 400,50" stroke="${N?'#55565e':'#6d6e76'}" stroke-width="1.5" fill="none"/>`;
  k+=`<rect x="160" y="120" width="80" height="110" fill="${b3}"/><rect x="186" y="170" width="28" height="60" fill="${N?'#1e1f24':'#6d6e76'}"/><rect x="170" y="132" width="20" height="20" fill="${N?'#f4f4f6':'#fff'}"/><rect x="210" y="132" width="20" height="20" fill="${N?'#24252b':'#fff'}"/>`;
 }else if(s==='festival'){
  k+=`<path d="M60,200 L60,96 L200,52 L340,96 L340,200Z" fill="${N?'#3a2b2c':'#fff'}" stroke="${ln}" stroke-width="2"/>`;
  for(let i=0;i<7;i++)k+=`<path d="M${60+i*40},96 L${80+i*40},96 L200,52Z" fill="${i%2?R:(N?'#4a4b54':'#f4f4f6')}" opacity=".95"/>`;
  k+=`<rect x="140" y="120" width="120" height="80" fill="${N?'#2a2b31':'#f4f4f6'}" stroke="${R}" stroke-width="4"/><circle cx="200" cy="158" r="16" fill="${R}"/>`;
  k+=`<path d="M0,40 Q100,70 200,40 Q300,70 400,40" stroke="${ln}" stroke-width="1.5" fill="none"/>`;
  for(let i=0;i<9;i++){const x=12+i*47,y=40+Math.sin((i/8)*Math.PI*2)*12+16;k+=`<g transform="translate(${x} ${y})"><rect x="-1" y="-14" width="2" height="8" fill="${ln}"/><ellipse rx="8" ry="11" fill="${i%2?R:'#fff'}" stroke="${R}" stroke-width="1.5"/>${N?`<circle r="14" fill="#fff" opacity=".18"/>`:''}</g>`}
  k+=ground(198)+`<rect x="10" y="166" width="44" height="34" fill="${b2}"/><path d="M6,166 h52 l-6,-14 h-40z" fill="${R}"/><rect x="346" y="166" width="44" height="34" fill="${b2}"/><path d="M342,166 h52 l-6,-14 h-40z" fill="${R}"/>`;
  for(let i=0;i<6;i++)k+=`<g transform="translate(${90+i*44} 214)"><path d="M-7,0 h14 l-3,-6 h-8z" fill="${R}"/><path d="M0,-7 q4,-6 0,-12 q-4,6 0,12z" fill="#fff" stroke="${R}" stroke-width="1"/></g>`;
 }else if(s==='cafe'){
  k+=`<rect x="40" y="60" width="320" height="140" fill="${b1}"/><rect x="34" y="52" width="332" height="10" fill="${b3}"/>`;
  k+=`<path d="M40,96 L360,96 L370,122 L30,122Z" fill="#fff" stroke="${ln}" stroke-width="1"/>`;for(let i=0;i<8;i++)k+=`<path d="M${40+i*40},96 h20 l2,26 h-24z" fill="${R}"/>`;
  k+=`<path d="M30,122 ${Array.from({length:17},(_,i)=>`q10,10 ${20.6},0`).join(' ')}" fill="${R}"/>`;
  k+=board(150,66,100,'Paws Café',14)+`<rect x="70" y="132" width="110" height="62" fill="${N?'#f4f4f6':'#fff'}" stroke="${ln}" stroke-width="3"/><rect x="220" y="132" width="44" height="68" fill="${N?'#1e1f24':'#6d6e76'}"/><rect x="286" y="132" width="56" height="44" fill="${N?'#24252b':'#fff'}" stroke="${ln}" stroke-width="3"/>`;
  k+=ground(198);
  for(const x of[90,300])k+=`<g transform="translate(${x} 232)"><ellipse cx="0" cy="-26" rx="26" ry="5" fill="${N?'#4a4b54':'#fff'}" stroke="${ln}" stroke-width="2"/><rect x="-2" y="-26" width="4" height="26" fill="${ln}"/><path d="M-36,0 v-22 h10 v22 M26,0 v-22 h10 v22" stroke="${R}" stroke-width="3" fill="none"/></g>`;
 }else if(s==='rooftop'){
  for(let i=0;i<9;i++){const h=40+((i*53)%70);k+=`<rect x="${i*46-6}" y="${150-h}" width="40" height="${h+20}" fill="${N?'#26272d':'#e3e3e8'}"/>`;if(N)k+=`<rect x="${i*46+6}" y="${160-h}" width="6" height="6" fill="#f4f4f6" opacity=".7"/>`}
  k+=`<rect x="0" y="160" width="400" height="100" fill="${g1}"/><rect x="0" y="150" width="400" height="14" fill="${b3}"/>`;
  k+=`<g transform="translate(70 140)"><rect x="-26" y="-50" width="52" height="56" rx="6" fill="${N?'#3d3e47':'#fff'}" stroke="${ln}" stroke-width="2"/><path d="M-26,-34 h52 M-26,-18 h52" stroke="${ln}" stroke-width="1.5"/><rect x="-20" y="6" width="6" height="14" fill="${ln}"/><rect x="14" y="6" width="6" height="14" fill="${ln}"/></g>`;
  k+=`<g transform="translate(310 184)"><rect x="-34" y="-30" width="68" height="40" rx="3" fill="${N?'#4a4b54':'#f4f4f6'}" stroke="${ln}" stroke-width="2"/><circle cx="-10" cy="-10" r="13" fill="none" stroke="${ln}" stroke-width="2"/><path d="M-10,-23 v26 M-23,-10 h26" stroke="${ln}" stroke-width="1.5"/><path d="M-40,6 h-80" stroke="#c78a5a" stroke-width="3"/></g>`;
  k+=`<path d="M120,120 L250,128" stroke="${ln}" stroke-width="1.5"/><rect x="146" y="121" width="22" height="30" fill="${R}"/><rect x="190" y="124" width="22" height="28" fill="#fff" stroke="${ln}"/><g transform="translate(250 112)"><ellipse rx="18" ry="10" fill="${N?'#6d6e76':'#fff'}" stroke="${ln}" stroke-width="2" transform="rotate(-25)"/><rect x="-2" y="4" width="4" height="40" fill="${ln}"/></g>`;
 }else if(s==='station'){
  k+=`<rect x="0" y="40" width="400" height="10" fill="${b3}"/>`;for(let i=0;i<6;i++)k+=`<rect x="${20+i*72}" y="50" width="6" height="110" fill="${ln}"/>`;
  k+=`<rect x="10" y="86" width="250" height="74" rx="10" fill="${N?'#3d3e47':'#f4f4f6'}" stroke="${ln}" stroke-width="2"/><rect x="10" y="132" width="250" height="8" fill="${R}"/>`;for(let i=0;i<6;i++)k+=`<rect x="${24+i*40}" y="98" width="26" height="24" rx="3" fill="${N?'#f4f4f6':'#c4c4cc'}" opacity="${N&&i%2?.4:1}"/>`;
  k+=`<rect x="0" y="160" width="400" height="10" fill="${b3}"/><rect x="0" y="170" width="400" height="90" fill="${g1}"/><rect x="0" y="170" width="400" height="5" fill="#fff" opacity=".7"/>`;
  k+=board(290,70,96,'Platform 4',13);
  k+=`<g transform="translate(320 214)"><rect x="-30" y="-14" width="60" height="6" fill="${R}"/><rect x="-30" y="-24" width="60" height="5" fill="${R}"/><rect x="-26" y="-8" width="4" height="10" fill="${ln}"/><rect x="22" y="-8" width="4" height="10" fill="${ln}"/></g>`;
  k+=`<g transform="translate(270 208)"><rect x="-2" y="-90" width="4" height="90" fill="${ln}"/><rect x="-12" y="-96" width="24" height="8" rx="3" fill="${N?'#f4f4f6':'#6d6e76'}"/></g>`;
 }else if(s==='highway'){
  k+=`<path d="M0,150 Q60,90 130,130 Q200,70 280,128 Q340,96 400,134 L400,170 L0,170Z" fill="${N?'#262a27':'#b9c9bb'}"/><path d="M0,166 Q90,120 190,160 Q290,120 400,160 L400,180 L0,180Z" fill="${N?'#2a312b':'#9fb8a4'}"/>`;
  k+=`<rect x="0" y="176" width="400" height="84" fill="${N?'#26272c':'#6d6e76'}"/><rect x="0" y="176" width="400" height="5" fill="${b3}"/>`;for(let i=0;i<8;i++)k+=`<rect x="${i*56}" y="214" width="30" height="5" fill="#fff"/>`;
  k+=pine(30,176,.9)+pine(370,176,1)+`<g transform="translate(300 176)"><rect x="-2" y="-58" width="4" height="58" fill="${ln}"/>${board(-40,-80,80,'Dhaba',13).replace(/x="(-?\d+)"/g,(m,a)=>`x="${a}"`)}</g><g transform="translate(90 176)"><path d="M-10,0 v-20 a10,10 0 0 1 20,0 v20z" fill="#fff" stroke="${ln}" stroke-width="2"/><rect x="-10" y="-22" width="20" height="7" fill="${R}"/></g>`;
 }else if(s==='forest'){
  k+=`<path d="M0,130 Q100,80 200,120 Q300,70 400,118 L400,260 L0,260Z" fill="${N?'#1f2621':'#c6d4c8'}"/>`;
  for(let i=0;i<9;i++)k+=pine(10+i*50,150+(i%2)*10,.9+(i%3)*.15,N?'#24302a':'#88a88e');
  k+=`<rect x="0" y="180" width="400" height="80" fill="${N?'#22281f':'#a9bf9f'}"/><path d="M150,260 Q200,210 250,180 L270,180 Q230,214 220,260Z" fill="${N?'#3a3430':'#d8c7b2'}"/>`;
  for(let i=0;i<6;i++)k+=pine(20+i*72,236,1.2+(i%2)*.2);
  k+=`<circle cx="120" cy="226" r="14" fill="${N?'#26322a':'#6f9677'}"/><circle cx="300" cy="230" r="16" fill="${N?'#26322a':'#6f9677'}"/>`;
 }else if(s==='sanctuary'){
  k+=`<path d="M0,150 Q80,110 170,140 Q250,100 400,138 L400,260 L0,260Z" fill="${N?'#2a2a24':'#e6e2d4'}"/><path d="M230,170 Q260,120 300,128 Q340,118 360,170Z" fill="${N?'#3d3e47':'#b4b4bd'}"/><path d="M250,170 Q270,140 300,146" stroke="${ln}" stroke-width="2" fill="none"/>`;
  k+=`<rect x="0" y="170" width="400" height="90" fill="${N?'#2a2b22':'#d6d0b8'}"/>`;
  const acacia=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0,0 L0,-40 L-14,-56 M0,-40 L12,-58" stroke="${N?'#3a3430':'#7a6556'}" stroke-width="5" fill="none"/><ellipse cx="0" cy="-62" rx="44" ry="11" fill="${N?'#2f3a32':'#8fa889'}"/></g>`;
  k+=acacia(70,186,1)+acacia(360,196,.8);
  k+=`<g transform="translate(170 196)"><rect x="-20" y="-80" width="4" height="80" fill="${ln}"/><rect x="16" y="-80" width="4" height="80" fill="${ln}"/><path d="M-20,-60 L20,-30 M20,-60 L-20,-30" stroke="${ln}" stroke-width="2"/><rect x="-28" y="-98" width="56" height="20" fill="${N?'#3d3e47':'#fff'}" stroke="${ln}" stroke-width="2"/><path d="M-32,-98 L0,-116 L32,-98Z" fill="${R}"/></g>`;
  k+=board(250,190,100,'Sanctuary',13);
  for(let i=0;i<14;i++)k+=`<path d="M${i*30+8},250 q3,-12 6,0 q3,-10 6,0" stroke="${N?'#4a4b40':'#b8b094'}" stroke-width="2" fill="none"/>`;
 }else{k+=ground(190)}
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sk${s}${N?1:0}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="400" height="260" fill="url(#sk${s}${N?1:0})"/>${stars}${k}</svg>`;
}
const sceneURL=(s,o)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sceneSVG(s,o));

/* ---------- clue icons (40x40, white disc) ---------- */
const CLUE_ICON=(()=>{const R='#E52521',G='#6d6e76',L='#9a9aa4';const w=b=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="100%" height="100%"><circle cx="20" cy="20" r="19" fill="#fff"/>${b}</svg>`;
 return{
  packet:w(`<path d="M12,10 h16 l2,6 v14 h-20 v-14z" fill="#fff" stroke="${L}" stroke-width="2"/><path d="M12,16 h18" stroke="${R}" stroke-width="3"/><path d="M22,30 l3,-6 l3,6" fill="${G}"/>`),
  feather:w(`<path d="M11,30 Q14,12 30,9 Q26,24 11,30z" fill="#2a2a30"/><path d="M11,30 L26,13" stroke="#6d6e76" stroke-width="1.5"/>`),
  wetmark:w(`<path d="M20,8 C24,15 27,19 27,23 a7,7 0 0 1-14,0 c0-4 3-8 7-15z" fill="#c4c4cc"/><circle cx="12" cy="31" r="3" fill="#c4c4cc"/><circle cx="29" cy="31" r="2" fill="#c4c4cc"/>`),
  paw:w(`<ellipse cx="20" cy="25" rx="7" ry="6" fill="${R}"/><circle cx="12" cy="17" r="3" fill="${R}"/><circle cx="17" cy="12" r="3" fill="${R}"/><circle cx="23" cy="12" r="3" fill="${R}"/><circle cx="28" cy="17" r="3" fill="${R}"/>`),
  ball:w(`<circle cx="20" cy="20" r="11" fill="${R}"/><path d="M11,15 c6,1 12,7 12,15 M29,25 c-6,-1 -12,-7 -12,-15" stroke="#fff" stroke-width="2" fill="none"/>`),
  tag:w(`<circle cx="20" cy="22" r="9" fill="#fff" stroke="${R}" stroke-width="3"/><text x="20" y="26.5" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="11" fill="${R}">P</text><path d="M20,13 v-5" stroke="${G}" stroke-width="2"/>`),
  tyre:w(`<path d="M6,28 q7,-6 14,0 t14,0" stroke="#2a2a30" stroke-width="4" fill="none" stroke-dasharray="3 2"/><path d="M6,20 q7,-6 14,0 t14,0" stroke="#2a2a30" stroke-width="4" fill="none" stroke-dasharray="3 2"/>`),
  ticket:w(`<rect x="8" y="13" width="24" height="14" rx="2" fill="#fff" stroke="${R}" stroke-width="2"/><path d="M15,13 v14" stroke="${R}" stroke-dasharray="2 2"/><path d="M19,18 h10 M19,22 h7" stroke="${G}" stroke-width="2"/>`),
  cloth:w(`<path d="M9,12 h22 l-3,18 h-16z" fill="${R}"/><path d="M12,16 h16 M13,21 h14 M14,26 h12" stroke="#fff" stroke-width="1.5"/>`),
  crumbs:w(`<g fill="#c78a5a"><circle cx="12" cy="24" r="2.5"/><circle cx="18" cy="28" r="2"/><circle cx="24" cy="23" r="3"/><circle cx="29" cy="28" r="2"/><circle cx="20" cy="18" r="2"/><rect x="14" y="10" width="12" height="6" rx="2"/></g>`),
  hole:w(`<ellipse cx="20" cy="24" rx="12" ry="6" fill="#2a2a30"/><path d="M8,24 q2,-8 12,-8 q10,0 12,8" stroke="#8a7564" stroke-width="3" fill="none"/><circle cx="10" cy="14" r="2" fill="#8a7564"/><circle cx="31" cy="13" r="2" fill="#8a7564"/>`),
  note:w(`<rect x="10" y="8" width="20" height="25" rx="2" fill="#fff" stroke="${L}" stroke-width="2"/><path d="M14,14 h12 M14,19 h12 M14,24 h8" stroke="${G}" stroke-width="2"/><path d="M27,8 v6 h6" fill="#e9e9ee"/>`),
  chain:w(`<g fill="none" stroke="${G}" stroke-width="3"><ellipse cx="12" cy="20" rx="6" ry="4"/><ellipse cx="20" cy="20" rx="6" ry="4"/><ellipse cx="28" cy="20" rx="6" ry="4"/></g>`),
  rope:w(`<path d="M8,26 C14,8 22,34 32,14" stroke="#b89263" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M10,22 l3,2 M16,18 l2,3 M22,22 l3,1 M27,18 l2,3" stroke="#8a6a44" stroke-width="1.5"/>`),
  phone:w(`<rect x="13" y="7" width="14" height="26" rx="3" fill="#2a2a30"/><rect x="15" y="10" width="10" height="17" fill="${R}"/><circle cx="20" cy="30" r="1.5" fill="#fff"/>`),
  bell:w(`<path d="M12,26 q0,-14 8,-14 q8,0 8,14z" fill="${R}"/><rect x="10" y="25" width="20" height="3" rx="1.5" fill="${R}"/><circle cx="20" cy="30" r="2.5" fill="${G}"/>`),
  hair:w(`<path d="M10,26 q6,-14 10,-4 q4,-12 10,0 M12,30 q8,-10 16,-2" stroke="#c98b55" stroke-width="2.5" fill="none" stroke-linecap="round"/>`),
  key:w(`<circle cx="14" cy="20" r="6" fill="none" stroke="${G}" stroke-width="3"/><path d="M20,20 h12 v5 M27,20 v4" stroke="${G}" stroke-width="3" fill="none"/>`),
  footprint:w(`<ellipse cx="16" cy="22" rx="4.5" ry="8" fill="#6d6e76"/><circle cx="16" cy="11" r="2" fill="#6d6e76"/><ellipse cx="25" cy="24" rx="4.5" ry="8" fill="#6d6e76" opacity=".7"/><circle cx="25" cy="13" r="2" fill="#6d6e76" opacity=".7"/>`),
  bangle:w(`<ellipse cx="20" cy="20" rx="11" ry="9" fill="none" stroke="${R}" stroke-width="4"/><ellipse cx="20" cy="20" rx="11" ry="9" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="2 3"/>`),
  leaf:w(`<path d="M10,30 Q10,10 30,10 Q30,30 10,30z" fill="#7fa385"/><path d="M10,30 L26,14" stroke="#fff" stroke-width="1.5"/>`),
  crate:w(`<rect x="9" y="11" width="22" height="19" fill="#c78a5a" stroke="#8a6a44" stroke-width="2"/><path d="M9,11 L31,30 M31,11 L9,30" stroke="#8a6a44" stroke-width="2"/>`),
  rock:w(`<path d="M8,28 L12,16 L20,11 L29,15 L32,28z" fill="#9a9aa4"/><path d="M12,16 L20,20 L29,15 M20,20 L22,28" stroke="#6d6e76" stroke-width="1.5" fill="none"/>`),
  wrapper:w(`<path d="M9,16 l5,-3 h12 l5,3 v8 l-5,3 h-12 l-5,-3z" fill="${R}"/><path d="M14,20 h12" stroke="#fff" stroke-width="2"/>`),
  snare:w(`<circle cx="20" cy="22" r="9" fill="none" stroke="${G}" stroke-width="2.5"/><path d="M20,13 L20,6 M17,8 h6" stroke="${G}" stroke-width="2.5"/><path d="M26,28 l5,4" stroke="${R}" stroke-width="3"/>`),
  pipe:w(`<rect x="7" y="16" width="26" height="9" rx="2" fill="#c78a5a"/><rect x="18" y="14" width="3" height="13" fill="#8a6a44"/><path d="M33,16 l-3,4 l3,5" stroke="${R}" stroke-width="2" fill="none"/>`),
  bottle:w(`<rect x="15" y="14" width="10" height="18" rx="3" fill="#c4c4cc" stroke="${G}" stroke-width="1.5"/><rect x="17" y="8" width="6" height="7" fill="${G}"/><rect x="15" y="20" width="10" height="5" fill="${R}"/>`),
  torch:w(`<rect x="9" y="17" width="16" height="8" rx="2" fill="#2a2a30"/><path d="M25,15 l7,-4 v18 l-7,-4z" fill="#6d6e76"/><path d="M32,13 l4,-2 M32,20 h4 M32,27 l4,2" stroke="${R}" stroke-width="1.5"/>`)
 }})();
const clueIcon=k=>CLUE_ICON[k]||CLUE_ICON.paw;

/* ---------- Rescue Run sprites (60x60, bottom aligned) ---------- */
const RUN_SVG=(()=>{const R='#E52521',G='#6d6e76',D='#2a2a30',L='#c4c4cc';const w=b=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" width="60" height="60">${b}</svg>`;
 return{
  scooter:w(`<circle cx="14" cy="50" r="7" fill="${D}"/><circle cx="46" cy="50" r="7" fill="${D}"/><path d="M6,44 Q6,28 22,28 h12 l4,14 h14 v6 h-46z" fill="${R}"/><rect x="12" y="24" width="18" height="5" rx="2" fill="${D}"/><path d="M44,42 l4,-24 h8" stroke="${G}" stroke-width="3" fill="none"/>`),
  puddle:w(`<ellipse cx="30" cy="52" rx="26" ry="7" fill="#9fb1c4"/><ellipse cx="24" cy="50" rx="10" ry="2.5" fill="#fff" opacity=".6"/>`),
  bucket:w(`<path d="M14,24 h32 l-4,32 h-24z" fill="${R}"/><path d="M14,24 q16,-16 32,0" stroke="${G}" stroke-width="2.5" fill="none"/><rect x="14" y="30" width="32" height="3" fill="#fff"/>`),
  auto:w(`<circle cx="12" cy="52" r="6" fill="${D}"/><circle cx="48" cy="52" r="6" fill="${D}"/><path d="M4,48 v-20 q0,-16 22,-18 h12 q14,2 18,18 v20z" fill="#3d8a4f"/><path d="M4,30 q2,-14 22,-16 h12 q12,2 16,16z" fill="${D}"/><rect x="26" y="30" width="24" height="12" fill="#e8f0e9"/>`),
  cart:w(`<circle cx="18" cy="50" r="8" fill="none" stroke="${G}" stroke-width="3"/><circle cx="42" cy="50" r="8" fill="none" stroke="${G}" stroke-width="3"/><rect x="6" y="30" width="48" height="12" fill="#c78a5a"/><circle cx="16" cy="26" r="5" fill="${R}"/><circle cx="28" cy="24" r="5" fill="#7fa385"/><circle cx="40" cy="26" r="5" fill="${R}"/>`),
  cow:w(`<rect x="10" y="28" width="38" height="20" rx="9" fill="#f4f4f6" stroke="${G}" stroke-width="2"/><rect x="14" y="44" width="5" height="12" fill="#f4f4f6" stroke="${G}"/><rect x="38" y="44" width="5" height="12" fill="#f4f4f6" stroke="${G}"/><ellipse cx="50" cy="28" rx="8" ry="7" fill="#f4f4f6" stroke="${G}" stroke-width="2"/><path d="M46,22 l-3,-6 M54,22 l3,-6" stroke="${G}" stroke-width="2"/><circle cx="22" cy="34" r="4" fill="${L}"/>`),
  cycle:w(`<circle cx="14" cy="46" r="10" fill="none" stroke="${D}" stroke-width="3"/><circle cx="46" cy="46" r="10" fill="none" stroke="${D}" stroke-width="3"/><path d="M14,46 L26,30 L40,30 L46,46 M26,30 L32,46 L40,30 M24,26 h6 M40,30 l2,-8 h6" stroke="${R}" stroke-width="3" fill="none"/>`),
  balloon:w(`<ellipse cx="22" cy="18" rx="10" ry="12" fill="${R}"/><ellipse cx="38" cy="22" rx="10" ry="12" fill="#fff" stroke="${R}" stroke-width="2"/><path d="M22,30 L30,56 M38,34 L30,56" stroke="${G}" stroke-width="1.5"/><rect x="24" y="50" width="12" height="8" fill="${G}"/>`),
  diya:w(`<path d="M10,46 h40 q-4,10 -20,10 q-16,0 -20,-10z" fill="${R}"/><path d="M30,44 q-8,-10 0,-24 q8,14 0,24z" fill="#fff" stroke="${R}" stroke-width="2"/>`),
  pipe:w(`<rect x="2" y="38" width="56" height="16" rx="4" fill="#c78a5a"/><rect x="20" y="36" width="5" height="20" fill="#8a6a44"/><rect x="40" y="36" width="5" height="20" fill="#8a6a44"/>`),
  dish:w(`<ellipse cx="30" cy="26" rx="20" ry="11" fill="#fff" stroke="${G}" stroke-width="2.5" transform="rotate(-20 30 26)"/><path d="M30,32 v24 M22,56 h16" stroke="${G}" stroke-width="3"/>`),
  trolley:w(`<rect x="8" y="22" width="44" height="22" fill="${L}" stroke="${G}" stroke-width="2"/><rect x="12" y="12" width="18" height="12" fill="${R}"/><rect x="32" y="16" width="16" height="8" fill="#fff" stroke="${G}"/><circle cx="16" cy="52" r="5" fill="${D}"/><circle cx="44" cy="52" r="5" fill="${D}"/>`),
  suitcase:w(`<rect x="12" y="22" width="36" height="32" rx="4" fill="${R}"/><path d="M24,22 v-6 h12 v6" stroke="${G}" stroke-width="3" fill="none"/><path d="M12,34 h36" stroke="#fff" stroke-width="2"/><circle cx="18" cy="56" r="3" fill="${D}"/><circle cx="42" cy="56" r="3" fill="${D}"/>`),
  vendor:w(`<rect x="8" y="32" width="44" height="18" fill="#c78a5a"/><path d="M4,32 h52 l-6,-14 h-40z" fill="${R}"/><path d="M14,18 h8 l-2,14 M38,18 h8 l-2,14" stroke="#fff" stroke-width="3"/><circle cx="16" cy="54" r="5" fill="${D}"/><circle cx="44" cy="54" r="5" fill="${D}"/>`),
  rock:w(`<path d="M6,56 L12,36 L28,26 L46,32 L54,56z" fill="#9a9aa4"/><path d="M12,36 L28,40 L46,32 M28,40 L30,56" stroke="${G}" stroke-width="2" fill="none"/>`),
  truck:w(`<rect x="2" y="16" width="38" height="32" fill="${R}"/><path d="M2,26 h38" stroke="#fff" stroke-width="2"/><path d="M40,26 h10 l8,10 v12 h-18z" fill="#f4f4f6" stroke="${G}" stroke-width="2"/><circle cx="14" cy="52" r="6" fill="${D}"/><circle cx="48" cy="52" r="6" fill="${D}"/>`),
  root:w(`<path d="M2,54 Q16,30 30,46 Q42,28 58,52" stroke="#8a6a44" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M30,46 l-4,8" stroke="#8a6a44" stroke-width="5" stroke-linecap="round"/>`),
  thorn:w(`<path d="M8,56 Q14,30 30,28 Q46,30 52,56z" fill="#6f9677"/><g stroke="#3d5a43" stroke-width="2"><path d="M18,40 l-6,-4 M26,34 l-2,-7 M36,34 l3,-7 M44,42 l7,-3 M30,46 l0,-6"/></g>`),
  jeep:w(`<rect x="4" y="28" width="52" height="18" rx="3" fill="#6d6e76"/><path d="M14,28 l4,-12 h22 l4,12" fill="none" stroke="${D}" stroke-width="3"/><rect x="4" y="34" width="52" height="4" fill="${R}"/><circle cx="16" cy="50" r="7" fill="${D}"/><circle cx="46" cy="50" r="7" fill="${D}"/>`),
  /* collectibles */
  g_water:w(`<path d="M10,36 h40 a20,13 0 0 1-40,0z" fill="${R}"/><ellipse cx="30" cy="36" rx="20" ry="5" fill="#cfe0f0"/><path d="M30,8 C35,16 38,20 38,24 a8,8 0 0 1-16,0 c0-4 3-8 8-16z" fill="#9fc0de"/>`),
  g_meal:w(`<path d="M10,36 h40 a20,13 0 0 1-40,0z" fill="${R}"/><ellipse cx="30" cy="34" rx="18" ry="7" fill="#fbfbf8"/><circle cx="24" cy="32" r="2" fill="#c78a5a"/><circle cx="34" cy="31" r="2" fill="#c78a5a"/><path d="M22,20 q2,-6 0,-10 M30,20 q2,-6 0,-10 M38,20 q2,-6 0,-10" stroke="${L}" stroke-width="2" fill="none"/>`),
  g_dish:w(`<ellipse cx="30" cy="40" rx="22" ry="8" fill="#fff" stroke="${R}" stroke-width="3"/><ellipse cx="30" cy="38" rx="16" ry="4" fill="#9fc0de"/><path d="M20,26 q6,-8 12,-2 l6,-4 -2,8 q-8,6 -16,-2z" fill="${G}"/>`),
  g_lantern:w(`<rect x="27" y="4" width="6" height="8" fill="${G}"/><rect x="18" y="12" width="24" height="34" rx="6" fill="#fff" stroke="${R}" stroke-width="3"/><path d="M30,20 q-6,8 0,16 q6,-8 0,-16z" fill="${R}"/><rect x="16" y="46" width="28" height="6" fill="${R}"/>`),
  g_pot:w(`<path d="M18,22 h24 q10,10 6,24 q-4,10 -18,10 q-14,0 -18,-10 q-4,-14 6,-24z" fill="#c76a4a"/><rect x="20" y="16" width="20" height="7" rx="2" fill="#a8553a"/><path d="M16,38 h28" stroke="#fff" stroke-width="2"/><path d="M30,4 C33,9 35,11 35,13 a5,5 0 0 1-10,0 c0-2 2-5 5-9z" fill="#9fc0de"/>`),
  heart:w(`<path d="M30,52 S8,38 8,22 a11,11 0 0 1 22,-4 a11,11 0 0 1 22,4 c0,16 -22,30 -22,30z" fill="${R}"/>`)
 }})();
const runGoalKey=g=>/meal/.test(g)?'g_meal':/dish/.test(g)?'g_dish':/lantern/.test(g)?'g_lantern':/pot/.test(g)?'g_pot':'g_water';

const BOWL=(food)=>`<svg viewBox="0 0 120 70" width="100%" height="100%"><g class="food">${food==='curd'?`<ellipse cx="60" cy="30" rx="38" ry="16" fill="#fbfbf8"/><g fill="#d9d9e0">${Array.from({length:14},()=>`<ellipse cx="${rnd(30,90).toFixed(0)}" cy="${rnd(20,36).toFixed(0)}" rx="2.6" ry="1.2" transform="rotate(${rnd(0,180).toFixed(0)})" transform-origin="center"/>`).join('')}</g><path d="M70 20c6-6 14-4 16 0-6 4-12 4-16 0z" fill="#3d8a4f"/><circle cx="46" cy="24" r="2.2" fill="#222"/><circle cx="52" cy="22" r="2" fill="#222"/>`:Array.from({length:9},(_,i)=>`<g transform="translate(${28+(i%5)*15+(i>4?8:0)} ${i>4?20:30}) rotate(${(i*37)%60-30})"><rect x="-8" y="-4" width="16" height="8" rx="3" fill="#b5896a"/><circle cx="-3" cy="0" r="1.2" fill="#8a654b"/><circle cx="3" cy="0" r="1.2" fill="#8a654b"/></g>`).join('')}</g><path d="M10 32h100c-2 18-22 32-50 32S12 50 10 32z" fill="#fff" stroke="#D9D9E0" stroke-width="3"/><path d="M14 44h92" stroke="${RED}" stroke-width="7"/><text x="60" y="62" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="9" fill="${RED}">PETIXA</text></svg>`;
const D1={
 rr(x,y,w,h,r){const c=this.cx;c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()},
 star(x,y,r){const c=this.cx;c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath()},
 ring(x,y,r){const c=this.cx,p=(now()/900)%1;c.strokeStyle=RED;c.globalAlpha=.9*(1-p);c.lineWidth=3;c.beginPath();c.arc(x,y,r+p*14,0,7);c.stroke();c.globalAlpha=1},
 pot(x,y){const c=this.cx;c.fillStyle='#3d8a4f';c.beginPath();c.ellipse(x-6,y-26,6,12,-.4,0,7);c.ellipse(x+6,y-26,6,12,.4,0,7);c.fill();c.fillStyle=RED;c.beginPath();c.moveTo(x-15,y-16);c.lineTo(x+15,y-16);c.lineTo(x+11,y);c.lineTo(x-11,y);c.fill();c.fillStyle=this.cx.fillStyle='#b81c18';c.fillRect(x-16,y-18,32,5)},
 sheet(x,y,cover){const c=this.cx,w=this.W*.07,h=this.H*.16;c.fillStyle='#f4f4f6';c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x+w/2,y);c.lineTo(x+w/2+4,y+h);for(let k=0;k<4;k++)c.lineTo(x+w/2-(k+.5)*w/4,y+h-(k%2?0:8));c.lineTo(x-w/2-4,y+h);c.closePath();c.fill();c.fillStyle=RED;c.fillRect(x-w/2,y+h*.3,w,4)},
 scooter(x,y,s){const c=this.cx;s=Math.max(.6,s*1.2);c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#1c1c20';c.beginPath();c.arc(-38,-14,14,0,7);c.arc(42,-14,14,0,7);c.fill();c.fillStyle='#8a8b93';c.beginPath();c.arc(-38,-14,6,0,7);c.arc(42,-14,6,0,7);c.fill();c.fillStyle=RED;c.beginPath();c.moveTo(-58,-28);c.quadraticCurveTo(-60,-58,-20,-56);c.lineTo(10,-56);c.lineTo(20,-30);c.lineTo(48,-30);c.quadraticCurveTo(58,-30,56,-20);c.lineTo(-56,-20);c.closePath();c.fill();c.fillStyle='#2a2a30';this.rr(-46,-64,40,9,4);c.fill();c.strokeStyle='#8a8b93';c.lineWidth=5;c.beginPath();c.moveTo(28,-32);c.lineTo(38,-74);c.stroke();c.lineWidth=4;c.beginPath();c.moveTo(28,-76);c.lineTo(50,-76);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(42,-68,6,0,7);c.fill();c.restore()},
 watchman(x,y,run){const c=this.cx,u=this.H*.0018,T=now()/1000;c.save();c.translate(x,y);c.scale(u,u);
  if(!run){c.fillStyle='#6d6e76';this.rr(-16,-10,32,40,10);c.fill();c.fillStyle='#b47e5b';c.beginPath();c.arc(4,-22,13,0,7);c.fill();c.fillStyle='#fff';c.fillRect(-9,-38,26,8);c.fillStyle=RED;c.fillRect(-9,-32,26,3);c.strokeStyle='#222';c.lineWidth=2.5;c.beginPath();c.moveTo(0,-22);c.lineTo(10,-22);c.stroke();c.fillStyle='#fff';c.font='900 16px Nunito,Arial';c.textAlign='left';for(let i=0;i<3;i++){const p=(T*.6+i/3)%1;c.globalAlpha=1-p;c.fillText('z',22+p*16+i*4,-40-p*30)}c.globalAlpha=1;c.restore();return}
  const sw=Math.sin(T*16);c.strokeStyle='#4a4b52';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(0,-50);c.lineTo(-14*sw,0);c.moveTo(0,-50);c.lineTo(14*sw,0);c.stroke();
  c.fillStyle='#6d6e76';this.rr(-15,-98,30,52,10);c.fill();c.strokeStyle='#6d6e76';c.lineWidth=8;c.beginPath();c.moveTo(-10,-90);c.lineTo(-34,-80+sw*6);c.stroke();
  c.strokeStyle='#5a4636';c.lineWidth=5;c.beginPath();c.moveTo(-34,-80+sw*6);c.lineTo(-60,-120);c.stroke();
  c.fillStyle='#b47e5b';c.beginPath();c.arc(0,-112,15,0,7);c.fill();c.fillStyle='#fff';c.fillRect(-15,-132,30,10);c.fillStyle=RED;c.fillRect(-15,-125,30,4);c.fillStyle='#222';c.fillRect(-10,-106,12,3);c.beginPath();c.arc(-6,-114,2,0,7);c.fill();c.restore()},
 burglar(x,y,flee){const c=this.cx,u=this.H*.002,T=now()/1000,st=this.stun>0&&this.state==='play';c.save();c.translate(x,y);c.scale(flee?-u:u,u);
  if(this.covered&&st){c.fillStyle='#f4f4f6';c.beginPath();c.moveTo(-30,0);c.quadraticCurveTo(-34,-120,0,-128);c.quadraticCurveTo(34,-120,30,0);for(let k=0;k<5;k++)c.lineTo(30-k*15,k%2?-8:0);c.fill();c.fillStyle='#222';c.beginPath();c.ellipse(-8,-96,4,7,0,0,7);c.ellipse(10,-96,4,7,0,0,7);c.fill();c.fillStyle=RED;c.fillRect(-30,-60,60,5)}
  else{const sp=st?0:flee?18:7,sw=Math.sin(T*sp)*(st?0:1),lean=flee?.1:.18;c.rotate(lean);
   c.strokeStyle='#1d1d22';c.lineWidth=10;c.lineCap='round';c.beginPath();c.moveTo(0,-46);c.lineTo(-12*sw,-4);c.lineTo(-12*sw+4,0);c.moveTo(0,-46);c.lineTo(12*sw,-4);c.lineTo(12*sw+4,0);c.stroke();
   c.fillStyle='#9a9ba3';c.beginPath();c.arc(-24,-84,20,0,7);c.fill();c.strokeStyle='#7a7b83';c.lineWidth=3;c.beginPath();c.moveTo(-30,-102);c.lineTo(-20,-98);c.stroke();
   c.save();this.rr(-14,-100,28,56,9);c.clip();c.fillStyle='#ededf1';c.fillRect(-14,-100,28,56);c.fillStyle='#2a2a30';for(let k=0;k<5;k++)c.fillRect(-14,-96+k*12,28,6);c.restore();
   c.strokeStyle='#2a2a30';c.lineWidth=8;c.beginPath();c.moveTo(6,-90);c.lineTo(22,-70+sw*4);c.stroke();
   c.fillStyle='#b98564';c.beginPath();c.arc(2,-114,15,0,7);c.fill();c.fillStyle='#1d1d22';c.fillRect(-14,-120,32,9);c.fillStyle='#fff';c.fillRect(4,-118,5,4);c.fillRect(11,-118,4,4);c.fillStyle='#2f2f35';c.beginPath();c.arc(2,-124,15,Math.PI,0);c.fill();c.fillRect(-14,-126,32,5);
   if(st){for(let i=0;i<3;i++){const a=T*4+i*2.1;c.fillStyle=RED;this.star(2+Math.cos(a)*22,-142+Math.sin(a)*6,7);c.fill()}}}
  c.restore()}
};

let AC=null,MS,VB,VA,NB,vbuf;
function ac(){
 if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{AC=new C()}catch(e){return null}
  MS=AC.createGain();MS.gain.value=.7;const CP=AC.createDynamicsCompressor();CP.threshold.value=-10;CP.knee.value=8;CP.ratio.value=6;CP.attack.value=.003;CP.release.value=.2;MS.connect(CP);CP.connect(AC.destination);VA=AC.createAnalyser();VA.fftSize=512;VB=AC.createGain();VB.connect(VA);VA.connect(MS);try{const sr=AC.sampleRate,n=Math.floor(sr*.9),ir=AC.createBuffer(2,n,sr);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<n;i++){const t=i/sr;d[i]=(Math.random()*2-1)*Math.exp(-t*7.5)*(t<.012?t/.012:1)*(1-t*.4)}}const CV=AC.createConvolver();CV.buffer=ir;const ld=AC.createDelay();ld.delayTime.value=.018;const hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=220;const lpf=AC.createBiquadFilter();lpf.type='lowpass';lpf.frequency.value=4800;const wet=AC.createGain();wet.gain.value=.22;VB.connect(ld);ld.connect(hp).connect(CV).connect(lpf).connect(wet).connect(MS)}catch(e){}vbuf=new Uint8Array(VA.fftSize);
  NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 if(AC.state==='suspended')AC.resume().catch(()=>{});
 recLoad();
 return AC;
}
/* ---------- real recorded pet sounds (public domain, CC0, from Freesound) ----------
   Only on the website version, where the files sit next to the game in /games/sounds/.
   Each entry is [start, end] in seconds inside the file. Anything missing falls back to the voice model. */
const RECS={bS:[.24,.56],bM:[.7,.95],bM2:[.05,.32],bM3:[0,.22],bL1:[.02,.28],bL2:[.02,.24],bL3:[0,.22],whn:[.2,2.12],whp:[0,.65],dyawn:[0,1.25],pant:[0,1.9],grl:[0,.7],snr:[0,1.55],snf:[.55,1.6],mw1:[.14,.95],mw2:[.16,1.2],pur:[0,4.4],tri:[.16,.8],crn:[.05,1.85],lap:[0,1.65],lck:[0,.76],roar:[.84,3.2],grnt:[1.74,2.14],howlH:[0,2.85],howlD:[.1,2.94],howlS:[.2,1.12],huf:[0,.46],hss:[0,.68],cyawn:[.1,2.4],tgr:[1,2.15],tgr2:[0,.55],clap:[0,.32],splash:[.22,1.92],shake:[.02,1.16],whoosh:[.02,1.06],boing:[.12,.9],win:[0,2.2],star:[0,.94],sparkle:[0,.32],lose:[0,2.14],whistle:[.04,.78],crash:[0,.22],click:[0,.24],scratch:[0,.68],beat:[0,.62],bounce:[1.08,1.36],pop:[.3,.72],scrub:[.48,3.46]};
const sfx=(k,o={})=>recP(k,o.at||0,Object.assign({dest:MS,v:.5},o));
const RB={};let RL=false;window.PetixaRec={RB,played:0};
function recLoad(){if(RL||!AC||!window.PETIXA_SITE||!window.fetch)return;RL=true;
 fetch('/games/sounds/list.json').then(r=>r.ok?r.json():[]).catch(()=>[]).then(L=>(Array.isArray(L)?L:[]).filter(k=>RECS[k]).forEach(k=>{fetch('/games/sounds/'+k+'.mp3').then(r=>r.ok?r.arrayBuffer():null).then(ab=>ab&&new Promise((res,rej)=>AC.decodeAudioData(ab,res,rej))).then(b=>{if(!b)return;const[s,e]=RECS[k],sr=b.sampleRate,i0=Math.floor(s*sr),i1=Math.min(b.length,Math.ceil(e*sr));let pk=0;for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c);for(let i=i0;i<i1;i++){const x=Math.abs(d[i]);if(x>pk)pk=x}}if(pk<.005)return;const n=AC.createBuffer(1,i1-i0,sr),o=n.getChannelData(0),g=.95/pk/b.numberOfChannels;for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c);for(let i=i0;i<i1;i++)o[i-i0]+=d[i]*g}RB[k]=n}).catch(()=>{})}))}
/* play a recording: o.r = speed/pitch, o.v = loudness, o.d = longest length, o.slice = play a random piece this long */
function recP(k,at=0,o={}){const b=RB[k];if(!b||!AC)return 0;const a=AC,r=o.r||1,t=a.currentTime+Math.max(0,at);let off=0,dur=b.duration;
 if(o.slice&&dur>o.slice){off=Math.random()*(dur-o.slice);dur=o.slice}if(o.d&&dur>o.d)dur=o.d;
 const s=a.createBufferSource();s.buffer=b;s.playbackRate.value=r;const g=a.createGain(),len=dur/r,v=o.v||.6;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.setValueAtTime(v,t+Math.max(.01,len-.035));g.gain.linearRampToValueAtTime(0,t+len);
 s.connect(g).connect(o.dest||VB);s.start(t,off);s.stop(t+len+.02);window.PetixaRec.played++;return len}
/* which recording each breed uses, and how fast it plays (lower = deeper, bigger dog) */
const RBARK={sheru:[['bM','bM3'],1],laddoo:[['bS','bM2'],1.1],veer:[['bL3'],1.05],raja:[['bL1'],1],kiki:[['bL2','bL1'],1.02],barf:[['bM3'],.92],bruno:[['bL3','bL1'],.9]};
const RMEOW={billu:[['mw1','mw2'],1],chiku:[['mw2','mw1'],1.07]};
const recK=()=>pet&&pet.vo?pet.vo:470;
/* ---------- each pet's own voice: real animal recordings, bundled with the game (see voices/CREDITS.txt) ---------- */
const VLEN={"sheru0":0.18,"sheru1":0.25,"sheru2":0.19,"sheru3":0.2,"sheru4":0.19,"laddoo0":0.17,"laddoo1":0.18,"laddoo2":0.19,"laddoo3":0.19,"laddoo4":0.17,"veer0":0.32,"veer1":0.3,"veer2":0.3,"veer3":0.3,"veer4":0.3,"kiki0":0.25,"kiki1":0.2,"kiki2":0.33,"barf0":0.25,"barf1":0.24,"barf2":0.27,"barf3":0.22,"raja0":0.29,"raja1":0.31,"raja2":0.27,"raja3":0.27,"bruno0":0.27,"bruno1":0.28,"bruno2":0.28,"bruno3":0.26,"bruno4":0.32,"billu0":0.8,"billu1":0.72,"billu2":0.82,"billu3":0.72,"chiku0":0.89,"chiku1":1.11,"chiku2":0.55,"chiku3":0.6,"trb":0.32,"trc":0.31,"cyel":0.37,"lion":2.21,"liong0":0.46,"liong1":0.46,"lionr":1.27,"leo":3.5,"leos":1.64,"leog":0.91,"leoh":0.27,"dgrl":0.7,"howl":3.1,"howls":1.19,"dwhn":0.69,"dwhs":0.3};
const VDIR=window.PETIXA_VOICES||'/games/voices/',VOK={},VWAIT=[];let VLAST={};
function vTrim(b){const d=b.getChannelData(0),sr=b.sampleRate;let pk=0;for(let i=0;i<d.length;i++){const x=Math.abs(d[i]);if(x>pk)pk=x}const th=pk*.012;let s=0,e=d.length-1;while(s<e&&Math.abs(d[s])<th)s++;while(e>s&&Math.abs(d[e])<th)e--;return[Math.max(0,s/sr-.003),Math.min(b.duration,e/sr+.01)]}
(()=>{const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!O||!window.fetch)return;let oc;try{oc=new O(1,1,44100)}catch(e){return}
 const get=(k,n=0)=>fetch(VDIR+k+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(ab=>new Promise((res,rej)=>{const p=oc.decodeAudioData(ab,res,rej);p&&p.catch&&p.catch(()=>{})})).then(b=>{RB['v_'+k]=b;VOK[k]=vTrim(b);for(let i=VWAIT.length-1;i>=0;i--)if(VWAIT[i].k===k){const w=VWAIT.splice(i,1)[0];if(performance.now()-w.t<1500)recV(k,Math.max(0,w.at-(performance.now()-w.t)/1000),w.o)}}).catch(()=>{if(n<2)setTimeout(()=>get(k,n+1),900);else VOK[k]=0});
 Object.keys(VLEN).forEach(k=>get(k))})();
/* play one of a pet's clips; never the same take twice in a row. Returns the length in seconds, or 0 when the file is missing */
function recV(k,at=0,o={}){if(Array.isArray(k)){const id=k.join();let c=pick(k),n=0;while(k.length>1&&c===VLAST[id]&&n++<8)c=pick(k);VLAST[id]=c;k=c}
 const a=ac();if(!a||VOK[k]===0||!VLEN[k])return 0;const r=o.r||1;if(!VOK[k]){VWAIT.push({k,at,o,t:performance.now()});return VLEN[k]/r}
 const[s0,e0]=VOK[k],t=a.currentTime+Math.max(0,at),dur=Math.min(e0-s0,o.d||9),len=dur/r,v=o.v||.6,s=a.createBufferSource(),g=a.createGain();s.buffer=RB['v_'+k];s.playbackRate.value=r;
 g.gain.setValueAtTime(v,t);if(dur<e0-s0-.01){g.gain.setValueAtTime(v,t+Math.max(.01,len-.12));g.gain.linearRampToValueAtTime(0,t+len)}
 s.connect(g).connect(o.dest||VB);s.start(t,s0,dur);window.PetixaRec.played++;window.PetixaRec.last=k;return len}
const vset=(id,n)=>Array.from({length:n},(_,i)=>id+i),VB_={sheru:vset('sheru',5),laddoo:vset('laddoo',5),veer:vset('veer',5),kiki:vset('kiki',3),barf:vset('barf',4),raja:vset('raja',4),bruno:vset('bruno',5)},VM_={billu:vset('billu',4),chiku:vset('chiku',4)};
const near=(p,lo=.93,hi=1.09)=>p?clamp(p/recK(),lo,hi):1;
const dogR=()=>pet&&pet.kind==='dog'?clamp(recK()/470,.82,1.22):1;
function env(g,t,v,a,d){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d)}
function tone(f,d,o={}){const a=ac();if(!a)return;const t=a.currentTime+(o.at||0);const os=a.createOscillator(),g=a.createGain();os.type=o.type||'sine';os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t+d);env(g,t,o.v||.2,o.a||.01,d);os.connect(g).connect(o.dest||MS);os.start(t);os.stop(t+d+.05)}
function noise(d,o={}){const a=ac();if(!a)return;const t=a.currentTime+(o.at||0);const s=a.createBufferSource();s.buffer=NB;const f=a.createBiquadFilter();f.type=o.type||'bandpass';f.frequency.setValueAtTime(o.f||1200,t);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+d);f.Q.value=o.q||1;const g=a.createGain();env(g,t,o.v||.3,o.a||.005,d);s.connect(f).connect(g).connect(o.dest||MS);s.start(t,Math.random()*.4);s.stop(t+d+.05)}
/* ---------- breed voices: every pet sound is built from a voice model (pitch contour + rough source + breath + 3 vocal-tract formants) ---------- */
const VOX={
 sheru:{f0:430,F:[640,1380,2600],r:.5,sub:.12,br:.24,len:.17},
 laddoo:{f0:760,F:[920,2100,3350],r:.32,sub:0,br:.2,len:.1,yap:1},
 veer:{f0:330,F:[540,1150,2450],r:.45,sub:.2,br:.26,len:.2,hound:1},
 kiki:{f0:350,F:[570,1230,2480],r:.3,sub:.22,br:.32,len:.2,soft:1},
 barf:{f0:470,F:[700,1300,2700],r:.28,sub:.1,br:.26,len:.2,talk:1},
 raja:{f0:315,F:[520,1100,2400],r:.55,sub:.25,br:.24,len:.21,hound:1},
 bruno:{f0:265,F:[480,1040,2350],r:.75,sub:.35,br:.26,len:.19,deep:1},
 billu:{f0:610,F:[1,1,1],r:.12,br:.14,cs:1},
 chiku:{f0:540,F:[1,1,1],r:.3,br:.2,cs:.93,chat:1},
 bagheera:{f0:118},
 simha:{f0:100}
};
const CURV={};
function shp(a,k){const key=k.toFixed(2);if(!CURV[key]){const n=1024,c=new Float32Array(n),d=1+k*6;for(let i=0;i<n;i++){const x=i/(n-1)*2-1;c[i]=Math.tanh(x*d)/Math.tanh(d)}CURV[key]=c}const w=a.createWaveShaper();w.curve=CURV[key];return w}
function ramp(par,t,len,pts){par.setValueAtTime(pts[0][1],t);for(let i=1;i<pts.length;i++)par.linearRampToValueAtTime(pts[i][1],t+pts[i][0]*len)}
/* o: len, v, P [[t,f0]], F [[t,f1,f2,f3]], A [[t,amp]], r roughness, sub subharmonic, br breath, vg voiced gain, vib/vd vibrato rate/depth, rf rough rate */
function vox(at,o){
 const a=ac();if(!a)return;const t=a.currentTime+Math.max(0,at),len=o.len,dest=o.dest||VB,nodes=[];
 const out=a.createGain();out.gain.setValueAtTime(0,t);for(const[u,v]of(o.A||[[0,0],[.06,1],[.5,.7],[1,0]]))out.gain.linearRampToValueAtTime(Math.max(0,v*o.v),t+u*len);
 const r=o.r||0,ws=shp(a,r*.9+.15);
 if(o.vg!==0){
  const mix=a.createGain();mix.gain.value=o.vg??1;
  const s1=a.createOscillator();s1.type='sawtooth';ramp(s1.frequency,t,len,o.P);s1.connect(mix);nodes.push(s1);
  const s2=a.createOscillator();s2.type='square';ramp(s2.frequency,t,len,o.P.map(([u,f])=>[u,f*1.007]));const g2=a.createGain();g2.gain.value=.3;s2.connect(g2).connect(mix);nodes.push(s2);
  if(o.sub){const s3=a.createOscillator();s3.type='sawtooth';ramp(s3.frequency,t,len,o.P.map(([u,f])=>[u,f/2]));const g3=a.createGain();g3.gain.value=o.sub;s3.connect(g3).connect(mix);nodes.push(s3)}
  const lf=a.createOscillator();lf.frequency.value=o.vib||(r>.5?31:6.5);const lg=a.createGain();lg.gain.value=o.P[0][1]*(o.vd??(.008+r*.035));lf.connect(lg);lg.connect(s1.frequency);lg.connect(s2.frequency);nodes.push(lf);
  let src=mix;
  if(r>.25){const am=a.createGain();am.gain.value=1-r*.3;const rl=a.createOscillator();rl.type='triangle';rl.frequency.value=o.rf||Math.max(18,o.P[0][1]/2.03);const rg=a.createGain();rg.gain.value=r*.45;rl.connect(rg).connect(am.gain);mix.connect(am);src=am;nodes.push(rl)}
  src.connect(ws);
 }
 const nz=a.createBufferSource();nz.buffer=NB;nz.loop=true;const ng=a.createGain();ng.gain.value=o.br??.15;nz.connect(ng);nodes.push(nz);
 const Q=o.Q||[5,8,10],Fg=o.Fg||[1,.55,.25];
 for(let k=0;k<3;k++){const bp=a.createBiquadFilter();bp.type='bandpass';bp.Q.value=Q[k];ramp(bp.frequency,t,len,o.F.map(x=>[x[0],x[k+1]]));const fg=a.createGain();fg.gain.value=Fg[k]*3;ws.connect(bp);ng.connect(bp);bp.connect(fg).connect(out)}
 const lp=a.createBiquadFilter();lp.type='lowpass';ramp(lp.frequency,t,len,o.F.map(x=>[x[0],x[1]*1.05]));const lpg=a.createGain();lpg.gain.value=o.body??.3;ws.connect(lp).connect(lpg).connect(out);
 out.connect(dest);const end=t+len+.08;nodes.forEach(n=>{n.start(t,n.buffer?Math.random()*.5:0);n.stop(end)});
 setTimeout(()=>{try{out.disconnect()}catch(e){}},(Math.max(0,at)+len+.5)*1000);
 return len;
}
const pv=()=>pet&&VOX[pet.id]?VOX[pet.id]:null;
/* a dog voice for the current pet (or a generic one for helper dogs in quests); p scales the pitch */
function dogV(p){const b=pet&&pet.kind==='dog'?VOX[pet.id]:null;if(b){const k=p?p/pet.vo:1;return{...b,f0:b.f0*k,F:b.F.map(x=>x*Math.pow(k,.3))}}const f0=(p||470)*.92,k=f0/430;return{...VOX.sheru,f0,F:VOX.sheru.F.map(x=>x*Math.pow(k,.5))}}
function bark(at=0,p,len=.17,v=.45){{const id=pet&&pet.kind==='dog'?pet.id:'sheru',L=recV(VB_[id]||VB_.sheru,at,{r:near(p)*rnd(.98,1.02),v:v*1.7});if(L)return L}const d=dogV(p),f=d.f0,[F1,F2,F3]=d.F,L=(d.yap?.75:1)*len*1.12;
 noise(.035,{f:F2*1.2,q:.8,v:v*.35,at,dest:VB});
 return vox(at,{len:L,v:v*(d.soft?.85:1),r:d.r,sub:d.sub,br:d.br*(d.soft?1.3:1),
  P:[[0,f*1.04],[.16,f*1.3],[.5,f*1.02],[1,f*.6]],
  F:[[0,F1*.55,F2*.72,F3],[.18,F1,F2,F3],[.6,F1*.92,F2*.96,F3],[1,F1*.5,F2*.74,F3*.9]],
  A:[[0,0],[.035,1],[.22,.88],[.65,.38],[1,0]]})}
function howl(at=0,len=1.3,v=.38,up=1){{const L=recV(len>.9?'howl':'howls',at,{r:(pet&&pet.kind==='dog'?clamp(dogR(),.88,1.12):1)*clamp(up,.95,1.06),v:v*1.5,d:Math.max(1,len*2)});if(L)return L}if(pet&&pet.kind==='dog'){const k=pet.id==='barf'?'howlH':(pet.id==='veer'||pet.id==='raja')&&len>.9?'howlD':len>1.6?'howlH':'howlS',L=recP(k,at,{r:dogR()*up*(k==='howlH'?1:1),v:v*1.4,d:Math.max(.6,len*1.6)});if(L)return L}const d=dogV(),f=d.f0,[F1,F2,F3]=d.F;
 return vox(at,{len,v,r:.12,sub:0,br:.22,vib:5.4,vd:.014,
  P:[[0,f*1.0],[.14,f*1.55*up],[.7,f*1.68*up],[1,f*1.15]],
  F:[[0,F1*.55,F2*.68,F3],[.2,F1*.95,F2*.86,F3],[.78,F1*.58,F2*.6,F3*.9],[1,F1*.42,F2*.5,F3*.85]],
  A:[[0,0],[.12,.75],[.8,.68],[1,0]]})}
function whine(at=0,len=.55,v=.24){if(pet&&pet.kind==='dog'){const L=recP('whn',at,{r:dogR(),d:Math.max(.6,len*1.5),v:v*2.2})||recV(len<.4?'dwhs':'dwhn',at,{r:clamp(dogR(),.92,1.12),v:v*1.9});if(L)return L}const d=dogV(),f=d.f0;
 return vox(at,{len,v,r:0,br:.08,vib:6.5,vd:.012,Q:[7,10,12],Fg:[.7,1,.35],
  P:[[0,f*2.3],[.3,f*2.75],[1,f*1.85]],F:[[0,330,2250,3200],[1,300,2050,3000]],A:[[0,0],[.12,.9],[.7,.6],[1,0]]})}
function yip(at=0,v=.35){{const id=pet&&pet.kind==='dog'?pet.id:'sheru',L=recV(VB_[id]||VB_.sheru,at,{r:1.13,v:v*1.3,d:.2});if(L)return L}const d=dogV(),f=d.f0,[F1,F2,F3]=d.F;
 return vox(at,{len:.2,v,r:.15,br:.15,P:[[0,f*1.9],[.25,f*2.7],[1,f*1.5]],F:[[0,F1*.8,F2*1.1,F3],[.3,F1*1.1,F2*1.15,F3],[1,F1*.6,F2*.9,F3]],A:[[0,0],[.05,1],[.4,.7],[1,0]]})}
function huff(at=0,v=.3,n=1){if(pet&&pet.kind==='dog'&&RB.huf){for(let i=0;i<n;i++)recP('huf',at+i*.2,{r:dogR()*rnd(.95,1.08),v:v*1.5});return}const d=dogV(),[F1,F2,F3]=d.F;for(let i=0;i<n;i++)vox(at+i*.17,{len:.13,v,vg:0,br:1,Q:[3,5,7],Fg:[1,.8,.35],P:[[0,100],[1,100]],F:[[0,F1*.9,F2,F3],[1,F1*.7,F2*.85,F3]],A:[[0,0],[.1,1],[.45,.5],[1,0]]})}
/* cats */
function catV(p){const b=pet&&pet.kind==='cat'?VOX[pet.id]:VOX.billu;const k=p&&pet&&pet.kind==='cat'?p/pet.vo:(p?p/640:1);return{...b,f0:b.f0*k,s:(b.cs||1)*Math.pow(k,.25)}}
function meow(at=0,p,len=.5,v=.45){{const id=pet&&VM_[pet.id]?pet.id:'billu',L=len<.25&&p>recK()*1.3?recV('cyel',at,{v:v*1.3}):recV(len<.3&&id==='chiku'?['chiku2','chiku3']:VM_[id],at,{r:near(p)*rnd(.985,1.015)*(len<.3?1.06:1),v:v*1.45,d:len<.3?.5:0});if(L)return L}const c=catV(p),f=c.f0,s=c.s;
 if(len<.3)return vox(at,{len:len*1.1,v,r:c.r,br:c.br,vib:6,P:[[0,f*.9],[.45,f*1.18],[1,f*.95]],F:[[0,360*s,1250*s,2900*s],[.5,820*s,1650*s,3100*s],[1,520*s,1120*s,2850*s]],A:[[0,0],[.12,.9],[.6,.8],[1,0]]});
 return vox(at,{len,v,r:c.r,br:c.br,vib:6,vd:.012,Q:[5,8,10],
  P:[[0,f*.82],[.12,f*.98],[.45,f*1.22],[.75,f*1.04],[1,f*.76]],
  F:[[0,320*s,1300*s,2800*s],[.12,430*s,2200*s,3300*s],[.4,950*s,1750*s,3100*s],[.72,700*s,1150*s,2900*s],[1,380*s,800*s,2600*s]],
  A:[[0,0],[.08,.5],[.3,1],[.75,.8],[1,0]]})}
function trill(at=0,v=.32){{const L=recV(pet&&pet.id==='chiku'?'trc':'trb',at,{r:rnd(.97,1.04),v:v*1.8});if(L)return L}const c=catV(),f=c.f0,s=c.s;
 return vox(at,{len:.3,v,r:.75,rf:23,br:.12,vib:6,P:[[0,f*1.05],[.6,f*1.38],[1,f*1.22]],F:[[0,400*s,1600*s,3000*s],[1,620*s,1900*s,3100*s]],A:[[0,0],[.1,1],[.75,.8],[1,0]]})}
function hiss(at=0,v=.3){if(pet&&pet.kind!=='dog'&&recP('hss',at,{r:pet.kind==='bigcat'?.8:1,v:v*1.6}))return;noise(.45,{type:'highpass',f:3200,q:.7,v,at,dest:VB})}
/* big cats */
function lionRoar(at=0,len=1.6,v=.6){if(pet&&pet.id==='bagheera'){const L=recV('leo',at,{v:v*1.35});if(L)return L}{const L=(len>1&&recP('roar',at,{v:v*1.3,d:Math.max(1.2,len*1.4)}))||recV('lion',at,{v:v*1.5});if(L)return L}const k=len/1.6;
 return vox(at,{len,v,r:1,sub:.5,br:.55,vib:27,vd:.05,rf:26,Q:[4,6,8],Fg:[1,.6,.3],body:.6,
  P:[[0,92],[.15,150],[.4,182],[.7,138],[1,68]],
  F:[[0,320,700,1500],[.3,540,1000,2050],[.7,440,860,1800],[1,270,600,1400]],
  A:[[0,0],[.12*k+.02,1],[.62,.88],[1,0]]})}
function grunt(at=0,v=.45,f0=110){{const L=pet&&pet.id==='bagheera'?recV(v>.38?['leoh','leos']:'leoh',at,{r:rnd(.96,1.04),v:v*1.4}):recV(['liong0','liong1'],at,{r:clamp(f0/102,.92,1.08),v:v*1.6});if(L)return L}return vox(at,{len:.42,v,r:1,sub:.45,br:.5,vib:24,vd:.04,rf:24,Q:[4,6,8],body:.6,P:[[0,f0*1.1],[.3,f0*1.25],[1,f0*.78]],F:[[0,340,760,1600],[1,290,640,1450]],A:[[0,0],[.08,1],[.45,.6],[1,0]]})}
function rumble(at=0,len=.8,v=.42,f0=105){if(pet&&pet.kind==='bigcat'){const L=recV(pet.id==='bagheera'?'leog':'lionr',at,{r:rnd(.96,1.04),v:v*1.5,d:Math.max(.5,len*1.3)});if(L)return L}return vox(at,{len,v,r:1,sub:.4,br:.45,vib:22,vd:.04,rf:22,Q:[4,6,8],body:.7,P:[[0,f0],[.5,f0*1.08],[1,f0*.9]],F:[[0,300,780,1700],[1,280,720,1600]],A:[[0,0],[.18,1],[.85,.85],[1,0]]})}
/* leopard 'sawing' call: rasping strokes, out (voiced) and in (breath) */
function sawing(at=0,n=5,v=.4){{const L=recV(n<3?'leos':'leo',at,{v:v*1.6});if(L)return L}let t=at;for(let i=0;i<n;i++){vox(t,{len:.3,v,r:1,sub:.35,br:.75,vib:26,vd:.05,rf:20,Q:[4,6,8],body:.5,P:[[0,128],[.4,140],[1,112]],F:[[0,420,950,1950],[1,360,820,1800]],A:[[0,0],[.1,1],[.6,.7],[1,0]]});vox(t+.32,{len:.2,v:v*.45,vg:0,br:1,Q:[3,4,6],P:[[0,90],[1,90]],F:[[0,500,1200,2400],[1,450,1100,2300]],A:[[0,0],[.3,1],[1,0]]});t+=.58}return t-at}
/* looping purr and pant are generated once as audio buffers (irregular breath cycles, not a buzzing oscillator) */
const LB={};
function purrBuf(big){const a=ac();const key='p'+(big?1:0);if(LB[key])return LB[key];const sr=a.sampleRate,inT=1.05,exT=1.45,T=inT+exT,L=sr*T|0,b=a.createBuffer(1,L,sr),d=b.getChannelData(0);let l1=0,l2=0,ph=0,pk=0;const rate=big?19:25.5,cut=big?.035:.06;
 for(let i=0;i<L;i++){const t=i/sr,inh=t<inT,r=rate*(inh?1.1:1)*(1+.04*Math.sin(t*9));ph=(ph+r/sr)%1;const e=Math.exp(-ph*4.5)*(inh?.6:1);const br=.3+.7*Math.pow(Math.sin(Math.PI*(inh?t/inT:(t-inT)/exT)),.6);const n=Math.random()*2-1;l1+=(n-l1)*cut;l2+=(l1-l2)*cut;d[i]=l2*e*br+Math.sin(2*Math.PI*ph)*e*br*.04;pk=Math.max(pk,Math.abs(d[i]))}
 for(let i=0;i<L;i++)d[i]=d[i]/pk*.8;return LB[key]=b}
function pantBuf(){const a=ac();if(LB.pant)return LB.pant;const sr=a.sampleRate,L=sr*1.6|0,b=a.createBuffer(1,L,sr),d=b.getChannelData(0);let pk=0,t0=0;const cyc=[];while(t0<1.6-.05){const o=.15+Math.random()*.03,g=.11+Math.random()*.02;cyc.push([t0,o,1]);cyc.push([t0+o,g,.55]);t0+=o+g}
 for(const[s,len,amp]of cyc){const a0=s*sr|0,n=len*sr|0;for(let i=0;i<n&&a0+i<L;i++){const p=i/n,e=Math.sin(Math.PI*Math.pow(p,.6))*amp;d[a0+i]+=(Math.random()*2-1)*e}}
 for(let i=0;i<L;i++)pk=Math.max(pk,Math.abs(d[i]));for(let i=0;i<L;i++)d[i]=d[i]/pk*.8;return LB.pant=b}
function purr(d=1.6){const a=ac();if(!a)return;if(pet&&pet.kind==='cat'&&recP('pur',0,{d,v:.55}))return;const t=a.currentTime,s=a.createBufferSource();s.buffer=purrBuf(pet&&pet.kind==='bigcat');const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=600;const g=a.createGain();env(g,t,.8,.2,d);s.connect(f).connect(g).connect(MS);s.start(t);s.stop(t+d+.1)}
function snore(at=0,v=.22){const a=ac();if(!a)return;if(pet&&pet.kind!=='bigcat'&&recP('snr',at,{r:pet.kind==='cat'?1.15:dogR(),v:v*2.2}))return;const t=a.currentTime+at,big=pet&&(pet.kind==='bigcat'||pet.vo<350);const s=a.createBufferSource();s.buffer=NB;s.loop=true;const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=big?380:620;f.Q.value=3;const am=a.createGain();am.gain.value=.5;const l=a.createOscillator();l.frequency.value=big?24:32;const lg=a.createGain();lg.gain.value=.5;l.connect(lg).connect(am.gain);const g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.6);g.gain.linearRampToValueAtTime(v*.8,t+1);g.gain.linearRampToValueAtTime(0,t+1.2);s.connect(f).connect(am).connect(g).connect(VB);s.start(t,Math.random()*.5);l.start(t);s.stop(t+1.3);l.stop(t+1.3);noise(.7,{f:big?300:450,q:.8,v:v*.35,at:at+1.35,dest:VB})}
function sniff(at=0){if(pet&&pet.kind!=='bigcat'&&recP('snf',at,{v:.5}))return;for(let i=0;i<3;i++)noise(.07,{f:2900,q:1.4,v:.22,at:at+i*.11,dest:VB})}
function scratchS(at=0){if(sfx('scratch',{at,v:.45}))return;for(let i=0;i<11;i++){noise(.045,{type:'highpass',f:1900,q:.7,v:.16,at:at+i*.075});if(i%3===0)noise(.06,{f:160,q:.8,v:.22,at:at+i*.075})}}
function lick(at=0){if(pet&&pet.kind!=='bigcat'&&recP('lck',at,{v:.5}))return;for(let i=0;i<3;i++)noise(.09,{f:1500,to:3000,q:2,v:.12,at:at+i*.3,dest:VB})}
const SND={
 whimper(){if(pet&&pet.kind==='dog'&&(recP('whp',0,{r:dogR()*.95,v:.5})||recV('dwhs',0,{v:.45})))return;pet&&pet.kind==='dog'?(whine(0),whine(.62,.5,.2)):pet&&pet.kind==='cat'?meow(0,pet.vo*1.1,.6,.3):rumble(0,.6,.3)},
 snore(){snore()},sniff(){sniff()},scratch(){scratchS()},lick(){lick()},
 happy(){[523,659,784,1047].forEach((f,i)=>tone(f,.2,{type:'triangle',v:.18,at:i*.08}))},
 giggle(){if(pet&&pet.kind==='dog'){huff(0,.32,4);yip(.95,.25)}else if(pet&&pet.kind==='cat')trill(0);else grunt(0,.35)},
 clap(){sfx('clap',{v:.55})||(noise(.09,{f:900,q:.7,v:.6}),noise(.06,{f:2200,q:.8,v:.3,at:.02}));pet&&pet.kind==='dog'?bark(.12,pet.vo*1.15,.13,.35):pet&&pet.kind==='cat'?trill(.1):grunt(.1,.3)},
 salute(){noise(.08,{f:2200,q:.6,v:.6});noise(.08,{f:2200,q:.6,v:.5,at:.12});tone(880,.18,{type:'square',v:.07,at:.25});tone(1320,.35,{type:'square',v:.07,at:.42})},
 boop(){noise(.09,{f:1900,to:700,q:1.2,v:.38,dest:VB});noise(.05,{f:900,q:1,v:.2,at:.11,dest:VB})},
 swat(){noise(.12,{f:1400,to:3400,q:1.5,v:.3});pet&&pet.kind==='bigcat'?grunt(.08,.4,pet.id==='simha'?100:125):meow(.1,pet?pet.vo*1.25:800,.18,.34)},
 nod(){bark(0,null,.12,.25);bark(.45,null,.12,.25)},
 crunch(at){if(recP('crn',at,{slice:.26,v:.55}))return;noise(.06,{type:'highpass',f:2600,v:.55,at});noise(.05,{type:'highpass',f:3200,v:.4,at:at+.07})},
 slurp(at){if(recP('lap',at,{slice:.3,v:.5}))return;noise(.18,{f:700,to:1800,q:3,v:.3,at})},
 place(){tone(520,.08,{v:.15});tone(780,.1,{v:.12,at:.06})},
 pop(){if(sfx('pop',{r:rnd(.9,1.15),v:.4}))return;tone(rnd(500,800),.06,{to:rnd(1200,1600),v:.18})},
 splash(){if(sfx('splash',{v:.5}))return;noise(.8,{f:700,to:2800,q:.6,v:.28})},
 shake(){if(sfx('shake',{v:.5}))return;for(let i=0;i<7;i++)noise(.07,{f:rnd(1200,2400),q:.6,v:.16,at:i*.07});noise(.12,{f:1600,q:.5,v:.12,at:.55})},
 whoosh(){if(sfx('whoosh',{v:.45}))return;noise(.45,{f:400,to:2200,q:2,v:.3})},
 bounce(){if(sfx('bounce',{v:.55}))return;tone(190,.15,{to:70,v:.45})},
 yawn(){if(!pet)return;if(pet.kind==='dog'&&recP('dyawn',0,{r:dogR(),v:.55}))return;if(pet.kind==='cat'&&recP('cyawn',0,{r:pet.id==='chiku'?1.07:1,v:.55}))return;if(pet.kind==='bigcat'){if(recP('cyawn',0,{r:.62,v:.5}))return;rumble(0,1.3,.3,pet.id==='simha'?95:115);return}const cat=pet.kind==='cat',f=cat?catV().f0*1.2:dogV().f0,F=cat?[1,1,1].map((x,i)=>[420,1300,2900][i]*catV().s):dogV().F;vox(0,{len:1.45,v:.3,r:.1,br:.55,vib:5,P:[[0,f*.9],[.3,f*1.15],[.72,f*.8],[.86,f*1.9],[1,f*1.25]],F:[[0,F[0]*.6,F[1]*.8,F[2]],[.35,F[0]*1.35,F[1]*1.1,F[2]],[.75,F[0],F[1]*.85,F[2]],[1,F[0]*.55,F[1]*.6,F[2]*.9]],A:[[0,0],[.22,.55],[.68,.8],[.84,.45],[.9,.6],[1,0]]})},
 sparkle(){if(sfx('sparkle',{v:.35}))return;[1568,2093,2637].forEach((f,i)=>tone(f,.25,{type:'triangle',v:.08,at:i*.07}))},
 win(){if(sfx('win',{v:.45}))return;[523,659,784,1047,1319].forEach((f,i)=>tone(f,.3,{type:'triangle',v:.16,at:i*.1}));tone(1568,.6,{type:'triangle',v:.14,at:.5})},
 lose(){if(sfx('lose',{v:.4}))return;[392,330,262].forEach((f,i)=>tone(f,.3,{type:'triangle',v:.16,at:i*.16}))},
 star(){if(sfx('star',{v:.4}))return;tone(1320,.12,{type:'triangle',v:.15});tone(1760,.2,{type:'triangle',v:.12,at:.08})},
 whistle(){const a=ac();if(!a)return;if(sfx('whistle',{v:.35}))return;for(const k of [0,.45]){const t=a.currentTime+k;const o=a.createOscillator();o.frequency.value=2400;const l=a.createOscillator();l.frequency.value=32;const lg=a.createGain();lg.gain.value=160;l.connect(lg).connect(o.frequency);const g=a.createGain();env(g,t,.12,.02,.38);o.connect(g).connect(MS);o.start(t);l.start(t);o.stop(t+.42);l.stop(t+.42)}},
 crash(){if(sfx('crash',{v:.55}))return;noise(.35,{f:2600,q:.5,v:.6});tone(120,.2,{to:50,v:.4});for(let i=0;i<4;i++)tone(rnd(1800,3200),.05,{v:.08,at:.05+i*.05,type:'triangle'})},
 click(){if(sfx('click',{v:.45}))return;noise(.03,{type:'highpass',f:4000,v:.6})},
 thud(){tone(140,.25,{to:60,v:.5});noise(.2,{f:400,v:.3})},
 yelp(){pet&&pet.kind==='cat'?meow(0,pet.vo*1.4,.22,.36):pet&&pet.kind==='bigcat'?grunt(0,.45):yip(0,.4)},
 beat(at=0){if(sfx('beat',{at,v:.6,r:rnd(.97,1.03)}))return;tone(70,.12,{v:.6,at});tone(60,.14,{v:.45,at:at+.18})},
 scrub(){if(sfx('scrub',{slice:.35,v:.35}))return;noise(.12,{f:rnd(1500,2500),q:2,v:.18})}
};

window.PetixaRec.SND=SND;window.PetixaRec.x=(n,...a)=>({howl,huff,hiss,grunt,rumble,lionRoar,meow,scratchS})[n](...a);

/* ---------- weather sounds for the 3D room: rain on the window and far thunder ---------- */
let RAIN=null;
function rainAmb(on){
 if(!AC||AC.state!=='running'){if(!on&&RAIN){try{RAIN.s.stop()}catch(e){}RAIN=null}return}
 if(on&&!RAIN){const a=AC,s=a.createBufferSource();s.buffer=NB;s.loop=true;const hp=a.createBiquadFilter();hp.type='highpass';hp.frequency.value=500;const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=5200;const g=a.createGain();g.gain.setValueAtTime(0,a.currentTime);g.gain.linearRampToValueAtTime(.075,a.currentTime+2);
  const lf=a.createOscillator();lf.frequency.value=.23;const lg=a.createGain();lg.gain.value=.025;lf.connect(lg).connect(g.gain);
  s.connect(hp).connect(lp).connect(g).connect(MS);s.start(0,Math.random());lf.start();RAIN={s,g,lf}}
 else if(!on&&RAIN){const r=RAIN;RAIN=null;const t=AC.currentTime;r.g.gain.cancelScheduledValues(t);r.g.gain.setValueAtTime(r.g.gain.value,t);r.g.gain.linearRampToValueAtTime(0,t+1);setTimeout(()=>{try{r.s.stop();r.lf.stop()}catch(e){}},1200)}
}
function thunder(){
 if(!AC||AC.state!=='running')return;const a=AC,t=a.currentTime,len=3.2+Math.random()*2;
 const s=a.createBufferSource();s.buffer=NB;s.loop=true;const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(900,t);lp.frequency.exponentialRampToValueAtTime(90,t+len);
 const g=a.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.5,t+.08);g.gain.exponentialRampToValueAtTime(.22,t+.5);g.gain.linearRampToValueAtTime(.3,t+.9);g.gain.exponentialRampToValueAtTime(.0001,t+len);
 s.connect(lp).connect(g).connect(MS);s.start(t,Math.random()*.5);s.stop(t+len+.1);
}

/* ================= core: state, pet, touch engine, care, voice, map ================= */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=100)=>v<a?a:v>b?b:v;
const rnd=(a,b)=>a+Math.random()*(b-a);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const now=()=>performance.now();
const ease=p=>p<.5?2*p*p:1-((-2*p+2)**2)/2;
const bell=p=>Math.sin(Math.PI*clamp(p,0,1));
const RED='#E52521';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const vib=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
const BR={};BREEDS_DATA.forEach(b=>BR[b.id]=b);
const QBY={};QUESTS_DATA.forEach(q=>QBY[q.id]=q);
const ENG_NAME={detective:'Detective Case',patrol:'Night Patrol',aasra:'Aasra Rescue',run:'Rescue Run',calm:'Calm Corner',choice:'Kindness Choice'};
const ENG_ICON={
 detective:'<svg viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="13" cy="13" r="8"/><path d="M19 19l7 7"/></svg>',
 patrol:'<svg viewBox="0 0 30 30" fill="currentColor"><path d="M19 4a11 11 0 1 0 8 17A9 9 0 0 1 19 4z"/></svg>',
 aasra:'<svg viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M4 14L15 5l11 9v12H4z"/><path d="M15 23s-5-3-5-6a2.5 2.5 0 0 1 5-1 2.5 2.5 0 0 1 5 1c0 3-5 6-5 6z" fill="currentColor"/></svg>',
 run:'<svg viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h10M2 15h9M4 21h8M16 6l9 9-9 9"/></svg>',
 calm:'<svg viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M15 25s-10-6-10-13a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 7-10 13-10 13z"/></svg>',
 choice:'<svg viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 27V15M15 15L6 6M15 15l9-9M6 12V6h6M24 12V6h-6"/></svg>'
};
const STAR_SVG='<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';
const LOCK_SVG='<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const imgCache={};
function petImg(b){if(!imgCache[b.id]){const im=new Image();im.src=petURL(b);imgCache[b.id]=im}return imgCache[b.id]}

/* ---------- state ---------- */
const KEY='petixa.squad.v2';
let S={stars:0,xp:0,active:null,starter:null,unl:[],done:[],testPets:false,testQuests:false,m:{},t:Date.now(),feedN:0};
const meters=id=>S.m[id]||(S.m[id]={hap:72,hun:64,cln:70});
/* test mode (unlock all pets, jump to any quest) is for the Petixa admin only; the server and database drop it for everyone else */
const testOn=k=>!!(ACCT.admin&&S[k]);
/* ALL_PETS_OPEN: true opens every pet for every player without touching saves. Set to false to go back to unlocking by quests. */
const ALL_PETS_OPEN=true;
const isUnl=b=>ALL_PETS_OPEN||testOn('testPets')||S.unl.includes(b.id);
const lvOf=xp=>Math.floor(Math.sqrt(xp/50))+1, xpFor=l=>50*(l-1)**2;
const otherStarter=()=>S.starter==='billu'?'sheru':'billu';
/* ---------- saving: signed-in players save to their account. On petixa.in visitors see the cover and must sign in to play;
   GKEY holds progress in this browser when the account cannot be reached, and is merged into the account later ---------- */
const GKEY='petixa.squad.guest',SITE=!!window.PETIXA_SITE;
/* member: this visitor has a Petixa account session. signedIn: their saved progress has loaded too. */
const ACCT={member:false,signedIn:false,admin:false,checked:false,db:null,doc:null,busy:false,again:false,t:0};
function guestRead(){let a=null,b=null;try{a=JSON.parse(localStorage.getItem(GKEY)||'null')}catch(e){}try{b=JSON.parse(sessionStorage.getItem(GKEY)||'null')}catch(e){}return a&&b?((+a.t||0)>=(+b.t||0)?a:b):a||b}
function guestWrite(){const j=JSON.stringify(S);try{localStorage.setItem(GKEY,j);sessionStorage.removeItem(GKEY)}catch(e){try{sessionStorage.setItem(GKEY,j)}catch(_){}}}
function legacyRead(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
function hasProg(o){return !!(o&&typeof o==='object'&&(+o.stars>0||+o.xp>0||(o.done&&o.done.length)||o.starter))}
function mergeSaves(a,b){
 if(!hasProg(a))return b;if(!hasProg(b))return a;
 const nw=(+a.t||0)>=(+b.t||0)?a:b,od=nw===a?b:a,r=Object.assign({},od,nw);
 r.stars=Math.max(+a.stars||0,+b.stars||0);r.xp=Math.max(+a.xp||0,+b.xp||0);
 r.unl=[...new Set([...(a.unl||[]),...(b.unl||[])])];r.done=[...new Set([...(a.done||[]),...(b.done||[])])];
 r.starter=nw.starter||od.starter;return r}
function save(){
 S.t=Date.now();
 if(ACCT.signedIn){if(!ACCT.t)ACCT.t=setTimeout(()=>pushNow(false),20000);return}
 guestWrite();
}
async function pushNow(keep){
 if(!ACCT.signedIn)return;clearTimeout(ACCT.t);ACCT.t=0;
 const js=JSON.stringify({...S,t:0});if(js===ACCT.last)return;
 if(ACCT.busy){ACCT.again=true;return}ACCT.busy=true;
 try{
  if(SITE){const r=await fetch('/api/game-progress',{method:'POST',credentials:'same-origin',keepalive:!!keep,headers:{'content-type':'application/json'},body:JSON.stringify({data:S})});if(r.status===401){ACCT.member=ACCT.signedIn=false;guestWrite();renderAcct()}else if(r.ok)ACCT.last=js}
  else if(ACCT.doc){await ACCT.doc.set({data:JSON.stringify(S),t:S.t});ACCT.last=js}
 }catch(e){}
 ACCT.busy=false;if(ACCT.again){ACCT.again=false;pushNow(false)}
}
function norm(){
 S.stars=Math.max(0,+S.stars||0);S.xp=Math.max(0,+S.xp||0);
 if(!Array.isArray(S.unl))S.unl=[];S.unl=S.unl.filter(id=>BR[id]);
 if(!Array.isArray(S.done))S.done=[];S.done=[...new Set(S.done.map(Number).filter(n=>QBY[n]))];
 if(!S.m||typeof S.m!=='object')S.m={};
 if(!S.day||typeof S.day!=='object')S.day={};
 if(!S.bed||typeof S.bed!=='object')S.bed={};
 if(!S.awake||typeof S.awake!=='object')S.awake={};
 if(S.starter&&!BR[S.starter])S.starter=null;
 if(S.starter&&!S.unl.includes(S.starter))S.unl.push(S.starter);
 if(!S.active||!BR[S.active]||!isUnl(BR[S.active]))S.active=S.starter;
 funNorm();
}
function decay(){
 const gone=clamp((Date.now()-(S.t||Date.now()))/1000,0,86400*3);
 for(const id in S.m){const m=S.m[id];m.hap=Math.max(Math.min(m.hap,25),m.hap-gone*.004);m.hun=Math.max(Math.min(m.hun,25),m.hun-gone*.006);m.cln=Math.max(Math.min(m.cln,25),m.cln-gone*.003)}
}
function load(d){
 const g=mergeSaves(guestRead(),legacyRead());
 if(g&&typeof g==='object')Object.assign(S,g);
 else try{const o=JSON.parse(localStorage.getItem('petixa.squad.v1')||'null');if(o&&+o.stars>0)S.stars=+o.stars}catch(e){}
 if(d&&typeof d==='object'&&d.xp!=null)Object.assign(S,d);
 norm();decay();
}
function applySave(o){
 const keep={...S};for(const k in S)delete S[k];
 Object.assign(S,{stars:0,xp:0,active:null,starter:null,unl:[],done:[],testPets:keep.testPets,testQuests:keep.testQuests,m:{},t:Date.now(),feedN:0,day:{}},o);
 norm();
 mountPet();renderStars();renderStats();renderLvl();
 if(!$('#cover').hidden)CV.fill();
}
async function acctInit(){
 let data=null,ok=false;ACCT.failed=false;
 try{
  if(SITE){
   const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),10000);
   const r=await fetch('/api/game-progress',{credentials:'same-origin',cache:'no-store',signal:ctl.signal});clearTimeout(to);
   const j=await r.json();ACCT.member=!!(j&&j.signedIn);if(r.ok&&ACCT.member){ok=true;data=j.data||null;ACCT.admin=j.isAdmin===true}
  }else if(window.claude&&window.claude.use){
   const db=await window.claude.use('db');
   if(db){const u=await window.claude.use('user');const id=u&&await u.id();
    if(id){ACCT.doc=db.doc('data/users/'+id+'/progress');
     const snap=await Promise.race([ACCT.doc.get(),new Promise((_,j)=>setTimeout(()=>j(new Error('timeout')),10000))]);
     ok=true;if(snap.exists){try{data=JSON.parse(snap.data().data)}catch(e){data=null}}}}
  }
 }catch(e){ok=false;ACCT.failed=true}
 ACCT.checked=true;
 if(ok){
  const local=hasProg(S)?JSON.parse(JSON.stringify(S)):null;
  const merged=mergeSaves(data,local);
  ACCT.signedIn=true;
  if(merged&&merged!==data)applySave(merged);else if(data)applySave(data);
  if(local&&merged!==data){pushNow(false)}
  try{sessionStorage.removeItem(GKEY);localStorage.removeItem(GKEY);localStorage.removeItem(KEY)}catch(e){}
 }
 renderAcct();
}
function pushSoon(){if(!ACCT.signedIn)return;clearTimeout(ACCT.t);ACCT.t=setTimeout(()=>pushNow(false),1500)}
function renderAcct(){
 ['#testTgl','#jumpTgl'].forEach(s=>{const t=$(s);if(t)t.hidden=!ACCT.admin});
 const box=$('#acct');if(!box)return;
 if(ACCT.signedIn){box.hidden=true}
 else if(ACCT.checked){box.hidden=false;
  $('#acctT').textContent=SITE?ACCT.member?'We could not reach your saved progress, so this visit is kept on this device for now.':'You are signed out. Sign in to keep your progress.':'Playing as a guest. Progress is saved on this device.';
  $('#acctB').hidden=!SITE||ACCT.member}
 const h=$('#helpSave');if(h)h.textContent=ACCT.signedIn?'You are signed in, so your progress saves to your account by itself.':SITE?'Sign in to play. Your stars, quests and pets are saved to your account, so you can carry on from any device.':'You can play right away. Progress is saved in this browser.';
 const hb=$('#menuDot');if(hb)hb.hidden=!(SITE&&!ACCT.member&&ACCT.checked);const ok=$('#acctOk');if(ok)ok.hidden=!ACCT.signedIn;
 if(!$('#cover').hidden)CV.label();
}
function goSignIn(){signInFor('/game')}
function signInFor(next){guestWrite();location.href='/login?next='+encodeURIComponent(next)}
/* true once we know nobody is signed in, so the cover can say so */
const signedOut=()=>SITE&&ACCT.checked&&!ACCT.failed&&!ACCT.member;

/* ---------- audio extras (base bank comes from the first version) ---------- */
function roar(at=0,len=1.1,v=.55){if(len<.75)return grunt(at,v,pet&&pet.id==='bagheera'?125:105);return lionRoar(at,len*1.45,v)}
function growl(at=0,len=.6,v=.4){if(pet&&pet.kind==='dog'){const L=recP('grl',at,{r:dogR()*.95,v:v*1.4,d:Math.max(.4,len)})||recV('dgrl',at,{r:clamp(dogR(),.85,1.1),v:v*1.5});if(L)return L}const f0=!pet||pet.kind==='bigcat'?(pet&&pet.id==='simha'?98:118):dogV().f0*.42;return rumble(at,len,v,f0)}
/* one call for "say something": every pet uses its own breed voice */
function voice(at=0,short=false,p){if(!pet)return;const id=pet.id,v=VOX[id]||{};
 if(pet.kind==='cat'){if(short&&Math.random()<.4)return trill(at);return meow(at,(p||pet.vo)*(short?1.15:1),short?.24:.55)}
 if(pet.kind==='bigcat')return id==='simha'?(short?grunt(at,.42):lionRoar(at,1.4,.5)):(short?grunt(at,.38,125):sawing(at,3,.38));
 if(v.talk&&!short&&Math.random()<.6)return howl(at,.55,.34,.85);
 return bark(at,p||pet.vo,short?.12:.17)}
/* a whole sentence in the pet's own voice; returns its length in seconds */
function breedPhrase(){const id=pet.id;let t=0;const b=(gap,k=1)=>{t+=(bark(t,pet.vo*k,.18)||.2)+gap},say_=(L,gap=.1)=>{t+=(typeof L==='number'?L:.6)+gap};
 switch(id){
  case'laddoo':for(let i=0;i<7;i++)b(i%3===2?.24:.05,i%3===2?1.08:1);break;
  case'sheru':b(.12);b(.38);b(.1);b(.12);b(.05);break;
  case'veer':b(.16);b(.3);say_(howl(t,.8,.34));break;
  case'raja':b(.26);b(.34);say_(howl(t,1.4,.36));break;
  case'kiki':b(.2);say_(whine(t,.5,.2),.12);b(.12);b(.1);break;
  case'barf':b(.08);b(.12);say_(howl(t,.5,.34,1.05),.12);say_(howl(t,1.4,.38));break;
  case'bruno':b(.2);b(.18);b(.34);say_(growl(t,.6,.34));break;
  case'billu':say_(meow(t,pet.vo,.55),.35);say_(trill(t),.12);say_(meow(t,pet.vo*1.05,.7));break;
  case'chiku':say_(trill(t),.06);say_(meow(t,pet.vo*1.05,.26),.12);say_(meow(t,pet.vo*1.08,.24),.12);say_(meow(t,pet.vo*.95,.62));break;
  case'simha':say_(lionRoar(t,1.6,.6),.15);for(let i=0;i<4;i++)say_(grunt(t,.5-i*.07,100-i*2),.16+i*.05);break;
  case'bagheera':say_(sawing(t,5,.44),.15);say_(growl(t,.7,.34));break;
  default:pet.kind==='cat'?say_(meow(t,pet.vo,.55)):(b(.17),b(.1));
 }return t}
/* tiny reaction noises when you touch the pet: breathy huffs, trills and grunts in its own voice */
const chirp=()=>{if(!pet)return;pet.kind==='dog'?(Math.random()<.5?huff(0,.28):bark(0,pet.vo*1.12,.09,.22)):pet.kind==='cat'?trill(0,.26):grunt(0,.3,pet.id==='simha'?105:125)};
const boing=()=>{sfx('boing',{v:.4})||noise(.12,{f:260,q:.8,v:.35});if(!pet)return;pet.kind==='dog'?yip(.05,.28):pet.kind==='cat'?meow(.05,pet.vo*1.2,.2,.3):grunt(.05,.35,pet.id==='simha'?100:122)};
let LP=null;
function loopOn(type){const a=ac();if(!a)return;if(LP&&LP.type!==type)loopOff(true);
 if(!LP){const s=a.createBufferSource(),big=pet&&pet.kind==='bigcat',rb=type==='purr'?(pet.kind==='cat'&&RB.pur):(pet.kind==='dog'&&RB.pant);s.buffer=rb||(type==='purr'?purrBuf(big):pantBuf());s.loop=true;s.playbackRate.value=type==='pant'?(rb?dogR():clamp(pet.vo/470,.8,1.25)):1;
  const f=a.createBiquadFilter(),f2=a.createBiquadFilter(),g=a.createGain();g.gain.value=0;
  if(type==='purr'){f.type='lowpass';f.frequency.value=big?320:560;f2.type='peaking';f2.frequency.value=big?140:240;f2.gain.value=6}
  else{const F=dogV().F;f.type='bandpass';f.frequency.value=F[1]*.95;f.Q.value=1.1;f2.type='peaking';f2.frequency.value=F[0];f2.Q.value=2;f2.gain.value=8}
  if(rb){f.type='lowpass';f.frequency.value=12000;f.Q.value=.7;f2.gain.value=0}
  s.connect(f).connect(f2).connect(g).connect(type==='pant'?VB:MS);s.start(0,Math.random()*.8);LP={type,s,g,rb:!!rb}}
 LP.g.gain.setTargetAtTime(LP.rb?(LP.type==='purr'?.5:.38):LP.type==='purr'?.75:.5,a.currentTime,.06)}
function loopOff(fast){if(!LP||!AC)return;const L=LP;LP=null;L.g.gain.setTargetAtTime(0,AC.currentTime,fast?.01:.08);setTimeout(()=>{try{L.s.stop()}catch(e){}},fast?60:600)}

/* ---------- pet mount ---------- */
const stage=$('#stage'),fx=$('#fx'),sayEl=$('#say');
let pet,P,G,AR;
const A={expr:null,blinkNext:0,blinkT:-1e4,squint:0,shake:null,wig:null,swat:null,paw:null,yawn:null,eat:null,jump:null,wagUntil:0,pantUntil:0,noseT:-1e4,listen:false,tp:0};
let busy=false,lastTouch=now(),lastYawn=0,lastNag=0,talking=false,lastRub=-1e4;
const M=()=>meters(pet.id);
const SPR={};
function spr(n,k=170,c=12){return SPR[n]||(SPR[n]={x:0,v:0,t:0,k,c})}
['sq:240:9','lean:70:11','hdy:220:12','hrot:55:10','htx:55:10','pux:180:16','puy:180:16','eL:300:7','eR:300:7','chs:260:8'].forEach(s=>{const[n,k,c]=s.split(':');spr(n,+k,+c)});
const PULLK=['hd','chL','chR','earL','earR','ns','bl','pL','pR','tl'];
PULLK.forEach(k=>{spr(k+'x',150,7);spr(k+'y',150,7)});
function stepSprings(dt){const n=4,h=dt/n;for(let i=0;i<n;i++)for(const k in SPR){const s=SPR[k];s.v+=(-s.k*(s.x-s.t)-s.c*s.v)*h;s.x+=s.v*h}}
function resetSprings(){for(const k in SPR){SPR[k].x=SPR[k].v=SPR[k].t=0}}
function mountPet(){
 pet=BR[S.active]||BR.sheru;AR=pet.art;renderBed();
 $('#petWrap').innerHTML='<div class="p3box">'+petSVG(pet,'m')+'</div>';
 const r=$('#petWrap svg');r.setAttribute('role','img');r.setAttribute('aria-label',pet.name+', the '+pet.breed+'. Rub, tap or press and hold to play.');
 P={svg:r,all:$('.all',r),tail:$('.tail',r),body:$('.bodyg',r),front:$('.front',r),head:$('.head',r),earL:$('.earL',r),earR:$('.earR',r),eyes:$$('.eye',r).map(e=>({op:$('.op',e),sh:$('.sh',e),pu:$('.pu',e)})),mc:$('.mc',r),mo:$('.mo',r),ms:$('.ms',r),nose:$('.nose',r),armL:$('.armL',r),armR:$('.armR',r),padsL:$('.armL .pads',r),padsR:$('.armR .pads',r),dirt:$$('.dirt',r),suds:$('.suds',r),chL:$('.chL',r),chR:$('.chR',r),lids:$$('.eye',r).map(e=>({lid:$('.lid',e),lid2:$('.lid2',e),brow:$('.brow',e)})),mh:$('.mh',r),md:$('.md',r),mO:$('.mO',r),tg:$('.tg',r),layp:$('.layp',r),bl:$$('.bl',r),gsh:$('.gsh',r)};
 {const nk=document.createElementNS('http://www.w3.org/2000/svg','g');nk.setAttribute('class','nk');while(P.front.firstChild&&P.front.firstChild!==P.armL)nk.append(P.front.firstChild);P.front.prepend(nk);P.nk=nk}
 G=pet._g;
 P.chC=[P.chL,P.chR].map(c=>{const ci=c&&c.querySelector('circle');return ci?[+ci.getAttribute('cx'),+ci.getAttribute('cy')]:[200,AR.hy]});
 P.anc={hd:[200,AR.hy],chL:P.chC[0],chR:P.chC[1],earL:G.ear,earR:[400-G.ear[0],G.ear[1]],ns:G.nose,bl:[200,AR.hound?318:340],pL:G.armL,pR:G.armR,tl:G.tail};
 $('#petName').textContent=pet.name;$('#petBreed').textContent=pet.breed;
 const wild=pet.kind==='bigcat',bo=$('#badgeOv');bo.hidden=!wild;bo.innerHTML=wild?BADGE:'';
 resetSprings();loopOff(true);renderStats();
 P.box=$('#petWrap .p3box');
 funMount();p3Mount();paintWorld();
}
function p3Mount(){const E=window.PET3D;if(!E||!P||!P.box)return;const p=E.get();if(!p.ok)return;p.attach(P.box);p.outfit=(S.fun&&S.fun.wear&&S.fun.wear[pet.id])||'none';p.noEnter=!$('#cover').hidden;p.load(pet,G).then(()=>hzSync(1)).catch(()=>document.documentElement.classList.remove('p3wait'))}
window.addEventListener('pet3d-ready',p3Mount);
let RP=null;const realOn=()=>!!(RP&&window.PET3D&&PET3D.cur&&PET3D.cur.ready&&PET3D.cur.id===pet.id);
function sp(x,y){if(realOn()){const w=clamp((400-y)/Math.max(1,400-AR.hy-20),0,1);x+=(RP.head[0]-200)*Math.min(1,w*1.6);y+=(RP.head[1]-AR.hy)*w}const m=P.svg.getScreenCTM();const r=stage.getBoundingClientRect();if(!m)return[r.width/2,r.height/2];const q=new DOMPoint(x,y).matrixTransform(m);return[q.x-r.left,q.y-r.top]}
function toSvg(cx,cy){const m=P.svg.getScreenCTM();if(!m)return{x:200,y:200};return new DOMPoint(cx,cy).matrixTransform(m.inverse())}
const sscale=()=>{const m=P.svg.getScreenCTM();return m?m.a:1};
function part(html,x,y,cls,style=''){const d=document.createElement('div');d.className='p '+cls;d.style.cssText=`left:${x}px;top:${y}px;${style}`;d.innerHTML=html;fx.append(d);return d}
const HEART=`<svg width="28" height="26" viewBox="0 0 24 22"><path d="M12 21S1 14 1 7a5.5 5.5 0 0 1 11-2 5.5 5.5 0 0 1 11 2c0 7-11 14-11 14z" fill="${RED}"/></svg>`;
const SPARK=`<svg width="24" height="24" viewBox="0 0 24 24"><path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" fill="${RED}"/></svg>`;
function hearts(n=6){const[x,y]=sp(200,G.nose[1]-60);for(let i=0;i<n;i++){const d=part(HEART,x+rnd(-60,60),y+rnd(-20,30),'heart',`--dx:${rnd(-40,40)}px;animation-delay:${i*90}ms;opacity:0`);setTimeout(()=>d.remove(),1800+i*90)}}
function trailHeart(cx,cy){const r=stage.getBoundingClientRect();const d=part(HEART,cx-r.left,cy-r.top,'trail',`width:22px;height:20px`);d.firstChild.setAttribute('width','22');d.firstChild.setAttribute('height','20');setTimeout(()=>d.remove(),1050)}
function sparks(n=8){for(let i=0;i<n;i++){const[x,y]=sp(200+rnd(-AR.w*1.1,AR.w*1.1),rnd(AR.hy-AR.hry,390));const d=part(SPARK,x,y,'spark',`animation-delay:${i*70}ms;opacity:0`);setTimeout(()=>d.remove(),1100+i*70)}}
let sayT=0;
function say(t,ms=1600){sayEl.textContent=t;sayEl.classList.add('on');clearTimeout(sayT);sayT=setTimeout(()=>sayEl.classList.remove('on'),ms)}
function toast(h,ms=2600){const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.innerHTML=h;document.body.append(d);setTimeout(()=>{d.style.transition='opacity .3s';d.style.opacity=0;setTimeout(()=>d.remove(),320)},ms)}
const hideHint=()=>{const h=$('#hint');if(h)h.style.opacity=0};

/* ---------- stats, stars, level ---------- */
const STATS=[['hap','Happiness'],['hun','Food'],['cln','Cleanliness']];
const STIC={hap:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill="#E52521"/></svg>',hun:'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 15h24a12 9 0 0 1-24 0z" fill="#E52521"/><path d="M8 14c2-4 14-4 16 0z" fill="#E52521" opacity=".45"/><rect x="11" y="24" width="10" height="3" rx="1.5" fill="#E52521"/></svg>',cln:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5s-7 7.6-7 12.2a7 7 0 0 0 14 0C19 10.1 12 2.5 12 2.5z" fill="#E52521"/><path d="M9 15a3 3 0 0 0 3 3" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'};
$('#stats').innerHTML=STATS.map(([k,l])=>`<div class="st" id="st-${k}" role="progressbar" aria-label="${l}" aria-valuemin="0" aria-valuemax="100"><span class="ring"><span class="ic">${STIC[k]}</span></span><span class="v">0%</span></div>`).join('');
function renderStats(){if(!pet)return;const m=M();for(const[k]of STATS){const el=$('#st-'+k),v=Math.round(m[k]);$('.v',el).textContent=v+'%';el.style.setProperty('--v',v);el.setAttribute('aria-valuenow',v);el.classList.toggle('low',v<25)}}
function add(k,v){const m=M();m[k]=clamp(m[k]+v);renderStats();save()}
function renderStars(bump){$('#starN').textContent=S.stars;$('#stars').setAttribute('aria-label',S.stars+' Kindness Stars');if(bump){const s=$('#stars');s.classList.add('bump');setTimeout(()=>s.classList.remove('bump'),250)}}
function addStars(n){flyStars(n);S.stars+=n;renderStars(true);save();pushSoon()}
function renderLvl(prevLv){const l=lvOf(S.xp),a=xpFor(l),b=xpFor(l+1);$('#lvN').textContent=l;$('#lvl').style.setProperty('--xp',((S.xp-a)/(b-a)*100).toFixed(1));$('#lvl').setAttribute('aria-label','Level '+l+', '+(S.xp-a)+' of '+(b-a)+' XP to the next level');$('#xpBar').style.width=((S.xp-a)/(b-a)*100).toFixed(1)+'%';$('#xpT').textContent=(S.xp-a)+' / '+(b-a)+' XP';$('#lvl').querySelector('.bar').setAttribute('aria-valuenow',Math.round((S.xp-a)/(b-a)*100));
 if(prevLv&&l>prevLv){const e=$('#lvl');e.classList.remove('up');void e.offsetWidth;e.classList.add('up');setTimeout(()=>toast('Level up! You reached Level '+l),900)}}

/* ---------- eye and head tracking ---------- */
let PT={x:0,y:0,t:-1e4};
addEventListener('pointermove',e=>{PT={x:e.clientX,y:e.clientY,t:now()}},{passive:true});
addEventListener('pointerdown',e=>{PT={x:e.clientX,y:e.clientY,t:now()}},{passive:true});

/* ---------- tactile touch engine: rub, tap, press and hold ---------- */
let GS=null;
function zoneKey(el){const z=el.dataset.z;if(z==='cheek')return el.classList.contains('chL')?'chL':'chR';if(z==='ear')return el.classList.contains('earL')?'earL':'earR';if(z==='paw')return el.classList.contains('armL')?'pL':'pR';return{head:'hd',belly:'bl',nose:'ns',tail:'tl'}[z]||'hd'}
const RUBLINE={head:['Mmm, right there...','Head scratches!','Ahh, more please'],cheek:['Ooh, cheek rubs!','Squish squish','My chubby cheeks!'],ear:['Ear rubs are the best','Behind the ears, yes!','So relaxing...'],nose:['Hehe, that tickles','Snoot rubs!'],belly:['Belly rub!','Best day ever!','Don\'t stop!'],paw:['My toe beans!','Paw massage, nice'],tail:['Gentle with the tail!','Wag wag']};
const TAPLINE={head:['Hey!','Oh! Hello!','Boop on the head!'],cheek:['Hehe!','Pinch!','My cheek!'],ear:['Eep, my ear!','Ear flick!','What was that?'],nose:['Boop!','Achoo!','Snoot boop!'],belly:['Hehehe!','Tickles!'],paw:['High five!','Paw bump!'],tail:['Hey, my tail!','Wag?']};
const swatter=()=>pet.kind==='cat'||pet.id==='bagheera';
stage.addEventListener('pointerdown',e=>{
 if(!P)return;ac();hideHint();
 if(asleep()){if(e.target.closest&&e.target.closest('#petWrap'))bedBlock();return}
 lastTouch=now();
 if(BATH){e.preventDefault();BATH.down=e.pointerId;BATH.lx=e.clientX;BATH.ly=e.clientY;try{stage.setPointerCapture(e.pointerId)}catch(_){}addSud(e.clientX,e.clientY);bathAdd(2);return}
 const z=e.target.closest&&e.target.closest('#petWrap [data-z]');if(!z||talking||busy&&!BALL)return;
 e.preventDefault();
 GS={el:z,key:zoneKey(z),z:z.dataset.z,id:e.pointerId,x0:e.clientX,y0:e.clientY,lx:e.clientX,ly:e.clientY,t0:now(),mode:'p',trav:0,heartAt:0,buzzT:0};
 try{stage.setPointerCapture(e.pointerId)}catch(_){}
});
stage.addEventListener('pointermove',e=>{
 if(BATH&&BATH.down===e.pointerId){const seg=Math.hypot(e.clientX-BATH.lx,e.clientY-BATH.ly);if(seg>14){BATH.lx=e.clientX;BATH.ly=e.clientY;addSud(e.clientX,e.clientY);bathAdd(1.7)}return}
 if(!GS||e.pointerId!==GS.id)return;
 const d=Math.hypot(e.clientX-GS.x0,e.clientY-GS.y0),seg=Math.hypot(e.clientX-GS.lx,e.clientY-GS.ly);GS.lx=e.clientX;GS.ly=e.clientY;
 if(GS.mode==='p'&&d>12){GS.mode='rub';say(pick(RUBLINE[GS.z]||RUBLINE.head),1400)}
 if(GS.mode==='hold')setPull(GS.key,e.clientX,e.clientY);
 if(GS.mode==='rub')rubTick(e,seg);
});
function gEnd(e){
 if(BATH&&BATH.down===e.pointerId){BATH.down=null;return}
 if(!GS||e.pointerId!==GS.id)return;const g=GS;GS=null;
 if(g.mode==='p')tapZone(g);else if(g.mode==='hold')holdEnd(g);else rubEnd(g);
}
stage.addEventListener('pointerup',gEnd);stage.addEventListener('pointercancel',gEnd);
function rubTick(e,seg){
 const T=now(),q=toSvg(e.clientX,e.clientY);lastRub=T;GS.trav+=seg;
 loopOn(pet.kind==='dog'?'pant':'purr');
 A.squint=T+260;expr('happy',500);SPR.lean.t=clamp((q.x-200)/160,-1,1)*7;
 if(pet.kind==='dog'){A.wagUntil=T+700;A.pantUntil=T+260}
 SPR[GS.key+'x'].t=clamp((q.x-P.anc[GS.key][0])*.08,-5,5);SPR[GS.key+'y'].t=clamp((q.y-P.anc[GS.key][1])*.08,-5,5);
 if(GS.trav-GS.heartAt>70){GS.heartAt=GS.trav;trailHeart(e.clientX,e.clientY);add('hap',.8)}
 if(T-GS.buzzT>300){GS.buzzT=T;vib(8)}
}
function rubEnd(g){if(g.trav>120)funEv('rub',g.z);SPR.lean.t=0;SPR[g.key+'x'].t=SPR[g.key+'y'].t=0;if(g.trav>120){hearts(3);if(pet.kind==='cat'&&g.z==='belly'&&Math.random()<.5){A.swat={t0:now(),dur:700};SND.swat();say('Okay, that\'s enough belly.')}}}
function setPull(k,cx,cy){const q=toSvg(cx,cy),a=P.anc[k];let dx=q.x-a[0],dy=q.y-a[1];const L=Math.hypot(dx,dy)||1,m=Math.min(22,L);SPR[k+'x'].t=dx/L*m;SPR[k+'y'].t=dy/L*m}
function holdStart(g){vib(15);setPull(g.key,g.lx,g.ly);A.squint=now()+600;say(pick(['Stretchy!','Whoa, boing?','Squishy!']),1200);pet.kind==='cat'?trill(0,.22):pet.kind==='bigcat'?growl(0,.35,.25):huff(0,.25)}
function holdEnd(g){funEv('hold',g.z);SPR[g.key+'x'].t=0;SPR[g.key+'y'].t=0;SPR.sq.v+=3;boing();vib(20);add('hap',2);A.squint=now()+400;if(g.key==='earL'||g.key==='earR')SPR[g.key==='earL'?'eL':'eR'].v+=600}
function tapZone(g){
 const T=now(),z=g.z;expr(z==='cheek'||z==='paw'?'happy':z==='belly'&&pet.kind==='dog'?'laugh':'surprised',z==='belly'?1200:z==='cheek'||z==='paw'?900:420);if(z==='head'&&Math.random()<.4)A.jump={t0:T,dur:560,h:16};vib(12);SPR.sq.v+=4.5;SPR.hdy.v-=140;SPR.eL.v+=700;SPR.eR.v-=700;chirp();add('hap',1.5);
 SPR[g.key+'x'].v+=rnd(-60,60);SPR[g.key+'y'].v+=90;
 if(z==='ear')SPR[g.key==='earL'?'eL':'eR'].v+=g.key==='earL'?900:-900;
 if(z==='nose'){A.noseT=T;SND.boop();if(pet.kind==='dog'&&Math.random()<.35)setTimeout(()=>{A.shake={t0:now(),dur:700};SND.shake();say('Achoo!')},300)}
 if(z==='belly'&&pet.kind==='dog'){A.wig={t0:T,dur:900};A.pantUntil=T+1200;SND.giggle()}
 if(z==='paw'&&pet.kind==='dog'){A.paw={side:g.key==='pL'?'L':'R',t0:T,dur:1100,ang:150};setTimeout(SND.clap,300);A.wagUntil=T+1400}
 if(z==='tail'){A.wagUntil=T+1800;voice(0,true)}
 if(swatter()&&z!=='tail'){A.swat={t0:T+80,dur:650,side:g.key==='pL'?'L':g.key==='pR'?'R':(Math.random()<.5?'L':'R')};setTimeout(SND.swat,90)}
 if(pet.id==='simha'&&z!=='tail')setTimeout(()=>growl(0,.35,.25),120);
 say(pick(TAPLINE[z]||TAPLINE.head),1100);funEv('tap',z);
}

/* ---------- care: feed ---------- */
const FOOD_SVG=f=>f==='water'?`<svg viewBox="0 0 120 70" width="100%" height="100%"><g class="food"><ellipse cx="60" cy="30" rx="38" ry="14" fill="#cfe0f0"/><ellipse cx="50" cy="27" rx="12" ry="3" fill="#fff" opacity=".7"/></g><path d="M14 30h92a46 30 0 0 1-92 0z" fill="${RED}"/><path d="M22 40h76" stroke="#fff" stroke-width="3" opacity=".7"/></svg>`
 :f==='meat'?`<svg viewBox="0 0 120 70" width="100%" height="100%"><rect x="6" y="40" width="108" height="20" rx="6" fill="#c4c4cc" stroke="#9a9aa4" stroke-width="3"/><g class="food"><path d="M30 42c-8-14 10-24 22-16 10-10 30-4 26 10 12 2 14 10 6 10z" fill="#b5534a"/><path d="M42 34c6-2 14 0 18 4M64 32c4 0 8 2 10 6" stroke="#f1d0c8" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="74" y="20" width="22" height="8" rx="4" fill="#f4f4f6" transform="rotate(-20 85 24)"/></g></svg>`:BOWL(f);
const FOOD_NAME={curd:'Curd rice',biscuits:'Biscuits',water:'Fresh water',meat:'Sanctuary meal'};
function feed(){
 if(bedBlock())return;if(BATH||busy)return;ac();lastTouch=now();const tr=$('#feedTray');
 if(!tr.hidden){tr.hidden=true;return}
 const opts=pet.kind==='bigcat'?['meat']:pet.kind==='cat'?['biscuits','water']:['curd','biscuits'];
 if(opts.length===1)return serve(opts[0]);
 tr.innerHTML=opts.map(f=>`<button class="btn ${f===opts[0]?'red':'ghost'}" data-food="${f}">${FOOD_NAME[f]}</button>`).join('')+'<button class="btn back" data-back>Back</button>';tr.hidden=false;tr.querySelector('button').focus();say('What shall we eat?',1300);
}
$('#feedTray').addEventListener('click',e=>{if(e.target.closest('[data-back]')){$('#feedTray').hidden=true;$('#feedBtn').focus({preventScroll:true});return}const b=e.target.closest('[data-food]');if(b)serve(b.dataset.food)});
function serve(food){
 careDay('f');$('#feedTray').hidden=true;busy=true;ac();lastTouch=now();
 const s=sscale(),[x,y]=(realOn()?[(sp(200,415)[0]+(PET3D.cur.standPts().pawR[0]-200)*s*.9)-6*s,sp(200,415)[1]-14*s]:sp(200,415)),bw=120*s*.95,bh=70*s*.95;
 const b=part(FOOD_SVG(food),x-bw/2,y-bh,'bowl',`width:${bw}px;height:${bh}px`);
 b.animate([{transform:'translateY(30px) scale(.4)',opacity:0},{transform:'none',opacity:1}],{duration:350,easing:'cubic-bezier(.2,1.5,.4,1)'});
 SND.place();
 say(food==='meat'?'The keeper brings '+pet.name+'\'s sanctuary meal':food==='curd'?'Curd rice? Yes please!':food==='water'?'Fresh, cool water':'Crunchy biscuits!',1400);
 const fd=$('.food',b);
 setTimeout(()=>{A.eat={t0:now(),dur:2400};
  for(let i=0;i<7;i++)setTimeout(()=>{food==='curd'||food==='water'?SND.slurp(0):SND.crunch(0);if(fd){fd.style.transformOrigin='60px 40px';fd.style.transform=`translateY(${(i+1)*3}px) scale(1,${1-(i+1)*.12})`}},250+i*290);
 },450);
 setTimeout(()=>{add('hun',food==='water'?10:28);add('hap',3);A.squint=now()+900;expr('happy',2200);if(pet.kind==='dog')A.pantUntil=now()+2000;
  say(food==='meat'?'Nom. Thank you, keeper.':food==='curd'?'Curd rice! So good.':food==='water'?'Ahh, refreshing.':'Crunch crunch! Yum.');
  b.animate([{opacity:1},{opacity:0,transform:'translateY(20px)'}],{duration:400,fill:'forwards'});setTimeout(()=>b.remove(),420);busy=false;funEv('feed')},3100);
}

/* ---------- care: bathe (scrub with your finger) ---------- */
let BATH=null;
const NS='http://www.w3.org/2000/svg';
function bathe(){
 if(bedBlock())return;
 if(BATH){bathAdd(25);addSud(...sp(200+rnd(-60,60),rnd(240,380)).map((v,i)=>v+stage.getBoundingClientRect()[i?'top':'left']));return}
 if(busy)return;ac();lastTouch=now();$('#feedTray').hidden=true;
 BATH={p:0,down:null,lx:0,ly:0,sT:0};busy=true;
 $('#prog').hidden=false;$('#progT').textContent='Scrub '+pet.name+' with your finger';$('#progB').style.width='0%';
 $('#batheBtn').setAttribute('aria-pressed','true');
 say(pet.kind==='cat'?'A bath?! Hmph... be gentle.':pet.kind==='bigcat'?'A cool sanctuary sponge bath':'Bath time! Scrub scrub!',1800);
}
function addSud(cx,cy){
 const q=toSvg(cx,cy),g=document.createElementNS(NS,'g');g.setAttribute('class','sud');const r=rnd(9,18);
 g.innerHTML=`<circle cx="${q.x}" cy="${q.y}" r="${r}" fill="#fff" stroke="#c9ccd3" stroke-width="2"/><circle cx="${q.x+r*.6}" cy="${q.y-r*.5}" r="${r*.5}" fill="#fff" stroke="#c9ccd3" stroke-width="1.5"/>`;
 P.suds.append(g);while(P.suds.childNodes.length>70)P.suds.firstChild.remove();
 const T=now();if(BATH&&T-BATH.sT>120){BATH.sT=T;SND.scrub();vib(5)}
 A.squint=T+500;SPR.lean.v+=rnd(-20,20);
}
function bathAdd(n){if(!BATH)return;BATH.p=Math.min(100,BATH.p+n);$('#progB').style.width=BATH.p+'%';$('#progT').textContent=BATH.p<100?'Keep scrubbing: '+Math.round(BATH.p)+'%':'Rinse!';if(BATH.p>=100)finishBath()}
function finishBath(){
 careDay('b');BATH=null;funEv('bath');$('#batheBtn').setAttribute('aria-pressed','false');
 setTimeout(()=>{$('#prog').hidden=true},500);
 SND.splash();const r=stage.getBoundingClientRect();
 for(let i=0;i<26;i++){const d=part(`<svg width="10" height="16" viewBox="0 0 10 16"><path d="M5 0C7 5 10 8 10 11a5 5 0 0 1-10 0c0-3 3-6 5-11z" fill="#b9c0ca"/></svg>`,rnd(r.width*.2,r.width*.8),rnd(0,r.height*.3),'drop',`--dy:${r.height*.7}px;animation-delay:${i*30}ms;opacity:0`);setTimeout(()=>d.remove(),1000+i*30)}
 $$('.sud',P.suds).forEach((s,i)=>{s.style.animationDelay=(i*12)+'ms';s.classList.add('rin')});
 setTimeout(()=>{P.suds.innerHTML='';M().cln=100;expr('happy',2000);add('hap',pet.kind==='cat'?1:4);A.shake={t0:now(),dur:900};SND.shake();sparks();SND.sparkle();vib([20,40,20]);say(pet.kind==='cat'?'Fine. I am clean now.':'Squeaky clean!');busy=false},1000);
}

/* ---------- care: play (flick the red ball) ---------- */
let BALL=null;
const BALLSVG=`<svg width="100%" height="100%" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="${RED}"/><path d="M5 12c9 2 16 10 17 26M35 28c-9-2-16-10-17-26" stroke="#fff" stroke-width="2.5" fill="none"/><ellipse cx="13" cy="11" rx="5" ry="3" fill="#fff" opacity=".35"/></svg>`;
function play(){
 if(bedBlock())return;
 if(BATH)return;if(BALL){toss();return}if(busy)return;ac();lastTouch=now();$('#feedTray').hidden=true;
 const r=stage.getBoundingClientRect(),sz=Math.max(40,Math.min(64,40*sscale()*1.3)),floor=sp(0,405)[1];
 const el=document.createElement('div');el.className='pball';el.setAttribute('role','button');el.setAttribute('aria-label','Red ball. Flick it towards '+pet.name);el.tabIndex=0;el.style.cssText=`width:${sz}px;height:${sz}px`;el.innerHTML=BALLSVG;stage.append(el);
 BALL={el,sz,x:r.width*.86,y:floor-sz/2,vx:0,vy:0,st:'rest',hist:[],rot:0,t0:now(),bT:0};
 el.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();ac();if(!BALL)return;BALL.st='drag';BALL.hist=[[now(),e.clientX,e.clientY]];BALL.pid=e.pointerId;try{el.setPointerCapture(e.pointerId)}catch(_){}});
 el.addEventListener('pointermove',e=>{if(!BALL||BALL.st!=='drag')return;const r=stage.getBoundingClientRect();BALL.x=clamp(e.clientX-r.left,BALL.sz/2,r.width-BALL.sz/2);BALL.y=clamp(e.clientY-r.top,BALL.sz/2,sp(0,405)[1]-BALL.sz/2);BALL.hist.push([now(),e.clientX,e.clientY]);if(BALL.hist.length>8)BALL.hist.shift()});
 const up=e=>{if(!BALL||BALL.st!=='drag')return;const h=BALL.hist,T=now();const old=h.find(p=>T-p[0]<90)||h[0],last=h[h.length-1],dt=Math.max(.016,(last[0]-old[0])/1000);
  let vx=(last[1]-old[1])/dt,vy=(last[2]-old[2])/dt;const sp_=Math.hypot(vx,vy);
  if(sp_<150){toss();return}
  const k=Math.min(1,1800/sp_);BALL.vx=vx*k;BALL.vy=vy*k;BALL.st='fly';BALL.t0=now();SND.whoosh();vib(10)};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toss()}});
 say('Flick the ball to '+pet.name+'!',1600);
}
function toss(){if(!BALL)return;const[px,py]=sp(200,AR.hy);const g=1500,t=.7;BALL.vx=(px-BALL.x)/t;BALL.vy=(py-BALL.y)/t-.5*g*t;BALL.st='fly';BALL.t0=now();SND.whoosh()}
function ballStep(dt,T){
 const b=BALL,r=stage.getBoundingClientRect(),floor=sp(0,405)[1];
 if(b.st==='fly'){b.vy+=1500*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.rot+=b.vx*dt*2;
  if(b.y>floor-b.sz/2){b.y=floor-b.sz/2;if(Math.abs(b.vy)>140){SND.bounce();vib(6)}b.vy*=-.6;b.vx*=.82}
  if(b.x<b.sz/2){b.x=b.sz/2;b.vx=Math.abs(b.vx)*.7}if(b.x>r.width-b.sz/2){b.x=r.width-b.sz/2;b.vx=-Math.abs(b.vx)*.7}
  if(b.y<b.sz/2){b.y=b.sz/2;b.vy=Math.abs(b.vy)*.5}
  const q=toSvg(b.x+r.left,b.y+r.top),hd=Math.hypot(q.x-200,q.y-(AR.hy+AR.hry*.2));
  if(hd<AR.hrx*1.9&&!act(A.jump,T))A.jump={t0:T,dur:700,h:40};
  if(swatter()&&hd<AR.hrx*1.6&&!act(A.swat,T))A.swat={t0:T,dur:500,side:q.x<200?'L':'R'};
  if(T-b.t0>120&&(hd<AR.hrx*1.15||(Math.abs(b.vy)<90&&Math.abs(q.x-200)<AR.w*1.1&&b.y>=floor-b.sz/2-2)))return catchBall();
  if(Math.abs(b.vy)<70&&Math.abs(b.vx)<30&&b.y>=floor-b.sz/2-2){b.st='rest';b.vx=b.vy=0}
 }
 b.el.style.transform=`translate(${b.x-b.sz/2}px,${b.y-b.sz/2}px) rotate(${b.rot}deg)`;
}
function catchBall(){careDay('p');const b=BALL;BALL=null;b.el.remove();funEv('ball');const T=now();A.jump={t0:T,dur:760,h:46};expr('happy',1800);A.wagUntil=T+2500;if(pet.kind==='dog')A.pantUntil=T+2500;voice(0);voice(.22,true);add('hap',16);hearts(4);vib(30);
 say(pet.kind==='dog'?'Got it! Again?':pet.kind==='cat'?'Mine now. Again!':'Sanctuary ball champion!')}
const act=(o,T)=>o&&T>=o.t0&&T<o.t0+o.dur;
$('#feedBtn').onclick=feed;$('#batheBtn').onclick=bathe;$('#playBtn').onclick=play;

/* ---------- voice repeat: MediaRecorder with pitch shift ---------- */
let rec=null;
const wave=$('#wave'),wctx=wave.getContext('2d'),talkBtn=$('#talkBtn');
function micErr(name){
 const m={NotAllowedError:'Your browser, or the preview this game runs in, has blocked the microphone. To allow it, tap the lock or settings icon next to the web address, set Microphone to Allow, then reload the page. Some previews block the mic completely; if so, open the game on its own page.',SecurityError:'This preview window does not allow the microphone. Open the game on its own page and allow the mic when your browser asks.',NotFoundError:'I could not find a microphone on this device. Plug one in or try your phone.',NotReadableError:'Another app is using your microphone. Close it and try again.',unsupported:'This browser does not let web pages use the microphone. Try the latest Chrome, Safari or Edge.'};
 $('#micTx').textContent=(m[name]||m.NotAllowedError)+' Until then, tap Demo Voice to hear '+pet.name+' talk.';
 $('#mic').hidden=false;
}
$('#micX').onclick=()=>{$('#mic').hidden=true};
$('#micRetry').onclick=()=>{$('#mic').hidden=true;startRec()};
async function startRec(){
 const a=ac();lastTouch=now();
 if(!a||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return micErr('unsupported');
 if(talking||rec)return;
 let stream;
 try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){return micErr(e&&e.name)}
 $('#mic').hidden=true;
 const src=a.createMediaStreamSource(stream),an=a.createAnalyser();an.fftSize=1024;src.connect(an);
 const r={stream,src,an,buf:new Uint8Array(an.fftSize),chunks:[],len:0};rec=r;
 if(window.MediaRecorder){try{const mr=new MediaRecorder(stream);r.mr=mr;mr.ondataavailable=e=>{if(e.data&&e.data.size)r.chunks.push(e.data)};mr.start(250)}catch(e){r.mr=null}}
 if(!r.mr){const proc=a.createScriptProcessor(4096,1,1),mute=a.createGain();mute.gain.value=0;r.proc=proc;r.mute=mute;proc.onaudioprocess=e=>{const d=e.inputBuffer.getChannelData(0);r.chunks.push(new Float32Array(d));r.len+=d.length};src.connect(proc);proc.connect(mute);mute.connect(a.destination)}
 r.timer=setTimeout(stopRec,6000);
 talkBtn.classList.add('rec');talkBtn.setAttribute('aria-pressed','true');$('#talkL').textContent='Stop';
 A.listen=true;say("I'm listening...",2000);
}
function stopRec(){
 const r=rec;if(!r)return;rec=null;clearTimeout(r.timer);
 talkBtn.classList.remove('rec');talkBtn.setAttribute('aria-pressed','false');$('#talkL').textContent='Talk';talkBtn.style.removeProperty('--lvl');A.listen=false;
 const done=()=>{r.stream.getTracks().forEach(t=>t.stop());try{r.src.disconnect();r.proc&&r.proc.disconnect();r.mute&&r.mute.disconnect()}catch(e){}};
 if(r.mr){r.mr.onstop=async()=>{done();try{const blob=new Blob(r.chunks,{type:r.mr.mimeType||'audio/webm'});const ab=await blob.arrayBuffer();const buf=await new Promise((res,rej)=>{const p=AC.decodeAudioData(ab,res,rej);if(p&&p.then)p.then(res,rej)});playBack(buf.getChannelData(0),buf.sampleRate)}catch(e){say("I couldn't hear that clearly. Try again?")}};try{r.mr.stop()}catch(e){done()}}
 else{done();const all=new Float32Array(r.len);let o=0;for(const c of r.chunks){all.set(c,o);o+=c.length}playBack(all,AC.sampleRate)}
}
function playBack(all,sr){
 const a=ac();let s=0,e=all.length-1,pk=0;for(let i=0;i<all.length;i++)pk=Math.max(pk,Math.abs(all[i]));
 const th=Math.max(.015,pk*.08);while(s<e&&Math.abs(all[s])<th)s++;while(e>s&&Math.abs(all[e])<th)e--;
 s=Math.max(0,s-sr*.05|0);e=Math.min(all.length-1,e+sr*.1|0);
 if(pk<.01||e-s<sr*.15){say("I didn't hear anything. Try again?");return}
 const buf=a.createBuffer(1,e-s,sr);buf.getChannelData(0).set(all.subarray(s,e));
 const src=a.createBufferSource();src.buffer=buf;src.playbackRate.value=pet.pitch;
 const g=a.createGain();g.gain.value=Math.min(4,.7/pk);src.connect(g).connect(VB);
 talking=true;A.wagUntil=now()+buf.duration/pet.pitch*1000;src.onended=()=>{talking=false};src.start();
}
talkBtn.onclick=()=>{if(rec)stopRec();else if(!bedBlock())startRec()};
function demoVoice(){
 if(bedBlock())return;
 ac();lastTouch=now();if(talking)return;$('#mic').hidden=true;talking=true;
 const t=breedPhrase();
 A.wagUntil=now()+t*1000;say(pet.kind==='cat'?(pet.id==='chiku'?'Mrrp! Mrow, meow!':'Meow, mrrp, meooow!'):pet.id==='simha'?'ROARRR! Uh, uh, uh.':pet.id==='bagheera'?'Hrrh, hrrh, hrrh...':pet.id==='barf'?'Awoo-woo-wooo!':pet.id==='laddoo'?'Yap yap yap yap!':pet.id==='veer'||pet.id==='raja'?'Woof! Woof! Aroooo!':pet.id==='bruno'?'WOOF! WOOF! Grrr.':pick(['Bhow bhow! Woof!','Woof woof, arf!']),t*1000+400);
 setTimeout(()=>{talking=false},t*1000+200);
}
$('#demoBtn').onclick=demoVoice;$('#demo2').onclick=demoVoice;
function voiceLevel(){if(!VA)return 0;VA.getByteTimeDomainData(vbuf);let s=0;for(let i=0;i<vbuf.length;i++){const v=(vbuf[i]-128)/128;s+=v*v}return Math.sqrt(s/vbuf.length)}
function drawWave(){
 if(!rec)return;rec.an.getByteTimeDomainData(rec.buf);const W=wave.width,H=wave.height;wctx.clearRect(0,0,W,H);wctx.fillStyle='#fff';
 let s=0;const n=12;for(let i=0;i<n;i++){let m=0;const st=Math.floor(i*rec.buf.length/n),en=st+Math.floor(rec.buf.length/n);for(let j=st;j<en;j++)m=Math.max(m,Math.abs(rec.buf[j]-128)/128);s+=m;const h=Math.max(4,Math.min(H,m*H*2.4));wctx.beginPath();wctx.roundRect?wctx.roundRect(i*(W/n)+2,(H-h)/2,W/n-4,h,3):wctx.rect(i*(W/n)+2,(H-h)/2,W/n-4,h);wctx.fill()}
 talkBtn.style.setProperty('--lvl',Math.min(1,s/n*3).toFixed(2));
}

/* ---------- animation loop ---------- */
let lastF=now();
const PT_=k=>{const x=SPR[k+'x'].x,y=SPR[k+'y'].x;if(Math.abs(x)<.05&&Math.abs(y)<.05)return'';const a=P.anc[k],s=1+Math.hypot(x,y)/110;return`translate(${(a[0]+x).toFixed(2)} ${(a[1]+y).toFixed(2)}) scale(${s.toFixed(3)}) translate(${-a[0]} ${-a[1]}) `};
/* expression presets: eyelids, lower lids, brow lift and tilt, pupil size, mouth, blush, ear droop */
const EXP={
 neutral:{lid:.07,lid2:0,by:0,br:0,pu:1,mo:'mc',bl:.4,ear:0},
 happy:{lid:.02,lid2:.34,by:2,br:-4,pu:1.06,mo:'mc',bl:.9,ear:-3},
 laugh:{lid:0,lid2:0,by:4,br:-6,pu:1,mo:'mh',bl:1,ear:-6,shut:1},
 surprised:{lid:0,lid2:0,by:7,br:0,pu:.7,mo:'mO',bl:.25,ear:-11},
 sleepy:{lid:.55,lid2:.14,by:-1,br:3,pu:1,mo:'mc',bl:.3,ear:7},
 sleep:{lid:1,lid2:.1,by:-2,br:0,pu:1,mo:'mc',bl:.4,ear:12},
 sad:{lid:.3,lid2:0,by:3,br:17,pu:1.2,mo:'md',bl:.15,ear:17},
 listen:{lid:0,lid2:0,by:5,br:-2,pu:1.12,mo:'mc',bl:.5,ear:-10}
};
const XK=['lid','lid2','by','br','pu','bl','ear','shut'],MK=['mc','mh','md','mO'];
const EX={lid:.07,lid2:0,by:0,br:0,pu:1,bl:.4,ear:0,shut:0,mc:1,mh:0,md:0,mO:0};
const ST={lie:0,sleeping:false,zT:0,snT:0,lhr:0,lhy:0,hv:0,yv:0,sac:0,sx:0,sy:0,idleNext:0,ib:null,stretch:0};
const sm=(dt,k)=>1-Math.exp(-dt*k);
function expr(name,ms){A.expr={name,until:now()+ms}}
/* a hop with anticipation: crouch, stretch into the air, squash on landing. returns [height, squash] */
function hop(p,H){if(p<.22){const c=p/.22;return[0,.11*Math.sin(Math.PI/2*c)]}
 if(p<.78){const a=(p-.22)/.56;return[Math.sin(Math.PI*a)*H,a<.15?.11*(1-a/.15)-.08*(a/.15):-.08*(1-Math.min(1,(a-.15)/.4))]}
 const l=(p-.78)/.22;return[0,.14*Math.sin(Math.PI*l)*(1-.4*l)]}
const IDLE={dog:['look','sniff','scratch','stretch','tilt','look','wag'],cat:['look','groom','stretch','tilt','look','groom'],bigcat:['look','stretch','tilt','look','sniff']};
function frame(){
 requestAnimationFrame(frame);
 const T=now(),dt=Math.max(.001,Math.min(.05,(T-lastF)/1000));lastF=T;
 if(!P||!$('#game').hidden||!$('#map').hidden)return;
 const m=M(),cat=pet.kind!=='dog',prog=o=>o?clamp((T-o.t0)/o.dur,0,1):1,on=o=>act(o,T);
 if(GS&&GS.mode==='p'&&T-GS.t0>300){GS.mode='hold';holdStart(GS)}
 if(T-lastRub>180&&LP){loopOff();if(!GS||GS.mode!=='rub')SPR.lean.t=0}
 if(BALL)ballStep(dt,T);
 const idle=T-lastTouch,free=!busy&&!talking&&!rec&&!BALL&&!BATH&&!GS&&!A.listen;
 /* lying down and sleeping when left alone */
 const bedNow=asleep(),lieT=bedNow||free&&idle>80000?1:0,sleep=bedNow||free&&idle>110000;
 ST.lie+=(lieT-ST.lie)*sm(dt,lieT?1.4:6);
 if(ST.sleeping&&!sleep){ST.sleeping=false;if(idle<1500){expr('surprised',650);A.jump={t0:T,dur:620,h:20};voice(.05,true);say(pick(['Huh? I\'m up!','Oh! You\'re back!','Mm... hello!']),1300)}}
 if(sleep&&!ST.sleeping){ST.sleeping=true;ST.zT=T+600;ST.snT=T+1800}
 if(ST.sleeping){if(T>ST.zT){ST.zT=T+1700;const[x,y]=sp(200+AR.hrx*.6,AR.hy-AR.hry*.6);const d=part('<b>z</b>',x,y,'zz',`opacity:0`);setTimeout(()=>d.remove(),2500)}if(T>ST.snT){ST.snT=T+rnd(3600,5200);SND.snore()}}
 /* idle behaviours: look around, sniff, scratch, groom, stretch, head tilt */
 if(!free||idle<300){ST.ib=null;if(idle<300)ST.idleNext=Math.max(ST.idleNext,T+3500)}
 else if(!ST.ib&&ST.lie<.2&&idle>3500&&T>ST.idleNext){const k=pick(IDLE[pet.kind]||IDLE.dog),dur={look:1500,sniff:1300,scratch:1500,stretch:1900,tilt:1600,wag:1400,groom:2400}[k];ST.ib={k,t0:T,dur,dx:pick([-1,1])*rnd(.6,1),dy:rnd(-.6,.5)};ST.idleNext=T+dur+rnd(2600,6200);
  if(k==='sniff')SND.sniff();if(k==='scratch')SND.scratch();if(k==='groom')SND.lick();if(k==='wag')A.wagUntil=T+1400;if(k==='tilt'&&Math.random()<.5)setTimeout(()=>chirp(),300)}
 const IB=ST.ib&&T<ST.ib.t0+ST.ib.dur?ST.ib:null;if(!IB)ST.ib=null;const ip=IB?(T-IB.t0)/IB.dur:0,iw=IB?bell(ip):0,ik=IB?IB.k:'';
 /* tracking target: finger or mouse, the ball, or idle glances */
 let tx=null,ty=null;
 if(BALL){const r=stage.getBoundingClientRect();tx=BALL.x+r.left;ty=BALL.y+r.top}else if(T-PT.t<2500){tx=PT.x;ty=PT.y}
 if(tx!=null&&!ST.sleeping){const q=toSvg(tx,ty),dx=q.x-200,dy=q.y-AR.hy,d=Math.hypot(dx,dy)||1,k=Math.min(4.5,d/28);SPR.pux.t=dx/d*k;SPR.puy.t=dy/d*k;SPR.hrot.t=clamp(dx/28,-8,8);SPR.htx.t=clamp(dx/50,-5,5)}
 else if(ik==='look'){SPR.pux.t=IB.dx*4.2;SPR.puy.t=IB.dy*3;SPR.hrot.t=IB.dx*9*Math.min(1,ip*3)*(1-Math.max(0,ip-.8)*5);SPR.htx.t=IB.dx*4}
 else{if(T>ST.sac){ST.sac=T+rnd(700,2600);ST.sx=rnd(-2.4,2.4);ST.sy=rnd(-1.2,1)}SPR.pux.t=ST.sleeping?0:ST.sx;SPR.puy.t=ST.sleeping?0:ST.sy;SPR.hrot.t=0;SPR.htx.t=0}
 stepSprings(dt);
 const lie=ST.lie,br=ST.sleeping?Math.sin(T/1350)*.026:Math.sin(T/760)*.013*(1-lie*.3);
 m.hap=clamp(m.hap-dt*.11);m.hun=clamp(m.hun-dt*.14);m.cln=clamp(m.cln-dt*.07);
 /* expression choice: a short reaction wins, then sleep, sad, sleepy, happy, neutral */
 const low=Math.min(m.hap,m.hun,m.cln);let en='neutral';
 if(m.hap>75)en='happy';if(free&&idle>16000)en='sleepy';if(low<25)en='sad';if(A.listen)en='listen';if(ST.sleeping&&lie>.6)en='sleep';
 if(ik==='tilt')en='happy';
 if(A.expr&&T<A.expr.until)en=A.expr.name;
 const X=EXP[en],ke=sm(dt,13),km=sm(dt,18);for(const k of XK)EX[k]+=((X[k]||0)-EX[k])*ke;for(const k of MK)EX[k]+=((X.mo===k?1:0)-EX[k])*km;
 const sadW=clamp((EX.br-4)/13,0,1);
 /* whole body: squash, lean, hop, wiggle, stretch, lying down */
 let rot=SPR.lean.x,bx=0,jy=0,jsq=0;
 if(on(A.wig)){const p=prog(A.wig);rot+=Math.sin(T/45)*7*(1-p)}
 if(T-lastRub<180&&cat)bx=Math.sin(T/18)*.9;
 if(on(A.jump)){[jy,jsq]=hop(prog(A.jump),A.jump.h||42)}
 const stw=ik==='stretch'?Math.sin(Math.PI*Math.min(1,ip*1.15)):0;
 const sq=SPR.sq.x*.06+jsq;
 P.all.setAttribute('transform',`translate(${bx.toFixed(2)} ${(-jy).toFixed(2)}) rotate(${rot.toFixed(2)} 200 405) translate(200 405) scale(${(1+sq*.7+stw*.05).toFixed(4)} ${(1-sq-stw*.06).toFixed(4)}) translate(-200 -405)`);
 const bsy=1+br-lie*.2,bsx=1+br*.35+lie*.06;
 const bt=`translate(200 405) scale(${bsx.toFixed(4)} ${bsy.toFixed(4)}) translate(-200 -405)`;
 P.body.setAttribute('transform',PT_('bl')+bt);
 const lieDrop=(405-(AR.cy||300))*.2*lie;P.nk.setAttribute('transform',`translate(0 ${lieDrop.toFixed(2)})`);
 P.armL.style.opacity=P.armR.style.opacity=(1-lie).toFixed(3);P.layp.style.opacity=lie.toFixed(3);
 if(P.gsh)P.gsh.setAttribute('transform',`translate(200 410) scale(${(1-jy/160+lie*.1).toFixed(3)} 1) translate(-200 -410)`);
 /* head */
 let hr=Math.sin(T/3100)*1.5*(1-lie)+SPR.hrot.x+SPR.lean.x*.6,hdy=-br*190+SPR.hdy.x*.08+lieDrop+lie*8+sadW*7+stw*14;
 if(on(A.shake)){const p=prog(A.shake);hr+=Math.sin(p*Math.PI*6)*(1-p)*15}
 let yp=0;if(on(A.yawn)){yp=prog(A.yawn);hr-=5*bell(yp);hdy-=5*bell(yp)}
 if(on(A.eat)){const p=prog(A.eat),b=bell(Math.min(1,p*1.15));hdy+=b*(AR.hound?70:44);hr+=b*3}
 if(A.listen)hr+=7;
 if(ik==='tilt')hr+=IB.dx*13*iw;
 if(ik==='sniff'){hdy+=5*iw;hr+=Math.sin(T/160)*3*iw}
 if(ik==='scratch'){hr+=12*iw;hdy+=3*iw}
 if(ik==='groom'){hdy+=12*iw;hr+=7*iw+Math.sin(T/150)*2*iw}
 if(ST.sleeping)hr+=Math.sin(T/2700)*1.5;
 P.head.setAttribute('transform',`translate(${SPR.htx.x.toFixed(2)} ${hdy.toFixed(2)}) ${PT_('hd')}rotate(${hr.toFixed(2)} 200 ${G.neck})`);
 /* secondary motion: head speed drives ear follow-through and cheek jiggle */
 ST.hv+=((hr-ST.lhr)/dt-ST.hv)*sm(dt,14);ST.yv+=((hdy-ST.lhy)/dt-ST.yv)*sm(dt,14);
 SPR.chs.v-=(hdy-ST.lhy)*26;ST.lhr=hr;ST.lhy=hdy;
 const fl=clamp(-ST.hv*.06,-12,12),fv=clamp(ST.yv*.05,-10,10);
 /* ears */
 let ea=Math.sin(T/760+1)*2+EX.ear;if(A.listen)ea-=4;if(on(A.shake))ea+=Math.sin(T/40)*10;if(ik==='scratch')ea+=Math.sin(T/40)*6*iw;
 const[ex,eyy]=G.ear;
 if(P.earL)P.earL.setAttribute('transform',`${PT_('earL')}rotate(${(ea+fl-fv+SPR.eL.x*.12).toFixed(2)} ${ex} ${eyy})`);
 if(P.earR)P.earR.setAttribute('transform',`${PT_('earR')}rotate(${(-ea+fl+fv+SPR.eR.x*.12).toFixed(2)} ${400-ex} ${eyy})`);
 /* cheeks jiggle and blush */
 const cj=clamp(SPR.chs.x*.06,-4,4).toFixed(2);
 if(P.chL)P.chL.setAttribute('transform',`translate(0 ${cj}) `+PT_('chL'));if(P.chR)P.chR.setAttribute('transform',`translate(0 ${cj}) `+PT_('chR'));
 for(const b of P.bl)b.style.opacity=EX.bl.toFixed(3);
 /* eyes: eyelid blinks, lower lids, brows, pupils */
 if(T>A.blinkNext){A.blinkT=T;A.blinkNext=T+(Math.random()<.18?190:rnd(2300,5200))}
 const bp=(T-A.blinkT)/150,blink=bp<1?Math.sin(Math.PI*bp):0;
 const eating=on(A.eat)&&prog(A.eat)>.2&&prog(A.eat)<.9;
 const shut=T<A.squint||(yp>.15&&yp<.85)||EX.shut>.5||eating||(ik==='stretch'&&ip>.25&&ip<.8)||(ik==='scratch'&&ip>.15&&ip<.85)||(ik==='groom'&&ip>.2&&ip<.8);
 const R2=G.er||15,lidV=Math.max(EX.lid,blink*(ST.sleeping?0:1),ST.sleeping?1:0);
 const zz=lidV>.92;P.eyes.forEach((e,i)=>{const L=P.lids[i];e.op.style.opacity=shut||zz?0:1;e.sh.style.opacity=shut||zz?1:0;e.sh.setAttribute('transform',zz&&!shut?'translate(0 5) scale(1 -.75)':'');
  if(e.pu)e.pu.setAttribute('transform',`translate(${SPR.pux.x.toFixed(2)} ${SPR.puy.x.toFixed(2)}) scale(${EX.pu.toFixed(3)})`);
  if(L.lid)L.lid.setAttribute('transform',`translate(0 ${(lidV*2*R2).toFixed(2)})`);
  if(L.lid2)L.lid2.setAttribute('transform',`translate(0 ${(-EX.lid2*R2*.85).toFixed(2)})`);
  if(L.brow)L.brow.setAttribute('transform',`translate(0 ${(-R2-9-EX.by-(ik==='tilt'&&i===(IB.dx>0?1:0)?4*iw:0)).toFixed(2)}) rotate(${((i?1:-1)*EX.br).toFixed(2)})`)});
 /* nose: boop squash, sniffing twitch */
 const nb=T-A.noseT;let nsq=nb<300?bell(nb/300)*.25:0;if(ik==='sniff')nsq+=Math.abs(Math.sin(T/55))*.12*iw;
 P.nose.setAttribute('transform',PT_('ns')+(nsq?`translate(200 ${G.nose[1]}) scale(${1+nsq} ${1-nsq}) translate(-200 ${-G.nose[1]})`:''));
 /* mouth: voice sync, yawn, eat, pant, groom lick; otherwise the expression mouth */
 let mo=0;const lvl=voiceLevel();if(lvl>.012)mo=Math.min(1.25,lvl*6);
 if(yp)mo=Math.max(mo,1.5*bell(clamp((yp-.1)/.8,0,1)));
 if(stw)mo=Math.max(mo,stw*.9);
 if(on(A.eat)){const p=prog(A.eat);if(p>.2&&p<.9)mo=Math.max(mo,.25+.4*Math.abs(Math.sin(T/80)))}
 const pant=T<A.pantUntil;if(pant)mo=Math.max(mo,.45+.12*Math.sin(T/70));
 if(ik==='groom'&&ip>.2&&ip<.8)mo=Math.max(mo,.3+.2*Math.abs(Math.sin(T/150)));
 if(mo>.08){P.mc.style.opacity=0;P.mh.style.opacity=0;P.md.style.opacity=0;P.mO.style.opacity=0;P.mo.style.opacity=1;P.ms.setAttribute('transform',`scale(${(.9+mo*.1).toFixed(3)} ${mo.toFixed(3)})`);
  if(P.tg){const pw=pant?1:ik==='groom'?.6:0;P.tg.setAttribute('transform',`translate(0 ${(12+8*pw).toFixed(2)}) scale(1 ${(1+.6*pw).toFixed(3)}) translate(0 -12)`)}}
 else{P.mo.style.opacity=0;P.mc.style.opacity=EX.mc.toFixed(3);P.mh.style.opacity=EX.mh.toFixed(3);P.md.style.opacity=EX.md.toFixed(3);P.mO.style.opacity=EX.mO.toFixed(3)}
 /* tail: follows the body, wags with joy, slows when sleepy */
 const fur=T<A.wagUntil,hf=m.hap/100;
 let period=cat?(fur?900:2600):fur?150:380+(1-hf)*520,amp=cat?(fur?20:14):fur?26:7+hf*14;
 if(ST.sleeping){period*=3;amp*=.25}else if(lie>.3)amp*=.6;if(sadW>.5&&!fur&&!cat)amp*=.35;
 A.tp+=dt*Math.PI*2/(period/1000);
 P.tail.setAttribute('transform',`${PT_('tl')}rotate(${(Math.sin(A.tp)*amp-rot*1.4-fl*.5+(sadW*(cat?0:16))).toFixed(2)} ${G.tail[0]} ${G.tail[1]})`);
 /* arms: high five, swat, scratch, groom */
 let aL=0,aR=0;
 if(on(A.paw)){const p=prog(A.paw),e=p<.25?ease(p/.25):p>.75?ease((1-p)/.25):1;const ang=A.paw.ang*e;if(A.paw.side==='L')aL=ang;else aR=ang}
 if(on(A.swat)){const p=prog(A.swat),v=80*Math.abs(Math.sin(p*Math.PI*2));if(A.swat.side==='R')aR=Math.max(aR,v);else aL=Math.max(aL,v)}
 if(ik==='scratch')aR=Math.max(aR,(142+Math.sin(T/42)*14)*Math.min(1,iw*1.6));
 if(ik==='groom')aL=Math.max(aL,(135+Math.sin(T/150)*10)*Math.min(1,iw*1.6));
 P.armL.setAttribute('transform',`${PT_('pL')}rotate(${aL.toFixed(2)} ${G.armL[0]} ${G.armL[1]})`);P.armR.setAttribute('transform',`${PT_('pR')}rotate(${(-aR).toFixed(2)} ${G.armR[0]} ${G.armR[1]})`);
 P.padsL.style.opacity=aL>70&&ik!=='groom'?1:0;P.padsR.style.opacity=aR>70&&ik!=='scratch'?1:0;
 /* dirt */
 const dop=clamp((55-m.cln)/45,0,1)*.85;for(const d of P.dirt)d.style.opacity=dop;
{const E=window.PET3D&&PET3D.cur;if(E&&E.ready){E.pose({bx,jy,rot,sq,stw,bsx,bsy,lie,lieDrop,htx:SPR.htx.x,hdy,hr,earL:ea+fl-fv+SPR.eL.x*.12,earR:-ea+fl+fv+SPR.eR.x*.12,bl:EX.bl,lidV,shut,lid2:EX.lid2,pux:SPR.pux.x,puy:SPR.puy.x,pu:EX.pu,br:EX.br,by:EX.by,nsq,mo,tongue:pant?1:ik==='groom'?.6:0,mw:{mc:EX.mc,mh:EX.mh,md:EX.md,mO:EX.mO},tail:Math.sin(A.tp)*amp-rot*1.4-fl*.5+(sadW*(cat?0:16)),aL,aR,dirt:dop,wet:BATH?1:0,pull:{hd:[SPR.hdx.x,SPR.hdy.x],bl:[SPR.blx.x,SPR.bly.x]}});E.render();hzSync()}}
 /* wild badge rides on the chest */
 if(pet.kind==='bigcat'){const bo=$('#badgeOv'),[x,y]=sp(200,AR.cy+26),w=Math.min(64,56*sscale());bo.style.width=w+'px';bo.style.transform=`translate(${x-w/2}px,${y-w*.55-jy*sscale()+lieDrop*sscale()}px)`;bo.style.opacity=(1-lie*.4).toFixed(2)}
 drawWave();
 /* idle life: yawns and gentle asks when a need is low */
 if(idle>15000&&idle<24000&&T-lastYawn>15000&&free){lastYawn=T;A.yawn={t0:T,dur:2600};SND.yawn();setTimeout(()=>say('*yaaawn*',1200),300)}
 if(idle>9000&&T-lastNag>24000&&!busy&&!talking&&!ST.sleeping){const low=m.hun<25?'Feed me? My tummy is rumbling.':m.cln<25?'I could really use a bath.':m.hap<25?'Play with me?':null;if(low){lastNag=T;say(low,2200);SND.whimper()}}
}
setInterval(()=>{if(P)renderStats()},500);
setInterval(save,5000);
document.addEventListener('visibilitychange',()=>{if(document.hidden){save();if(ACCT.signedIn)pushNow(true);loopOff(true)}});

/* ---------- modals ---------- */
let lastFocus=null;
function openM(id){lastFocus=document.activeElement;const m=$('#'+id);m.hidden=false;const c=$('[data-close]',m)||$('button',m);c&&c.focus()}
function closeM(m){m.hidden=true;lastFocus&&lastFocus.focus&&lastFocus.isConnected&&lastFocus.focus()}
$$('.modal').forEach(m=>{if(m.id==='starterM')return;m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-close]'))closeM(m)})});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;
 const open=$$('.modal').filter(m=>!m.hidden&&m.id!=='starterM');if(open.length){open.forEach(closeM);return}
 if(!$('#game').hidden){closeGame();return}if(!$('#map').hidden){closeMap();return}if(!$('#feedTray').hidden)$('#feedTray').hidden=true});
$('#careBtn').onclick=()=>{$('#menuM').hidden=true;openM('careM')};
$('#menuBtn').onclick=()=>{ac();renderAcct();openM('menuM')};
$('#switchBtn').onclick=()=>{renderPets();openM('petM')};

/* ---------- pet drawer ---------- */
let afterPick=null;
function unlockText(b){if(b.unlock==='starter')return b.id===S.starter?'Your starter':S.starter?'Joins after Quest 10':'Starter choice';return 'Unlocks after Quest '+b.unlock}
function renderPets(){
 $('#testTgl').setAttribute('aria-checked',S.testPets?'true':'false');
 $('#pets').innerHTML=BREEDS_DATA.map(b=>{const u=isUnl(b),a=b.id===S.active;
  const btn=a?`<button class="btn ghost" disabled>Playing now</button>`:u?`<button class="btn red" data-pick="${b.id}">Choose ${b.name}</button>`:`<span class="lockbadge">${LOCK_SVG}${unlockText(b)}</span>`;
  return `<div data-w="${b.id}" class="pc${a?' act':''}${u?'':' lock'}"><img src="${petURL(b)}" alt="${b.name}"><b>${b.name}</b><span class="br">${b.breed}</span><span class="ps">${b.trait}</span>${b.kind==='bigcat'?'<span class="wild">Sanctuary friend. In real life, wild animals are never pets.</span>':''}${btn}</div>`}).join('');
}
$('#testTgl').onclick=()=>{if(!ACCT.admin)return;S.testPets=!S.testPets;if(!S.testPets&&!isUnl(BR[S.active])){S.active=S.starter||'sheru';mountPet()}save();renderPets()};
$('#pets').addEventListener('click',e=>{
 const pk=e.target.closest('[data-pick]');if(!pk)return;
 S.active=pk.dataset.pick;save();mountPet();closeM($('#petM'));ac();
 if(afterPick){const f=afterPick;afterPick=null;f();return}
 setTimeout(()=>{voice(0);voice(.25,true);A.wagUntil=now()+2000;hearts(4);say('Hi, I am '+pet.name+'!')},150);
});
$('#petM').addEventListener('click',e=>{if(afterPick&&(e.target===e.currentTarget||e.target.closest('[data-close]'))){const f=afterPick;afterPick=null;setTimeout(f,0)}});

/* ---------- bedtime: the pet sleeps for 4 hours ---------- */
const BED_MS=4*3600e3;
const bedUntil=id=>(S.bed&&+S.bed[id])||0;
function asleep(){return !!(pet&&bedUntil(pet.id)>Date.now())}
const fmtTime=t=>new Date(t).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
function fmtLeft(ms){const m=Math.max(1,Math.ceil(ms/60000)),h=Math.floor(m/60);return h?h+' h '+(m%60)+' min':m+' min'}
let bedMsgT=0;
function bedBlock(){
 if(!asleep())return false;const T=now();if(T-bedMsgT<1500)return true;bedMsgT=T;
 say('Shh... '+pet.name+' is asleep',1600);
 toast(esc(pet.name)+' wakes up at '+fmtTime(bedUntil(pet.id))+'.'+(ALL_PETS_OPEN||S.unl.length>1||testOn('testPets')?' Switch pets to keep playing.':''),2800);
 return true}
function openBed(){
 ac();if(bedBlock())return;
 $('#bedH').textContent='Put '+pet.name+' to bed?';
 $('#bedTx').textContent=pet.name+' will sleep for 4 hours and wake up at '+fmtTime(Date.now()+BED_MS)+'. Until then you cannot touch, feed, bathe, play, talk or start quests with '+pet.name+'. '+pet.name+' wakes up rested and happy.';
 openM('bedM')}
function putToBed(auto){
 closeM($('#bedM'));if(!pet||asleep())return;
 if(!S.awake||typeof S.awake!=='object')S.awake={};S.awake[pet.id]=0;
 $('#feedTray').hidden=true;if(BALL){BALL.el.remove();BALL=null}
 if(!S.bed||typeof S.bed!=='object')S.bed={};S.bed[pet.id]=Date.now()+BED_MS;
 lastTouch=now()-60000;A.listen=false;SND.yawn&&SND.yawn();say(auto?'So sleepy... good night!':'Good night!',1800);
 if(auto)setTimeout(()=>toast(esc(pet.name)+' played for 10 minutes and fell asleep. Wakes up at '+fmtTime(bedUntil(pet.id))+'.',4200),600);
 save();pushSoon();renderBed()}
function renderBed(){
 const on=asleep(),pill=$('#bedPill');
 pill.hidden=!on;if(on)$('#bedPT').textContent=pet.name+' is asleep. Wakes in '+fmtLeft(bedUntil(pet.id)-Date.now())+', at '+fmtTime(bedUntil(pet.id));
 document.body.classList.toggle('bedtime',on);$('#bedL').textContent=on?'Sleeping':'Sleep'}
function bedTick(){
 if(!pet||!S.bed)return;
 for(const id in S.bed)if(+S.bed[id]<=Date.now()){
  delete S.bed[id];const m=meters(id);m.hap=Math.max(m.hap,90);
  if(id===pet.id){lastTouch=now();renderStats();setTimeout(()=>{expr('happy',1800);A.jump={t0:now(),dur:700,h:30};voice(0);say('Good morning! I slept so well.',2200)},300)}
  save();pushSoon()}
 renderBed()}
setInterval(bedTick,15000);
/* after 10 minutes of play the pet gets tired and falls asleep by itself */
const PLAY_MS=10*60e3;let engLast=Date.now(),lastAct=Date.now(),tiredSaid='';
const markAct=()=>{lastAct=Date.now()};
addEventListener('pointerdown',markAct,{passive:true,capture:true});addEventListener('keydown',markAct,{capture:true});
function engTick(){
 const t=Date.now(),dt=t-engLast;engLast=t;
 if(!pet||asleep()||document.hidden||!S.starter)return;
 if(!S.awake||typeof S.awake!=='object')S.awake={};
 if(t-lastAct<30000&&dt<5000)S.awake[pet.id]=(+S.awake[pet.id]||0)+dt;
 const a=+S.awake[pet.id]||0,inRoom=$('#cover').hidden&&$('#game').hidden&&$('#map').hidden;
 if(a>=PLAY_MS-120000&&tiredSaid!==pet.id&&inRoom&&!busy){tiredSaid=pet.id;expr('sleepy',2500);SND.yawn&&SND.yawn();say('I\'m getting sleepy...',2200)}
 if(a>=PLAY_MS&&inRoom&&!busy&&!BATH&&!$$('.modal').some(m=>!m.hidden))putToBed(true);
}
setInterval(engTick,1000);
$('#bedBtn').onclick=openBed;$('#bedGo').onclick=putToBed;

/* ---------- daily care bonus ---------- */
function careDay(k){
 const d=new Date(),key=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
 if(!S.day||S.day.d!==key)S.day={d:key};
 if(S.day.got||S.day[k])return;S.day[k]=1;
 if(S.day.f&&S.day.b&&S.day.p){S.day.got=1;setTimeout(()=>{addStars(5);SND.star&&SND.star();toast(STAR_SVG+' Daily care bonus: +5 Kindness Stars',3200)},900)}
 save();
}
/* ---------- how to play ---------- */
const TIPS_KEY='petixa.tips.v2';
function guideSeen(){try{return localStorage.getItem(TIPS_KEY)==='1'}catch(e){return true}}
function tipsDone(){try{localStorage.setItem(TIPS_KEY,'1')}catch(e){}}
function tipSteps(){
 const nm=pet?pet.name:'your pet',guest=signedOut();
 return[
  ['pet','Tap, rub or hold '+nm+' anywhere and watch them react.'],
  ['nav.acts','Feed, bathe, play and teach tricks from here.'],
  ['#rail','Quests, mini-games and talking are up here. '+(guest?'Sign in from the menu to keep your stars.':'Have fun!')]
 ];
}
function tipRect(sel){
 if(sel==='pet'){const r=stage.getBoundingClientRect(),dk=$('nav.acts').getBoundingClientRect(),bot=Math.min(r.bottom,dk.top+18);
  const s=Math.min(r.width,(bot-r.top)/1.07)*.84,w=Math.min(r.width-150,s*.78),hh=Math.min(s*.95,bot-r.top-140);
  return{left:r.left+(r.width-w)/2,top:bot-hh-6,width:w,height:hh}}
 const e=$(sel);if(!e)return null;const b=e.getBoundingClientRect();return{left:b.left,top:b.top,width:b.width,height:b.height}
}
let TIP=null;
function startTips(){
 if(TIP||!inRoom()||anyModal())return;hideHint();closeTricks();$('#feedTray').hidden=true;
 const steps=tipSteps(),box=document.createElement('div');box.id='tips';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Quick tips');
 box.innerHTML='<div class="hole"></div><div class="card" aria-live="polite"><p></p><div class="row"><span class="n"></span><button class="btn ghost" data-t="skip">Skip</button><button class="btn red" data-t="next">Next</button></div></div>';
 document.body.appendChild(box);window.__tipsOn=true;TIP={i:0,steps,box,last:document.activeElement};
 const show=()=>{
  const[sel,tx]=TIP.steps[TIP.i],r=tipRect(sel)||{left:innerWidth/2,top:innerHeight/2,width:0,height:0},pad=sel==='pet'?0:8;
  const hole=$('.hole',box),card=$('.card',box),last=TIP.i===TIP.steps.length-1;
  Object.assign(hole.style,{left:(r.left-pad)+'px',top:(r.top-pad)+'px',width:(r.width+pad*2)+'px',height:(r.height+pad*2)+'px',borderRadius:sel==='nav.acts'||sel==='pet'?'26px':'999px'});
  $('p',card).textContent=tx;$('.n',card).textContent=(TIP.i+1)+' of '+TIP.steps.length;
  const nx=$('[data-t=next]',card);nx.textContent=last?"Let's play!":'Next';$('[data-t=skip]',card).hidden=last;
  card.style.animation='none';void card.offsetWidth;card.style.animation='';
  const below=r.top+r.height/2<innerHeight*.5,ch=card.offsetHeight||130;
  card.style.top=(below?Math.min(innerHeight-ch-12,r.top+r.height+pad+16):Math.max(12,r.top-pad-ch-16))+'px';
  nx.focus({preventScroll:true});
 };
 box.addEventListener('click',e=>{const t=e.target.closest('[data-t]');ac();if(t&&t.dataset.t==='skip')return endTips();if(!e.target.closest('.card')||t)nextTip()});
 box.addEventListener('pointerdown',e=>e.stopPropagation());
 TIP.show=show;show();
}
function nextTip(){if(!TIP)return;if(TIP.i>=TIP.steps.length-1)return endTips();TIP.i++;TIP.show()}
function endTips(){
 if(!TIP)return;TIP.box.remove();const l=TIP.last;TIP=null;window.__tipsOn=false;tipsDone();lastTouch=now();
 if(l&&l.isConnected&&l.focus)l.focus({preventScroll:true});
}
addEventListener('resize',()=>TIP&&TIP.show());
document.addEventListener('keydown',e=>{if(!TIP)return;if(e.key==='Escape'){e.stopPropagation();endTips()}else if(e.key==='ArrowRight'){nextTip()}},true);
function openGuide(){startTips()}
function maybeGuide(){if(guideSeen())return;tipsDone();if(inRoom()&&!anyModal())toast("Tap your pet to play. Choose Quests for a mission, or Fun Zone for mini-games.",3400)}
$('#helpBtn').onclick=()=>{ac();$('#menuM').hidden=true;setTimeout(startTips,120)};
$('#acctB').onclick=goSignIn;
window.addEventListener('pagehide',()=>{if(ACCT.signedIn)pushNow(true)});

/* ---------- starter choice ---------- */
function openStarter(){
 $('#starters').innerHTML=['sheru','billu'].map(id=>{const b=BR[id];return `<button class="stc" data-st="${id}"><img src="${petURL(b)}" alt=""><b>${b.name}</b><span>${b.breed}</span><span>${b.trait}</span></button>`}).join('');
 openM('starterM');
}
$('#starters').addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(!b)return;ac();S.starter=b.dataset.st;if(!S.unl.includes(S.starter))S.unl.push(S.starter);S.active=S.starter;save();mountPet();$('#starterM').hidden=true;
 setTimeout(()=>{voice(0);voice(.25,true);A.wagUntil=now()+2200;hearts(5);say('Hi! I am '+pet.name+'. Let\'s go!',2200)},200);
 setTimeout(()=>guideSeen()?toast('Tap Quests to start the story'):maybeGuide(),2600)});

/* ---------- story map ---------- */
const avail=id=>testOn('testQuests')||id===1||S.done.includes(id)||S.done.includes(id-1);
const xpOf=q=>30+q.id*2+q.d*10, stOf=(q,m)=>Math.max(2,5+q.d*3-m);
const dots=d=>`<span class="dots" aria-label="Difficulty ${d} of 5">${[1,2,3,4,5].map(i=>`<i class="${i<=d?'on':''}"></i>`).join('')}</span>`;
function syncPlayFocus(){
 const cover=!$('#cover').hidden,map=!$('#map').hidden,game=!$('#game').hidden;
 $('#app').inert=cover||map||game;$('#map').inert=game;
}
function openMap(){ac();if(TIP)endTips();$('#feedTray').hidden=true;renderMap();$('#map').hidden=false;loopOff(true);syncPlayFocus();
 requestAnimationFrame(()=>{$('#mscroll').scrollTop=0;($('#questContinue')||$('#mapClose')).focus({preventScroll:true})})}
function closeMap(){$('#map').hidden=true;lastTouch=now();syncPlayFocus();$('#mapBtn').focus()}
// Keep keyboard focus within the visible game panel rather than the room behind it.
document.addEventListener('keydown',e=>{if(e.key!=='Tab')return;let layer=$('.modal').filter(m=>!m.hidden).pop();if(!layer&&!$('#game').hidden)layer=$('#gend').hidden?$('#game'):$('#gend');if(!layer&&!$('#map').hidden)layer=$('#map');if(!layer)return;const focusable=[...layer.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),[tabindex="0"]')].filter(el=>el.getClientRects().length&&!el.closest('[hidden]'));if(!focusable.length)return;const first=focusable[0],last=focusable[focusable.length-1];if(e.shiftKey&&(document.activeElement===first||!layer.contains(document.activeElement))){e.preventDefault();last.focus()}else if(!e.shiftKey&&(document.activeElement===last||!layer.contains(document.activeElement))){e.preventDefault();first.focus()}});
$('#mapBtn').onclick=openMap;$('#mapClose').onclick=closeMap;
$('#jumpTgl').onclick=()=>{if(!ACCT.admin)return;S.testQuests=!S.testQuests;save();renderMap()};
function renderMap(){
 const dn=S.done.length;$('#mapSub').textContent=dn+' of 100 quests done';
 const cur=QUESTS_DATA.find(q=>!S.done.includes(q.id)&&avail(q.id))||QUESTS_DATA[99],ch0=STORY_CHAPTERS[cur.ch-1];
 $('#mpT').textContent='Chapter '+ch0.n+': '+ch0.title;$('#mpB').style.width=dn+'%';
 const quick=$('#questQuick'),complete=dn>=QUESTS_DATA.length;
 quick.innerHTML='<p>'+ (complete?'Story completed — replay a favourite mission':'Your next mission · Chapter '+cur.ch)+'</p><strong>'+esc(cur.t)+'</strong><p>'+ENG_NAME[cur.e]+' · '+ch0.quests.filter(q=>S.done.includes(q.id)).length+' of '+ch0.quests.length+' in this chapter</p><button class="btn red" id="questContinue">'+(complete?'Replay finale':dn?'Continue story':'Play your first quest')+'</button>';
 $('#questContinue').onclick=()=>openQuest(cur.id);
 const sel=$('#questChapter');sel.innerHTML=STORY_CHAPTERS.map(ch=>'<option value="'+ch.n+'"'+(ch.n===cur.ch?' selected':'')+'>Chapter '+ch.n+' · '+esc(ch.title)+'</option>').join('');
 sel.onchange=()=>{const section=$('#chapter-'+sel.value);if(section)section.scrollIntoView({behavior:CALM.matches?'auto':'smooth',block:'start'})};
 $('#jumpTgl').setAttribute('aria-checked',S.testQuests?'true':'false');
 const gb=$('#gBadge');gb.hidden=!S.done.includes(100);gb.innerHTML=`<svg viewBox="0 0 60 70">${BADGE.replace(/^<svg[^>]*>|<\/svg>$/g,'').replace('fill="#E52521" stroke="#fff"','fill="#fff" stroke="#fff"').replace(/fill="#fff"\/>/g,'fill="#E52521"/>')}</svg><div><b>Guardian of Petixa</b>You finished all 100 quests. The whole squad salutes you!</div>`;
 $('#chaps').innerHTML=STORY_CHAPTERS.map(ch=>{
  const lock=!avail(ch.quests[0].id),ub=BR[ch.unlock||otherStarter()],have=isUnl(ub);
  const lab=ch.unlock?(have?ub.name+' joined':'Unlocks '+ub.name):(have?ub.name+' joined':ub.name+' joins at Quest 10');
  return `<section id="chapter-${ch.n}" class="chap${lock?' lock':''}"><div class="ban">${sceneSVG(ch.s,{night:[1,4,7,9].includes(ch.n)})}<div class="cn"><small>Chapter ${ch.n}</small><b>${esc(ch.title)}</b></div><div class="un${have?'':' lk'}"><img src="${petURL(ub)}" alt="">${lab}</div></div><p class="intro">${esc(ch.intro)}</p><div class="path">${ch.quests.map(q=>{const d=S.done.includes(q.id),a=avail(q.id);
   return `<button class="qn ${d?'dn':a?'av':'lk'}" data-q="${q.id}" ${a?'':'disabled'} aria-label="Quest ${q.id}: ${esc(q.t)}. ${ENG_NAME[q.e]}. ${d?'Done':a?'Ready to play':'Locked'}"><span class="dot">${d?'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>':a?q.id:LOCK_SVG}</span><span class="qt"><b>${q.id}. ${esc(q.t)}</b><span>${ENG_NAME[q.e]} · ${dots(q.d)}</span></span><span class="eg">${ENG_ICON[q.e]}</span></button>`}).join('')}</div></section>`}).join('');
}
$('#chaps').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b&&!b.disabled)openQuest(+b.dataset.q)});

/* ---------- quest sheet ---------- */
const MODE_TXT={bark:'bark fast to wake the {wake}',stealth:'set off traps right as the intruder passes',roar:'roar to wake the {wake}'};
function openQuest(id){
 const q=QBY[id],ch=STORY_CHAPTERS[q.ch-1],dn=S.done.includes(id);
 $('#qCh').textContent='Chapter '+ch.n+' · Quest '+q.id;$('#qH').textContent=q.t;
 const xp=xpOf(q),st=stOf(q,0);
 const objective={detective:'Find all the clues, then choose the answer.',aasra:'Help the animal through each care step.',run:'Dodge obstacles and complete the rescue run.',calm:'Create a calm space and help your pet feel safe.',choice:'Choose the kindest and safest action.'};
 const how=q.e==='patrol'?`<p style="margin:0 0 10px;font-weight:700">${pet.name} will ${MODE_TXT[pet.mode].replace('{wake}',esc(q.c.wake))}.</p>`:`<p style="margin:0 0 10px;font-weight:700">${objective[q.e]||'Follow the instructions on screen.'}</p>`;
 $('#qBody').innerHTML=`<div class="qmeta"><span>${ENG_NAME[q.e]}</span><span>${dots(q.d)}</span><span>+${dn?Math.round(xp/4):xp} XP</span><span>Up to +${dn?Math.max(1,Math.round(st/3)):st} stars</span>${dn?'<span>Replay</span>':''}</div><p class="qhook">${esc(q.h)}</p>${how}<div class="asme"><img src="${petURL(pet)}" alt=""><span>Playing as <b>${pet.name}</b></span><button class="btn out" id="qSwitch">Switch</button></div><div class="row2"><button class="btn red" id="qGo">Start quest</button></div>`;
 openM('questM');$('#qGo').focus();
 $('#qGo').onclick=()=>{if(asleep()){toast(pet.name+' is resting. Choose another pet to play.');$('#qSwitch').click();return}closeM($('#questM'));startQuest(q)};
 $('#qSwitch').onclick=()=>{$('#questM').hidden=true;afterPick=()=>openQuest(id);renderPets();openM('petM')};
}

/* ---------- quest runner ---------- */
const GB=$('#gbody');
let GAME=null,GQ=null,graf=0,glast=0;
function startQuest(q){
 ac();if(TIP)endTips();loopOff(true);GAME&&GAME.stop&&GAME.stop();GQ=q;$('#game').hidden=false;$('#gend').hidden=true;GB.innerHTML='';$('#gTitle').textContent=q.id+'. '+q.t;$('#gTime').hidden=true;
 syncPlayFocus();GAME=ENG[q.e];GAME.start(q);const cv=GB.querySelector('canvas');if(cv){cv.tabIndex=0;cv.setAttribute('aria-label',q.t+'. '+(q.e==='patrol'?'Press Space or Enter to act.':q.e==='run'?'Use Left and Right arrows to move.':'Follow the on-screen controls.'));cv.focus({preventScroll:true})}else (GB.querySelector('button')||$('#gClose')).focus({preventScroll:true});
 cancelAnimationFrame(graf);glast=now();graf=requestAnimationFrame(gloop);
}
function gloop(){const T=now(),dt=Math.min(.05,(T-glast)/1000);glast=T;if(GAME&&GAME.update){GAME.update(dt);GAME.draw&&GAME.draw()}if(!$('#game').hidden)graf=requestAnimationFrame(gloop)}
function closeGame(){$('#game').hidden=true;$('#gend').hidden=true;GAME&&GAME.stop&&GAME.stop();GAME=null;cancelAnimationFrame(graf);GB.innerHTML='';lastTouch=now();renderStats();syncPlayFocus();if(!$('#map').hidden){renderMap();($('#questContinue')||$('#mapClose')).focus({preventScroll:true})}else $('#funBtn').focus({preventScroll:true})}
$('#gClose').onclick=closeGame;
const setTime=s=>{const t=$('#gTime');t.hidden=false;t.textContent=Math.max(0,Math.ceil(s))+'s'};
function unlockFrom(id){const out=BREEDS_DATA.filter(b=>b.unlock===id&&!S.unl.includes(b.id));if(id===10&&S.starter&&!S.unl.includes(otherStarter()))out.push(BR[otherStarter()]);out.forEach(b=>S.unl.push(b.id));return out}
const STAMP={detective:'Case closed!',patrol:'Caught!',aasra:'Adopted!',run:'Delivered!',calm:'All calm',choice:'Kind choice!'};
const LOSE={patrol:{bark:'Tap faster to fill the meter before the intruder gets away.',stealth:'Tap a trap just as the intruder walks under it.',roar:'Roar often to fill the meter before the intruder escapes.'},run:'Swipe, or tap the arrows, to dodge obstacles. Three bumps and the run ends.',calm:'Close the curtains and start the music early. Save the treat for the loudest moments.'};
function finishQuest(q,res){
 const first=!S.done.includes(q.id),lv0=lvOf(S.xp);let html;
 if(res.win){
  let xp=xpOf(q),st=stOf(q,res.mistakes||0);if(!first){xp=Math.round(xp/4);st=Math.max(1,Math.round(st/3))}
  S.xp+=xp;if(first)S.done.push(q.id);const nu=first?unlockFrom(q.id).filter(()=>!ALL_PETS_OPEN):[];if(first)checkAchSoon();addStars(st);add('hap',8);save();renderLvl(lv0);SND.win();vib([30,40,30]);
  const nx=QBY[q.id+1],canNext=nx&&avail(nx.id);
  const guard=q.id===100?`<div class="unl"><svg width="54" height="62" viewBox="0 0 60 70">${BADGE.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg><span>Guardian of Petixa<small>You finished the whole story. Thank you for being kind to every animal.</small></span></div>`:'';
  html=`<div class="stamp">${STAMP[q.e]}</div><h2>${esc(res.title||q.t)}</h2>${res.sub?`<p style="margin:0;color:var(--mute)">${esc(res.sub)}</p>`:''}<div class="rw"><span class="chip">${STAR_SVG}+${st} Kindness Stars</span><span>+${xp} XP</span>${first?'':'<span>Replay</span>'}</div>${nu.map(b=>`<div class="unl"><img src="${petURL(b)}" alt=""><span>${b.name} joined the squad!<small>${esc(b.breed)}</small></span></div>`).join('')}${guard}<q>${esc(q.tk)}</q><div class="bt">${canNext?`<button class="btn red" id="eNext">Next: Quest ${nx.id}</button>`:''}<button class="btn ${canNext?'ghost':'red'}" id="eMap">Story map</button><button class="btn ghost" id="eAgain">Play again</button></div>`;
  if(nu.length)setTimeout(()=>toast(nu.map(b=>b.name).join(' and ')+' joined the squad!'),700);
 }else{
  SND.lose();const tip=q.e==='patrol'?LOSE.patrol[pet.mode]:LOSE[q.e]||'Give it another go.';
  html=`<h2>${esc(res.title||'Not this time')}</h2><p style="margin:4px 0 0;color:var(--mute)">${esc(res.sub||tip)}</p><q>${esc(pet.name)} is ready to try again.</q><div class="bt"><button class="btn red" id="eAgain">Try again</button><button class="btn ghost" id="eMap">Story map</button></div>`;
 }
 $('#endc').innerHTML=html;$('#gend').hidden=false;
 const a=$('#eAgain'),mp=$('#eMap'),nx=$('#eNext');
 a.onclick=()=>startQuest(q);mp.onclick=()=>{closeGame();if($('#map').hidden)openMap()};
 if(nx)nx.onclick=()=>{closeGame();openQuest(q.id+1)};
 (nx||a).focus();
}
/* test hook used by automated screenshot checks */
window.__petixa={expr,ST,A,careDay,bedTick,asleep,engTick,S:()=>S,ACCT,M:()=>M(),idle:ms=>{lastTouch=now()-ms},T:()=>now()};

/* ================= six quest engines: each has start(q), optional update(dt)/draw(), stop() ================= */
function shuf(a,seed){const R=seeded(seed),o=a.slice();for(let i=o.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o}
const imgOf=(()=>{const c={};return(k,svg)=>{if(!c[k]){const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);c[k]=im}return c[k]}})();
const ENG_BASE={
 later(fn,ms){const t=setTimeout(()=>{if(this.alive)fn()},ms);this.tm.push(t)},
 init(q){this.q=q;this.alive=true;this.over=false;this.tm=[];this.mis=0},
 kill(){this.alive=false;this.tm.forEach(clearTimeout);this.tm=[];this.ro&&this.ro.disconnect();this.ro=null;this.offs&&this.offs.forEach(f=>f());this.offs=[]},
 on(el,ev,fn,o){el.addEventListener(ev,fn,o);(this.offs||(this.offs=[])).push(()=>el.removeEventListener(ev,fn,o))},
 done(win,extra={}){if(this.over)return;this.over=true;this.later(()=>finishQuest(this.q,Object.assign({win,mistakes:this.mis},extra)),win?700:500)},
 canvas(){GB.innerHTML='<canvas id="gc"></canvas><div id="ghint"></div>';this.cv=$('#gc');this.cx=this.cv.getContext('2d');this.size();if(window.ResizeObserver){this.ro=new ResizeObserver(()=>this.size());this.ro.observe(GB)}},
 size(){const r=GB.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);this.W=r.width;this.H=r.height;this.cv.width=Math.max(1,r.width*d);this.cv.height=Math.max(1,r.height*d);this.cx.setTransform(d,0,0,d,0,0)},
 hint(t,ms=4200){const h=$('#ghint');if(!h)return;h.textContent=t;h.style.opacity=1;this.later(()=>{h.style.opacity=0},ms)},
 cover(im,x,y,w,h){if(!im.complete||!im.naturalWidth)return;const iw=im.naturalWidth,ih=im.naturalHeight,s=Math.max(w/iw,h/ih),sw=w/s,sh=h/s;this.cx.drawImage(im,(iw-sw)/2,ih-sh,sw,sh,x,y,w,h)}
};
const mk=o=>{const t=Object.create(ENG_BASE);Object.defineProperties(t,Object.getOwnPropertyDescriptors(D1));Object.defineProperties(t,Object.getOwnPropertyDescriptors(o));return t};

/* ---------- 1. Detective Case ---------- */
const ENG={};
ENG.detective=mk({
 start(q){
  this.init(q);const c=q.c,d=q.d;this.found=0;
  this.opts=shuf(c.o.map((t,i)=>({t,ok:i===c.a})),q.id*13+5);
  const vis=d<=2?1:d===3?.75:.5;
  const decoys=d>=4?shuf([[12,30],[50,18],[88,40],[40,88],[70,22],[30,52]],q.id).filter(p=>c.clues.every(k=>Math.hypot(k[1]-p[0],k[2]-p[1])>18)).slice(0,d-2):[];
  GB.innerHTML=`<div class="eng"><div class="scn" id="dScn">${sceneSVG(q.s)}<span class="mag" id="dMag" role="status" aria-live="polite">Clues found: 0 of ${c.clues.length}</span><img class="sniff" src="${petURL(pet)}" alt=""></div>
   <p class="hintx" style="color:var(--mute)">Tap the glowing spots in the picture to search for clues.${decoys.length?' Some spots are nothing at all.':''}</p>
   <div class="note" id="dNote">${c.clues.map(()=>`<div class="nt ph"><span class="nic"></span>A clue is still hidden...</div>`).join('')}</div><div class="ded" id="dDed" hidden></div></div>`;
  const sc=$('#dScn');
  c.clues.forEach((k,i)=>{const b=document.createElement('button');b.className='clue';b.style.cssText=`left:${k[1]}%;top:${k[2]}%;--vis:${vis}`;b.setAttribute('aria-label','Search clue spot '+(i+1));b.innerHTML=`<span class="ci">${clueIcon(k[0])}</span>`;b.onclick=()=>this.find(i,b);sc.append(b)});
  decoys.forEach(p=>{const b=document.createElement('button');b.className='clue dec';b.style.cssText=`left:${p[0]}%;top:${p[1]}%;--vis:${vis}`;b.setAttribute('aria-label','Search here');b.onclick=()=>{if(b.disabled)return;b.disabled=true;b.style.opacity=.25;SND.thud();this.flash('Nothing useful there. Keep sniffing!')};sc.append(b)});
 },
 flash(t){const m=$('#dMag');if(!m)return;m.textContent=t;this.later(()=>{m.textContent=`Clues found: ${this.found} of ${this.q.c.clues.length}`},1400)},
 find(i,b){if(b.classList.contains('found'))return;ac();b.classList.add('found');b.setAttribute('aria-label','Clue found');b.setAttribute('aria-disabled','true');this.found++;const k=this.q.c.clues[i];
  SND.sparkle();vib(15);voice(0,true);
  const ph=$('#dNote .nt.ph');if(ph){ph.classList.remove('ph');ph.innerHTML=`<span class="nic">${clueIcon(k[0])}</span><span>${esc(k[3])}</span>`}
  $('#dMag').textContent=`Clues found: ${this.found} of ${this.q.c.clues.length}`;
  if(this.found===this.q.c.clues.length)this.later(()=>this.deduce(),500)},
 deduce(){const c=this.q.c,dd=$('#dDed');dd.hidden=false;
  dd.innerHTML=`<p class="q">${esc(c.q)}</p>${this.opts.map((o,i)=>`<button class="opt" data-o="${i}">${esc(o.t)}</button>`).join('')}<div id="dRes"></div>`;
  dd.scrollIntoView&&dd.scrollIntoView({behavior:CALM.matches?'auto':'smooth',block:'start'});$('.opt',dd)?.focus({preventScroll:true});
  dd.addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b||this.over||b.disabled)return;const o=this.opts[+b.dataset.o];
   if(o.ok){b.classList.add('yes');$$('.opt',dd).forEach(x=>x.disabled=true);SND.star();$('#dRes').innerHTML=`<div class="res ok"><b>Solved!</b> ${esc(o.t)}.</div>`;this.done(true)}
   else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');b.disabled=true;this.mis++;SND.lose();vib([20,30,20]);$('#dRes').innerHTML=`<p class="hintx">Not quite. ${esc(c.w)}</p>`}});
 },
 stop(){this.kill()}
});

/* ---------- 2. Night Patrol (canvas) ---------- */
const SKY2=Array.from({length:30},()=>[Math.random(),Math.random()*.4,Math.random()*1.2+.4]);
ENG.patrol=mk({
 start(q){
  this.init(q);this.canvas();setTime(25);
  this.mode=pet.mode;this.t=0;this.dur=25;this.bx=.05;this.stun=0;this.meter=0;this.maxM=0;this.hits=0;this.need=Math.min(5,3+Math.floor(q.id/40));
  this.rings=[];this.parts=[];this.pops=[];this.cool=0;this.state='play';this.st=0;this.flinch=0;this.wx=.95;this.catX=.3;this.catTX=.3;this.covered=0;
  this.speed=(1+q.id/140)*.79/this.dur;this.decay=4+q.id/20;
  this.traps=[{k:'pot',x:.3,s:'ready',t:0},{k:'light',x:.52,s:'ready',t:0},{k:'sheet',x:.68,s:'ready',t:0}];
  this.img=petImg(pet);this.bg=imgOf('night_'+q.s,sceneSVG(q.s,{night:true}));
  this.hint(this.mode==='stealth'?`Tap a trap when its label turns green, or press Space / Enter as the ${q.c.who} approaches.`:this.mode==='roar'?`Tap to roar and wake the ${q.c.wake}!`:`Tap fast to bark and wake the ${q.c.wake}!`);
  this.on(this.cv,'pointerdown',e=>{e.preventDefault();const r=this.cv.getBoundingClientRect();this.tap(e.clientX-r.left,e.clientY-r.top)});
  this.on(document,'keydown',e=>{if(this.over||!$('#gend').hidden||e.target?.closest('button,input,select,textarea,a'))return;if(e.key===' '||e.key==='Enter'){if(this.mode==='stealth'){const tr=this.traps.reduce((a,b)=>Math.abs(b.x-this.bx)<Math.abs(a.x-this.bx)?b:a);this.catTX=tr.x;this.trigger(tr)}else this.tap(this.W/2,this.H/2);e.preventDefault()}});
 },
 stop(){this.kill()},
 get gy(){return this.H*.82},get ly(){return this.H*.5},
 tap(x,y){
  if(this.state!=='play')return;ac();
  if(this.mode!=='stealth'){
   if(this.cool>0)return;const roar_=this.mode==='roar';this.cool=roar_?.45:pet.id==='laddoo'?.09:.13;
   if(roar_){pet.id==='simha'?roar(0,.6,.4):growl(0,.45,.4)}else bark(0,pet.vo,.15,.4);
   vib(roar_?30:10);this.rings.push({t:0,big:roar_});this.meter=Math.min(100,this.meter+(roar_?7:4));this.maxM=Math.max(this.maxM,this.meter);this.bx=Math.max(.04,this.bx-(roar_?.012:.004));this.flinch=roar_?.35:.18;
   if(Math.random()<.3)this.pops.push({x:this.dogX-rnd(10,50),y:this.dogY-this.dogS*.9,t:0,s:roar_?'ROAR!':'Bhow!'});
  }else{
   const W=this.W;let hit=null;
   for(const tr of this.traps){const tx=tr.x*W,ty=tr.k==='light'?this.ly+this.H*.09:this.ly-this.H*.03;if(Math.hypot(x-tx,y-ty)<Math.max(48,W*.07))hit=tr}
   if(!hit){let best=null,bd=1e9;for(const tr of this.traps){const d=Math.abs(x-tr.x*W);if(d<bd){bd=d;best=tr}}if(bd<W*.09&&y<this.gy)hit=best}
   if(hit){this.catTX=hit.x;this.trigger(hit)}else{this.catTX=clamp(x/W,.12,.66);meow(0,pet.vo,.2,.3)}
  }
 },
 trigger(tr){if(tr.s!=='ready')return;tr.t=0;vib(12);
  if(tr.k==='pot'){tr.s='fall';meow(0,pet.vo*1.2,.18,.3)}else if(tr.k==='light'){tr.s='on';SND.click();tr.hitDone=false}else{tr.s='drop';SND.whoosh()}},
 hit(msg){this.hits++;this.stun=1.3;this.bx=Math.max(.04,this.bx-.07);SND.yelp();this.pops.push({x:this.bx*this.W,y:this.gy-this.H*.26,t:0,s:msg});if(this.hits>=this.need){this.state='flee';this.st=0;this.later(()=>SND.thud(),100)}},
 update(dt){
  const W=this.W;this.cool-=dt;this.flinch=Math.max(0,this.flinch-dt);
  if(this.state==='play'){
   this.t+=dt;setTime(this.dur-this.t);
   if(this.stun>0)this.stun-=dt;else this.bx+=dt*this.speed*(this.flinch>0?.3:1);
   if(this.stun<=0)this.covered=0;
   if(this.mode!=='stealth'){this.meter=Math.max(0,this.meter-dt*this.decay);if(this.maxM>=100){this.state='wake';this.st=0;SND.whistle();this.pops.push({x:W*.85,y:this.gy-this.H*.3,t:0,s:'Who is there?!'})}}
   if(this.bx>=.84||this.t>=this.dur){this.state='lost';this.st=0}
  }else this.st+=dt;
  if(this.mode==='stealth'){
   this.catX+=(this.catTX-this.catX)*Math.min(1,dt*6);
   for(const tr of this.traps){tr.t+=dt;
    if(tr.s==='fall'&&tr.t>=.5){tr.s='broke';tr.t=0;SND.crash();for(let i=0;i<10;i++)this.parts.push({x:tr.x*W,y:this.gy-4,vx:rnd(-120,120),vy:rnd(-220,-80),t:0,c:i%2?RED:'#6d6e76'});if(this.state==='play'&&Math.abs(this.bx-tr.x)<.055)this.hit('Arey baap re!')}
    else if(tr.s==='broke'&&tr.t>1.4){tr.s='ready';tr.t=0}
    else if(tr.s==='on'){if(!tr.hitDone&&tr.t<.4&&this.state==='play'&&Math.abs(this.bx-tr.x)<.06){tr.hitDone=true;this.hit('Bright light! Bhago!')}if(tr.t>1.3){tr.s='cool';tr.t=0;SND.click()}}
    else if(tr.s==='cool'&&tr.t>.4){tr.s='ready';tr.t=0}
    else if(tr.s==='drop'&&tr.t>=.55){tr.s='down';tr.t=0;if(this.state==='play'&&Math.abs(this.bx-tr.x)<.06){this.covered=1;this.hit('A ghost?!')}else SND.thud()}
    else if(tr.s==='down'&&tr.t>1.6){tr.s='ready';tr.t=0}
   }
  }
  for(const r of this.rings)r.t+=dt;this.rings=this.rings.filter(r=>r.t<.9);
  for(const p of this.parts){p.t+=dt;p.x+=p.vx*dt;p.vy+=600*dt;p.y+=p.vy*dt}this.parts=this.parts.filter(p=>p.t<1.2);
  for(const p of this.pops)p.t+=dt;this.pops=this.pops.filter(p=>p.t<1.4);
  if(this.state==='wake'){this.wx=Math.max(this.bx+.08,this.wx-dt*.35);if(this.st>.9)this.bx-=dt*.5;if(this.st>2.4)this.done(true)}
  if(this.state==='flee'){this.bx-=dt*.45;if(this.st>1.8)this.done(true)}
  if(this.state==='lost'&&this.st>1){this.done(false,{title:`The ${this.q.c.who} got away`})}
 },
 crate(x,y){const c=this.cx,u=this.H*.0018;c.save();c.translate(x,y);c.scale(u,u);c.fillStyle='#6d6e76';c.fillRect(-34,-46,68,46);c.strokeStyle='#4a4b54';c.lineWidth=3;c.strokeRect(-34,-46,68,46);c.beginPath();c.moveTo(-34,-46);c.lineTo(34,0);c.moveTo(34,-46);c.lineTo(-34,0);c.stroke();c.fillStyle=RED;c.fillRect(-34,-30,68,12);c.restore()},
 draw(){
  const c=this.cx,W=this.W,H=this.H,gy=this.gy,T=now()/1000,q=this.q;if(!W)return;
  c.fillStyle='#16171c';c.fillRect(0,0,W,H);
  this.cover(this.bg,0,0,W,gy+H*.02);
  c.fillStyle='rgba(10,10,14,.25)';c.fillRect(0,0,W,gy);
  c.fillStyle='#fff';for(const[x,y,r]of SKY2){c.globalAlpha=.2+.3*Math.sin(T*2+x*20);c.beginPath();c.arc(x*W,y*H*.4,r,0,7);c.fill()}c.globalAlpha=1;
  const lit=this.mode==='stealth'?0:Math.floor(this.maxM/100*6+(this.state==='wake'||this.over&&this.state!=='lost'?6:0));
  for(let i=0;i<6;i++){const x=W*(.08+i*.11),y=H*(.2+(i%2)*.1),w=W*.05,h=H*.06;c.fillStyle=i<lit?'#fff':'rgba(0,0,0,.35)';if(i<lit){c.save();c.shadowColor='rgba(255,255,255,.8)';c.shadowBlur=18;c.fillRect(x,y,w,h);c.restore()}else c.fillRect(x,y,w,h)}
  const ly=this.ly;c.fillStyle='#4a4b54';c.fillRect(W*.04,ly,W*.68,8);
  c.fillStyle='#2a2b31';c.fillRect(0,gy,W,H-gy);c.fillStyle='#3a3b43';c.fillRect(0,gy,W,H*.02);
  c.strokeStyle='#4a4b53';c.setLineDash([18,16]);c.lineWidth=3;c.beginPath();c.moveTo(0,gy+H*.1);c.lineTo(W,gy+H*.1);c.stroke();c.setLineDash([]);
  if(/scooter|bike|cycle/i.test(q.c.goal))this.scooter(W*.8,gy,Math.min(W,H)*.0016);else this.crate(W*.8,gy);
  c.fillStyle='#fff';c.font='800 12px Nunito,Arial';c.textAlign='center';c.textBaseline='bottom';if(this.mode==='stealth'){c.textBaseline='top';c.fillText(q.c.goal,W*.8,gy+H*.03)}else c.fillText(q.c.goal,W*.8,gy-H*.16);
  if(this.state==='wake'||this.over&&this.state!=='lost'&&this.mode!=='stealth')this.watchman(this.wx*W,gy,true);else this.watchman(W*.95,gy-H*.06,false);
  if(this.mode==='stealth'){
   const pot=this.traps[0],px=pot.x*W,lampY=ly+H*.09,lampX=W*.52;
   const lt=this.traps[1],lon=lt.s==='on';if(lon){c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.moveTo(lampX-8,lampY);c.lineTo(lampX-W*.09,gy);c.lineTo(lampX+W*.09,gy);c.lineTo(lampX+8,lampY);c.fill()}
   c.fillStyle=lon?'#fff':'#5c5d66';c.beginPath();c.arc(lampX,lampY,9,0,7);c.fill();
   if(pot.s==='ready')this.pot(px,ly);else if(pot.s==='fall'){const p=pot.t/.5;this.pot(px,ly+(gy-ly)*p*p)}else if(pot.s==='broke'&&pot.t<.6){c.fillStyle=RED;c.globalAlpha=1-pot.t/.6;c.fillRect(px-14,gy-6,28,6);c.globalAlpha=1}
   const sx=lt.x*W+W*.035,sy=lampY+6;c.fillStyle='#fff';c.fillRect(sx-9,sy-13,18,26);c.fillStyle=lon?RED:'#8a8b93';c.fillRect(sx-4,lon?sy-9:sy,8,9);if(lt.s==='ready')this.ring(sx,sy,22);
   const sh=this.traps[2],shx=sh.x*W,lineY=ly-H*.03;c.strokeStyle='#8a8b93';c.lineWidth=2;c.beginPath();c.moveTo(shx-W*.06,lineY);c.quadraticCurveTo(shx,lineY+10,shx+W*.06,lineY);c.stroke();
   let sy2=lineY,cv=false;if(sh.s==='drop')sy2=lineY+(gy-H*.2-lineY)*Math.min(1,sh.t/.55)**2;else if(sh.s==='down'){sy2=gy-H*.2;cv=true}
   if(!(sh.s==='down'&&this.covered))this.sheet(shx,sy2,cv);
   if(pot.s==='ready')this.ring(px,ly-H*.03,26);if(sh.s==='ready')this.ring(shx,lineY+H*.05,30);
  }
  this.burglar(this.bx*W,gy,this.state==='flee'||this.state==='wake'&&this.st>.9||this.over&&this.state!=='lost');
  const im=this.img;
  c.fillStyle='#fff';c.font='900 13px Nunito,Arial';c.textAlign='left';c.textBaseline='top';
  if(this.mode!=='stealth'){const s=Math.min(H*.36,W*.42);this.dogS=s;this.dogX=W*.62;this.dogY=H;const b=this.rings.length&&this.rings[this.rings.length-1].t<.12?6:0;
   if(im.complete)c.drawImage(im,this.dogX-s*.5,H-s*1.04-b,s,s*1.075);
   const mx=this.dogX,my2=H-s*.62;for(const r of this.rings){const p=r.t/.9;c.strokeStyle=RED;c.globalAlpha=1-p;c.lineWidth=(r.big?8:5)*(1-p)+1;c.beginPath();c.arc(mx-s*.15,my2,s*.2+p*s*(r.big?1.6:1.15),Math.PI-1.1,Math.PI+1.1);c.stroke()}c.globalAlpha=1;
   const mw=Math.min(W*.6,360),mx0=W/2-mw/2,mh=18,my0=14;c.fillStyle='rgba(255,255,255,.18)';this.rr(mx0,my0,mw,mh,9);c.fill();c.fillStyle=RED;this.rr(mx0,my0,Math.max(mh,mw*this.meter/100),mh,9);c.fill();c.fillStyle='#fff';c.font='800 14px Nunito,Arial';c.textAlign='center';c.fillText(`Wake the ${q.c.wake}  ${Math.round(this.meter)}%`,W/2,my0+mh+6);
  }else{const s=Math.min(H*.16,W*.17,136),x=this.catX*W,perch=ly-H*.105;
   // Keep the pet on an upper balcony so it never blocks any interactive trap.
   c.fillStyle='#4a4b54';c.fillRect(x-s*.62,perch,s*1.24,Math.max(4,H*.007));
   if(im.complete&&im.naturalWidth)c.drawImage(im,x-s*.5,perch-s*1.075,s,s*1.075);
   // Label targets after the scene art, and show when their trigger window opens.
   for(const tr of this.traps){
    const label=tr.k==='pot'?'Pot':tr.k==='light'?'Light':'Sheet',delay=tr.k==='pot'?.5:tr.k==='sheet'?.55:0;
    const ready=tr.s==='ready',nowReady=ready&&this.state==='play'&&Math.abs(this.bx+this.speed*delay-tr.x)<.046;
    const tx=tr.x*W,ty=ly+H*.155,fs=Math.max(10,Math.min(14,W*.034)),word=nowReady?'Tap '+label:label;
    c.save();c.font='800 '+fs+'px Nunito,Arial';c.textAlign='center';c.textBaseline='middle';
    const tw=c.measureText(word).width+12,th=fs+10;
    c.fillStyle=nowReady?'#C9F9DB':ready?'#292C34':'#41434A';this.rr(tx-tw/2,ty-th/2,tw,th,th/2);c.fill();
    c.strokeStyle=nowReady?'#39D788':'#858895';c.lineWidth=nowReady?3:1.5;c.stroke();
    c.fillStyle=nowReady?'#124A2A':ready?'#fff':'#C3C5C9';c.fillText(word,tx,ty);
    if(nowReady){c.strokeStyle='#39D788';c.lineWidth=3;c.beginPath();c.arc(tx,tr.k==='light'?ly+H*.09:ly-H*.03,Math.max(25,W*.025),0,Math.PI*2);c.stroke()}
    c.restore();
   }
   c.fillStyle='#fff';c.font='800 14px Nunito,Arial';c.textAlign='center';c.fillText(`Scare the ${q.c.who}: ${this.hits} of ${this.need}`,W/2,14);
   for(let i=0;i<this.need;i++){c.fillStyle=i<this.hits?RED:'rgba(255,255,255,.25)';this.star(W/2-(this.need-1)*15+i*30,48,10);c.fill()}}
  for(const p of this.parts){c.fillStyle=p.c;c.globalAlpha=1-p.t/1.2;c.fillRect(p.x-3,p.y-3,6,6)}c.globalAlpha=1;
  for(const p of this.pops){c.globalAlpha=1-Math.max(0,p.t-.8)/.6;c.font='900 16px Nunito,Arial';c.textAlign='center';c.textBaseline='middle';const tw=c.measureText(p.s).width+18,y=p.y-p.t*30;c.fillStyle='#fff';this.rr(p.x-tw/2,y-14,tw,28,14);c.fill();c.fillStyle=RED;c.fillText(p.s,p.x,y+1)}c.globalAlpha=1;
 }
});

/* ---------- 3. Aasra Rescue ---------- */
const RESC=['tan','white','black','brown','spotted','grey','orange','calico'];
const COATS={
 tan:{coat:'#c98b55',shade:'#b0713f',light:'#f2dcbf',ear:'#a5663a',earIn:'#e6bf98',line:'#8f5a33'},
 white:{coat:'#f6f3ee',shade:'#e4ded6',light:'#ffffff',ear:'#e4ded6',earIn:'#efd9d6',line:'#c6bfb5'},
 black:{coat:'#3c3c42',shade:'#2c2c31',light:'#77777f',ear:'#2c2c31',earIn:'#8c7f7f',line:'#222226',eye:'#111'},
 brown:{coat:'#6e5240',shade:'#5a4232',light:'#d9c3ad',ear:'#4e392b',earIn:'#b39883',line:'#45332a'},
 spotted:{coat:'#f6f3ee',shade:'#3c3c42',light:'#ffffff',ear:'#3c3c42',earIn:'#d9c3c3',line:'#b8b1a8'},
 grey:{coat:'#a3a3ad',shade:'#8a8a94',light:'#e9e9ee',ear:'#7c7c86',earIn:'#e0cfcf',line:'#71717b'},
 orange:{coat:'#dc8f4f',shade:'#c4783d',light:'#f7e3cc',ear:'#c4783d',earIn:'#f1cbbb',line:'#a8652f'},
 calico:{}
};
function rescueBreed(c){const base=BR[c.a==='kitten'?'billu':'sheru'],col=COATS[c.col]||{};
 const art=Object.assign({},base.art,col,{neck:'collar'});
 if(c.a==='kitten'&&c.col!=='calico')Object.assign(art,{ear2:col.ear,patch:col.shade,patch2:col.line,marks:['tabbyhead']});
 if(c.a!=='kitten')art.marks=c.col==='black'||c.col==='grey'?[]:['indie'];
 if(window.PET3D_PIC)PET3D_PIC['r'+c.n]=(window.PET3D_BASE||'/games/pets/')+'r_'+(c.a==='kitten'?'kitten':'pup')+'_'+(RESC.includes(c.col)?c.col:'tan')+'.webp';
 return Object.assign({},base,{id:'r'+c.n,name:c.n,art})}
const AICON={
 sponge:`<svg width="30" height="30" viewBox="0 0 32 32"><rect x="5" y="10" width="22" height="14" rx="4" fill="#fff"/><g fill="${RED}"><circle cx="11" cy="15" r="1.6"/><circle cx="17" cy="19" r="1.6"/><circle cx="22" cy="14" r="1.4"/></g><circle cx="24" cy="7" r="3" fill="none" stroke="#fff" stroke-width="2"/></svg>`,
 bowl:`<svg width="30" height="30" viewBox="0 0 32 32"><path d="M4 15h24a12 9 0 0 1-24 0z" fill="#fff"/><path d="M11 10c0-3 2-3 2-6M16 10c0-3 2-3 2-6M21 10c0-3 2-3 2-6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
 steth:`<svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M8 4v8a6 6 0 0 0 12 0V4"/><path d="M14 18v3a6 6 0 0 0 12 0v-3"/><circle cx="26" cy="15" r="3" fill="#fff"/></svg>`,
 check:`<svg width="26" height="26" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="${RED}"/><path d="M7 12.5l3 3 7-7" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};
ENG.aasra=mk({
 start(q){
  this.init(q);const c=q.c;this.stepI=0;this.mud=6;
  this.pet=rescueBreed(c);const sc=c.a==='kitten'?.82:.86;
  const pts=(window.PET3D_PIC?[[150,318],[196,300],[236,306],[136,262],[176,352],[262,330]]:[[160,300],[240,340],[200,372],[152,130],[246,170],[214,284]]);
  const mud=pts.map(([x,y],i)=>`<g class="mud" data-i="${i}"><ellipse cx="${x}" cy="${y}" rx="${18+i%3*2}" ry="${11+i%2*2}" fill="#6b5545" opacity=".85"/><circle cx="${x+14}" cy="${y-8}" r="6" fill="#6b5545" opacity=".7"/></g>`).join('');
  this.svgStr=petSVG(this.pet,'ra',{p3:1,scale:sc,extra:`<g class="mudg">${mud}</g>`});this.g=this.pet._g;
  const st=c.steps||['Clean off the street mud','Feed a warm meal','Vet check and vaccines'];this.labels=st;
  GB.innerHTML=`<div class="aa"><div class="sign">${AICON.check.replace(RED,'#fff').replace('stroke="#fff"','stroke="'+RED+'"')}<div><b>Aasra Ghar</b><span>Rescue, care and a forever home</span></div></div><div id="aaBody"></div></div>`;
  const nm=esc(c.n);
  $('#aaBody').innerHTML=`<div class="resc nerv" id="resc"><div class="rs">${this.svgStr}</div><span class="tag">${nm} needs help</span></div>
  <div class="steps">
   <button class="step on" id="s0"><span class="ti">${AICON.sponge}</span><span><b>1. ${esc(st[0])}</b><span id="s0t">Rub ${nm} with the sponge: tap or drag over the mud</span></span></button>
   <button class="step" id="s1" disabled><span class="ti">${AICON.bowl}</span><span><b>2. ${esc(st[1])}</b><span>Tap to serve it</span></span></button>
   <button class="step" id="s2" disabled><span class="ti">${AICON.steth}</span><span><b>3. ${esc(st[2])}</b><span>Tap the stethoscope</span></span></button>
  </div>`;
  const rs=$('#resc');this.svg=$('svg',rs);let down=false,lastS=0;
  const scrub=e=>{if(this.stepI!==0)return;const T=now();if(T-lastS<110)return;lastS=T;const left=$$('.mud:not(.gone)',this.svg);if(!left.length)return;
   const r=rs.getBoundingClientRect(),m=this.svg.getScreenCTM();let best=left[0];
   if(m){const q2=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()),sx=(q2.x-200)/sc+200,sy=(q2.y-405)/sc+405;let bd=1e9;for(const g of left){const el=g.firstElementChild,dx=+el.getAttribute('cx')-sx,dy=+el.getAttribute('cy')-sy,d=dx*dx+dy*dy;if(d<bd){bd=d;best=g}}}
   best.classList.add('gone');best.style.transition='opacity .3s';best.style.opacity=0;SND.scrub();SND.pop();vib(8);
   const b=document.createElement('div');b.className='p';b.style.cssText=`left:${e.clientX-r.left}px;top:${e.clientY-r.top}px`;b.innerHTML=`<svg width="40" height="40" viewBox="0 0 40 40"><circle cx="16" cy="22" r="12" fill="#fff" stroke="#c9ccd3" stroke-width="2"/><circle cx="28" cy="14" r="8" fill="#fff" stroke="#c9ccd3" stroke-width="2"/></svg>`;rs.append(b);b.animate&&b.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:'translate(-50%,-90%) scale(1)',opacity:0}],{duration:700,fill:'forwards'});setTimeout(()=>b.remove(),720);
   this.mud--;$('#s0t').textContent=this.mud?`${this.mud} muddy spots left`:'All clean!';if(!this.mud)this.next()};
  this.on(rs,'pointerdown',e=>{down=true;ac();scrub(e)});this.on(rs,'pointermove',e=>{if(down)scrub(e)});this.on(window,'pointerup',()=>down=false);
  $('#s0').onclick=e=>{if(this.stepI===0&&e.detail===0){scrub({clientX:rs.getBoundingClientRect().left+rs.clientWidth/2,clientY:rs.getBoundingClientRect().top+rs.clientHeight/2});lastS=0}else if(this.stepI===0)$('#s0t').textContent='Tap or drag right on '+this.pet.name+' to scrub'};
  $('#s1').onclick=()=>{if(this.stepI===1)this.feed()};$('#s2').onclick=()=>{if(this.stepI===2)this.vet()};
 },
 stop(){this.kill();cancelAnimationFrame(this.raf)},
 next(){const i=this.stepI,s=$('#s'+i);s.classList.remove('on');s.classList.add('done');s.insertAdjacentHTML('beforeend',`<span class="ok">${AICON.check}</span>`);this.stepI++;SND.star();
  if(this.stepI===2)$('#resc').classList.remove('nerv');
  if(this.stepI<3){const n=$('#s'+this.stepI);n.disabled=false;n.classList.add('on');n.focus()}else this.later(()=>this.stage2(),1200)},
 anim(dur,fn,done){const t0=now();const f=()=>{if(!this.alive)return;const p=clamp((now()-t0)/dur,0,1);fn(p);if(p<1)this.raf=requestAnimationFrame(f);else done&&done()};this.raf=requestAnimationFrame(f)},
 feed(){$('#s1').disabled=true;const rs=$('#resc'),b=document.createElement('div');b.className='p';const w=Math.min(130,rs.clientWidth*.3);b.style.cssText=`left:${rs.clientWidth/2-w/2}px;top:${rs.clientHeight-w*.55}px;width:${w}px;height:${w*.58}px`;b.innerHTML=BOWL(this.q.c.a==='kitten'?'biscuits':'curd');rs.append(b);SND.place();
  const head=$('.head',this.svg),mo=$('.mo',this.svg),mc=$('.mc',this.svg),ms=$('.ms',this.svg),neck=this.g.neck;
  this.later(()=>{for(let i=0;i<6;i++)SND.crunch(i*.28);this.anim(1800,p=>{const d=bell(p)*30;head.setAttribute('transform',`translate(0 ${d}) rotate(${bell(p)*3} 200 ${neck})`);const m=p>.15&&p<.9?.3+.4*Math.abs(Math.sin(now()/80)):0;mo.style.opacity=m?1:0;mc.style.opacity=m?0:1;ms.setAttribute('transform',`scale(1 ${m})`)},()=>{b.remove();this.next()})},400)},
 vet(){$('#s2').disabled=true;const rs=$('#resc');const st=document.createElement('div');st.className='p';st.style.cssText=`left:${rs.clientWidth*.62}px;top:${rs.clientHeight*.62}px`;st.innerHTML=`<div style="background:${RED};border-radius:14px;padding:8px;transform:translate(-50%,-50%)">${AICON.steth}</div>`;rs.append(st);
  for(let i=0;i<3;i++)SND.beat(.4+i*.7);
  this.later(()=>{st.remove();rs.insertAdjacentHTML('beforeend',`<span class="badge"><svg width="22" height="22" viewBox="0 0 24 22"><path d="M12 21S1 14 1 7a5.5 5.5 0 0 1 11-2 5.5 5.5 0 0 1 11 2c0 7-11 14-11 14z" fill="#fff"/><path d="M7.5 10.5l3 3 6-6" stroke="${RED}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>Healthy and vaccinated</span>`);
   $$('.eye .op',this.svg).forEach(e=>e.style.opacity=0);$$('.eye .sh',this.svg).forEach(e=>e.style.opacity=1);const tail=$('.tail',this.svg),tp=this.g.tail;this.anim(1300,p=>tail.setAttribute('transform',`rotate(${Math.sin(p*30)*20} ${tp[0]} ${tp[1]})`));this.next()},2200)},
 stage2(){
  const c=this.q.c,fams=shuf(c.f.map(f=>({n:f[0],tags:f[1].split('|'),ok:f[2]===1,why:f[2]===1?'':f[2]})),this.q.id*3+1);
  $('#aaBody').innerHTML=`<div class="trait"><img src="${petURL(this.pet)}" alt="${esc(c.n)}"><div><b>${esc(c.n)}</b><span class="t">${c.a==='kitten'?'Rescued kitten':'Rescued pup'}</span><p>${esc(c.tr)}</p></div></div><p class="ask">Which home is the best fit for ${esc(c.n)}?</p><div class="fams">${fams.map((f,i)=>`<button class="fam" data-f="${i}">${this.avatar(i)}<span><b>${esc(f.n)}</b><span class="tags">${f.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</span><span class="why" hidden></span></span></button>`).join('')}</div>`;
  $('.fams').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b||this.over)return;const f=fams[+b.dataset.f];
   if(f.ok){b.classList.add('yes');SND.thud();this.done(true,{title:c.n+' found a forever home',sub:f.n+' is the perfect fit.'})}
   else{if(!b.classList.contains('tried')){this.mis++;b.classList.add('tried')}b.classList.remove('no');void b.offsetWidth;b.classList.add('no');const w=$('.why',b);w.hidden=false;w.textContent=f.why;SND.lose()}});
 },
 avatar(i){const n=[3,2,4][i%3];let s='';for(let k=0;k<n;k++){const x=10+k*(36/n),r=k%2?8:9;s+=`<circle cx="${x+6}" cy="18" r="${r*.7}" fill="${k===0?RED:'#9a9aa4'}"/><path d="M${x-4},44 a${r+2},${r+4} 0 0 1 ${r*2+4},0z" fill="${k===0?RED:'#9a9aa4'}"/>`}return `<svg width="56" height="48" viewBox="0 0 56 48" style="flex:none;background:var(--soft);border-radius:12px">${s}</svg>`}
});

/* ---------- 4. Rescue Run (canvas, 3 lanes) ---------- */
ENG.run=mk({
 start(q){
  this.init(q);this.canvas();const c=q.c;this.dur=c.len||26;setTime(this.dur);
  this.t=0;this.lane=1;this.px=1;this.lives=3;this.inv=0;this.got=0;this.items=[];this.spawn=.8;this.scroll=0;this.state='play';this.st=0;this.bump=0;this.pops=[];
  this.gk=runGoalKey(c.g);this.goalIm=imgOf(this.gk,RUN_SVG[this.gk]);this.heartIm=imgOf('heart',RUN_SVG.heart);this.obIm=c.ob.map(k=>imgOf(k,RUN_SVG[k]));
  this.img=petImg(pet);this.speed=.42+q.d*.06;
  GB.insertAdjacentHTML('beforeend',`<button class="lanebtn l" aria-label="Move left"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="${RED}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><button class="lanebtn r" aria-label="Move right"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="${RED}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>`);
  $('.lanebtn.l',GB).onclick=()=>this.move(-1);$('.lanebtn.r',GB).onclick=()=>this.move(1);
  this.hint(`Swipe or tap left and right to dodge. Grab the ${c.g}!`);
  let sx=0,sy=0,st=0;
  this.on(this.cv,'pointerdown',e=>{e.preventDefault();ac();sx=e.clientX;sy=e.clientY;st=now()});
  this.on(this.cv,'pointerup',e=>{const dx=e.clientX-sx;if(Math.abs(dx)>30)this.move(dx>0?1:-1);else if(now()-st<400){const r=this.cv.getBoundingClientRect();this.move(e.clientX-r.left<r.width/2?-1:1)}});
  this.on(document,'keydown',e=>{if(this.over||!$('#gend').hidden||e.target?.closest('input,select,textarea'))return;if(e.key==='ArrowLeft'){this.move(-1);e.preventDefault()}if(e.key==='ArrowRight'){this.move(1);e.preventDefault()}});
 },
 stop(){this.kill()},
 move(d){if(this.state!=='play')return;const n=clamp(this.lane+d,0,2);if(n!==this.lane){this.lane=n;SND.whoosh();vib(6)}},
 laneX(l){const W=this.W,rw=Math.min(W*.86,460);return W/2+(l-1)*rw/3},
 update(dt){
  if(this.state==='play'){
   this.t+=dt;setTime(this.dur-this.t);this.inv=Math.max(0,this.inv-dt);this.bump=Math.max(0,this.bump-dt);
   this.spawn-=dt;const H=this.H;
   if(this.spawn<=0&&this.t<this.dur-1.2){this.spawn=rnd(.55,.95)/(1+this.q.d*.08);
    const free=[0,1,2];const r=Math.random();
    const obs=Math.random()<.62;const l1=free.splice(Math.floor(Math.random()*3),1)[0];
    this.items.push({l:l1,y:-60,k:obs?'ob':Math.random()<.08&&this.lives<3?'heart':'goal',im:obs?pick(this.obIm):null});
    if(obs&&r<.25*this.q.d/3){this.items.push({l:pick(free),y:-60,k:'ob',im:pick(this.obIm)})}
   }
   const v=this.speed*H;this.scroll+=v*dt;
   const py=H*.8;
   for(const it of this.items){it.y+=v*dt;
    if(!it.hit&&it.l===this.lane&&Math.abs(it.y-py)<H*.06){
     if(it.k==='ob'){if(this.inv<=0){it.hit=1;this.lives--;this.mis++;this.inv=1.1;this.bump=.4;SND.yelp();vib([30,40,30]);this.pops.push({x:this.laneX(this.lane),y:py-60,t:0,s:'Oof!'});if(this.lives<=0){this.state='lost';this.st=0}}}
     else{it.hit=1;it.gone=1;if(it.k==='heart'){this.lives=Math.min(3,this.lives+1);SND.sparkle()}else{this.got++;SND.pop();voice(0,true)}vib(8);this.pops.push({x:this.laneX(this.lane),y:py-60,t:0,s:it.k==='heart'?'+1 life':'+1'})}}
   }
   this.items=this.items.filter(it=>!it.gone&&it.y<H+80);
   if(this.t>=this.dur){this.state='won';this.st=0;SND.whistle()}
  }else this.st+=dt;
  for(const p of this.pops)p.t+=dt;this.pops=this.pops.filter(p=>p.t<1);
  this.px+=(this.lane-this.px)*Math.min(1,dt*14);
  if(this.state==='won'&&this.st>1)this.done(true,{sub:`${this.got} ${this.q.c.g} delivered.`});
  if(this.state==='lost'&&this.st>.9)this.done(false,{title:'Too many bumps'});
 },
 draw(){
  const c=this.cx,W=this.W,H=this.H;if(!W)return;const rw=Math.min(W*.86,460),x0=W/2-rw/2;
  c.fillStyle='#8BDBA0';c.fillRect(0,0,W,H);
  c.fillStyle='#6FCB89';for(let y=(this.scroll*.5)%80-80;y<H;y+=80){c.fillRect(0,y,x0-10,40);c.fillRect(x0+rw+10,y+40,W,40)}
  c.fillStyle='#6d6e76';c.fillRect(x0,0,rw,H);c.fillStyle='#fff';c.fillRect(x0-4,0,4,H);c.fillRect(x0+rw,0,4,H);
  c.fillStyle='rgba(255,255,255,.8)';for(let k=1;k<3;k++){const lx=x0+k*rw/3;for(let y=this.scroll%60-60;y<H;y+=60)c.fillRect(lx-2,y,4,30)}
  const sz=Math.min(rw/3*.62,72);
  for(const it of this.items){const im=it.k==='ob'?it.im:it.k==='heart'?this.heartIm:this.goalIm,x=this.laneX(it.l);if(it.hit&&it.k==='ob')c.globalAlpha=.4;if(im&&im.complete)c.drawImage(im,x-sz/2,it.y-sz/2,sz,sz);c.globalAlpha=1}
  const ps=Math.min(H*.2,rw/3*.95),px=W/2+(this.px-1)*rw/3,py=H*.8,bob=Math.abs(Math.sin(this.t*12))*6;
  if(!(this.inv>0&&Math.floor(this.inv*10)%2))if(this.img.complete)c.drawImage(this.img,px-ps/2,py-ps*.7-bob+(this.bump?6:0),ps,ps*1.075);
  c.fillStyle='rgba(255,255,255,.94)';this.rr(10,10,W-20,40,14);c.fill();
  c.fillStyle='#222';c.font='900 15px Nunito,Arial';c.textAlign='left';c.textBaseline='middle';
  if(this.goalIm.complete)c.drawImage(this.goalIm,16,14,32,32);c.fillText(`${this.got} ${this.q.c.g}`,52,30);
  c.textAlign='right';for(let i=0;i<3;i++){c.fillStyle=i<this.lives?RED:'#c4c4cc';const hx=W-24-i*26,hy=30;c.beginPath();c.moveTo(hx,hy+8);c.bezierCurveTo(hx-14,hy-2,hx-8,hy-12,hx,hy-5);c.bezierCurveTo(hx+8,hy-12,hx+14,hy-2,hx,hy+8);c.fill()}
  for(const p of this.pops){c.globalAlpha=1-p.t;c.font='900 18px Nunito,Arial';c.textAlign='center';c.fillStyle=RED;c.fillText(p.s,p.x,p.y-p.t*40)}c.globalAlpha=1;
 }
});

/* ---------- 5. Calm Corner ---------- */
const CALM_EV={crackers:'Crackers',storm:'Thunder',band:'Wedding band',fireworks:'Fireworks',horn:'Train horn',hail:'Hailstorm'};
ENG.calm=mk({
 start(q){
  this.init(q);const c=q.c;this.dur=25;setTime(25);this.t=0;this.anx=20;this.peak=20;this.next=1.6;this.cur=0;this.mus=0;this.scarf=0;this.treatCd=0;this.state='play';this.boomT=-9;
  const acts=c.acts,TI=[`<svg width="24" height="24" viewBox="0 0 24 24" fill="#fff"><path d="M3 3h8v18H6c0-6-3-9-3-18zM21 3h-8v18h5c0-6 3-9 3-18z"/></svg>`,`<svg width="24" height="24" viewBox="0 0 24 24" fill="#fff"><path d="M9 18a3 3 0 1 1-2-2.8V4l12-2v13a3 3 0 1 1-2-2.8V6l-8 1.4z"/></svg>`,`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M3 8c6 4 12 4 18 0M8 10l-2 10M14 11l3 9"/></svg>`,`<svg width="24" height="24" viewBox="0 0 24 24" fill="#fff"><path d="M5 9a3 3 0 1 1 4-4l6 6a3 3 0 1 1-4 4z"/></svg>`];
  GB.innerHTML=`<div class="eng"><div class="calmst" id="cSt">${this.room()}<div class="cp" id="cPet" style="left:2%;right:38%;top:22%;bottom:0;inset:auto">${petSVG(pet,'calm',{p3:1})}</div><div class="flash" id="cFl"></div><span class="ctag">${CALM_EV[c.ev]||'Loud noise'} outside</span></div>
   <div class="meter"><div class="lb"><span>${esc(pet.name)}'s worry</span><span id="cV">20%</span></div><div class="bar"><i id="cB" style="width:20%"></i></div></div>
   <div class="cacts">${acts.map((a,i)=>`<button class="cact" data-a="${i}"><span class="ti">${TI[i]}</span><span>${esc(a)}</span><span class="cd"></span></button>`).join('')}</div>
   <p class="hintx" style="color:var(--mute)">Keep the worry meter below the top for 25 seconds. Close up early, and save the treat for the loudest moments.</p></div>`;
  const cp=$('#cPet');cp.style.cssText='position:absolute;left:0;width:62%;top:24%;bottom:0';
  $('.cacts',GB).addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)this.act(+b.dataset.a,b)});
 },
 room(){const ev=this.q.c.ev,night=ev!=='hail';
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#f4f4f6"/><rect y="230" width="400" height="70" fill="#d9d9e0"/><path d="M0 230h400" stroke="#c4c4cc" stroke-width="3"/>
  <rect x="250" y="30" width="120" height="120" rx="6" fill="${night?'#22232a':'#9a9aa4'}" stroke="#c4c4cc" stroke-width="6"/><g id="cWin" clip-path="url(#cwc)"></g><clipPath id="cwc"><rect x="253" y="33" width="114" height="114"/></clipPath><path d="M310 30v120M250 90h120" stroke="#c4c4cc" stroke-width="4"/>
  <rect id="cCurL" x="240" y="22" width="20" height="140" fill="${RED}"/><rect id="cCurR" x="360" y="22" width="20" height="140" fill="${RED}"/><rect x="236" y="16" width="148" height="8" rx="4" fill="#9a9aa4"/>
  <ellipse cx="130" cy="272" rx="120" ry="18" fill="${RED}" opacity=".9"/><ellipse cx="130" cy="272" rx="100" ry="12" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 6"/>
  <g id="cMus" opacity="0"><rect x="300" y="196" width="60" height="36" rx="8" fill="#6d6e76"/><circle cx="318" cy="214" r="10" fill="#222"/><circle cx="342" cy="214" r="10" fill="#222"/></g>
  <g id="cNotes"></g></svg>`},
 act(i,b){ac();vib(10);
  if(i===0){b.disabled=true;b.classList.add('on');SND.whoosh();this.cur=1;const l=$('#cCurL'),r=$('#cCurR');l.setAttribute('width','70');r.setAttribute('x','310');r.setAttribute('width','70');this.anx=clamp(this.anx-6)}
  else if(i===1){b.disabled=true;b.classList.add('on');this.mus=1;$('#cMus').setAttribute('opacity','1');[0,.5,1,1.5].forEach((t,k)=>tone([523,659,784,659][k],.4,{at:t,v:.08,type:'sine'}));this.anx=clamp(this.anx-5)}
  else if(i===2){b.disabled=true;b.classList.add('on');this.scarf=1;this.anx=clamp(this.anx-25);SND.sparkle();const front=$('#cPet .front');if(front){const cy=pet.art.cy;front.insertAdjacentHTML('beforeend',`<path d="M${200-pet.art.cw*1.1},${cy-4} Q200,${cy+40} ${200+pet.art.cw*1.1},${cy-4} L${200+pet.art.cw*.6},${cy+30} Q200,${cy+56} ${200-pet.art.cw*.6},${cy+30}Z" fill="${RED}" stroke="#b81c18" stroke-width="3"/>`)}}
  else{if(this.treatCd>0)return;this.treatCd=6;this.anx=clamp(this.anx-15);SND.crunch(0);SND.crunch(.25)}
  this.paint()},
 boom(){const ev=this.q.c.ev;let amt=rnd(10,16)*(1+this.q.d*.08);if(this.cur)amt*=.5;if(this.scarf)amt*=.7;this.anx=clamp(this.anx+amt);this.peak=Math.max(this.peak,this.anx);this.boomT=now();
  const st=$('#cSt');st.classList.remove('boom');void st.offsetWidth;st.classList.add('boom');
  const fl=$('#cFl');fl.style.transition='none';fl.style.opacity=this.cur?.15:.45;requestAnimationFrame(()=>{fl.style.transition='opacity .5s';fl.style.opacity=0});
  ev==='storm'||ev==='hail'?noise(.9,{f:180,to:60,q:.7,v:.5}):ev==='horn'?(tone(220,1,{v:.12,type:'sawtooth'}),tone(277,1,{v:.1,type:'sawtooth'})):ev==='band'?[0,.12,.24].forEach(t=>noise(.08,{f:900,q:1,v:.25,at:t})):noise(.35,{f:700,to:120,q:.6,v:.5});
  vib(40);voice(0,true,pet.vo*1.3);
  const w=$('#cWin');if(w){const R=seeded(Math.floor(now()));let s='';
   if(ev==='storm')s=`<path d="M${290+R()*40},33 l-14,40 h14 l-10,40 l28,-52 h-14 l10,-28z" fill="#fff"/>`+Array.from({length:12},(_,k)=>`<path d="M${255+k*10},${40+R()*60} l-6,16" stroke="#9a9aa4" stroke-width="2"/>`).join('');
   else if(ev==='hail')s=Array.from({length:20},()=>`<circle cx="${255+R()*110}" cy="${35+R()*110}" r="${2+R()*3}" fill="#fff"/>`).join('');
   else if(ev==='horn')s=`<circle cx="270" cy="120" r="14" fill="#fff"/><path d="M270,120 L370,90 L370,150Z" fill="#fff" opacity=".35"/>`;
   else if(ev==='band')s=Array.from({length:4},(_,k)=>`<text x="${262+k*26}" y="${70+R()*50}" font-size="26" fill="${k%2?'#fff':RED}">♪</text>`).join('');
   else{const cx=270+R()*80,cy=55+R()*50;s=Array.from({length:12},(_,k)=>{const a=k/12*Math.PI*2;return`<path d="M${cx},${cy} l${(Math.cos(a)*26).toFixed(1)},${(Math.sin(a)*26).toFixed(1)}" stroke="${k%2?'#fff':RED}" stroke-width="4" stroke-linecap="round"/>`}).join('')}
   w.innerHTML=s;this.later(()=>{if(w)w.innerHTML=''},650)}},
 update(dt){if(this.state!=='play')return;this.t+=dt;setTime(this.dur-this.t);
  this.treatCd=Math.max(0,this.treatCd-dt);
  this.anx=clamp(this.anx+dt*(this.mus?.6:1.6)*(1+this.q.d*.1)-(this.mus?dt*.8:0));
  this.next-=dt;if(this.next<=0){this.next=rnd(1.4,2.6)/(1+this.q.d*.06);this.boom()}
  if(this.anx>=100){this.state='lost';this.done(false,{title:pet.name+' got too scared'})}
  else if(this.t>=this.dur){this.state='won';SND.sparkle();this.done(true,{sub:pet.name+' stayed calm through the noise.'})}},
 paint(){const v=Math.round(this.anx);$('#cV').textContent=v+'%';$('#cB').style.width=v+'%';$('#cPet').classList.toggle('shake',v>55);
  const b=$('.cact[data-a="3"]',GB);if(b){b.disabled=this.treatCd>0;$('.cd',b).style.width=(this.treatCd/6*100)+'%'}},
 draw(){if(this.state==='play')this.paint()},
 stop(){this.kill()}
});

/* ---------- 6. Kindness Choice ---------- */
ENG.choice=mk({
 start(q){this.init(q);this.i=0;
  GB.innerHTML=`<div class="eng"><div class="scn">${sceneSVG(q.s)}<img class="sniff" src="${petURL(pet)}" alt=""></div><div class="qcard" id="chC"></div></div>`;this.step()},
 step(){const s=this.q.c.st[this.i],n=this.q.c.st.length;this.locked=false;
  $('#chC').innerHTML=`<div class="stp">Step ${this.i+1} of ${n}</div><p class="ded" style="margin:6px 0 0"><span class="q" style="display:block;font-size:19px;font-weight:900">${esc(s.q)}</span></p>${s.o.map((o,k)=>`<button class="opt" data-o="${k}">${esc(o[0])}</button>`).join('')}<div id="chR"></div>`;
  $('#chC').onclick=e=>{const b=e.target.closest('[data-o]');if(!b||this.locked||b.disabled)return;const o=s.o[+b.dataset.o];ac();
   if(o[2]===1){this.locked=true;b.classList.add('yes');$$('.opt',$('#chC')).forEach(x=>x.disabled=true);SND.star();voice(0,true);vib(15);
    $('#chR').innerHTML=`<div class="res ok"><b>Kind choice!</b> ${esc(o[1])}</div>${this.i<n-1?'<div class="row2" style="margin-top:10px"><button class="btn red" id="chN">Next step</button></div>':''}`;
    if(this.i<n-1){const nb=$('#chN');nb.focus();nb.onclick=()=>{this.i++;this.step()}}else this.done(true)}
   else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');b.disabled=true;this.mis++;SND.lose();$('#chR').innerHTML=`<div class="res">${esc(o[1])} <b>Try another answer.</b></div>`}}},
 stop(){this.kill()}
});

/* ---------- the 3D room: light and weather follow the player's own clock and season ---------- */
let ROOM=null,WHEN_I=0;
const WHEN=[null,'m','a','e','n','summer','monsoon','winter','autumn'];
function whenDate(k){const d=new Date();if(!k)return null;
 if(k.length===1){d.setHours({m:8,a:13,e:18,n:22}[k],k==='e'?20:0,0,0);return d}
 d.setMonth({summer:4,monsoon:6,winter:0,autumn:9}[k],15);return d}
function roomLabel(txt,L){const t=$('#whenT');if(!t)return;t.textContent=txt.charAt(0).toUpperCase()+txt.slice(1);
 const c=$('#whenChip');c.hidden=false;c.classList.toggle('pre',!!WHEN_I);c.title=WHEN_I?'Preview. Tap again to go on, or back to now.':'Your time and season right now. Tap to preview others.';
 if(document.body.dataset)document.body.dataset.season=L.key;rainSync()}
function roomVisible(){return ROOM&&$('#cover').hidden&&$('#game').hidden&&$('#map').hidden&&!document.hidden}
function rainSync(){if(typeof rainAmb!=='function')return;const L=ROOM&&ROOM.info();rainAmb(!!(L&&L.rain&&roomVisible()))}
function roomInit(){
 if(!window.PetixaRoom||ROOM)return;
 try{ROOM=window.PetixaRoom.create(stage,{petScale:.84,onLabel:roomLabel,onThunder:()=>{if(roomVisible()&&typeof thunder==='function')thunder()}})}catch(e){ROOM=null}
 if(!ROOM)return;window.PetixaRoom.current=ROOM;stage.classList.add('r3d');
 const q=new URLSearchParams(location.search).get('when');if(q){const d=new Date(q);if(!isNaN(d)){WHEN_I=1;ROOM.setTime(d)}}
 ROOM.setSleep(document.body.classList.contains('bedtime'));
 new MutationObserver(()=>{ROOM.setSleep(document.body.classList.contains('bedtime'))}).observe(document.body,{attributes:true,attributeFilter:['class']});
 const vis=()=>{ROOM.setPaused(!($('#cover').hidden&&$('#game').hidden&&$('#map').hidden));rainSync()};
 ['#cover','#game','#map'].forEach(s=>{const el=$(s);el&&new MutationObserver(vis).observe(el,{attributes:true,attributeFilter:['hidden']})});
 document.addEventListener('visibilitychange',rainSync);
 stage.addEventListener('pointerdown',()=>setTimeout(rainSync,50),{passive:true});
 $('#whenChip').addEventListener('click',e=>{e.stopPropagation();WHEN_I=(WHEN_I+1)%WHEN.length;ROOM.setTime(whenDate(WHEN[WHEN_I]));ac()});
 $('#whenChip').addEventListener('pointerdown',e=>e.stopPropagation());
}
/* ================= Fun Zone: wishes, touch combos, tricks, dress up, daily treat, badges, mini-games ================= */
/* everything here saves inside S.fun, so old saves load as they are */
function funNorm(){
 if(!S.fun||typeof S.fun!=='object'||Array.isArray(S.fun))S.fun={};const f=S.fun;
 if(!f.c||typeof f.c!=='object')f.c={};
 if(!Array.isArray(f.ach))f.ach=[];
 if(!f.wear||typeof f.wear!=='object')f.wear={};
 if(!f.st||typeof f.st!=='object')f.st={n:0,last:''};
 if(!Array.isArray(f.pets))f.pets=[];f.pets=f.pets.filter(id=>BR[id]);
 if(!Array.isArray(f.outfits))f.outfits=[];
 if(!f.tr||typeof f.tr!=='object')f.tr={};
 if(!f.dk||typeof f.dk!=='object')f.dk={};
}
const dayKey=(d=new Date())=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
function today(){const k=dayKey();if(S.fun.dk.d!==k)S.fun.dk={d:k};return S.fun.dk}
function cnt(k,n=1){const c=S.fun.c;c[k]=(+c[k]||0)+n;return c[k]}
function addXP(n){if(!n)return;const lv0=lvOf(S.xp);S.xp+=n;renderLvl(lv0)}
/* stars from repeatable fun are capped per day so quests stay the main way to earn them */
function dayStars(k,n,cap){const d=today(),u=+d[k]||0,g=Math.max(0,Math.min(n,cap-u));d[k]=u+g;if(g)addStars(g);return g}
const inRoom=()=>$('#cover').hidden&&$('#game').hidden&&$('#map').hidden;
const anyModal=()=>$$('.modal').some(m=>!m.hidden);
const MEDAL=(on=true)=>`<svg class="md" viewBox="0 0 40 40" aria-hidden="true"><path d="M12 2h6l3 11h-6zM28 2h-6l-3 11h6z" fill="${on?'#b81c18':'#9a9aa4'}"/><circle cx="20" cy="25" r="13" fill="${on?RED:'#c4c4cc'}"/><circle cx="20" cy="25" r="9.5" fill="none" stroke="#fff" stroke-width="1.6" opacity=".7"/><path d="M20 18.2l2 4.1 4.5.6-3.3 3.1.8 4.5-4-2.1-4 2.1.8-4.5-3.3-3.1 4.5-.6z" fill="#fff"/></svg>`;

/* ---------- badges ---------- */
const ACH=[
 {id:'pats',n:'Gentle Hands',d:'Tap, rub or hold your pets 50 times',k:'touch',g:50},
 {id:'belly',n:'Belly Rub Boss',d:'Give 15 long belly rubs',k:'belly',g:15},
 {id:'boop',n:'Snoot Booper',d:'Boop a nose 20 times',k:'boop',g:20},
 {id:'chef',n:'Little Chef',d:'Serve 10 meals',k:'feed',g:10},
 {id:'splash',n:'Splash Star',d:'Give 5 baths',k:'bath',g:5},
 {id:'fetch',n:'Fetch Champion',d:'Catch the ball 15 times',k:'ball',g:15},
 {id:'combo',n:'Combo Master',d:'Reach a x15 touch combo',k:'bestCombo',g:15},
 {id:'wish',n:'Wish Granter',d:'Grant 10 pet wishes',k:'wish',g:10},
 {id:'trick',n:'Trick Teacher',d:'Try all 7 tricks',k:'trickKinds',g:7},
 {id:'show',n:'Show Stopper',d:'Perform 40 tricks',k:'trick',g:40},
 {id:'style',n:'Style Icon',d:'Try 5 different outfits',k:'outfits',g:5},
 {id:'squad',n:'Whole Squad',d:'Play with all 11 pets',k:'pets',g:11},
 {id:'st3',n:'Three in a Row',d:'Collect the daily treat 3 days running',k:'bestStreak',g:3},
 {id:'st7',n:'Week of Kindness',d:'Collect the daily treat 7 days running',k:'bestStreak',g:7},
 {id:'pop',n:'Pop Pro',d:'Score 120 in Paw Pop',k:'bestPop',g:120},
 {id:'snack',n:'Safe Snacker',d:'Score 40 in Snack Catch',k:'bestSnack',g:40},
 {id:'quest',n:'Story Hero',d:'Win 10 story quests',k:'quests',g:10}
];
function achVal(a){const f=S.fun;if(a.k==='quests')return S.done.length;if(a.k==='pets')return f.pets.length;if(a.k==='trickKinds')return Object.keys(f.tr).length;if(a.k==='outfits')return f.outfits.length;return +f.c[a.k]||0}
let achQ=0,achT=0;
function checkAch(){
 if(!S.fun)return;const f=S.fun;let n=0;
 for(const a of ACH){if(f.ach.includes(a.id)||achVal(a)<a.g)continue;f.ach.push(a.id);n++;
  const at=Math.max(now(),achQ)+(n>1?2900:0);achQ=at+2900;
  setTimeout(()=>{addStars(3);sfx('win',{v:.35})||SND.star&&SND.star();vib([20,40,20]);toast(`<span style="display:inline-flex;align-items:center;gap:8px"><span style="width:26px;height:26px;display:inline-block">${MEDAL()}</span>Badge: ${esc(a.n)}! +3 Kindness Stars</span>`,2800)},at-now()+200)}
 if(n){save();pushSoon()}
}
function checkAchSoon(){clearTimeout(achT);achT=setTimeout(checkAch,700)}

/* ---------- touch combos ---------- */
const CB={n:0,t:0,h:0};
function combo(){
 const T=now(),el=$('#combo');CB.n=T-CB.t<1700?CB.n+1:1;CB.t=T;
 const c=S.fun.c;if(CB.n>(+c.bestCombo||0))c.bestCombo=CB.n;
 if(CB.n>=3){el.innerHTML=`<b>x${CB.n}</b>combo`;el.classList.toggle('hot',CB.n>=10);el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');el.hidden=false}
 clearTimeout(CB.h);CB.h=setTimeout(()=>{el.hidden=true;if(CB.n>=5)say(pick(['That was fun!','Again, again!','Best friend ever!']),1300)},1800);
 if(CB.n%5===0){sparks(6);sfx('sparkle',{v:.3});vib([10,30,10])}
 if(CB.n%10===0){
  A.jump={t0:T,dur:820,h:58};expr('laugh',1300);A.wagUntil=T+2000;spinPet(800);
  const g=dayStars('cb',1,8);fxText('Super combo!');if(g)toast(STAR_SVG+' Super combo! +1 Kindness Star',1900)}
}
function fxText(t){const d=document.createElement('div');d.className='trickfx';d.textContent=t;stage.append(d);setTimeout(()=>d.remove(),1150)}

/* ---------- events from care, touch and quests ---------- */
function funEv(k,z){
 if(!S.fun||!pet)return;
 if(k==='tap'||k==='rub'||k==='hold'){cnt('touch');if(k==='rub'&&z==='belly')cnt('belly');if(k==='tap'&&z==='nose')cnt('boop');combo()}
 else if(k==='feed'||k==='bath'||k==='ball'||k==='trick')cnt(k);
 wishCheck(k,z);checkAchSoon();save();
}

/* ---------- wishes: the pet asks for something; do it in time for a reward ---------- */
const WI={
 heart:'<path d="M12 21S1 14 1 7a5.5 5.5 0 0 1 11-2 5.5 5.5 0 0 1 11 2c0 7-11 14-11 14z" fill="#fff"/>',
 hand:'<path d="M7 13V6.5a1.6 1.6 0 0 1 3.2 0V11V4.6a1.6 1.6 0 0 1 3.2 0V11V5.6a1.6 1.6 0 0 1 3.2 0V12V8.6a1.6 1.6 0 0 1 3.2 0V15c0 4-3 7-7 7s-5.5-2-7.5-5l-2-3.2a1.6 1.6 0 0 1 2.7-1.7z" fill="#fff"/>',
 ear:'<path d="M8 22c-2 0-3-1.5-3-3 0-3 3-4 3-8a7 7 0 0 1 14 0c0 4-3 5-4 8-1 2.5-2 3-4 3" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M11 11a4 4 0 0 1 8 0c0 2-2 3-2 5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>',
 nose:'<path d="M4 9c0-3 4-4 8-4s8 1 8 4c0 4-4 9-8 9s-8-5-8-9z" fill="#fff"/><ellipse cx="9" cy="10" rx="1.6" ry="2" fill="#E52521"/><ellipse cx="15" cy="10" rx="1.6" ry="2" fill="#E52521"/>',
 paw:'<ellipse cx="12" cy="16" rx="5.6" ry="4.6" fill="#fff"/><circle cx="5.2" cy="10.6" r="2.4" fill="#fff"/><circle cx="9.2" cy="6.4" r="2.4" fill="#fff"/><circle cx="14.8" cy="6.4" r="2.4" fill="#fff"/><circle cx="18.8" cy="10.6" r="2.4" fill="#fff"/>',
 bowl:'<path d="M2 11h20a10 8 0 0 1-20 0z" fill="#fff"/><path d="M5 10c2-4 12-4 14 0" fill="none" stroke="#fff" stroke-width="2"/><rect x="8" y="19" width="8" height="2.6" rx="1.3" fill="#fff"/>',
 suds:'<circle cx="9" cy="14" r="6" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="17.5" cy="8" r="3.8" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="18" cy="18.5" r="2.4" fill="#fff"/>',
 ball:'<circle cx="12" cy="12" r="9.5" fill="#fff"/><path d="M4 9c5 1 9 5 10 12M20 15c-5-1-9-5-10-12" stroke="#E52521" stroke-width="1.8" fill="none"/>',
 star:'<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" fill="#fff"/>'
};
const WISHES=[
 {k:'rub',z:'belly',t:'Rub my belly!',h:'Rub the belly with your finger',ic:'heart'},
 {k:'rub',z:'head',t:'Scratch my head?',h:'Rub the top of the head',ic:'hand'},
 {k:'rub',z:'ear',t:'Ear rubs, please!',h:'Rub an ear gently',ic:'ear'},
 {k:'tap',z:'nose',t:'Boop my nose!',h:'Tap the nose',ic:'nose'},
 {k:'tap',z:'paw',t:'High five?',h:'Tap a front paw',ic:'paw'},
 {k:'feed',t:'I\'m hungry!',h:'Tap here to serve a meal',ic:'bowl',act:()=>feed(),m:'hun'},
 {k:'bath',t:'Bath time?',h:'Tap here, then scrub',ic:'suds',act:()=>bathe(),m:'cln'},
 {k:'ball',t:'Throw the ball!',h:'Tap here, then flick the ball',ic:'ball',act:()=>play()},
 {k:'trick',t:'Watch my trick!',h:'Tap here to pick a trick',ic:'star',act:()=>openTricks()}
];
const WISH_MS=20000;
let W=null,wNext=now()+14000,wLast='';
function wishOK(){return pet&&S.starter&&!asleep()&&!busy&&!BATH&&!BALL&&inRoom()&&!document.hidden&&!anyModal()&&!window.__tipsOn&&$('#feedTray').hidden&&$('#trickTray').hidden&&!talking&&now()-lastTouch>2500}
function pickWish(){
 const m=M();
 const pool=WISHES.filter(w=>w.t!==wLast).map(w=>{let wt=1;if(w.m){const v=m[w.m];wt=v<45?5:v<70?1.2:v<88?.4:0}if(w.k==='ball'||w.k==='trick')wt=1.1;return[w,wt]}).filter(x=>x[1]>0);
 let r=Math.random()*pool.reduce((s,x)=>s+x[1],0);for(const[w,wt]of pool){if((r-=wt)<=0)return w}return pool[0][0];
}
function wishPos(){
 const el=$('#wish');if(!el||el.hidden||!P)return;const r=stage.getBoundingClientRect();
 let[x,y]=sp(200+AR.hrx*.62,AR.hy-AR.hry*.95);
 const w=el.offsetWidth||170,h=el.offsetHeight||56;
 const hb=Math.max(54,(($('#hud')||stage).getBoundingClientRect().bottom||0)-r.top+10);x=clamp(x,72,Math.max(72,r.width-w-74));y=clamp(y-h-6,hb,Math.max(hb,r.height-h-120));
 el.style.left=x+'px';el.style.top=y+'px';
}
function showWish(){
 const w=pickWish(),el=$('#wish');W={w,t0:now()};wLast=w.t;
 el.innerHTML=`<span class="wi"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${WI[w.ic]}</svg><svg class="wr" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/></svg></span><span class="wt">${esc(w.t)}<small>${w.act?'Tap me':'Wish: +2 stars'}</small></span>`;
 el.setAttribute('aria-label',pet.name+' wishes: '+w.t+' '+w.h+'.');
 el.className='wish';el.hidden=false;el.style.setProperty('--wt',WISH_MS/1000+'s');void el.offsetWidth;el.classList.add('run');wishPos();
 sfx('click',{v:.3})||tone(990,.09,{v:.12});voice(.05,true);expr('happy',900);A.wagUntil=now()+900;
}
function hideWish(cls){const el=$('#wish');if(!W)return;W=null;el.classList.add(cls);setTimeout(()=>{if(!W)el.hidden=true},520);wNext=now()+rnd(22000,40000)}
function wishTick(){
 renderFunDot();
 if(W&&(anyModal()||!inRoom()||asleep())){hideWish('gone');return}
 if(W){if(now()-W.t0>WISH_MS){const w=W.w;hideWish('gone');if(!asleep()&&inRoom()){expr('sad',1200);say(w.k==='feed'?'My tummy is still rumbling...':'Oh well, maybe later.',1500)}}else wishPos();return}
 if(now()>wNext&&wishOK())showWish();
}
function wishCheck(k,z){
 if(!W||W.w.k!==k)return;if(W.w.z&&W.w.z!==z)return;
 const w=W.w;hideWish('done');cnt('wish');
 const g=dayStars('wishS',2,24);addXP(10);
 setTimeout(()=>{hearts(6);sparks(6);SND.star&&SND.star();vib([15,30,15]);fxText('Wish granted!');toast(g?STAR_SVG+' Wish granted! +'+g+' Kindness Stars, +10 XP':'Wish granted! +10 XP',2200)},k==='feed'?200:350);
 save();pushSoon();
}
$('#wish').addEventListener('click',e=>{
 e.stopPropagation();if(!W)return;ac();const w=W.w;
 if(w.act){w.act();return}
 say(w.h+'!',1600);const g=P&&$(`[data-z="${w.z}"]`,P.svg);if(g){g.classList.remove('glow');void g.getBBox;g.classList.add('glow');setTimeout(()=>g.classList.remove('glow'),3100)}
});
$('#wish').addEventListener('pointerdown',e=>e.stopPropagation());
setInterval(wishTick,500);

/* ---------- tricks ---------- */
const TRICKS=[['sit','Sit'],['spin','Spin'],['jump','Jump'],['five','High five'],['speak','Speak'],['roll','Roll over'],['dance','Dance']];
let trickUntil=0;
function openTricks(){
 if(bedBlock())return;if(BATH||busy)return;ac();const tr=$('#trickTray');
 if(!tr.hidden){closeTricks();return}
 $('#feedTray').hidden=true;
 const d=today();
 tr.innerHTML=TRICKS.map(([k,n])=>`<button class="btn ghost" data-trick="${k}">${n}${d['t_'+k]?'':'<span class="n" aria-label="1 star">+1</span>'}</button>`).join('')+'<button class="btn back" data-back>Back</button>';
 tr.hidden=false;$('#trickBtn').setAttribute('aria-expanded','true');tr.querySelector('button').focus();say('Pick a trick!',1200);
}
function closeTricks(){const tr=$('#trickTray'),f=tr.contains(document.activeElement);tr.hidden=true;if(f)$('#trickBtn').focus({preventScroll:true});$('#trickBtn').setAttribute('aria-expanded','false')}
function svgOrigin(x,y){const s=P.svg,r=s.getBoundingClientRect(),st=stage.getBoundingClientRect(),[px,py]=sp(x,y);return(px+st.left-r.left)+'px '+(py+st.top-r.top)+'px'}
function spinPet(ms=900){if(!P)return;{const E=window.PET3D&&PET3D.cur;if(E&&E.ready){E.spin(ms);return}}P.svg.style.transformOrigin=svgOrigin(200,300);P.svg.animate([{transform:'perspective(900px) rotateY(0deg)'},{transform:'perspective(900px) rotateY(360deg)'}],{duration:ms,easing:'cubic-bezier(.45,0,.2,1)'})}
const SPEAK={dog:['Woof woof!','Bhow bhow!','Arf!'],cat:['Meow!','Mrrow?','Meeoww!'],bigcat:['Grrraah!','Rrrumble...']};
function doTrick(k){
 if(bedBlock())return;if(BATH||busy||!P)return;const T=now();if(T<trickUntil)return;ac();lastTouch=T;
 const RE=realOn()&&PET3D.cur,RD={sit:2200,roll:1500,dance:1900}[k],sv=RE&&RD?(RE.play(k,RD),{style:{},animate(){}}):P.box||P.svg;let dur=1100;
 if(k==='sit'){sv.style.transformOrigin=svgOrigin(200,405);sv.animate([{transform:'none'},{transform:'translateY(2%) scale(1.04,.9)',offset:.25},{transform:'translateY(2%) scale(1.04,.9)',offset:.8},{transform:'none'}],{duration:1200,easing:'ease-in-out'});expr('happy',1300);voice(.3,true);say(pick(['Sitting nicely!','Good '+(pet.kind==='dog'?'dog':pet.kind==='cat'?'cat':'friend')+', right?','Sit! Done.']),1300);dur=1250}
 else if(k==='spin'){spinPet(950);sfx('whoosh',{v:.35})||SND.whoosh();A.wagUntil=T+1500;say('Wheee!',1100);dur=1000}
 else if(k==='jump'){A.jump={t0:T,dur:950,h:96};boing();expr('happy',1100);say('Boing!',1000);dur=1000}
 else if(k==='five'){if(pet.kind==='dog')A.paw={side:'R',t0:T,dur:1100,ang:150};else A.swat={t0:T,dur:700,side:'R'};setTimeout(()=>{sfx('clap',{v:.5})||SND.clap&&SND.clap()},380);expr('happy',1200);say('High five!',1100);dur=1150}
 else if(k==='speak'){voice(0);voice(.32,true);expr(pet.kind==='bigcat'?'surprised':'laugh',1000);say(pick(SPEAK[pet.kind]||SPEAK.dog),1200);dur=1200}
 else if(k==='roll'){sv.style.transformOrigin=svgOrigin(200,300);sv.animate([{transform:'none'},{transform:'translateX(-7%) rotate(-180deg) scale(.92)',offset:.5},{transform:'rotate(-360deg)'}],{duration:1300,easing:'ease-in-out'});sfx('whoosh',{v:.3});setTimeout(()=>{expr('laugh',900)},1000);say('Roll over!',1300);dur=1350}
 else if(k==='dance'){sv.style.transformOrigin=svgOrigin(200,405);const kf=[];for(let i=0;i<=8;i++)kf.push({transform:`rotate(${i===0||i===8?0:(i%2?-9:9)}deg) translateY(${i%2?-3:0}%)`});sv.animate(kf,{duration:1800,easing:'ease-in-out'});sfx('beat',{v:.45});A.wagUntil=T+2000;if(pet.kind==='dog')A.pantUntil=T+1800;expr('happy',1900);setTimeout(()=>voice(0,true),900);say('Dance time!',1500);dur=1850}
 trickUntil=T+dur;{const b=$(`#trickTray [data-trick="${k}"]`);if(b){b.classList.add('on');setTimeout(()=>b.classList.remove('on'),dur)}}fxText((TRICKS.find(t=>t[0]===k)||[0,''])[1]+'!');vib(15);
 setTimeout(()=>{hearts(3);add('hap',3);const f=S.fun;f.tr[k]=(+f.tr[k]||0)+1;
  const d=today();if(!d['t_'+k]){d['t_'+k]=1;addStars(1);toast(STAR_SVG+' New trick today: +1 Kindness Star',1800);const b=$(`#trickTray [data-trick="${k}"] .n`);b&&b.remove()}
  funEv('trick')},dur-200);
}
$('#trickTray').addEventListener('click',e=>{if(e.target.closest('[data-back]')){closeTricks();return}const b=e.target.closest('[data-trick]');if(b)doTrick(b.dataset.trick)});
$('#trickBtn').onclick=openTricks;
{const n=$('nav.acts'),d=document.createElement('div');d.className='dock';n.before(d);d.append(n,$('#feedTray'),$('#trickTray'))}
/* any other button in the red bar closes the tricks tray */
$('nav.acts').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.id!=='trickBtn')closeTricks()},true);

/* ---------- dress up: one outfit per pet, drawn inside the head so it moves with it ---------- */
const OUTFITS=[['none','None'],['safa','Red safa'],['cap','Cap'],['party','Party hat'],['gajra','Flower crown'],['bow','Bow'],['shades','Sunglasses'],['crown','Kindness crown']];
function accSVG(id,b){
 const a=(b||pet).art,cx=200,hy=a.hy,rx=a.hrx,ry=a.hry,top=hy-ry,R=RED,D='#b81c18';
 const ey=hy-(a.hound?ry*.18:ry*.1),ex=rx*(a.hound?.42:.4);const f=n=>n.toFixed(1);
 if(id==='safa'){const W=rx*1.32,by=top+ry*.36,tt=top-ry*.34;
  return `<g class="acc"><path d="M${f(cx-W/2)} ${f(by)}C${f(cx-W/2)} ${f(tt+ry*.05)} ${f(cx-W*.2)} ${f(tt)} ${f(cx)} ${f(tt)}C${f(cx+W*.2)} ${f(tt)} ${f(cx+W/2)} ${f(tt+ry*.05)} ${f(cx+W/2)} ${f(by)}Z" fill="${R}"/>`+
  [.25,.5,.75].map(t=>`<path d="M${f(cx-W/2+W*t*.3)} ${f(by-ry*.02)}Q${f(cx)} ${f(by-ry*(.12+t*.42))} ${f(cx+W/2-W*(1-t)*.15)} ${f(tt+ry*(.1+t*.42))}" fill="none" stroke="#fff" stroke-width="${f(rx*.045)}" opacity=".75" stroke-linecap="round"/>`).join('')+
  `<ellipse cx="${cx}" cy="${f(by)}" rx="${f(W/2+1)}" ry="${f(ry*.11)}" fill="${D}"/><path d="M${f(cx+W*.18)} ${f(tt+ry*.08)}c${f(rx*.05)} ${f(-ry*.5)} ${f(rx*.42)} ${f(-ry*.55)} ${f(rx*.5)} ${f(-ry*.3)}c${f(-rx*.2)} ${f(ry*.02)} ${f(-rx*.32)} ${f(ry*.16)} ${f(-rx*.5)} ${f(ry*.3)}z" fill="#fff" stroke="#c4c4cc" stroke-width="1.5"/><circle cx="${cx}" cy="${f(by-ry*.12)}" r="${f(rx*.085)}" fill="#fff"/><circle cx="${cx}" cy="${f(by-ry*.12)}" r="${f(rx*.045)}" fill="${D}"/></g>`}
 if(id==='cap'){const W=rx*1.08,by=top+ry*.3,tt=top-ry*.26;
  return `<g class="acc"><path d="M${f(cx-W/2)} ${f(by)}C${f(cx-W/2)} ${f(tt)} ${f(cx+W/2)} ${f(tt)} ${f(cx+W/2)} ${f(by)}Z" fill="${R}"/><path d="M${f(cx)} ${f(tt+ry*.13)}V${f(by)}M${f(cx-W*.28)} ${f(tt+ry*.3)}Q${f(cx-W*.2)} ${f(by-ry*.2)} ${f(cx-W*.24)} ${f(by)}M${f(cx+W*.28)} ${f(tt+ry*.3)}Q${f(cx+W*.2)} ${f(by-ry*.2)} ${f(cx+W*.24)} ${f(by)}" stroke="${D}" stroke-width="2" fill="none"/><path d="M${f(cx-W*.55)} ${f(by)}Q${f(cx)} ${f(by+ry*.26)} ${f(cx+W*.55)} ${f(by)}Q${f(cx)} ${f(by+ry*.08)} ${f(cx-W*.55)} ${f(by)}Z" fill="${D}"/><circle cx="${cx}" cy="${f(tt+ry*.11)}" r="${f(rx*.07)}" fill="#fff"/><g transform="translate(${f(cx-W*.16)} ${f(by-ry*.36)}) scale(${f(rx/150)})" fill="#fff"><ellipse cx="12" cy="16" rx="5.6" ry="4.6"/><circle cx="5.2" cy="10.6" r="2.4"/><circle cx="9.2" cy="6.4" r="2.4"/><circle cx="14.8" cy="6.4" r="2.4"/><circle cx="18.8" cy="10.6" r="2.4"/></g></g>`}
 if(id==='party'){const L=[cx-rx*.3,top+ry*.18],Rt=[cx+rx*.24,top+ry*.26],Ap=[cx+rx*.12,top-ry*.78];const lp=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
  const band=(t0,t1)=>{const a1=lp(L,Ap,t0),a2=lp(Rt,Ap,t0),b1=lp(L,Ap,t1),b2=lp(Rt,Ap,t1);return `<path d="M${f(a1[0])} ${f(a1[1])}L${f(a2[0])} ${f(a2[1])}L${f(b2[0])} ${f(b2[1])}L${f(b1[0])} ${f(b1[1])}Z" fill="#fff"/>`};
  return `<g class="acc"><path d="M${f(L[0])} ${f(L[1])}L${f(Ap[0])} ${f(Ap[1])}L${f(Rt[0])} ${f(Rt[1])}Z" fill="${R}"/>${band(.22,.34)}${band(.55,.66)}<path d="M${f(L[0])} ${f(L[1])}Q${f(cx)} ${f(top+ry*.32)} ${f(Rt[0])} ${f(Rt[1])}" stroke="${D}" stroke-width="${f(rx*.06)}" fill="none" stroke-linecap="round"/><circle cx="${f(Ap[0])}" cy="${f(Ap[1])}" r="${f(rx*.11)}" fill="#fff" stroke="#c4c4cc" stroke-width="1.5"/></g>`}
 if(id==='gajra'){let s='';const n=9;for(let i=0;i<n;i++){const th=Math.PI*(.13+.74*i/(n-1)),x=cx-rx*.86*Math.cos(th),y=hy-ry*.9*Math.sin(th)+ry*.06,r=rx*.085;
   s+=`<g transform="translate(${f(x)} ${f(y)})">${[0,72,144,216,288].map(d=>`<circle cx="${f(Math.cos(d*Math.PI/180)*r)}" cy="${f(Math.sin(d*Math.PI/180)*r)}" r="${f(r*.72)}" fill="#fff" stroke="#c4c4cc" stroke-width="1"/>`).join('')}<circle r="${f(r*.5)}" fill="${i%2?R:D}"/></g>`}
  return `<g class="acc"><path d="M${f(cx-rx*.86*Math.cos(Math.PI*.13))} ${f(hy-ry*.9*Math.sin(Math.PI*.13)+ry*.06)}A${f(rx*.86)} ${f(ry*.9)} 0 0 1 ${f(cx+rx*.86*Math.cos(Math.PI*.13))} ${f(hy-ry*.9*Math.sin(Math.PI*.13)+ry*.06)}" fill="none" stroke="#8f8f96" stroke-width="2"/>${s}</g>`}
 if(id==='bow'){const x=cx+rx*.5,y=top+ry*.2,s=rx*.3;
  return `<g class="acc" transform="translate(${f(x)} ${f(y)}) rotate(18)"><path d="M0 0L${f(-s)} ${f(-s*.62)}Q${f(-s*1.2)} 0 ${f(-s)} ${f(s*.62)}Z" fill="${R}"/><path d="M0 0L${f(s)} ${f(-s*.62)}Q${f(s*1.2)} 0 ${f(s)} ${f(s*.62)}Z" fill="${R}"/><circle cx="${f(-s*.6)}" cy="${f(-s*.1)}" r="${f(s*.12)}" fill="#fff"/><circle cx="${f(-s*.45)}" cy="${f(s*.3)}" r="${f(s*.09)}" fill="#fff"/><circle cx="${f(s*.6)}" cy="${f(-s*.1)}" r="${f(s*.12)}" fill="#fff"/><circle cx="${f(s*.45)}" cy="${f(s*.3)}" r="${f(s*.09)}" fill="#fff"/><rect x="${f(-s*.22)}" y="${f(-s*.3)}" width="${f(s*.44)}" height="${f(s*.6)}" rx="${f(s*.15)}" fill="${D}"/></g>`}
 if(id==='shades'){const w=rx*.46,h=ry*.32,y=ey-h*.45;
  const lens=x=>`<rect x="${f(x-w/2)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(h*.42)}" fill="#2a2a30" stroke="${R}" stroke-width="${f(rx*.045)}"/><path d="M${f(x-w*.28)} ${f(y+h*.72)}L${f(x-w*.02)} ${f(y+h*.2)}" stroke="#fff" stroke-width="${f(rx*.035)}" stroke-linecap="round" opacity=".7"/>`;
  return `<g class="acc">${lens(cx-ex)}${lens(cx+ex)}<path d="M${f(cx-ex+w/2)} ${f(y+h*.3)}Q${f(cx)} ${f(y)} ${f(cx+ex-w/2)} ${f(y+h*.3)}" stroke="${R}" stroke-width="${f(rx*.045)}" fill="none"/><path d="M${f(cx-ex-w/2)} ${f(y+h*.3)}L${f(cx-rx*.92)} ${f(y+h*.05)}M${f(cx+ex+w/2)} ${f(y+h*.3)}L${f(cx+rx*.92)} ${f(y+h*.05)}" stroke="${R}" stroke-width="${f(rx*.04)}" stroke-linecap="round"/></g>`}
 if(id==='crown'){const W=rx*.9,by=top+ry*.22,h=ry*.42;const p=[[-.5,0],[-.5,-1],[-.25,-.45],[0,-1.15],[.25,-.45],[.5,-1],[.5,0]].map(([u,v])=>f(cx+u*W)+' '+f(by+v*h)).join('L');
  return `<g class="acc"><path d="M${p}Z" fill="#fff" stroke="#c4c4cc" stroke-width="2" stroke-linejoin="round"/><rect x="${f(cx-W/2)}" y="${f(by-h*.18)}" width="${f(W)}" height="${f(h*.22)}" fill="${R}"/>${[-.5,0,.5].map(u=>`<circle cx="${f(cx+u*W)}" cy="${f(by-h*(u?1:1.15))}" r="${f(rx*.05)}" fill="${R}"/>`).join('')}<path d="M${f(cx)} ${f(by-h*.62)}l${f(rx*.05)} ${f(rx*.07)} ${f(-rx*.05)} ${f(rx*.07)} ${f(-rx*.05)} ${f(-rx*.07)}z" fill="${R}"/></g>`}
 return '';
}
function funMount(){
 if(!S.fun||!P)return;const f=S.fun;
 $$('.acc',P.head).forEach(g=>g.remove());
 const id=f.wear[pet.id];if(id&&id!=='none'){const g=document.createElementNS(NS,'g');g.innerHTML=accSVG(id);const a=g.firstElementChild;a&&P.head.append(a)}
 {const E=window.PET3D&&PET3D.cur;if(E)E.setOutfit(id||'none')}
 if(!f.pets.includes(pet.id)){f.pets.push(pet.id);checkAchSoon()}
}
const dressImg={};
function renderDress(){
 const cur=S.fun.wear[pet.id]||'none';$('#dressP').textContent='Pick an outfit for '+pet.name+'. Each pet keeps its own look.';
 $('#dressBody').innerHTML=OUTFITS.map(([id,n])=>{const k=pet.id+id,E3=window.PET3D&&PET3D.cur;if(!dressImg[k+'3']&&E3&&E3.ready&&E3.id===pet.id){try{const u=E3.snapshot(id,200,215,{zoom:1.75*315/(E3.rig.H*E3.rig.sitS)});if(u)dressImg[k+'3']=u}catch(e){}}if(dressImg[k+'3'])dressImg[k]=dressImg[k+'3'];if(!dressImg[k])dressImg[k]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(petSVG(pet,'dz'+k,{extra:id==='none'?'':accSVG(id)}));
  return `<button type="button" data-out="${id}" aria-pressed="${id===cur}"><img src="${dressImg[k]}" alt="">${n}</button>`}).join('');
}
function openDress(){if(!pet)return;closeAllM();{let q=$('#paintBox');if(!q){q=document.createElement('div');q.id='paintBox';$('#dressBody').before(q)}q.innerHTML=swatches()}renderDress();openM('dressM')}
$('#dressBody').addEventListener('click',e=>{const b=e.target.closest('[data-out]');if(!b)return;const id=b.dataset.out,f=S.fun;f.wear[pet.id]=id;
 if(id!=='none'&&!f.outfits.includes(id))f.outfits.push(id);funMount();renderDress();save();pushSoon();checkAchSoon();
 $$('#dressBody button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.out===id));$(`#dressBody [data-out="${id}"]`).focus();
 if(id!=='none'&&!asleep()){expr('happy',1400);A.wagUntil=now()+1500;sparks(5);sfx('sparkle',{v:.3});say(pick(['How do I look?','So stylish!','Picture time!']),1400)}});

/* ---------- daily treat with a streak ---------- */
const DAILY=[3,4,5,6,8,10,15];
function streak(){const s=S.fun.st,td=dayKey(),y=dayKey(new Date(Date.now()-864e5));const got=s.last===td;return{got,n:got?s.n:(s.last===y?s.n+1:1)}}
function renderDaily(){
 const{got,n}=streak(),i=(n-1)%7,base=n-1-i;
 $('#dailyBody').innerHTML=`<div class="dailyBig">${got?'Day <b>'+n+'</b> collected. See you tomorrow!':'Day <b>'+n+'</b> of your streak'}</div><div class="days">${DAILY.map((v,j)=>`<div class="dy${j<i||(j===i&&got)?' got':j===i?' now':''}"><span>Day ${base+j+1}</span>${STAR_SVG.replace('#fff',j===i&&!got?'#fff':RED)}<b>+${v}</b></div>`).join('')}</div>${got?'<button class="btn ghost" data-close style="width:100%">Close</button>':`<button class="btn red" id="dailyGo" style="width:100%">Collect +${DAILY[i]} Kindness Stars</button>`}`;
 const g=$('#dailyGo');if(g)g.onclick=claimDaily;
}
function claimDaily(){
 const{got,n}=streak();if(got)return;const s=S.fun.st,v=DAILY[(n-1)%7];s.n=n;s.last=dayKey();if(n>(+S.fun.c.bestStreak||0))S.fun.c.bestStreak=n;
 addStars(v);save();pushSoon();renderDaily();renderFunDot();
 SND.star&&SND.star();setTimeout(()=>sfx('sparkle',{v:.35}),250);vib([20,40,20,40]);
 setTimeout(()=>{closeM($('#dailyM'));if(!asleep()){hearts(8);sparks(10);A.jump={t0:now(),dur:800,h:50};expr('laugh',1400);voice(0);say(n>1?n+' days in a row! Thank you!':'A treat? For me? Yay!',2000)}toast(STAR_SVG+' Daily treat: +'+v+' Kindness Stars',2600);checkAchSoon()},700);
}
function openDaily(){closeAllM();renderDaily();openM('dailyM')}
function renderFunDot(){const d=$('#funDot');if(d)d.hidden=!S.fun||streak().got||!S.starter}

/* ---------- Fun Zone sheet ---------- */
const FZI={
 gift:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"><rect x="3.5" y="9" width="17" height="11.5" rx="2"/><path d="M2.5 9h19M12 9v11.5"/><path d="M12 9c-1.5-4-6-4.6-6-2.2S9.8 9 12 9zm0 0c1.5-4 6-4.6 6-2.2S14.2 9 12 9z" fill="#fff"/></svg>',
 pop:'<svg viewBox="0 0 24 24"><circle cx="9" cy="14" r="6.5" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="17.5" cy="7.5" r="4" fill="#fff"/><circle cx="18.5" cy="17.5" r="2.4" fill="none" stroke="#fff" stroke-width="2"/><path d="M6.5 12a3 3 0 0 1 2.5-1.8" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>',
 snack:'<svg viewBox="0 0 24 24"><path d="M5 9.5a2.3 2.3 0 1 1 2.2-3.4l9.6 0a2.3 2.3 0 1 1 2.2 3.4 2.3 2.3 0 1 1-2.2 3.4H7.2A2.3 2.3 0 1 1 5 9.5z" fill="#fff" transform="rotate(-20 12 9.5)"/><path d="M8 21l4-5 4 5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 dress:'<svg viewBox="0 0 24 24"><path d="M4 14C4 7 8 3.5 12 3.5S20 7 20 14z" fill="#fff"/><path d="M2 14.5h20" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="12" cy="3.6" r="1.8" fill="#fff"/><path d="M7 19h10" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".6"/></svg>',
 flap:'<svg viewBox="0 0 24 24"><path d="M3 10c2.5-3.5 6-4 8-2-3 .2-5 1.7-6 4.2z" fill="#fff"/><circle cx="15" cy="13" r="6" fill="#fff"/><path d="M11 8.5l1-3.5 2.4 2.6M19 8.5l-1-3.5-2.4 2.6" fill="#fff"/><circle cx="13.2" cy="12.4" r="1" fill="#E52521"/><circle cx="16.8" cy="12.4" r="1" fill="#E52521"/><path d="M14 15.2h2l-1 1z" fill="#E52521"/></svg>',
 trick:'<svg viewBox="0 0 24 24"><path d="M4 15a8.5 8.5 0 0 1 14.5-6.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M20 4l-.5 5.6-5.3-1.6z" fill="#fff"/><ellipse cx="12" cy="18" rx="3.4" ry="2.8" fill="#fff"/><circle cx="7.6" cy="14.6" r="1.6" fill="#fff"/><circle cx="10.1" cy="12.4" r="1.6" fill="#fff"/><circle cx="13.9" cy="12.4" r="1.6" fill="#fff"/><circle cx="16.4" cy="14.6" r="1.6" fill="#fff"/></svg>'
};
function closeAllM(){$$('.modal').forEach(m=>{if(!m.hidden&&m.id!=='starterM')m.hidden=true})}
function renderFun(){
 const f=S.fun,{got,n}=streak(),c=f.c,got_=f.ach.length;
 const row=(ic,t,s,btn,hot)=>`<div class="fzrow${hot?' hot':''}"><span class="fi" style="--c:var(--${({gift:'pink',dress:'teal',trick:'vio'})[ic]||'red'})">${FZI[ic]}</span><span class="ft"><b>${t}</b><span>${s}</span></span>${btn}</div>`;
 $('#fzBody').innerHTML=
  `<h3>Every day</h3>`+row('gift','Daily treat',got?'Collected. Day '+n+' streak.':'Day '+n+' treat: +'+DAILY[(n-1)%7]+' stars',`<button class="btn ${got?'ghost':'red'}" data-fz="daily">${got?'View':'Collect'}</button>`,!got)+
  `<h3>Mini-games</h3><button class="fzc big" data-fz="flap" style="--c:var(--sky)"><b>Flappy Billu</b><span>${c.bestFlap?'Your best: '+c.bestFlap:'Fly past the posts and dodge the crows'}</span><em>Play</em><img src="${petURL(BR.billu)}" alt=""></button><div class="fz2"><button class="fzc" data-fz="pop" style="--c:var(--vio)"><b>Paw Pop</b><span>${c.bestPop?'Your best: '+c.bestPop:'Pop bubbles for 30 seconds'}</span><em>Play</em>${FZI.pop}</button><button class="fzc" data-fz="snack" style="--c:var(--leaf)"><b>Snack Catch</b><span>${c.bestSnack?'Your best: '+c.bestSnack:'Catch treats that are safe to eat'}</span><em>Play</em>${FZI.snack}</button></div>`+
  `<h3>With ${esc(pet.name)}</h3>`+row('dress','Dress up','Safa, caps, crowns, sunglasses and more','<button class="btn ghost" data-fz="dress">Dress up</button>')+
  row('trick','Tricks','Tricks tried: '+Object.keys(f.tr).length+' of 7','<button class="btn ghost" data-fz="tricks">Tricks</button>')+
  `<h3>Badges: ${got_} of ${ACH.length}</h3><div class="achg">${ACH.map(a=>{const v=Math.min(a.g,achVal(a)),on=f.ach.includes(a.id);return `<div class="ach ${on?'got':'lock'}">${MEDAL(on)}<span><b>${esc(a.n)}</b><span>${esc(a.d)}</span><span class="pb" aria-hidden="true"><i style="width:${Math.round(v/a.g*100)}%"></i></span><span>${on?'Earned':v+' / '+a.g}</span></span></div>`}).join('')}</div>`+
  `<button class="btn ghost" data-close style="width:100%;margin-top:14px">Back to ${esc(pet.name)}</button>`;
}
function openFun(){if(!S.fun)return;ac();closeTricks();$('#feedTray').hidden=true;renderFun();openM('funM')}
$('#funBtn').onclick=openFun;$('#funBtn').addEventListener('pointerdown',e=>e.stopPropagation());
$('#fzBody').addEventListener('click',e=>{const b=e.target.closest('[data-fz]');if(!b)return;const k=b.dataset.fz;
 if(k==='daily')openDaily();else if(k==='dress')openDress();else if(k==='tricks'){closeM($('#funM'));setTimeout(openTricks,60)}
 else if(k==='flap'){closeAllM();startMini('Flappy Billu',MG_FLAP)}
 else if(k==='pop'){closeAllM();startMini('Paw Pop',MG_POP)}
 else if(k==='snack'){if(bedBlock())return;closeAllM();startMini('Snack Catch with '+pet.name,MG_SNACK)}});

/* ---------- mini-games run in the same full-screen panel as quests ---------- */
function startMini(title,g){
 ac();if(TIP)endTips();loopOff(true);GAME&&GAME.stop&&GAME.stop();GQ=null;$('#feedTray').hidden=true;closeTricks();
 $('#game').hidden=false;$('#gend').hidden=true;GB.innerHTML='';$('#gTitle').textContent=title;$('#gTime').hidden=true;
 syncPlayFocus();GAME=g;g.start();cancelAnimationFrame(graf);glast=now();graf=requestAnimationFrame(gloop);
}
function miniEnd(g,k,sc){
 const f=S.fun,bk=k==='pop'?'bestPop':'bestSnack',best=+f.c[bk]||0,nb=sc>best;if(nb)f.c[bk]=sc;
 const want=Math.min(8,Math.floor(sc/(k==='pop'?15:5))),st=dayStars('mg',want,30),xp=Math.min(60,Math.round(sc/2));addXP(xp);save();pushSoon();
 if(sc>0){SND.win&&SND.win();vib([30,40,30])}else SND.lose&&SND.lose();
 const cap=want>st;
 $('#endc').innerHTML=`<div class="stamp">${nb&&best?'New best!':sc?'Nice!':'Oops!'}</div><h2>${k==='pop'?'Paw Pop':'Snack Catch'}</h2><p class="best">Score ${sc} · Best ${Math.max(sc,best)}</p><div class="rw">${st?`<span class="chip">${STAR_SVG}+${st} Kindness Stars</span>`:''}${xp?`<span>+${xp} XP</span>`:''}</div>${cap?'<p class="best">You have collected today\'s mini-game stars. Quests still pay stars.</p>':''}${k==='snack'?'<q>Chocolate, grapes and onions can make dogs and cats very sick. Share safe treats like a plain biscuit, apple without seeds or cucumber.</q>':'<q>'+esc(pet.name)+' cheered for every pop.</q>'}<div class="bt"><button class="btn red" id="eAgain">Play again</button>${sc?`<button class="btn wa" data-share="${k}" data-sc="${sc}">Challenge a friend</button>`:''}<button class="btn ghost" id="eMap">Back to ${esc(pet.name)}</button></div>`;
 $('#gend').hidden=false;if(sc)burst(innerWidth/2,innerHeight*.35,{n:34,k:['bar','dot','star'],sp:260,g:260,t:1500});
 $('#eAgain').onclick=()=>startMini($('#gTitle').textContent,g);$('#eMap').onclick=()=>{closeGame();setTimeout(()=>{if(!asleep()){hearts(4);expr('happy',1200);voice(0,true)}},200)};
 $('#eAgain').focus();checkAchSoon();
}
const PAWI='<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="16" rx="5.6" ry="4.6" fill="F"/><circle cx="5.2" cy="10.6" r="2.4" fill="F"/><circle cx="9.2" cy="6.4" r="2.4" fill="F"/><circle cx="14.8" cy="6.4" r="2.4" fill="F"/><circle cx="18.8" cy="10.6" r="2.4" fill="F"/></svg>';
const BUBI={paw:PAWI.replace(/F/g,RED),red:PAWI.replace(/F/g,'#fff'),star:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" fill="#fff"/></svg>',cloud:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 16a4 4 0 0 1 .4-8 5 5 0 0 1 9.4 1.3A3.4 3.4 0 0 1 17 16z" fill="#fff"/><path d="M9 18.5l-1 2.5M13 18.5l-1 2.5M17 18.5l-1 2.5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>'};
const MG_POP=Object.assign(Object.create(ENG_BASE),{
 start(){this.init({});this.t=30;this.sc=0;this.cb=0;this.cbT=0;this.sp=.2;this.items=[];
  GB.innerHTML='<div class="pop-f" id="popF"><div class="pop-hud"><b id="popS">0</b><span id="popC"></span></div><div id="ghint"></div></div>';this.f=$('#popF');setTime(this.t);
  const hit=e=>{const b=e.target.closest('.bub');if(!b)return;e.preventDefault();this.hit(b)};
  this.on(this.f,'pointerdown',hit);this.on(this.f,'click',e=>{if(e.detail===0)hit(e)});
  this.hint('Pop the bubbles! Red ones are worth more, stars the most. Skip the grey rain clouds.',3800)},
 spawn(){const r=this.f.getBoundingClientRect(),p=Math.random(),ty=p<.07?'star':p<.3?'red':p<.43?'cloud':'paw',sz=ty==='star'?58:Math.round(rnd(64,84));
  const el=document.createElement('button');el.type='button';el.className='bub '+ty;el.setAttribute('aria-label',{star:'Star bubble, 5 points',red:'Red bubble, 3 points',paw:'Paw bubble, 1 point',cloud:'Rain cloud, do not pop'}[ty]);
  el.style.width=el.style.height=sz+'px';el.innerHTML=BUBI[ty];this.f.append(el);
  const lvl=(30-this.t)/30;this.items.push({el,x:rnd(6,Math.max(8,r.width-sz-6)),y:r.height+4,vy:-(rnd(85,130)+lvl*110)*(ty==='star'?1.45:ty==='red'?1.15:1),sz,ty,ph:rnd(0,6),amp:rnd(8,26)})},
 update(dt){if(this.over)return;this.t-=dt;setTime(this.t);if(this.t<=0)return this.end();
  this.sp-=dt;if(this.sp<=0){this.sp=Math.max(.26,.7-(30-this.t)*.015);this.spawn();if(this.t<20&&Math.random()<.3)this.spawn()}
  for(const it of this.items){it.y+=it.vy*dt;it.ph+=dt*2.2;it.el.style.transform=`translate(${(it.x+Math.sin(it.ph)*it.amp).toFixed(1)}px,${it.y.toFixed(1)}px)`}
  this.items=this.items.filter(it=>{if(it.y<-it.sz-8){it.el.remove();return false}return true});
  if(this.cb&&now()-this.cbT>950){this.cb=0;$('#popC').textContent=''}},
 pts(it,t,neg){const d=document.createElement('div');d.className='pts'+(neg?' neg':'');d.textContent=t;const m=it.el.style.transform.match(/translate\(([-\d.]+)px,\s*([-\d.]+)px/);d.style.left=((m?+m[1]:it.x)+it.sz/2-14)+'px';d.style.top=((m?+m[2]:it.y)+it.sz/3)+'px';this.f.append(d);setTimeout(()=>d.remove(),820)},
 hit(b){const it=this.items.find(i=>i.el===b);if(!it||this.over)return;this.items=this.items.filter(i=>i!==it);
  if(it.ty==='cloud'){this.sc=Math.max(0,this.sc-5);this.cb=0;$('#popC').textContent='';this.pts(it,'-5',true);sfx('lose',{v:.25})||noise(.2,{f:300,v:.2});vib(45);b.classList.add('boom')}
  else{const T=now();this.cb=T-this.cbT<950?Math.min(this.cb+1,12):1;this.cbT=T;const mult=this.cb>=8?3:this.cb>=4?2:1,v=(it.ty==='star'?5:it.ty==='red'?3:1)*mult;this.sc+=v;this.pts(it,'+'+v);
   sfx('pop',{v:.45,r:it.ty==='paw'?1:1.15})||tone(660+this.cb*40,.08,{v:.15});vib(8);$('#popC').textContent=mult>1?'x'+mult+' combo':'';b.classList.add('popped')}
  $('#popS').textContent=this.sc;setTimeout(()=>b.remove(),300)},
 end(){if(this.over)return;this.over=true;$('#gTime').textContent='0s';this.items.forEach(i=>i.el.classList.add('popped'));this.later(()=>miniEnd(this,'pop',this.sc),500)},
 stop(){this.kill()}
});
/* snack art, 48x48: safe ones are biscuit, apple slice, cucumber; unsafe ones are chocolate, grapes, onion */
const SNACKS={
 bone:{good:1,n:'Biscuit',v:1,svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><g transform="rotate(-25 24 24)"><path d="M9 19a5 5 0 1 1 6-4h18a5 5 0 1 1 6 4 5 5 0 1 1-6 4H15a5 5 0 1 1-6-4z" transform="translate(0 6)" fill="#f2ece4" stroke="#b9ab98" stroke-width="2.2"/></g></svg>'},
 apple:{good:1,n:'Apple slice',v:2,svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="M6 20h36a18 16 0 0 1-36 0z" fill="#E52521"/><path d="M10 20h28a14 12 0 0 1-28 0z" fill="#fbf3ea"/><path d="M24 20v-6" stroke="#6b4a33" stroke-width="2.6" stroke-linecap="round"/></svg>'},
 cuke:{good:1,n:'Cucumber',v:1,svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="17" fill="#4f7a45"/><circle cx="24" cy="24" r="14" fill="#dfeccd"/><g fill="#b7cf9c">'+[0,60,120,180,240,300].map(d=>`<ellipse cx="${(24+Math.cos(d*Math.PI/180)*6.5).toFixed(1)}" cy="${(24+Math.sin(d*Math.PI/180)*6.5).toFixed(1)}" rx="1.6" ry="2.6" transform="rotate(${d+90} ${(24+Math.cos(d*Math.PI/180)*6.5).toFixed(1)} ${(24+Math.sin(d*Math.PI/180)*6.5).toFixed(1)})"/>`).join('')+'</g></svg>'},
 choc:{good:0,n:'Chocolate',fact:'Chocolate is poisonous for dogs and cats!',svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect x="9" y="6" width="30" height="36" rx="3" fill="#5a3426"/><path d="M9 18h30M9 30h30M24 6v36" stroke="#3e2219" stroke-width="2.4"/><path d="M9 28l30-12v26H9z" fill="#E52521"/><path d="M9 34l30-12" stroke="#fff" stroke-width="2" opacity=".8"/></svg>'},
 grape:{good:0,n:'Grapes',fact:'Grapes and raisins can hurt a pet\'s kidneys!',svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="M24 8c0-3 3-5 6-5" stroke="#6b4a33" stroke-width="2.6" fill="none" stroke-linecap="round"/><g fill="#6d3b7a" stroke="#4e2659" stroke-width="1.4">'+[[17,14],[27,14],[12,23],[22,23],[32,23],[17,32],[27,32],[22,41]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6"/>`).join('')+'</g></svg>'},
 onion:{good:0,n:'Onion',fact:'Onions and garlic are unsafe for pets!',svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="M24 6c-1 6-15 10-15 23a15 13 0 0 0 30 0C39 16 25 12 24 6z" fill="#d8c3d9" stroke="#a487a8" stroke-width="2"/><path d="M24 12c-4 6-8 11-8 18M24 12c4 6 8 11 8 18M24 12v26" stroke="#a487a8" stroke-width="1.6" fill="none"/><path d="M20 44l4-4 4 4" stroke="#8a8f84" stroke-width="2" fill="none"/></svg>'}
};
const MG_SNACK=Object.assign(Object.create(ENG_BASE),{
 start(){this.init({});this.canvas();this.t=30;this.sc=0;this.lives=3;this.items=[];this.sp=.4;this.px=this.W/2;this.tx=this.px;this.flash=0;this.msg='';this.msgT=0;this.bounce=0;this.face=1;this.pet=petImg(pet);
  this.cols=getComputedStyle(document.documentElement);
  const mv=e=>{const r=this.cv.getBoundingClientRect();this.tx=e.clientX-r.left};
  this.on(this.cv,'pointerdown',e=>{e.preventDefault();mv(e)});this.on(this.cv,'pointermove',e=>{if(e.pointerType!=='mouse'||e.buttons)mv(e)});
  this.on(document,'keydown',e=>{if(this.over||!$('#gend').hidden||e.target?.closest('input,select,textarea'))return;if(e.key==='ArrowLeft'){this.tx-=70;e.preventDefault()}if(e.key==='ArrowRight'){this.tx+=70;e.preventDefault()}});
  this.cv.style.touchAction='none';this.cv.setAttribute('aria-label','Snack Catch. Drag or use the arrow keys to move '+pet.name+'.');
  setTime(this.t);this.hint('Drag to move '+pet.name+'. Catch biscuits, apple and cucumber. Chocolate, grapes and onions are unsafe for pets, so dodge them!',4600)},
 spawn(){const lvl=(30-this.t)/30,bad=Math.random()<.3+lvl*.12,keys=Object.keys(SNACKS).filter(k=>!SNACKS[k].good===bad),k=pick(keys),s=SNACKS[k];
  this.items.push({k,s,x:rnd(30,Math.max(32,this.W-30)),y:-30,vy:rnd(130,180)+lvl*150,rot:rnd(-1,1),vr:rnd(-2,2),im:imgOf('snack_'+k,s.svg)})},
 ps(){return Math.min(150,Math.max(96,this.W*.28))},
 update(dt){if(this.over)return;this.t-=dt;setTime(this.t);if(this.t<=0)return this.end();
  this.sp-=dt;if(this.sp<=0){this.sp=Math.max(.42,.85-(30-this.t)*.014);this.spawn()}
  const ps=this.ps();this.tx=clamp(this.tx,ps*.35,this.W-ps*.35);const ox=this.px;this.px+=(this.tx-this.px)*Math.min(1,dt*14);if(Math.abs(this.px-ox)>.5)this.face=this.px>ox?1:-1;
  this.bounce=Math.max(0,this.bounce-dt*3);this.flash=Math.max(0,this.flash-dt*2.5);if(this.msgT>0)this.msgT-=dt;
  const top=this.H-ps*.82;
  for(const it of this.items){it.y+=it.vy*dt;it.rot+=it.vr*dt;
   if(!it.done&&it.y>top&&it.y<top+ps*.4&&Math.abs(it.x-this.px)<ps*.42){it.done=1;
    if(it.s.good){this.sc+=it.s.v;this.bounce=1;sfx('pop',{v:.4})||tone(720,.07,{v:.14});vib(10);if(Math.random()<.25)chirp();this.pop=[it.x,it.y,'+'+it.s.v,.8]}
    else{this.lives--;this.flash=1;this.msg=it.s.fact;this.msgT=2.2;sfx('lose',{v:.3})||noise(.25,{f:260,v:.2});vib([40,30,40]);this.pop=[it.x,it.y,'Unsafe!',.9];if(this.lives<=0){this.later(()=>this.end(),400)}}}}
  this.items=this.items.filter(it=>!it.done&&it.y<this.H+40);if(this.pop){this.pop[3]-=dt;if(this.pop[3]<=0)this.pop=null}},
 draw(){const c=this.cx,W=this.W,H=this.H,ps=this.ps(),cs=this.cols;
  c.clearRect(0,0,W,H);c.fillStyle=cs.getPropertyValue('--soft')||'#F4F4F6';c.fillRect(0,0,W,H);
  c.fillStyle=RED;c.globalAlpha=.08;for(let i=0;i<6;i++){c.beginPath();c.arc((i*173)%W,(i*97)%H*.7+20,40+i*6,0,7);c.fill()}c.globalAlpha=1;
  c.fillStyle=cs.getPropertyValue('--line')||'#D9D9E0';c.fillRect(0,H-14,W,14);
  for(const it of this.items){if(!it.im.complete)continue;c.save();c.translate(it.x,it.y);c.rotate(it.rot);c.drawImage(it.im,-24,-24,48,48);c.restore()}
  const im=this.pet,h=ps*1.075,sq=1+this.bounce*.08;
  if(im.complete&&im.naturalWidth){c.save();c.translate(this.px,H-8);c.scale(this.face*sq,1/sq);c.drawImage(im,-ps/2,-h,ps,h);c.restore()}
  if(this.flash){c.fillStyle=`rgba(229,37,33,${(this.flash*.22).toFixed(3)})`;c.fillRect(0,0,W,H)}
  c.font='900 30px system-ui,sans-serif';c.textAlign='left';c.fillStyle=RED;c.fillText(String(this.sc),14,40);
  for(let i=0;i<3;i++){c.save();c.translate(W-30-i*30,20);c.scale(1.05,1.05);c.fillStyle=i<this.lives?RED:'#c4c4cc';c.beginPath();c.moveTo(12,21);c.bezierCurveTo(1,14,1,7,1,7);c.bezierCurveTo(1,1,9,0,12,5);c.bezierCurveTo(15,0,23,1,23,7);c.bezierCurveTo(23,7,23,14,12,21);c.fill();c.restore()}
  if(this.pop){c.font='900 22px system-ui,sans-serif';c.textAlign='center';c.fillStyle=this.pop[2]==='Unsafe!'?'#4a4a52':RED;c.globalAlpha=Math.min(1,this.pop[3]*2);c.fillText(this.pop[2],this.pop[0],this.pop[1]-30-(1-this.pop[3])*30);c.globalAlpha=1}
  if(this.msgT>0){c.font='800 16px system-ui,sans-serif';c.textAlign='center';const tw=Math.min(W-24,c.measureText(this.msg).width+28);c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.roundRect?c.roundRect(W/2-tw/2,64,tw,40,20):c.rect(W/2-tw/2,64,tw,40);c.fill();c.fillStyle=RED;c.fillText(this.msg,W/2,90,W-36)}
 },
 end(){if(this.over)return;this.over=true;$('#gTime').textContent='0s';this.later(()=>miniEnd(this,'snack',this.sc),450)},
 stop(){this.kill()}
});

/* ---------- Flappy Billu (Dec 21): a flappy-style mini-game with a shared score board ----------
   The rules live in FlappySim (public/games/flappy-sim.js). On petixa.in the server replays each run from its taps
   with the same file before a score goes on the board, so only the steps where the player tapped are sent. */
const FB={
 avail:SITE?null:false,board:null,_k:null,
 key(){let k=null;try{k=localStorage.getItem('petixa.flappy.key')}catch(e){}
  if(!k||!/^[0-9a-f]{64}$/.test(k)){const a=new Uint8Array(32);(window.crypto||{}).getRandomValues?crypto.getRandomValues(a):a.forEach((_,i)=>a[i]=Math.random()*256|0);k=[...a].map(b=>b.toString(16).padStart(2,'0')).join('');try{localStorage.setItem('petixa.flappy.key',k)}catch(e){}}
  return this._k||(this._k=k)},
 name(){let n=null;try{n=localStorage.getItem('petixa.flappy.name')}catch(e){}
  if(!n){const A=['Paw','Whisker','Meow','Purr','Kind','Brave','Swift','Happy'],B=['Pal','Star','Hero','Buddy','Friend','Flyer','Champ','Kid'];n=pick(A)+' '+pick(B)+' '+(100+Math.floor(Math.random()*900));try{localStorage.setItem('petixa.flappy.name',n)}catch(e){}}
  return n},
 setLocalName(n){try{localStorage.setItem('petixa.flappy.name',n)}catch(e){}},
 async call(a,extra){
  if(!SITE||!window.fetch){this.avail=false;return null}
  try{
   const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),9000);
   const r=await fetch('/api/flappy',{method:'POST',credentials:'same-origin',cache:'no-store',signal:ctl.signal,headers:{'content-type':'application/json'},body:JSON.stringify(Object.assign({a,key:this.key()},extra||{}))});clearTimeout(to);
   const j=await r.json().catch(()=>null);if(!j){if(r.status===404)this.avail=false;return null}
   if(j.available===false)this.avail=false;else if(j.ok)this.avail=true;
   this.err=!j.ok&&!j.board&&j.available!==false;
   if(j.board){this.board=j.board;if(j.board.me&&j.board.me.name)this.setLocalName(j.board.me.name)}
   return j}catch(e){this.err=true;return null}},
 html(){
  if(this.avail===false)return `<p class="fb-note">${SITE?'The score board is getting ready. Your best score still counts here.':'The shared score board is on petixa.in/game.'}</p>`;
  const b=this.board;if(!b)return `<p class="fb-note">${this.err?'Could not reach the score board just now.':'Loading the score board…'}</p>`;
  const md=['#E52521','#4a4a52','#9a9aa4'];
  const top=(b.top||[]).map((t,i)=>`<li class="${t.me?'me':''}"><span class="rk" style="background:${md[i]}">${i+1}</span><b>${esc(t.name)}</b><span class="sc">${t.score}</span></li>`).join('')||'<li class="none">No scores yet. Be the first!</li>';
  const me=b.me&&b.me.best>0?`<p class="fb-me">You are <b>#${b.me.rank}</b> of ${b.players} · Best <b>${b.me.best}</b></p>`:`<p class="fb-me">${b.players?b.players+' players on the board. ':''}Pass one post to get your rank.</p>`;
  return `<ol class="fb-top">${top}</ol>${me}`}
};
const FLAP_MILE=[10,25,50,75,100,150,200];
/* medals by score; Petixa colours only (red, white, charcoal) */
const FB_MEDALS=[[80,'Lion','#222'],[50,'Tiger','#b81c18'],[25,'Cat','#E52521'],[10,'Kitten','#9a9aa4']];
const fbMedal=sc=>{const m=FB_MEDALS.find(m=>sc>=m[0]);return m?{n:m[1],c:m[2]}:null};
const FB_ORDER=['billu','chiku','bagheera','simha','sheru','laddoo','veer','kiki','barf','raja','bruno'];
const fbPets=()=>FB_ORDER.map(id=>BR[id]).filter(b=>b&&isUnl(b));
const fbCrop={},fbImages={};
function fbPortrait(b){if(!fbImages[b.id]){const im=new Image();im.src='/games/pets/'+b.id+'_f.webp';fbImages[b.id]=im}return fbImages[b.id]}
/* the pet portraits have empty space round the animal: measure it once so the flyer is drawn big and centred */
function fbBox(im){
 const k=im.src;if(fbCrop[k])return fbCrop[k];
 let box=[0,0,im.naturalWidth,im.naturalHeight];
 try{const w=Math.min(200,im.naturalWidth),h=Math.round(w*im.naturalHeight/im.naturalWidth),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0,w,h);
  const d=x.getImageData(0,0,w,h).data;let x0=w,y0=h,x1=0,y1=0;
  for(let y=0;y<h;y++)for(let i=0;i<w;i++)if(d[(y*w+i)*4+3]>40){if(i<x0)x0=i;if(i>x1)x1=i;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1>x0&&y1>y0){const f=im.naturalWidth/w;box=[x0*f,y0*f,(x1-x0+1)*f,(y1-y0+1)*f]}}catch(e){}
 return fbCrop[k]=box}
const MG_FLAP=Object.assign(Object.create(ENG_BASE),{
 start(){
  const epoch=this.epoch=(this.epoch||0)+1;
  this.init({});this.canvas();this.st='ready';this.sim=null;this.run=null;this.flaps=[];this.pend=false;this.acc=0;this.lt=now();this.practice=false;this.lastMile=0;
  this.fx=[];this.lastFlap=-9;this.bg=0;this.shake=0;this.deadT=0;this.paused=false;this.banner=null;this.warned=false;this.flash=0;this.trailT=0;this.dayP=0;
  let pid=null;try{pid=localStorage.getItem('petixa.flappy.pet')}catch(e){}
  this.who=BR[pid]&&isUnl(BR[pid])?BR[pid]:BR.billu;this.cat=fbPortrait(this.who);
  GB.insertAdjacentHTML('beforeend','<div class="fb-ov" id="fbOv"></div><div class="fb-start-msg" id="fbStartMsg" hidden>Ready to fly?<small>Tap anywhere, press Space or use Flap to start.</small></div><div class="fb-controls" id="fbControls" hidden><button id="fbFlap" type="button">Start flying</button><button id="fbPause" type="button" disabled>Pause</button><span class="fb-help">Space / ↑ to flap · P to pause</span></div><span id="fbLive" role="status" aria-live="polite"></span>');this.ov=$('#fbOv');
  this.cv.setAttribute('aria-label','Flappy Billu. Tap, click or press Space to fly.');this.cv.style.touchAction='none';
  this.on(this.cv,'pointerdown',e=>{if(e.button!==undefined&&e.button!==0)return;e.preventDefault();this.tap()});
  $('#fbFlap').onclick=()=>this.tap();$('#fbPause').onclick=()=>this.setPause(!this.paused);
  this.on(document,'keydown',e=>{
   if(e.repeat||e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||!['armed','play'].includes(this.st))return;
   if(e.key==='p'||e.key==='P'){if(this.st==='play'){e.preventDefault();this.setPause(!this.paused)}return}
   if(e.key==='ArrowUp'||e.key==='w'||e.key==='W'||(e.key===' '&&!e.target?.closest('button'))){e.preventDefault();this.tap()}
  });
  this.on(document,'visibilitychange',()=>{if(document.hidden&&this.st==='play')this.setPause(true)});
  this.ready();
  if(SITE)FB.call('board').then(()=>{const box=$('#fbBoard');if(this.alive&&this.epoch===epoch&&this.st==='ready'&&box)box.innerHTML=FB.html()});
 },
 setPause(v){if(this.st!=='play')return;this.paused=!!v;this.lt=now();this.acc=0;const b=$('#fbPause'),fl=$('#fbFlap');if(b){b.textContent=v?'Resume':'Pause';b.setAttribute('aria-pressed',String(!!v))}if(fl)fl.textContent=v?'Resume flight':'Flap';$('#fbLive').textContent=v?'Flight paused.':'Flight resumed.'},
 ready(){
  const best=+S.fun.c.bestFlap||0;
  this.ov.hidden=false;
  const pets=fbPets().map(b=>`<button type="button" class="fb-pet${b.id===this.who.id?' on':''}" data-p="${b.id}" aria-pressed="${b.id===this.who.id}" aria-label="Fly as ${esc(b.name)}"><img src="${faceURL(b)}" alt=""><span>${esc(b.name)}</span></button>`).join('');
  this.ov.innerHTML=`<div class="fb-card"><h2>Flappy Billu</h2>${DARE.n?`<p class="fb-goal">Beat ${DARE.n} to top ${esc(DARE.by)}</p>`:''}<p class="fb-sub">Fly through the gaps, collect fish and beat your best score.</p>
   <div class="fb-legend"><span><i class="lg fish"></i>Fish +1</span><span><i class="lg perf"></i>Middle of a gap +1</span><span><i class="lg shield"></i>Shield</span><span><i class="lg slow"></i>Slow time</span><span><i class="lg crow"></i>Crow, dodge it</span></div>
   ${pets?`<p class="fb-lab2">Who flies?</p><div class="fb-pets" id="fbPets">${pets}</div>`:''}
   <p class="fb-how">Tap anywhere or press Space / ↑ to flap. The course speeds up as you pass posts and moving obstacles appear later.</p><div class="fb-board" id="fbBoard" aria-live="polite">${FB.html()}</div>
   ${SITE?`<div class="fb-name" id="fbName"><span>Your name on the board: <b>${esc(FB.name())}</b></span><button class="btn ghost sm" id="fbNameB" type="button">Change</button></div>`:''}
   <button class="btn red fb-go" id="fbGo" type="button">Play ranked${best?' · Best '+best:''}</button><button class="btn ghost fb-practice" id="fbPractice" type="button">Practice first · no ranking</button></div>`;
  $('#fbGo').onclick=()=>this.begin(false);$('#fbPractice').onclick=()=>this.begin(true);
  const nb=$('#fbNameB');if(nb)nb.onclick=()=>this.editName();
  const pp=$('#fbPets');if(pp)pp.onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;this.who=BR[b.dataset.p];this.cat=fbPortrait(this.who);try{localStorage.setItem('petixa.flappy.pet',this.who.id)}catch(x){}
   pp.querySelectorAll('.fb-pet').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});sfx('pop',{v:.3})||tone(700,.05,{v:.1});vib(8)};
  requestAnimationFrame(()=>{const g=$('#fbGo');if(this.alive&&this.st==='ready'&&g&&!$('#fbIn'))g.focus({preventScroll:true})});
 },
 editName(){
  const box=$('#fbName');if(!box)return;
  box.innerHTML=`<label class="fb-lab" for="fbIn">Name on the board</label><div class="fb-row"><input id="fbIn" maxlength="16" autocomplete="off" spellcheck="false" value="${esc(FB.name())}"><button class="btn red sm" id="fbSave" type="button">Save</button></div><p class="fb-err" id="fbErr" aria-live="polite"></p>`;
  const inp=$('#fbIn');inp.focus();inp.select();
  const go=async()=>{const v=inp.value.replace(/\s+/g,' ').trim();const err=$('#fbErr');
   if(!/^[A-Za-z0-9][A-Za-z0-9 ._-]{1,14}[A-Za-z0-9._-]$/.test(v)){err.textContent='Use 3 to 16 letters or numbers. Spaces, dots, dashes and underscores are fine.';return}
   $('#fbSave').disabled=true;err.textContent='Saving…';
   const j=await FB.call('name',{name:v});if(!this.alive)return;
   if(j&&j.ok){FB.setLocalName(j.name);this.ready()}
   else if(j&&j.why){err.textContent=j.why;$('#fbSave').disabled=false}
   else if(FB.avail===false){FB.setLocalName(v);this.ready()}
   else{err.textContent='Could not save just now. Try again in a moment.';$('#fbSave').disabled=false}};
  $('#fbSave').onclick=go;inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go()}});
 },
 async begin(practice=false){
  if(this.st!=='ready')return;this.st='wait';this.practice=!!practice;const epoch=this.epoch;
  const g=$('#fbGo'),p=$('#fbPractice');if(g)g.disabled=true;if(p)p.disabled=true;if(g&&!practice)g.textContent='Getting course…';
  const j=practice||!SITE?null:await FB.call('start');
  if(!this.alive||this.epoch!==epoch)return;
  this.run=j&&j.ok&&j.run?{id:j.run,seed:j.seed}:null;
  const seed=this.run?this.run.seed:(Math.random()*2147483646|0)+1;
  this.sim=FlappySim.create(seed);this.sim.ev=[];this.flaps=[];this.acc=0;this.lt=now();this.st='armed';this.ov.hidden=true;this.ov.innerHTML='';this.warned=false;this.banner=null;this.fx=[];
  this.pend=false;$('#fbControls').hidden=false;$('#fbStartMsg').hidden=false;
  $('#fbStartMsg').innerHTML='Ready to fly?<small>'+ (practice?'Practice — not posted to the board.':this.run?'Tap anywhere or press Space to start.':'Offline — score stays on this device.')+'</small>';
  $('#fbFlap').textContent='Start flying';$('#fbFlap').focus({preventScroll:true});
 },
 tap(){
  ac();
  if(this.st==='armed'){this.st='play';this.lt=now();this.acc=0;this.pend=true;$('#fbStartMsg').hidden=true;$('#fbPause').disabled=false;$('#fbFlap').textContent='Flap';$('#fbLive').textContent='Flight started.';return}
  if(this.st!=='play')return;
  if(this.paused){this.setPause(false);return}
  this.pend=true;
 },
 say(tx,t=1.3,big){this.banner={tx,t,big}},
 burst(x,y,n,col,sp=240){for(let i=0;i<n;i++){const a=i/n*6.283+Math.random()*.4,v=sp*(.6+Math.random()*.6);this.fx.push({k:'dot',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:.55,t0:.55,c:col,r:4+Math.random()*4})}},
 txt(x,y,tx,col){this.fx.push({k:'txt',x,y,tx,c:col||RED,t:.8,t0:.8})},
 update(){
  const T=now();let dt=(T-this.lt)/1000;this.lt=T;if(dt>0.1)dt=0.1;
  const run=this.st==='play'&&!this.paused,s=this.sim;
  this.bg+=dt*(run?FlappySim.speed(s.pass)*(s.slow>0?.6:1):60);
  for(const p of this.fx){p.t-=dt;if(p.k==='dot'){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=500*dt}else if(p.k==='trail'){p.x-=(s?FlappySim.speed(s.pass):200)*dt}}
  this.fx=this.fx.filter(p=>p.t>0);this.shake=Math.max(0,this.shake-dt*3);this.flash=Math.max(0,this.flash-dt*3);
  if(this.banner&&(this.banner.t-=dt)<=0)this.banner=null;
  if(s){const tgt=Math.min(2,s.pass/18);this.dayP+=(tgt-this.dayP)*Math.min(1,dt*.8)}
  if(!run){if(this.st==='dead'){this.deadT+=dt;const C=FlappySim.C;if(s.y<C.GROUND-C.CAT_R){s.vy=Math.min(1400,s.vy+2700*dt);s.y=Math.min(C.GROUND-C.CAT_R,s.y+s.vy*dt)}}return}
  const C=FlappySim.C;this.acc+=dt;
  while(this.acc>=C.DT&&!s.dead){
   const f=this.pend;this.pend=false;
   if(f){this.flaps.push(s.t);this.lastFlap=T;this.fx.push({k:'puff',x:C.CAT_X-30,y:s.y+18,t:.35,t0:.35});sfx('whoosh',{v:.18})||tone(540,.05,{v:.08})}
   FlappySim.step(s,f);this.acc-=C.DT;
   if(s.t>=C.MAX_TICKS)s.dead=true;
  }
  if(s.ev.length){for(const e of s.ev)this.onEv(e);s.ev.length=0}
  this.trailT-=dt;if(this.trailT<=0){this.trailT=.06;this.fx.push({k:'trail',x:C.CAT_X-26,y:s.y+10+Math.random()*10,t:.5,t0:.5,r:3+Math.random()*3})}
  if(!this.warned&&s.pass===14){this.warned=true;this.say('Posts start sliding!',2)}
  if(s.dead)this.die();
 },
 onEv(e){
  const s=this.sim;
  if(e.k==='fish'){this.burst(e.x,e.y,10,'#fff');this.txt(e.x,e.y-30,'+1');sfx('pop',{v:.35})||tone(990,.06,{v:.12});vib(10)}
  else if(e.k==='perfect'){this.burst(e.x,e.y,14,RED,280);this.txt(e.x+40,e.y-60,'Perfect! +2');sfx('sparkle',{v:.3})||chirp();vib([10,20,10])}
  else if(e.k==='pass'){sfx('star',{v:.18})||tone(880,.06,{v:.08});this.txt(e.x+30,e.y-60,'+1')}
  else if(e.k==='shield'){this.burst(e.x,e.y,16,'#fff',300);this.say('Shield on! One crash is free.',1.8);sfx('sparkle',{v:.35})||chirp();vib(20)}
  else if(e.k==='slow'){this.burst(e.x,e.y,16,'#fff',300);this.say('Slow time!',1.6);sfx('boing',{v:.3})||tone(330,.2,{v:.12});vib(20)}
  else if(e.k==='pop'){this.burst(FlappySim.C.CAT_X,s.y,22,RED,360);this.shake=.6;this.flash=1;this.say('Shield saved you!',1.4);sfx('crash',{v:.25})||noise(.2,{f:400,v:.15});vib([30,20,30])}
  if(e.k==='perfect'||e.k==='pass'||e.k==='fish')$('#fbLive').textContent='Score '+s.score+'. '+s.pass+' posts passed.';
  if(e.k==='perfect'||e.k==='pass'){if(FLAP_MILE.includes(s.score)||FLAP_MILE.includes(s.score-1)){const m=FLAP_MILE.find(v=>v===s.score||v===s.score-1);if(m&&m!==this.lastMile){this.lastMile=m;this.say(m+' points!',1.4,1);sfx('win',{v:.3})||chirp();vib([20,30,20])}}}
 },
 die(){
  if(this.st==='dead')return;this.st='dead';this.deadT=0;this.shake=1;this.flash=1;$('#fbControls').hidden=true;$('#fbLive').textContent='Flight ended. Score '+this.sim.score+'.';
  this.burst(FlappySim.C.CAT_X,this.sim.y,18,'#fff',320);
  sfx('crash',{v:.35})||noise(.3,{f:240,v:.2});vib([50,30,60]);
  this.later(()=>this.end(),950);
 },
 world(){const W=this.W,H=this.H,k=Math.min(W/640,H/1000),fw=640*k,fh=1000*k;return{k,ox:(W-fw)/2,oy:H-fh,fw,fh}},
 /* sky colours: day, dusk, night (no yellow) */
 lerp3(a){const p=Math.min(1.999,this.dayP),i=Math.floor(p),f=p-i,h=v=>[1,3,5].map(j=>parseInt(v.slice(j,j+2),16)),A=h(a[i]),B=h(a[i+1]);return 'rgb('+A.map((v,j)=>Math.round(v+(B[j]-v)*f)).join(',')+')'},
 skyCols(){const P=[['#58C2F5','#D9F3FF','rgba(255,255,255,.55)'],['#8A78EA','#FFB3C8','rgba(255,255,255,.4)'],['#1B1A4D','#5140A0','rgba(255,255,255,.9)']];
  const p=this.dayP,i=Math.min(1,Math.floor(p)),f=p-i,a=P[i],b=P[i+1];const mix=(x,y)=>{if(x[0]!=='#'||y[0]!=='#')return f<.5?x:y;const h=v=>[1,3,5].map(j=>parseInt(v.slice(j,j+2),16));const A=h(x),B=h(y);return 'rgb('+A.map((v,j)=>Math.round(v+(B[j]-v)*f)).join(',')+')'};
  return [mix(a[0],b[0]),mix(a[1],b[1]),f<.5?a[2]:b[2]]},
 draw(){
  const c=this.cx,W=this.W,H=this.H;if(!W||!H)return;const C=FlappySim.C,{k,ox,oy,fw}=this.world();
  const sx=x=>ox+x*k,sy=y=>oy+y*k,s=this.sim,T=now(),night=Math.max(0,this.dayP-1);
  c.save();if(this.shake){c.translate((Math.random()-.5)*12*this.shake,(Math.random()-.5)*12*this.shake)}
  // sky
  const sc=this.skyCols(),g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,sc[0]);g.addColorStop(1,sc[1]);c.fillStyle=g;c.fillRect(-20,-20,W+40,H+40);
  if(night>.05){c.fillStyle='#fff';for(let i=0;i<40;i++){const x=(i*137.5)%(W+40),y=(i*71.3)%(sy(600)),tw=.5+.5*Math.sin(T/400+i);c.globalAlpha=night*tw*.9;c.fillRect(x,y,2,2)}c.globalAlpha=1}
  // sun by day, moon by night
  const sunY=sy(250+night*-60);
  if(night<.6){c.fillStyle=sc[2];c.globalAlpha=1-night;c.beginPath();c.arc(sx(480),sunY,130*k,0,7);c.fill();c.beginPath();c.arc(sx(480),sunY,95*k,0,7);c.fill();c.globalAlpha=1}
  if(night>.2){c.globalAlpha=night;c.fillStyle='#fff';c.beginPath();c.arc(sx(470),sy(190),46*k,0,7);c.fill();c.fillStyle=sc[0];c.beginPath();c.arc(sx(492),sy(176),40*k,0,7);c.fill();c.globalAlpha=1}
  // kites far away and clouds
  for(let i=0;i<3;i++){const kx=((i*290-this.bg*.08)%(W/k+300)+W/k+300)%(W/k+300)-150,ky=160+i*90+Math.sin(T/900+i*2)*18;this.kite(c,kx*k,sy(ky),k*(.8-i*.12),i)}
  c.fillStyle=night>.5?'rgba(255,255,255,.12)':'rgba(255,255,255,.9)';for(let i=0;i<5;i++){const cx=((i*331-this.bg*.12)%(W/k+400)+W/k+400)%(W/k+400)-200,cy=110+(i*97)%260;this.cloud(cx*k,sy(cy),k*(0.8+i%3*.25))}
  this.city(c,W,sy,k,.25,this.lerp3(['#A5DBF6','#C39BE0','#2C2A6E']),[90,140,110,170,120,150,100,190],night,0);
  this.city(c,W,sy,k,.5,this.lerp3(['#6CBBE6','#9A74D2','#211F57']),[60,95,75,120,70,105,85,65],night,1);
  if(s&&s.slow>0){c.fillStyle='rgba(255,255,255,.18)';c.fillRect(0,0,W,H)}
  // posts and items, clipped to the play field so wide screens see the same game as phones
  c.save();c.beginPath();c.rect(ox,-50,fw,H+100);c.clip();
  if(s){for(const p of s.posts){const gy=FlappySim.gapY(p,s.t);this.post(c,sx(p.x),sy(gy-p.g/2),sy(gy+p.g/2),k,p.amp>0,sy(C.GROUND))}
   for(const it of s.items)this.item(c,it,sx(it.x),sy(it.y),k,T)}
  c.restore();
  // crow warning at the right edge
  if(s&&this.st==='play')for(const it of s.items)if(it.k==='crow'&&it.x>C.W-10&&it.x<C.W+420){const a=.5+.5*Math.sin(T/90);c.globalAlpha=a;c.fillStyle=RED;c.beginPath();c.arc(sx(C.W)-26*k,sy(it.y),20*k,0,7);c.fill();c.fillStyle='#fff';c.font=`900 ${Math.round(28*k)}px system-ui,sans-serif`;c.textAlign='center';c.fillText('!',sx(C.W)-26*k,sy(it.y)+10*k);c.globalAlpha=1}
  // rooftop
  const gy=sy(C.GROUND);c.fillStyle=RED;c.fillRect(-20,gy,W+40,H-gy+20);
  c.fillStyle='#fff';const tw=56*k,off=(this.bg*k)%tw;c.globalAlpha=.85;for(let x=-off-tw;x<W+tw;x+=tw){c.beginPath();c.moveTo(x,gy+6*k);c.lineTo(x+tw*.5,gy+6*k);c.lineTo(x+tw*.5-12*k,gy+18*k);c.lineTo(x-12*k,gy+18*k);c.closePath();c.fill()}c.globalAlpha=1;
  c.fillStyle='#b81c18';c.fillRect(-20,gy+26*k,W+40,H);
  if(ox>2){c.fillStyle=night>.5?'rgba(0,0,0,.25)':'rgba(255,255,255,.35)';c.fillRect(0,0,ox,gy);c.fillRect(ox+fw,0,W-ox-fw,gy)}
  // trail and puffs behind the flyer
  for(const p of this.fx){const a=p.t/p.t0;
   if(p.k==='trail'){c.globalAlpha=a*.7;c.fillStyle=night>.5?'#fff':RED;c.beginPath();c.arc(sx(p.x),sy(p.y),p.r*k,0,7);c.fill()}
   else if(p.k==='puff'){c.globalAlpha=a;c.fillStyle='#fff';for(let i=0;i<3;i++){c.beginPath();c.arc(sx(p.x-i*14-(1-a)*30),sy(p.y+i*8),(8+i*3)*k,0,7);c.fill()}}}
  c.globalAlpha=1;
  // the flyer
  const cy=s&&this.st!=='ready'&&this.st!=='wait'?s.y:430+Math.sin(T/260)*14;
  let ang=s&&(this.st==='play'||this.st==='dead')?Math.max(-.45,Math.min(1.25,s.vy/1100)):0;if(this.st==='dead')ang=Math.min(1.6,ang+this.deadT*3);
  this.flyer(c,sx(C.CAT_X),sy(cy),k,ang,T);
  if(this.st==='ready'||this.st==='wait'){const p=(T%1100)/1100;c.globalAlpha=1-p;c.strokeStyle=RED;c.lineWidth=4*k;c.beginPath();c.arc(sx(C.CAT_X),sy(cy),(60+p*50)*k,0,7);c.stroke();c.globalAlpha=1}
  // dots and texts
  for(const p of this.fx){const a=Math.min(1,p.t/p.t0*1.5);
   if(p.k==='dot'){c.globalAlpha=a;c.fillStyle=p.c;c.strokeStyle=p.c==='#fff'?RED:'#fff';c.lineWidth=1.5*k;c.beginPath();c.arc(sx(p.x),sy(p.y),p.r*k,0,7);c.fill();c.stroke()}
   else if(p.k==='txt'){c.globalAlpha=a;c.font=`900 ${Math.round(30*k)}px system-ui,sans-serif`;c.textAlign='center';c.lineWidth=6*k;c.strokeStyle='#fff';const yy=sy(p.y-(1-p.t/p.t0)*70);c.strokeText(p.tx,sx(p.x),yy);c.fillStyle=p.c;c.fillText(p.tx,sx(p.x),yy)}}
  c.globalAlpha=1;
  // HUD: score, fish, shield, slow time
  if(s&&this.st!=='ready'&&this.st!=='wait'){const t=String(s.score);c.font=`900 ${Math.round(92*k)}px system-ui,sans-serif`;c.textAlign='center';c.lineJoin='round';c.lineWidth=10*k;c.strokeStyle='rgba(34,34,34,.85)';const tyy=Math.max(14*k,sy(30))+44*k+84*k;c.strokeText(t,W/2,tyy);c.fillStyle='#fff';c.fillText(t,W/2,tyy);
   let hx=ox+18*k;const hy=Math.max(14*k,sy(30));
   this.pill(c,hx,hy,k,'fish',String(s.fish));hx+=120*k;
   if(s.shield)this.pill(c,hx,hy,k,'shield','On'),hx+=120*k;
   if(s.slow>0){this.pill(c,hx,hy,k,'slow','');c.fillStyle=RED;c.fillRect(hx+44*k,hy+18*k,60*k*s.slow/480,8*k)}}
  if(this.banner){const b=this.banner,sz=b.big?52:38;c.globalAlpha=Math.min(1,b.t*2);const pop=1+Math.max(0,(b.t-(b.t>1?b.t-.15:0))*0);c.font=`900 ${Math.round(sz*k*pop)}px system-ui,sans-serif`;c.textAlign='center';c.lineWidth=9*k;c.strokeStyle='#fff';const byy=Math.max(14*k,sy(30))+44*k+170*k;c.strokeText(b.tx,W/2,byy,fw*.94);c.fillStyle=RED;c.fillText(b.tx,W/2,byy,fw*.94);c.globalAlpha=1}
  if(this.flash){c.fillStyle=`rgba(255,255,255,${(this.flash*.5).toFixed(3)})`;c.fillRect(0,0,W,H)}
  if(this.paused){c.fillStyle='rgba(20,20,24,.45)';c.fillRect(0,0,W,H);c.font=`900 ${Math.round(46*k)}px system-ui,sans-serif`;c.textAlign='center';c.fillStyle='#fff';c.fillText('Paused',W/2,H/2-10*k);c.font=`800 ${Math.round(26*k)}px system-ui,sans-serif`;c.fillText('Tap to carry on',W/2,H/2+34*k)}
  c.restore();
 },
 pill(c,x,y,k,ic,tx){c.fillStyle='rgba(255,255,255,.92)';c.beginPath();c.roundRect?c.roundRect(x,y,tx?104*k:110*k,44*k,22*k):c.rect(x,y,104*k,44*k);c.fill();c.strokeStyle=RED;c.lineWidth=2.5*k;c.stroke();
  this.icon(c,ic,x+24*k,y+22*k,k*.62,now());if(tx){c.fillStyle='#222';c.font=`900 ${Math.round(24*k)}px system-ui,sans-serif`;c.textAlign='left';c.fillText(tx,x+48*k,y+31*k)}},
 cloud(x,y,s){const c=this.cx;c.beginPath();c.arc(x,y,26*s,0,7);c.arc(x+28*s,y-12*s,30*s,0,7);c.arc(x+60*s,y,24*s,0,7);c.rect(x,y,60*s,24*s);c.fill()},
 kite(c,x,y,s,i){c.save();c.translate(x,y);c.rotate(Math.sin(now()/700+i)*.15);c.fillStyle=i%2?'#fff':RED;c.strokeStyle=i%2?RED:'#fff';c.lineWidth=2*s;c.beginPath();c.moveTo(0,-22*s);c.lineTo(16*s,0);c.lineTo(0,22*s);c.lineTo(-16*s,0);c.closePath();c.fill();c.stroke();
  c.strokeStyle=i%2?'rgba(229,37,33,.6)':'rgba(255,255,255,.8)';c.beginPath();c.moveTo(0,22*s);c.quadraticCurveTo(10*s,40*s,-4*s,58*s);c.stroke();c.restore()},
 /* Bengaluru-style skyline with black water tanks on the roofs; windows light up at night */
 city(c,W,sy,k,par,col,hs,night,layer){const bw=layer?60:70,span=hs.length*bw*k,off=(this.bg*par*k)%span,top=sy(FlappySim.C.GROUND);
  for(let rep=-1;rep*span<W+span;rep++)hs.forEach((h,i)=>{const x=rep*span+i*bw*k-off,hh=h*k*(layer?1:1.25),w=bw*k-4*k;c.fillStyle=col;c.fillRect(x,top-hh,w,hh);
   if(i%3===1){c.fillStyle=night>.5?'#111':'rgba(34,34,34,.55)';c.fillRect(x+w*.3,top-hh-18*k,18*k,18*k);c.beginPath();c.ellipse(x+w*.3+9*k,top-hh-18*k,9*k,3*k,0,0,7);c.fill()}
   if(night>.3&&layer){c.fillStyle=`rgba(255,255,255,${(.55*night).toFixed(2)})`;for(let r=0;r<Math.floor(hh/(22*k))-1;r++)for(let q=0;q<2;q++)if((i*7+r*3+q)%4)c.fillRect(x+8*k+q*24*k,top-hh+12*k+r*22*k,10*k,10*k)}})},
 post(c,x,yTop,yBot,k,moving,gy){
  const w=FlappySim.C.POST_W*k,x0=x-w/2,cap=34*k,capW=w+26*k;
  const rope=(ya,yb)=>{if(yb<=ya)return;c.fillStyle='#EAD7B7';c.fillRect(x0,ya,w,yb-ya);c.save();c.beginPath();c.rect(x0,ya,w,yb-ya);c.clip();c.strokeStyle='#CBB08A';c.lineWidth=4*k;const st=14*k;for(let y=ya-w;y<yb+w;y+=st){c.beginPath();c.moveTo(x0,y);c.lineTo(x0+w,y+w*.35);c.stroke()}c.fillStyle='rgba(255,255,255,.35)';c.fillRect(x0+w*.12,ya,w*.14,yb-ya);c.fillStyle='rgba(0,0,0,.1)';c.fillRect(x0+w*.8,ya,w*.2,yb-ya);c.restore();c.strokeStyle='#B5976C';c.lineWidth=3*k;c.strokeRect(x0,ya,w,yb-ya)};
  const pad=(y)=>{c.fillStyle=RED;c.beginPath();c.roundRect?c.roundRect(x-capW/2,y,capW,cap,12*k):c.rect(x-capW/2,y,capW,cap);c.fill();c.strokeStyle='#fff';c.lineWidth=2.5*k;c.setLineDash([7*k,6*k]);c.beginPath();c.roundRect?c.roundRect(x-capW/2+6*k,y+6*k,capW-12*k,cap-12*k,8*k):c.rect(x-capW/2+6*k,y+6*k,capW-12*k,cap-12*k);c.stroke();c.setLineDash([])};
  rope(-60,yTop-cap);pad(yTop-cap);
  // a toy mouse hangs from each top cushion
  const sw=Math.sin(now()/300+x*.01)*.3;c.save();c.translate(x+capW*.3,yTop);c.rotate(sw);c.strokeStyle='#888';c.lineWidth=2*k;c.beginPath();c.moveTo(0,0);c.lineTo(0,20*k);c.stroke();c.fillStyle='#9a9aa4';c.beginPath();c.ellipse(0,27*k,8*k,6*k,0,0,7);c.fill();c.fillStyle=RED;c.beginPath();c.arc(-5*k,22*k,3*k,0,7);c.fill();c.restore();
  rope(yBot+cap,gy);pad(yBot);
  if(moving){c.fillStyle='#fff';c.strokeStyle='#fff';c.lineWidth=3*k;[yTop-cap/2,yBot+cap/2].forEach(yy=>{c.beginPath();c.moveTo(x-8*k,yy-4*k);c.lineTo(x,yy-11*k);c.lineTo(x+8*k,yy-4*k);c.moveTo(x-8*k,yy+4*k);c.lineTo(x,yy+11*k);c.lineTo(x+8*k,yy+4*k);c.stroke()})}
 },
 icon(c,k_,x,y,s,T){c.save();c.translate(x,y);
  if(k_==='fish'){c.rotate(Math.sin(T/250)*.15);c.fillStyle='#fff';c.strokeStyle=RED;c.lineWidth=3*s;c.beginPath();c.ellipse(0,0,24*s,13*s,0,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(20*s,0);c.lineTo(36*s,-12*s);c.lineTo(36*s,12*s);c.closePath();c.fill();c.stroke();c.fillStyle='#222';c.beginPath();c.arc(-11*s,-3*s,3*s,0,7);c.fill();c.strokeStyle=RED;c.beginPath();c.arc(2*s,0,8*s,-1,1);c.stroke()}
  else if(k_==='shield'){c.fillStyle='rgba(255,255,255,.75)';c.strokeStyle=RED;c.lineWidth=4*s;c.beginPath();c.arc(0,0,28*s,0,7);c.fill();c.stroke();c.fillStyle=RED;c.beginPath();c.arc(0,2*s,13*s,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=2*s;c.beginPath();c.arc(0,2*s,8*s,0,4);c.stroke();c.beginPath();c.moveTo(-10*s,-4*s);c.quadraticCurveTo(0,-14*s,10*s,6*s);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(-10*s,-12*s,5*s,0,7);c.fill()}
  else if(k_==='slow'){c.fillStyle='#fff';c.strokeStyle='#222';c.lineWidth=3*s;c.beginPath();c.roundRect?c.roundRect(-14*s,-16*s,28*s,40*s,8*s):c.rect(-14*s,-16*s,28*s,40*s);c.fill();c.stroke();c.fillStyle=RED;c.fillRect(-10*s,-28*s,20*s,12*s);c.fillRect(-14*s,4*s,28*s,8*s);c.strokeStyle='#222';c.strokeRect(-10*s,-28*s,20*s,12*s)}
  else if(k_==='crow'){const fl=Math.sin(T/70);c.fillStyle='#2a2a30';c.beginPath();c.ellipse(0,0,26*s,15*s,0,0,7);c.fill();c.beginPath();c.arc(-24*s,-6*s,11*s,0,7);c.fill();c.fillStyle='#555';c.beginPath();c.moveTo(-34*s,-8*s);c.lineTo(-48*s,-3*s);c.lineTo(-34*s,-1*s);c.closePath();c.fill();
   c.fillStyle='#fff';c.beginPath();c.arc(-27*s,-9*s,3.5*s,0,7);c.fill();c.fillStyle=RED;c.beginPath();c.arc(-27*s,-9*s,1.8*s,0,7);c.fill();
   c.fillStyle='#3a3a42';c.beginPath();c.moveTo(-4*s,-6*s);c.lineTo(18*s,-6*s-fl*28*s);c.lineTo(26*s,-2*s);c.closePath();c.fill();c.beginPath();c.moveTo(24*s,0);c.lineTo(40*s,-8*s);c.lineTo(40*s,8*s);c.closePath();c.fill()}
  c.restore()},
 item(c,it,x,y,k,T){
  if(it.k==='fish'){this.icon(c,'fish',x,y+Math.sin(T/300+it.x)*6*k,k,T)}
  else if(it.k==='crow'){this.icon(c,'crow',x,y+Math.sin(T/200)*5*k,k*1.05,T)}
  else{const pulse=1+Math.sin(T/180)*.08;c.save();c.globalAlpha=.25;c.fillStyle='#fff';c.beginPath();c.arc(x,y,44*k*pulse,0,7);c.fill();c.restore();this.icon(c,it.k,x,y,k*1.1*pulse,T)}
 },
 flyer(c,x,y,k,ang,T){
  const h=90*k,fl=Math.max(0,1-(T-this.lastFlap)/240),up=this.st==='dead'?.1:(this.st==='play'?(.15+fl*.9):.45+Math.sin(T/110)*.35);
  const sq=this.st==='play'?1+fl*.12:1;
  c.save();c.translate(x,y);c.rotate(ang);c.scale(1/sq,sq);
  const s=this.sim;
  if(s&&s.shield){c.globalAlpha=.35+.15*Math.sin(T/150);c.fillStyle='#fff';c.strokeStyle=RED;c.lineWidth=4*k;c.beginPath();c.arc(0,-4*k,74*k,0,7);c.fill();c.stroke();c.globalAlpha=1}
  if(s&&s.inv>0&&Math.floor(T/80)%2)c.globalAlpha=.4;
  // two small angel wings behind the flyer, flapping up on every tap
  const wing=d=>{c.save();c.translate(d*22*k,-14*k);c.rotate(-d*up);c.fillStyle='#fff';c.strokeStyle=RED;c.lineWidth=3*k;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(d*20*k,-34*k,d*58*k,-30*k,d*62*k,-12*k);c.bezierCurveTo(d*50*k,-6*k,d*46*k,4*k,d*34*k,6*k);c.bezierCurveTo(d*24*k,12*k,d*10*k,10*k,0,0);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(d*16*k,-6*k);c.lineTo(d*44*k,-14*k);c.moveTo(d*14*k,2*k);c.lineTo(d*36*k,-2*k);c.stroke();c.restore()};
  wing(-1);wing(1);
  const im=this.cat;
  // A visible, centred hit-zone badge also works when image loading or WebGL is unavailable.
  c.fillStyle='#fff';c.strokeStyle='#823B25';c.lineWidth=3*k;c.beginPath();c.arc(0,0,34*k,0,Math.PI*2);c.fill();c.stroke();
  if(im&&im.complete&&im.naturalWidth){try{const b=fbBox(im),w=Math.min(h,h*b[2]/b[3]),hh=w*b[3]/b[2];c.drawImage(im,b[0],b[1],b[2],b[3],-w/2,-hh/2,w,hh)}catch(e){this.fallbackFace(c,k)}}else this.fallbackFace(c,k);
  c.restore();
 },
 fallbackFace(c,k){c.fillStyle='#DAA06F';c.beginPath();c.moveTo(-25*k,-8*k);c.lineTo(-27*k,-28*k);c.lineTo(-9*k,-20*k);c.lineTo(9*k,-20*k);c.lineTo(27*k,-28*k);c.lineTo(25*k,-8*k);c.ellipse(0,2*k,28*k,25*k,0,0,Math.PI*2);c.fill();c.fillStyle='#27242C';for(const x of [-10,10]){c.beginPath();c.arc(x*k,-4*k,4.5*k,0,7);c.fill()}c.beginPath();c.ellipse(0,7*k,6*k,4*k,0,0,7);c.fill()},
 async end(){
  if(!this.alive)return;const epoch=this.epoch,practice=this.practice,s=this.sim,sc=s.score,f=S.fun,key=practice?'practiceBest':'bestFlap',best=+f.c[key]||0,nb=sc>best;if(nb)f.c[key]=sc;
  const want=practice?0:Math.min(8,Math.floor(sc/4)),st=practice?0:dayStars('mg',want,30),xp=practice?0:Math.min(60,sc*2);if(xp)addXP(xp);save();pushSoon();
  if(sc>0){SND.win&&SND.win();vib([30,40,30])}else SND.lose&&SND.lose();
  const cap=want>st,ranked=!!(!practice&&this.run&&SITE),runId=ranked?this.run.id:null,md=fbMedal(sc),nx=FB_MEDALS.slice().reverse().find(m=>sc<m[0]);
  const medal=md?`<div class="fb-medal" style="--mc:${md.c}"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 2h10l5 18H25zM44 2H34l-5 18h10z" fill="${md.c}"/><circle cx="32" cy="40" r="20" fill="${md.c}"/><circle cx="32" cy="40" r="14.5" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M32 29.5l3.2 6.5 7.1 1-5.1 5 1.2 7.1L32 45.7l-6.4 3.4 1.2-7.1-5.1-5 7.1-1z" fill="#fff"/></svg><b>${md.n} medal</b></div>`:'';
  const why={post:'Bumped a post',ground:'Landed on the roof',crow:'A crow got in the way'}[s.deadBy]||'';
  const card=(boardHtml,note)=>`<div class="stamp">${nb&&best?'New best!':sc>=25?'Amazing!':sc>=10?'Great flying!':sc?'Nice!':'Oops!'}</div>${medal}<h2>Score ${sc}</h2>${dareLine(sc)}<p class="best">${practice?'Practice best':'Best'} ${Math.max(sc,best)}${why?' · '+why:''}</p>
   <div class="fb-stats"><span><b>${s.pass}</b>posts</span><span><b>${s.fish}</b>fish</span><span><b>${s.perfect}</b>perfect</span></div>
   ${nx?`<p class="best">${nx[0]-sc} more for the ${nx[1]} medal</p>`:''}
   <div class="rw">${st?`<span class="chip">${STAR_SVG}+${st} Kindness Stars</span>`:''}${xp?`<span>+${xp} XP</span>`:''}</div>${cap?'<p class="best">You have collected today\'s mini-game stars. Quests still pay stars.</p>':''}<div class="fb-board end">${note?`<p class="fb-note">${note}</p>`:''}${boardHtml}</div><div class="bt"><button class="btn red" id="eAgain">Play again</button><button class="btn ghost" id="eModes">Modes &amp; leaderboard</button>${sc&&!practice?`<button class="btn wa" data-share="flap" data-sc="${sc}">Challenge a friend</button>`:''}<button class="btn ghost" id="eMap">Back to ${esc(pet.name)}</button></div>`;
  const wire=()=>{const a=$('#eAgain');if(!a)return;a.onclick=()=>{$('#gend').hidden=true;this.restart()};$('#eModes').onclick=()=>{$('#gend').hidden=true;this.kill();this.start()};$('#eMap').onclick=()=>{closeGame();setTimeout(()=>{if(!asleep()){hearts(4);expr('happy',1200);voice(0,true)}},200)};a.focus({preventScroll:true})};
  $('#endc').innerHTML=card(ranked?'<p class="fb-note">Saving your score…</p>':FB.html(),practice?'Practice only — no rank, stars or XP.':ranked||!SITE?'':'This run was played offline, so it is not on the board.');$('#gend').hidden=false;wire();if(sc)burst(innerWidth/2,innerHeight*.35,{n:nb?46:26,k:['bar','dot','star'],sp:270,g:260,t:1500});
  if(!ranked&&SITE&&!practice){await FB.call('board');if(this.alive&&this.epoch===epoch&&!$('#gend').hidden){$('#endc').innerHTML=card(FB.html(),'This run was played offline, so it is not on the board.');wire()}}
  if(ranked){
   const j=await FB.call('finish',{run:runId,flaps:this.flaps,name:FB.name()});if(!this.alive||this.epoch!==epoch||$('#gend').hidden)return;
   const note=j&&j.ok?(j.score!==sc?'The board checked this run and saved '+j.score+'.':''):j&&j.error==='not_counted'?'This run could not be checked, so it is not on the board.':j&&j.error==='run_used'?'This run was already saved.':(!j||!j.board)?'Could not reach the score board just now.':'';
   if(!(j&&j.board)&&SITE)await FB.call('board');if(!this.alive||this.epoch!==epoch||$('#gend').hidden)return;
   $('#endc').innerHTML=card(FB.html(),note);wire()}
  checkAchSoon();
 },
 restart(){const practice=this.practice;this.kill();this.start();this.begin(practice)},
 stop(){this.epoch=(this.epoch||0)+1;this.kill()}
});

/* ================= Cover, world colours, sharing (Dec 23 redesign) ================= */
/* world colour per pet: room wall, cover and share picture all use it. Keep in step with [data-w] in the CSS. */
const WORLD={sheru:['#5CC3F2','#0F5C93'],billu:['#62D6B4','#0B6652'],laddoo:['#FF9CC3','#A8265D'],veer:['#B0A2FA','#4A38B3'],kiki:['#55D3DE','#0A6673'],barf:['#8FB6FF','#2549AB'],chiku:['#E8A0EA','#83278A'],raja:['#86D981','#1E6B2B'],bruno:['#FF9F92','#A02E22'],bagheera:['#C39BF5','#5C2AA0'],simha:['#73C6FF','#1D4FA8']};
const faceURL=b=>window.PET3D_PIC&&PET3D_PIC[b.id]?PET3D_PIC[b.id].replace('.webp','_f.webp'):petURL(b);
const GAME_URL='https://petixa.in/game';
const PAINTS=['#5CC3F2','#62D6B4','#86D981','#FF9CC3','#FF9F92','#E8A0EA','#B0A2FA','#F4F1EC'];
const wallOf=id=>{const w=S.fun&&S.fun.wall&&S.fun.wall[id];return PAINTS.includes(w)?w:WORLD[id][0]};
function paintWorld(){document.documentElement.dataset.w=pet.id;ROOM&&ROOM.tint&&ROOM.tint(wallOf(pet.id))}
/* neighbourhood roofs with water tanks and dish aerials, used by the cover and the share picture */
const ROOFS=(()=>{let x=0,d='M0 260';const hs=[92,150,116,190,128,82,164,106,205,138,96,172,120,150];hs.forEach((h,i)=>{const w=i===13?1200-x:70+(i*37)%38,y=260-h;d+=`V${y}`;
  if(i%3===1)d+=`h${w*.25}v-8h4v-26h30v26h4v8`;else if(i%3===2)d+=`h${w*.5}v-34h4v34`;else d+=`h8v-9h${w*.35}v9`;x+=w;d+=`H${Math.round(x)}`});return d+'V260Z'})();
/* a friend's challenge link: /game?beat=42&by=Asha&pet=billu. Everything in it is checked before it is shown. */
const DARE=(()=>{const q=new URLSearchParams(location.search),n=Math.floor(+q.get('beat')||0),by=(q.get('by')||'').trim(),p=q.get('pet');
 return{n:n>0&&n<5000?n:0,by:/^[A-Za-z0-9][A-Za-z0-9 ._-]{1,15}$/.test(by)?by:'Your friend',pet:Object.hasOwn(BR,p||'')?p:null}})();
/* no old drawing while the 3D pet loads; it comes back only if 3D cannot run */
if(window.PET3D_PIC){const c=document.documentElement.classList;c.add('p3wait');setTimeout(()=>{if(!window.PET3D||PET3D.cur&&!PET3D.cur.ok)c.remove('p3wait')},15000)}
/* touch zones that follow the real animal: invisible shapes placed on its head, ears, nose, back, paws and tail */
let hzN=0;function hzSync(force){const E=window.PET3D&&PET3D.cur;if(!E||!E.ready||!P||!P.box)return;if(!force&&hzN++%4)return;const q=E.points();if(!q)return;RP=q;let s=$('.hz',P.box);
 if(!s){s=document.createElementNS(NS,'svg');s.setAttribute('class','hz');s.setAttribute('viewBox','0 0 400 430');s.setAttribute('preserveAspectRatio','xMidYMax meet');s.setAttribute('aria-hidden','true');s.innerHTML='<path class="tl" data-z="tail" fill="none" stroke-width="34" stroke-linecap="round"/><path class="bd" data-z="belly" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse class="armL" data-z="paw"/><ellipse class="armR" data-z="paw"/><ellipse class="hd" data-z="head"/><ellipse class="earL" data-z="ear"/><ellipse class="earR" data-z="ear"/><circle class="chL" data-z="cheek"/><circle class="chR" data-z="cheek"/><circle class="ns" data-z="nose"/>';P.box.append(s)}
 const at=(c,o)=>{const e=$(c,s);for(const k in o)e.setAttribute(k,o[k])},H=E.rig.H,u=H/315,F=a=>a[0].toFixed(1)+' '+a[1].toFixed(1);
 at('.hd',{cx:q.head[0],cy:q.head[1]+6*u,rx:46*u,ry:52*u});for(const k of['L','R']){at('.ear'+k,{cx:q['ear'+k][0],cy:q['ear'+k][1],rx:17*u,ry:20*u});at('.ch'+k,{cx:q['ch'+k][0],cy:q['ch'+k][1],r:14*u});at('.arm'+k,{cx:q['paw'+k][0],cy:q['paw'+k][1]-22*u,rx:20*u,ry:42*u})}
 at('.ns',{cx:q.nose[0],cy:q.nose[1],r:12*u});at('.bd',{d:`M${F(q.head)}L${F(q.chest)}L${F(q.belly)}L${F(q.hips)}`,'stroke-width':84*u});at('.tl',{d:`M${F(q.hips)}L${F(q.tail)}L${F(q.tail2)}`});
 P.anc={hd:q.head,chL:q.chL,chR:q.chR,earL:q.earL,earR:q.earR,ns:q.nose,bl:q.belly,pL:q.pawL,pR:q.pawR,tl:q.tail}}

/* ---------- touch feedback: little bits that burst from whatever was touched ---------- */
const CALM=matchMedia('(prefers-reduced-motion:reduce)');
const BIT={dot:c=>`<svg width="14" height="14" viewBox="0 0 14 14"><circle cx="7" cy="7" r="7" fill="${c}"/></svg>`,bar:c=>`<svg width="8" height="16" viewBox="0 0 8 16"><rect width="8" height="16" rx="3" fill="${c}"/></svg>`,paw:c=>PAWI.replace(/F/g,c).replace('<svg','<svg width="24" height="24"'),star:c=>`<svg width="24" height="24" viewBox="0 0 24 24"><path fill="${c}" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>`,leaf:c=>`<svg width="18" height="12" viewBox="0 0 18 12"><path d="M0 6C5-2 13-2 18 6 13 14 5 14 0 6z" fill="${c}"/></svg>`,drop:c=>`<svg width="9" height="14" viewBox="0 0 9 14"><path d="M4.5 0S9 6 9 9.5a4.5 4.5 0 0 1-9 0C0 6 4.5 0 4.5 0z" fill="${c}"/></svg>`};
const PARTY=['#E52521','#1487D4','#12904A','#7447DB','#DB2F78','#FFFFFF'];
function burst(x,y,o={}){if(CALM.matches)return;const n=o.n||10,k=o.k||'dot',cs=o.c||PARTY,sp=o.sp||110;
 for(let i=0;i<n;i++){const d=document.createElement('div');d.className='bit';d.innerHTML=BIT[Array.isArray(k)?k[i%k.length]:k](cs[i%cs.length]);document.body.append(d);
  const a=o.up?-Math.PI/2+rnd(-.9,.9):i/n*6.283+rnd(-.3,.3),v=sp*rnd(.55,1.2),dx=Math.cos(a)*v,dy=Math.sin(a)*v,s=o.s||rnd(.7,1.2),g=o.g==null?90:o.g,r=rnd(-260,260);
  d.animate([{transform:`translate(${x}px,${y}px) translate(-50%,-50%) scale(${s*.4})`,opacity:1},{transform:`translate(${x+dx}px,${y+dy}px) translate(-50%,-50%) rotate(${r*.6}deg) scale(${s})`,opacity:1,offset:.45},{transform:`translate(${x+dx*1.25}px,${y+dy+g}px) translate(-50%,-50%) rotate(${r}deg) scale(${s*.7})`,opacity:0}],{duration:o.t||rnd(650,1000),easing:'cubic-bezier(.15,.7,.4,1)'}).onfinish=()=>d.remove()}}
const mid=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
/* every main button answers in its own colour */
document.addEventListener('pointerdown',e=>{const b=e.target.closest('nav.acts button,.rb,.cv-go,.fzc em,.fzc,.qn.av,.cv-row button');if(!b||b.disabled)return;const c=getComputedStyle(b).getPropertyValue(b.matches('.cv-go')?'--red':b.matches('.cv-row button')?'--w':'--c').trim()||RED;burst(e.clientX,e.clientY,{n:7,k:'paw',c:[c,'#fff'],sp:70,g:30,s:.8})},{passive:true});
/* stars fly to the counter whenever some are won */
function flyStars(n){if(CALM.matches||!$('#cover').hidden)return;const[tx,ty]=mid($('#stars'));if(!tx)return;const x0=innerWidth/2,y0=innerHeight*.52;
 for(let i=0;i<Math.min(n,8);i++){const d=document.createElement('div');d.className='bit';d.innerHTML=BIT.star(RED);document.body.append(d);const sx=x0+rnd(-70,70),sy=y0+rnd(-50,50);
  d.animate([{transform:`translate(${x0}px,${y0}px) translate(-50%,-50%) scale(.2)`},{transform:`translate(${sx}px,${sy}px) translate(-50%,-50%) scale(1.5) rotate(40deg)`,offset:.35},{transform:`translate(${tx}px,${ty}px) translate(-50%,-50%) scale(.7) rotate(300deg)`}],{duration:850,delay:i*70,easing:'cubic-bezier(.5,0,.4,1)',fill:'backwards'}).onfinish=()=>{d.remove();const s=$('#stars');s.classList.remove('bump');void s.offsetWidth;s.classList.add('bump')}}}

/* ---------- the cover: a neighbourhood you can touch, with the real pet in it ---------- */
const HOUSES=['#FF9CC3','#62D6B4','#B0A2FA','#7CCBFF','#FF9F92','#E8A0EA','#86D981'];
const CV={id:'sheru',was:null,touched:false,night:false,mt:0,
 set(id,dir){const b=BR[id],cv=$('#cover');this.id=id;cv.dataset.w=id;const im=$('#cvImg');im.src=petURL(b);im.classList.remove('in','hop');cv.classList.remove('live');
  if(dir){im.style.setProperty('--dx',dir*90+'px');void im.offsetWidth;im.classList.add('in')}
  $('#cvN').textContent=b.name;$('#cvB').textContent=b.trait;$('#cvTap').setAttribute('aria-label','Say hello to '+b.name);
  this.label();
  $$('#cvRow button').forEach(x=>{const on=x.dataset.c===id;x.setAttribute('aria-pressed',on);if(on){const r=$('#cvRow');r.scrollTo({left:x.offsetLeft-r.offsetLeft-r.clientWidth/2+24,behavior:dir?'smooth':'auto'})}});
  clearTimeout(this.mt);this.mt=setTimeout(()=>{if(cv.hidden)return;if(pet.id!==id){S.active=id;mountPet()}this.live()},dir?420:0)},
 label(){const b=BR[this.id],out=signedOut(),back=S.starter&&this.was===this.id,g=$('#cvGo');
  g.textContent=out?(DARE.n?'Sign in to beat '+DARE.n:'Sign in to play'):DARE.n?'Beat '+DARE.n+' in Flappy Billu':(back?'Continue with ':'Play with ')+b.name;
  $('#cvAlt').textContent=DARE.n?'Play with '+b.name:'Flappy Billu';
  $('#cvFree').textContent=out?'Free to play with a Petixa account.':'Free to play, with no download.'},
 /* playing needs an account: true if this visitor may start, otherwise they go to sign in and come back to the same choice */
 async allow(flappy,quest){
  if(!SITE||ACCT.member)return true;if(this.wait)return false;
  this.wait=true;try{if(!ACCT.ready||ACCT.failed)ACCT.ready=acctInit();await ACCT.ready}finally{this.wait=false}
  if(ACCT.member)return true;
  if(ACCT.failed){toast('We could not check your account. Check your connection and try again.',3200);return false}
  const q=new URLSearchParams(location.search);q.set('pet',this.id);if(flappy)q.set('mode','flappy');else if(quest)q.set('mode','quests');else q.delete('mode');
  signInFor('/game?'+q);return false},
 /* swap the picture for the live 3D pet once it is built */
 live(){const cv=$('#cover'),E=window.PET3D&&PET3D.cur;if(cv.hidden||pet.id!==this.id)return;if(E&&E.ready&&E.id===this.id&&document.documentElement.classList.contains('p3on')){cv.classList.add('live');lastTouch=now()}else{clearTimeout(this.lt);this.lt=setTimeout(()=>this.live(),120)}},
 step(d){this.touched=true;const o=BREEDS_DATA.map(b=>b.id);this.set(o[(o.indexOf(this.id)+d+o.length)%o.length],d);ac();sfx('whoosh',{v:.2})||sfx('pop',{v:.25});vib(6)},
 as(id,f){const p=pet;pet=BR[id];try{f()}catch(e){}pet=p},
 hello(){ac();if($('#cover').classList.contains('live')){voice(0);A.jump={t0:now(),dur:760,h:46};A.wagUntil=now()+1500;hearts(5);expr('laugh',1200)}else{const im=$('#cvImg');this.as(this.id,()=>voice(0));im.classList.remove('in','hop');void im.offsetWidth;im.classList.add('hop')}vib(12)},
 fill(){const st=$('#cvStars');st.hidden=!S.stars;st.innerHTML=STAR_SVG+'<span>'+S.stars+'</span>';if(!this.touched)this.was=S.active;this.set(this.touched?this.id:DARE.pet||S.active||'sheru')},
 open(){if(!S.active)S.active='sheru';
  $('#cvRow').innerHTML=BREEDS_DATA.map(b=>`<button type="button" data-c="${b.id}" data-w="${b.id}" aria-label="${b.name}, ${esc(b.breed)}"><img src="${faceURL(b)}" alt=""></button>`).join('');
  if(DARE.n){$('#cover').classList.add('dare');const d=$('#cvDare');d.hidden=false;d.textContent=DARE.by+' scored '+DARE.n+'. Can you beat that?'}
  $('#cover').hidden=false;$('#cvBox').append(stage);this.fill();this.scene();syncPlayFocus()},
 close(){clearTimeout(this.mt);clearTimeout(this.lt);const c=$('#cover');c.hidden=true;c.classList.remove('live');$('#app').insertBefore(stage,$('.dock')||$('nav.acts'));syncPlayFocus()},
 async go(flappy,quest=false){ac();if(!await this.allow(flappy,quest)||$('#cover').hidden)return;const id=this.id,fresh=!S.starter;
  if(fresh){S.starter=BR[id].kind==='dog'?'sheru':'billu';if(!S.unl.includes(S.starter))S.unl.push(S.starter)}
  S.active=id;save();this.close();if(pet.id!==id)mountPet();
  if(ROOM&&this.night)ROOM.setTime(whenDate('n'));lastTouch=now();{const E=window.PET3D&&PET3D.cur;if(E){E.hello=performance.now()+1900;if(E.ready&&!CALM.matches)E.enterAt=performance.now()}}
  if(flappy){try{localStorage.setItem('petixa.flappy.pet',id)}catch(e){}startMini('Flappy Billu',MG_FLAP);return}
  if(quest){openMap();return}
  burst(innerWidth/2,innerHeight*.55,{n:26,k:['bar','dot','paw'],sp:230,g:200,t:1200});
  if(asleep())return;
  setTimeout(()=>{voice(0);A.wagUntil=now()+2200;A.jump={t0:now(),dur:760,h:50};hearts(5);say(fresh?'Hi! I am '+pet.name+'. Let\'s go!':'You are back! I missed you.',2200)},250);maybeGuide()},
 /* draw the street to fit this screen: far roofs in the pet's colour, near houses in the street's own colours */
 scene(){const cv=$('#cover'),W=cv.clientWidth,wide=W>=860,H=cv.clientHeight-(wide?92:$('.cv-foot').offsetHeight)+2,sv=$('#cvScene'),R=seeded(7);if(H<80)return;
  sv.setAttribute('viewBox',`0 0 ${W} ${cv.clientHeight}`);const k=wide?1.25:1;let h='';
  for(let i=0;i<34;i++)h+=`<circle class="st" cx="${(R()*W).toFixed(0)}" cy="${(R()*H*.7).toFixed(0)}" r="${(1+R()*1.6).toFixed(1)}"/>`;
  h+=`<path class="far" transform="translate(-20 ${H-260*1.35*k}) scale(${Math.max(1,(W+40)/1200)} ${1.35*k})" d="${ROOFS}"/>`;
  let air='';[[.16,1,70,-20],[.34,.7,95,-60],[.08,.8,120,-90]].forEach(([y,z,t,dl])=>air+=`<div class="dr" style="top:${H*y}px;--t:${t}s;animation-delay:${dl}s"><svg class="g cl" data-k="cloud" width="${150*z*k}" height="${66*z*k}" viewBox="0 -10 128 72"><path d="M26 60a24 24 0 0 1 2-48 32 32 0 0 1 60-4 26 26 0 0 1 34 28 14 14 0 0 1-2 24z"/></svg></div>`);
  [[.13,.36,'#E52521','#fff'],[.87,.3,'#7447DB','#fff']].forEach(([x,y,c,c2],i)=>{const X=W*(wide&&!i?.47:x)-28,Y=H*y-35;air+=`<div class="kt" style="left:${X}px;top:${Y}px;animation-delay:${-i*2}s"><svg class="g" data-k="kite" width="56" height="70" viewBox="-28 -35 56 70"><path d="M0 30Q${i?-26:26} 90 ${i?14:-14} 150" stroke="#fff" stroke-width="1.5" fill="none" opacity=".7" pointer-events="none"/><path d="M0-30L23 0 0 30-23 0z" fill="${c}"/><path d="M0-30V30M-23 0H23" stroke="${c2}" stroke-width="2.5"/><path d="M-7 36L0 30l7 6-7 5z" fill="${c}"/></svg></div>`});$('#cvAir').innerHTML=air;
  let x=-14,i=0;while(x<W+10){const w=(58+R()*30)*k,hh=Math.min(H*.42,(78+R()*96)*k),y=H-hh,c=HOUSES[(i*3+2)%HOUSES.length],cols=w>72*k?3:2,gw=(w-16*k)/cols;let q='';
   for(let r=0;y+(20+r*27)*k<H-12;r++)for(let j=0;j<cols;j++)q+=`<rect class="win" x="${(x+10*k+j*gw).toFixed(1)}" y="${(y+(16+r*27)*k).toFixed(1)}" width="${(gw-6*k).toFixed(1)}" height="${15*k}" rx="3"/>`;
   const top=i%3===1?`<rect x="${x+w*.56}" y="${y-22*k}" width="${20*k}" height="${18*k}" rx="4" fill="#26263A"/>`:i%3===2?`<path d="M${x+w*.3} ${y}v${-24*k}m-9 0h18m-14 7h10" stroke="#26263A" stroke-width="3" fill="none" stroke-linecap="round"/>`:'';
   h+=`<g class="hs" data-x="${x+w/2}" data-y="${y}" data-k="house"><g class="pk"></g><g class="bw">${top}<rect x="${x}" y="${y}" width="${w+.5}" height="${hh+4}" fill="${c}"/><rect x="${x-3}" y="${y-3}" width="${w+6}" height="${8*k}" rx="3" fill="#fff"/>${q}</g></g>`;x+=w;i++}
  for(const[tx,s]of[[.04,1],[.97,1.15],[.3,.7],[.72,.75]])h+=`<g class="g" data-k="tree" transform-origin="50% 100%"><rect x="${W*tx-4}" y="${H-46*s*k}" width="8" height="${48*s*k}" fill="#6B4430"/><circle cx="${W*tx}" cy="${H-62*s*k}" r="${27*s*k}" fill="#1FA35B"/><circle cx="${W*tx-15*s*k}" cy="${H-46*s*k}" r="${18*s*k}" fill="#1FA35B"/><circle cx="${W*tx+15*s*k}" cy="${H-48*s*k}" r="${19*s*k}" fill="#178449"/></g>`;
  sv.innerHTML=h},
 touch(e){const g=e.target.closest('[data-k]'),x=e.clientX,y=e.clientY;ac();
  if(!g){burst(x,y,{n:1,k:'paw',c:['#fff'],sp:1,g:-10,s:1.5,t:900});sfx('pop',{v:.2});return}
  const an=(el,f,d)=>CALM.matches||el.animate(f,{duration:d,easing:'cubic-bezier(.3,1.5,.5,1)'}),k=g.dataset.k;vib(10);
  if(k==='cloud'){an(g,[{transform:'none'},{transform:'scale(1.15,.75)'},{transform:'none'}],420);burst(x,y+18,{n:12,k:'drop',c:['#1487D4','#fff'],sp:46,g:170,t:900});sfx('splash',{v:.25})||tone(720,.12,{v:.1})}
  else if(k==='kite'){an(g,[{transform:'none'},{transform:'rotate(200deg) scale(1.3)'},{transform:'rotate(360deg)'}],900);burst(x,y,{n:12,k:['bar','dot'],sp:90});sfx('whoosh',{v:.35})||tone(500,.2,{v:.1})}
  else if(k==='tree'){an(g,[{transform:'none'},{transform:'rotate(7deg)'},{transform:'rotate(-6deg)'},{transform:'rotate(3deg)'},{transform:'none'}],650);burst(x,y,{n:11,k:'leaf',c:['#1FA35B','#86D981','#178449'],sp:70,g:130});noise(.18,{f:3200,v:.06})}
  else this.peek(g)},
 /* tap a house: lights change and somebody from the squad pops up on the roof */
 peek(g){g.classList.toggle('lit');const b=$('.bw',g),pk=$('.pk',g);CALM.matches||b.animate([{transform:'none'},{transform:'scale(1.04,.9)'},{transform:'scale(.97,1.06)'},{transform:'none'}],{duration:420});sfx('boing',{v:.22})||tone(300,.1,{v:.1});
  if(pk.childNodes.length)return;const o=BREEDS_DATA.filter(z=>z.id!==this.id&&z.id!==this.lastPeek),who=pick(o),s=92,X=+g.dataset.x,Y=+g.dataset.y;this.lastPeek=who.id;
  pk.innerHTML=`<image href="${faceURL(who)}" x="${X-s/2}" y="${Y-s*.72}" width="${s}" height="${s*1.075}"/>`;const im=pk.firstChild;
  const a=im.animate([{transform:`translateY(${s*.62}px)`},{transform:'translateY(-5px)',offset:.14},{transform:'none',offset:.2},{transform:'none',offset:.82},{transform:`translateY(${s*.62}px)`}],{duration:1900,easing:'ease-out'});a.onfinish=()=>pk.innerHTML='';
  setTimeout(()=>this.as(who.id,()=>voice(0,true)),160)},
 dark(){this.night=!this.night;$('#cover').classList.toggle('night',this.night);const b=$('#cvSun');b.setAttribute('aria-pressed',this.night);b.setAttribute('aria-label',this.night?'Switch to day':'Switch to night');ac();[523,659,784].forEach((f,i)=>tone(this.night?f*1.5/(1+i*.25):f,.22,{at:i*.09,v:.12}));
  $$('#cvScene .hs').forEach((g,i)=>setTimeout(()=>g.classList.toggle('lit',this.night&&i%4!==2),i*55))}
};
$('#cvPrev').onclick=()=>CV.step(-1);$('#cvNext').onclick=()=>CV.step(1);$('#cvSun').onclick=()=>CV.dark();$('#cvTap').onclick=()=>CV.hello();
$('#cvGo').onclick=()=>CV.go(!!DARE.n);$('#cvAlt').onclick=()=>CV.go(!DARE.n);$('#cvQuests').onclick=()=>CV.go(false,true);
$('#cvRow').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const o=BREEDS_DATA.map(x=>x.id),d=o.indexOf(b.dataset.c)-o.indexOf(CV.id);if(!d)return CV.hello();CV.touched=true;CV.set(b.dataset.c,Math.sign(d));ac();sfx('pop',{v:.25})};
/* the logo plays like a xylophone */
$$('#cvT i').forEach((l,i)=>l.addEventListener('pointerdown',()=>{ac();const f=[523,587,659,784,880,1047,1175,1319][i];tone(f,.35,{v:.2});tone(f*2,.18,{v:.07});vib(8);const[x,y]=mid(l),c=PARTY[i%5];
 CALM.matches||l.animate([{transform:'none',color:'#fff'},{transform:'translateY(-20px) rotate(-9deg) scale(1.12,1.18)',color:c,offset:.35},{transform:'translateY(4px) scale(1.08,.9)',color:c,offset:.7},{transform:'none',color:'#fff'}],{duration:560});burst(x,y-10,{n:6,k:['star','dot'],c:[c,'#fff'],sp:70,g:50,s:.8})}));
{let x0=null,y0=0,sw=0;const c=$('#cover');
 c.addEventListener('pointerdown',e=>{if(e.target.closest('.cv-foot,button,a,#petWrap [data-z],#cvT'))return;x0=e.clientX;y0=e.clientY});
 addEventListener('pointerup',e=>{if(x0==null)return;const d=e.clientX-x0,v=Math.abs(e.clientY-y0);x0=null;if(Math.abs(d)>40&&Math.abs(d)>v){sw=now();CV.step(d<0?1:-1)}});
 addEventListener('pointercancel',()=>x0=null);
 c.addEventListener('click',e=>{if(e.target.closest('.cv-foot,button,a,#cvT,.stage'))return;if(now()-sw>120)CV.touch(e)})}
addEventListener('keydown',e=>{if($('#cover').hidden)return;if(e.key==='ArrowRight')CV.step(1);else if(e.key==='ArrowLeft')CV.step(-1)});
{let t=0;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{if(!$('#cover').hidden)CV.scene()},120)})}
$('#homeBtn').onclick=()=>{$('#menuM').hidden=true;loopOff(true);CV.touched=false;CV.open()};

/* ---------- the room answers too: tap the clock, window, lamp, sofa, books, picture, ball... ---------- */
const THINGS={clock:'Clock',window:'Window',picture:'Paw picture',shelf:'Bookshelf',plant:'Little plant',sofa:'Sofa',lamp:'Tube light',ball:'Red ball'};
function paint(c){(S.fun.wall||(S.fun.wall={}))[pet.id]=c;save();pushSoon();paintWorld()}
function thing(k,x,y){ac();lastTouch=now();ROOM.kick(k);vib(14);const f=S.fun,free=!busy&&!BATH&&!BALL&&!asleep();
 if(k==='clock'){const d=ROOM.info();ROOM.setTime(whenDate(d&&d.day>.4?'n':'m'));WHEN_I=1;for(let i=0;i<4;i++)tone(i%2?900:1200,.04,{at:i*.13,v:.14});say(d&&d.day>.4?'Good night, sun!':'Good morning!',1300)}
 else if(k==='window'){WHEN_I=(WHEN_I+1)%WHEN.length;ROOM.setTime(whenDate(WHEN[WHEN_I]));sfx('whoosh',{v:.3})||noise(.4,{f:700,v:.1});const L=ROOM.info();say(L?L.season.name+' '+L.part.toLowerCase():'Fresh air!',1500)}
 else if(k==='lamp'){const c=PAINTS[(PAINTS.indexOf(wallOf(pet.id))+1)%PAINTS.length];paint(c);burst(x,y,{n:16,c:[c,'#fff'],sp:130,s:1.3});sfx('pop',{v:.4});say('New wall colour!',1200)}
 else if(k==='sofa'){boing();burst(x,y,{n:8,c:['#fff','#E52521'],sp:70});if(free){A.jump={t0:now(),dur:820,h:54};expr('laugh',1100)}say('Boing!',900)}
 else if(k==='shelf'){[392,494,587,698].forEach((q,i)=>tone(q,.1,{at:i*.07,v:.13}));burst(x,y,{n:9,k:'bar',sp:90,up:1});say('Story time!',1100)}
 else if(k==='picture'){burst(x,y,{n:12,k:'paw',c:['#E52521','#fff'],sp:110});if(free){A.paw={side:'R',t0:now(),dur:1100,ang:150};setTimeout(SND.clap,300)}say('That is my paw!',1200)}
 else if(k==='plant'){burst(x,y,{n:14,k:'leaf',c:['#1FA35B','#86D981'],sp:90,g:140});noise(.2,{f:3000,v:.07});if(free)setTimeout(()=>{A.shake={t0:now(),dur:700};say('Achoo!',900)},500)}
 else if(k==='ball'){if(free)play();else boing()}
 f.room=Array.isArray(f.room)?f.room.filter(z=>THINGS[z]):[];if(!f.room.includes(k)){f.room.push(k);const n=f.room.length,all=n===Object.keys(THINGS).length;addStars(all?10:1);if(all)setTimeout(()=>burst(innerWidth/2,innerHeight*.4,{n:40,k:['bar','star','paw'],sp:250,g:240,t:1500}),1300);$('.room-found').forEach(d=>d.remove());const d=document.createElement('div');d.className='room-found';d.textContent=THINGS[k]+' found! '+n+' of '+Object.keys(THINGS).length+' room surprises'+(all?'. +10 stars!':'');setTimeout(()=>{stage.append(d);setTimeout(()=>d.remove(),2200)},1300)}}
{let dn=null;
 stage.addEventListener('pointerdown',e=>{dn=null;if(!ROOM||!ROOM.hit||!inRoom()||BATH||BALL||talking||e.target.closest('#petWrap [data-z],button,.tray,#mic,.prog'))return;dn=[e.clientX,e.clientY]});
 stage.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>14)return;dn=null;const k=ROOM.hit(e.clientX,e.clientY);if(k)thing(k,e.clientX,e.clientY);else{burst(e.clientX,e.clientY,{n:1,k:'paw',c:['#fff'],sp:1,g:-8,s:1.4,t:800});sfx('pop',{v:.15})}})}
/* now and then something not yet found wiggles, so players notice it */
setInterval(()=>{if(!ROOM||!ROOM.spots||!S.fun||!inRoom()||anyModal()||document.hidden||asleep()||busy||BATH||BALL)return;const got=S.fun.room||[],o=ROOM.spots().filter(s=>!got.includes(s.k)&&s.on);if(!o.length)return;const s=pick(o);ROOM.kick(s.k,.55);burst(s.x,s.y,{n:4,k:'star',c:['#fff'],sp:34,g:-20,s:.7,t:1000})},6500);
/* wall colours in the Dress up sheet */
function swatches(){return `<p class="swl">Room colour</p><div class="sws" role="group" aria-label="Room colour">${PAINTS.map((c,i)=>`<button type="button" data-paint="${c}" style="--s:${c}" aria-label="Colour ${i+1}" aria-pressed="${wallOf(pet.id)===c}"></button>`).join('')}</div><p class="swl">Outfits</p>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-paint]');if(!b)return;ac();paint(b.dataset.paint);$$('[data-paint]').forEach(x=>x.setAttribute('aria-pressed',x===b));const[x,y]=mid(b);burst(x,y,{n:12,c:[b.dataset.paint,'#fff'],sp:90});sfx('pop',{v:.35})});

/* ---------- challenge in Flappy Billu ---------- */
{const ev=MG_FLAP.onEv,go=MG_FLAP.begin;
 MG_FLAP.begin=function(...args){this.dared=false;return go.apply(this,args)};
 MG_FLAP.onEv=function(e){ev.call(this,e);if(DARE.n&&!this.dared&&this.sim.score>DARE.n){this.dared=true;this.say('You beat '+DARE.by+'!',2.2,1);sfx('win',{v:.35});vib([30,40,30,40])}}}
const dareLine=sc=>!DARE.n?'':`<p class="fb-goal">${sc>DARE.n?'You beat '+esc(DARE.by)+'! Send it back.':sc===DARE.n?'You tied with '+esc(DARE.by)+'. One more try?':(DARE.n+1-sc)+' more to beat '+esc(DARE.by)}</p>`;

/* ---------- share picture and links ---------- */
const SH={url:'',text:'',blob:null,job:0};
const loadIm=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
async function sharePic(o){
 const b=o.pet,[w,d]=WORLD[b.id],c=document.createElement('canvas'),W=1080,H=1350;c.width=W;c.height=H;const x=c.getContext('2d');
 try{await document.fonts.load('800 100px "Baloo 2"')}catch(e){}
 const F='"Baloo 2",Nunito,system-ui,sans-serif',gy=1010;
 x.fillStyle=w;x.fillRect(0,0,W,H);
 x.save();x.globalAlpha=.2;x.fillStyle=d;x.translate(-60,gy-390);x.scale(1.5,1.5);x.fill(new Path2D(ROOFS));x.restore();
 x.fillStyle=d;x.fillRect(0,gy,W,H-gy);
 const big=(t,y,s)=>{x.textAlign='center';x.lineJoin='round';do{x.font=`800 ${s}px ${F}`;s-=6}while(x.measureText(t).width>W-130&&s>40);x.lineWidth=s*.17;x.strokeStyle=d;x.strokeText(t,W/2,y+s*.075);x.strokeText(t,W/2,y);x.fillStyle='#fff';x.fillText(t,W/2,y)};
 x.fillStyle=RED;x.beginPath();x.ellipse(W/2,gy,390,58,0,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=6;x.beginPath();x.ellipse(W/2,gy,362,46,0,0,7);x.stroke();
 let im=o.snap&&await loadIm(o.snap);if(!im)im=await loadIm(petURL(b));
 if(im){const bx=fbBox(im),h=o.sub?640:700,k=Math.min(h/bx[3],820/bx[2]);x.drawImage(im,bx[0],bx[1],bx[2],bx[3],W/2-bx[2]*k/2,gy+22-bx[3]*k,bx[2]*k,bx[3]*k)}
 big(o.title,o.sub?190:215,o.sub?190:170);
 if(o.sub){x.font=`800 62px ${F}`;x.fillStyle='#1c1c22';x.fillText(o.sub,W/2,290)}
 x.fillStyle='#fff';x.font=`800 74px ${F}`;x.fillText(o.foot,W/2,1160);
 x.fillStyle=RED;x.beginPath();x.roundRect?x.roundRect(170,1206,740,104,52):x.rect(170,1206,740,104);x.fill();
 x.fillStyle='#fff';x.font=`800 54px ${F}`;x.fillText('petixa.in/game',W/2,1277);
 return c}
async function openShare(k,sc){
 const job=++SH.job,fl=k==='flap',mini=fl||k==='pop'||k==='snack',who=fl&&MG_FLAP.who||pet,gname={flap:'Flappy Billu',pop:'Paw Pop',snack:'Snack Catch'}[k];
 const q=new URLSearchParams();if(fl){q.set('beat',sc);q.set('by',FB.name().slice(0,16).trim())}q.set('pet',who.id);SH.url=GAME_URL+'?'+q;
 SH.text=mini?`I scored ${sc} in ${gname} on Petixa Pet Squad. Can you beat me?`:`Meet ${pet.name}, my pet in Petixa Pet Squad. Pick yours and play free:`;
 $('#shareH').textContent=mini?'Challenge a friend':'Show off '+pet.name;
 $('#shareP').textContent=fl?'Your link opens the game with your score to beat.':'Your link opens the game with '+who.name+' ready to play.';
 $('#shWa').href='https://wa.me/?text='+encodeURIComponent(SH.text+' '+SH.url);
 let snap=null;const E=window.PET3D&&PET3D.cur;if(!mini&&E&&E.ready&&E.id===pet.id){try{snap=E.snapshot(S.fun.wear[pet.id]||'none',600,645)}catch(e){}}
 const im=$('#shareImg');im.removeAttribute('src');im.dataset.w=who.id;im.alt=SH.text;SH.blob=null;$('#shImg').hidden=$('#shSave').hidden=true;openM('shareM');$('#shCopy').textContent='Copy link';
 const c=await sharePic(mini?{pet:who,title:String(sc),sub:'in '+gname,foot:'Can you beat me?'}:{pet:who,snap,title:'Meet '+pet.name,foot:'Pick your pet, play free'});if(job!==SH.job)return;
 im.src=c.toDataURL('image/jpeg',.9);
 c.toBlob(bl=>{if(job!==SH.job||!bl)return;SH.blob=bl;if(!SITE)return;const f=new File([bl],'petixa-pet-squad.jpg',{type:'image/jpeg'});SH.file=f;
  let can=false;try{can=!!(navigator.canShare&&navigator.canShare({files:[f]}))}catch(e){}$('#shImg').hidden=!can;$('#shSave').hidden=can},'image/jpeg',.92)}
$('#shImg').onclick=()=>{navigator.share({files:[SH.file],text:SH.text+' '+SH.url}).catch(()=>{})};
$('#shSave').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(SH.blob);a.download='petixa-pet-squad.jpg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
$('#shCopy').onclick=async()=>{const b=$('#shCopy');try{await navigator.clipboard.writeText(SH.text+' '+SH.url);b.textContent='Link copied'}catch(e){b.textContent='Copy did not work'}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-share]');if(!b)return;ac();if(b.closest('.modal'))closeAllM();openShare(b.dataset.share,+b.dataset.sc||0)});

/* ---------- start-up ---------- */
function funBoot(){
 funNorm();
 if(ALL_PETS_OPEN){
  const hp=$('#petHp');if(hp)hp.textContent='Every friend is open to play right now. Pick anyone!';
  const st=$('#stP');if(st)st.textContent='Pick who you start the story with. Every other friend is open to play too.';
  const hu=$('#helpUnl');if(hu)hu.textContent='All 11 animals are open to play right now. Tap the pet name at the top to meet them.';
 }
 renderFunDot();
 let tries=0;const t=setInterval(()=>{tries++;if(!(ACCT.checked||tries>24))return;clearInterval(t);funLater()},500);
}
function funLater(){
 funNorm();funMount();renderFunDot();const f=S.fun;
 const ready=()=>S.starter&&inRoom()&&!anyModal()&&!window.__tipsOn;
 const go=()=>{
  if(!ready()||!guideSeen()){setTimeout(go,4000);return}
  if(!streak().got&&(S.stars>0||S.xp>0||f.st.last))openDaily();
 };
 setTimeout(go,1200);
 checkAchSoon();
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)renderFunDot()});

/* ---------- boot ---------- */
function start(d){
 load(d);
 roomInit();mountPet();renderStars();renderStats();renderLvl();
 BREEDS_DATA.forEach(petImg);
 window.claude?.hot?.snapshot?.(()=>JSON.parse(JSON.stringify(S)));
 requestAnimationFrame(frame);
 setTimeout(hideHint,9000);
 CV.open();
 bedTick();
 const entry=new URLSearchParams(location.search).get('mode');
 ACCT.ready=acctInit();ACCT.ready.then(()=>{if((!SITE||ACCT.member)&&!$('#cover').hidden&&(entry==='quests'||entry==='flappy')){if(entry==='flappy')CV.set('billu');CV.go(entry==='flappy',entry==='quests')}});
 funBoot();
}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});

}
