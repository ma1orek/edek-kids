(()=>{var od=0,Ph=1,ad=2;var Lh=1,yl=2,yi=3,si=0,Kt=1,un=2,Hi=0,Rs=1,ls=2,Dh=3,Nh=4,ld=5,ts=100,cd=101,hd=102,ud=103,fd=104,dd=200,pd=201,md=202,gd=203,qa=204,Ya=205,_d=206,xd=207,yd=208,vd=209,Md=210,bd=211,Sd=212,Td=213,wd=214,vl=0,Ml=1,bl=2,Cs=3,Sl=4,Tl=5,wl=6,El=7,Uh=0,Ed=1,Ad=2,Gi=0,Rd=1,Cd=2,Id=3,Al=4,Pd=5,Ld=6,Dd=7,yh="attached",Nd="detached",Fh=300,ks=301,Vs=302,Or=303,Rl=304,Ko=306,di=1e3,ui=1001,br=1002,sn=1003,Cl=1004;var Hs=1005;var xn=1006,Br=1007;var oi=1008;var ai=1009,Oh=1010,Bh=1011,zr=1012,Il=1013,cs=1014,Zn=1015,kr=1016,Pl=1017,Ll=1018,Vr=1020,zh=35902,kh=35899,Vh=1021,Hh=1022,Fn=1023,Sr=1026,Hr=1027,Dl=1028,Nl=1029,Gh=1030,Ul=1031;var Fl=1033,jo=33776,Jo=33777,$o=33778,Qo=33779,Ol=35840,Bl=35841,zl=35842,kl=35843,Vl=36196,Hl=37492,Gl=37496,Wl=37808,Xl=37809,ql=37810,Yl=37811,Zl=37812,Kl=37813,jl=37814,Jl=37815,$l=37816,Ql=37817,ec=37818,tc=37819,nc=37820,ic=37821,sc=36492,rc=36494,oc=36495,ac=36283,lc=36284,cc=36285,hc=36286;var Is=2300,Ps=2301,Xa=2302,vh=2400,Mh=2401,bh=2402,Ud=2500;var Wh=0,ea=1,Gr=2,Fd=3200,Od=3201;var Xh=0,Bd=1,Wi="",Wt="srgb",rn="srgb-linear",vo="linear",Dt="srgb";var As=7680;var Sh=519,zd=512,kd=513,Vd=514,qh=515,Hd=516,Gd=517,Wd=518,Xd=519,Za=35044,Yh=35048;var Zh="300 es",ni=2e3,Mo=2001;var Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yf=1234567,go=Math.PI/180,Ls=180/Math.PI;function ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function Kh(i,e){return(i%e+e)%e}function cm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function hm(i,e,t){return i!==e?(t-i)/(e-i):0}function _o(i,e,t){return(1-t)*i+t*e}function um(i,e,t,n){return _o(i,e,1-Math.exp(-t*n))}function fm(i,e=1){return e-Math.abs(Kh(i,e*2)-e)}function dm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function pm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function mm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function gm(i,e){return i+Math.random()*(e-i)}function _m(i){return i*(.5-Math.random())}function xm(i){i!==void 0&&(yf=i);let e=yf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ym(i){return i*go}function vm(i){return i*Ls}function Mm(i){return(i&i-1)===0&&i!==0}function bm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),h=r((e+n)/2),l=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*l,c*u,c*f,a*h);break;case"YZY":i.set(c*f,a*l,c*u,a*h);break;case"ZXZ":i.set(c*u,c*f,a*l,a*h);break;case"XZX":i.set(a*l,c*p,c*d,a*h);break;case"YXY":i.set(c*d,a*l,c*p,a*h);break;case"ZYZ":i.set(c*p,c*d,a*l,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var jt={DEG2RAD:go,RAD2DEG:Ls,generateUUID:ii,clamp:gt,euclideanModulo:Kh,mapLinear:cm,inverseLerp:hm,lerp:_o,damp:um,pingpong:fm,smoothstep:dm,smootherstep:pm,randInt:mm,randFloat:gm,randFloatSpread:_m,seededRandom:xm,degToRad:ym,radToDeg:vm,isPowerOfTwo:Mm,ceilPowerOfTwo:bm,floorPowerOfTwo:Sm,setQuaternionFromProperEuler:Tm,normalize:Lt,denormalize:ti},ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],h=n[s+1],l=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=h,e[t+2]=l,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=_;return}if(u!==_||c!==f||h!==d||l!==p){let g=1-a,m=c*f+h*d+l*p+u*_,b=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let C=Math.sqrt(M),A=Math.atan2(C,m*b);g=Math.sin(g*A)/C,a=Math.sin(a*A)/C}let x=a*b;if(c=c*g+f*x,h=h*g+d*x,l=l*g+p*x,u=u*g+_*x,g===1-a){let C=1/Math.sqrt(c*c+h*h+l*l+u*u);c*=C,h*=C,l*=C,u*=C}}e[t]=c,e[t+1]=h,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],l=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+l*u+c*d-h*f,e[t+1]=c*p+l*f+h*u-a*d,e[t+2]=h*p+l*d+a*f-c*u,e[t+3]=l*p-a*u-c*f-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(n/2),l=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*l*u+h*d*p,this._y=h*d*u-f*l*p,this._z=h*l*p+f*d*u,this._w=h*l*u-f*d*p;break;case"YXZ":this._x=f*l*u+h*d*p,this._y=h*d*u-f*l*p,this._z=h*l*p-f*d*u,this._w=h*l*u+f*d*p;break;case"ZXY":this._x=f*l*u-h*d*p,this._y=h*d*u+f*l*p,this._z=h*l*p+f*d*u,this._w=h*l*u-f*d*p;break;case"ZYX":this._x=f*l*u-h*d*p,this._y=h*d*u+f*l*p,this._z=h*l*p-f*d*u,this._w=h*l*u+f*d*p;break;case"YZX":this._x=f*l*u+h*d*p,this._y=h*d*u+f*l*p,this._z=h*l*p-f*d*u,this._w=h*l*u-f*d*p;break;case"XZY":this._x=f*l*u-h*d*p,this._y=h*d*u-f*l*p,this._z=h*l*p+f*d*u,this._w=h*l*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],h=t[2],l=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-c)*d,this._y=(r-h)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(l-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+h)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-h)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+l)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+h)/d,this._y=(c+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,h=t._z,l=t._w;return this._x=n*l+o*a+s*h-r*c,this._y=s*l+o*c+r*a-n*h,this._z=r*l+o*h+n*c-s*a,this._w=o*l-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,a),u=Math.sin((1-t)*l)/h,f=Math.sin(t*l)/h;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*s-a*n),l=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*h+o*u-a*l,this.y=n+c*l+a*h-r*u,this.z=s+c*u+r*l-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hc.copy(this).projectOnVector(e),this.sub(Hc)}reflect(e){return this.sub(Hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hc=new L,vf=new wn,ft=class i{constructor(e,t,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,h)}set(e,t,n,s,r,o,a,c,h){let l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],l=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],g=s[3],m=s[6],b=s[1],M=s[4],x=s[7],C=s[2],A=s[5],P=s[8];return r[0]=o*_+a*b+c*C,r[3]=o*g+a*M+c*A,r[6]=o*m+a*x+c*P,r[1]=h*_+l*b+u*C,r[4]=h*g+l*M+u*A,r[7]=h*m+l*x+u*P,r[2]=f*_+d*b+p*C,r[5]=f*g+d*M+p*A,r[8]=f*m+d*x+p*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8];return t*o*l-t*a*h-n*r*l+n*a*c+s*r*h-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8],u=l*o-a*h,f=a*c-l*r,d=h*r-o*c,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*h-l*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(l*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-h*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+e,-s*h,s*c,-s*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Gc.makeScale(e,t)),this}rotate(e){return this.premultiply(Gc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gc=new ft;function jh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qd(){let i=Tr("canvas");return i.style.display="block",i}var Mf={};function wr(i){i in Mf||(Mf[i]=!0,console.warn(i))}function Yd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var bf=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sf=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wm(){let i={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Dt&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rn]:{primaries:e,whitePoint:n,transfer:vo,toXYZ:bf,fromXYZ:Sf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:bf,fromXYZ:Sf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}var St=wm();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ir,Ka=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ir===void 0&&(ir=Tr("canvas")),ir.width=e.width,ir.height=e.height;let s=ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Em=0,Er=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wc(s[o].image)):r.push(Wc(s[o]))}else r=Wc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Am=0,Xc=new L,Zt=class i extends Ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ui,s=ui,r=xn,o=oi,a=Fn,c=ai,h=i.DEFAULT_ANISOTROPY,l=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=ii(),this.name="",this.source=new Er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case di:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case di:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Fh;Zt.DEFAULT_ANISOTROPY=1;var At=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,h=c[0],l=c[4],u=c[8],f=c[1],d=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(l-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(h+1)/2,x=(d+1)/2,C=(m+1)/2,A=(l+f)/4,P=(u+_)/4,D=(p+g)/4;return M>x&&M>C?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=P/n):x>C?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=D/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=P/r,s=D/r),this.set(n,s,r,t),this}let b=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(f-l)*(f-l));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-_)/b,this.z=(f-l)/b,this.w=Math.acos((h+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ja=class extends Ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Zt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Er(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bo=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(so),xa.subVectors(this.max,so),sr.subVectors(e.a,so),rr.subVectors(e.b,so),or.subVectors(e.c,so),Ki.subVectors(rr,sr),ji.subVectors(or,rr),Ss.subVectors(sr,or);let t=[0,-Ki.z,Ki.y,0,-ji.z,ji.y,0,-Ss.z,Ss.y,Ki.z,0,-Ki.x,ji.z,0,-ji.x,Ss.z,0,-Ss.x,-Ki.y,Ki.x,0,-ji.y,ji.x,0,-Ss.y,Ss.x,0];return!qc(t,sr,rr,or,xa)||(t=[1,0,0,0,1,0,0,0,1],!qc(t,sr,rr,or,xa))?!1:(ya.crossVectors(Ki,ji),t=[ya.x,ya.y,ya.z],qc(t,sr,rr,or,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new L,new L,new L,new L,new L,new L,new L,new L],$n=new L,_a=new Nn,sr=new L,rr=new L,or=new L,Ki=new L,ji=new L,Ss=new L,so=new L,xa=new L,ya=new L,Ts=new L;function qc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ts.fromArray(i,r);let a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),c=e.dot(Ts),h=t.dot(Ts),l=n.dot(Ts);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}var Rm=new Nn,ro=new L,Yc=new L,En=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ro,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(Yc)),this.expandByPoint(ro.copy(e.center).sub(Yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ai=new L,Zc=new L,va=new L,Ji=new L,Kc=new L,Ma=new L,jc=new L,ns=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Zc.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(Zc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(va),a=Ji.dot(this.direction),c=-Ji.dot(va),h=Ji.lengthSq(),l=Math.abs(1-o*o),u,f,d,p;if(l>0)if(u=o*c-a,f=o*a-c,p=r*l,u>=0)if(f>=-p)if(f<=p){let _=1/l;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+h}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+h;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+h;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+h):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+h):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+h);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Zc).addScaledVector(va,f),d}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(n=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),l>=0?(r=(e.min.y-f.y)*l,o=(e.max.y-f.y)*l):(r=(e.max.y-f.y)*l,o=(e.min.y-f.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,s,r){Kc.subVectors(t,e),Ma.subVectors(n,e),jc.crossVectors(Kc,Ma);let o=this.direction.dot(jc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,e);let c=a*this.direction.dot(Ma.crossVectors(Ji,Ma));if(c<0)return null;let h=a*this.direction.dot(Kc.cross(Ji));if(h<0||c+h>o)return null;let l=-a*Ji.dot(jc);return l<0?null:this.at(l/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class i{constructor(e,t,n,s,r,o,a,c,h,l,u,f,d,p,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,h,l,u,f,d,p,_,g)}set(e,t,n,s,r,o,a,c,h,l,u,f,d,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=h,m[6]=l,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ar.setFromMatrixColumn(e,0).length(),r=1/ar.setFromMatrixColumn(e,1).length(),o=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*l,d=o*u,p=a*l,_=a*u;t[0]=c*l,t[4]=-c*u,t[8]=h,t[1]=d+p*h,t[5]=f-_*h,t[9]=-a*c,t[2]=_-f*h,t[6]=p+d*h,t[10]=o*c}else if(e.order==="YXZ"){let f=c*l,d=c*u,p=h*l,_=h*u;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*h,t[1]=o*u,t[5]=o*l,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*l,d=c*u,p=h*l,_=h*u;t[0]=f-_*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*l,t[9]=_-f*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*l,d=o*u,p=a*l,_=a*u;t[0]=c*l,t[4]=p*h-d,t[8]=f*h+_,t[1]=c*u,t[5]=_*h+f,t[9]=d*h-p,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*h,p=a*c,_=a*h;t[0]=c*l,t[4]=_-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*l,t[9]=-a*l,t[2]=-h*l,t[6]=d*u+p,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*c,d=o*h,p=a*c,_=a*h;t[0]=c*l,t[4]=-u,t[8]=h*l,t[1]=f*u+_,t[5]=o*l,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*l,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cm,e,Im)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),$i.crossVectors(n,Ln),$i.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),$i.crossVectors(n,Ln)),$i.normalize(),ba.crossVectors(Ln,$i),s[0]=$i.x,s[4]=ba.x,s[8]=Ln.x,s[1]=$i.y,s[5]=ba.y,s[9]=Ln.y,s[2]=$i.z,s[6]=ba.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],l=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],b=n[3],M=n[7],x=n[11],C=n[15],A=s[0],P=s[4],D=s[8],v=s[12],w=s[1],I=s[5],V=s[9],Y=s[13],te=s[2],$=s[6],ie=s[10],_e=s[14],Q=s[3],Ie=s[7],De=s[11],re=s[15];return r[0]=o*A+a*w+c*te+h*Q,r[4]=o*P+a*I+c*$+h*Ie,r[8]=o*D+a*V+c*ie+h*De,r[12]=o*v+a*Y+c*_e+h*re,r[1]=l*A+u*w+f*te+d*Q,r[5]=l*P+u*I+f*$+d*Ie,r[9]=l*D+u*V+f*ie+d*De,r[13]=l*v+u*Y+f*_e+d*re,r[2]=p*A+_*w+g*te+m*Q,r[6]=p*P+_*I+g*$+m*Ie,r[10]=p*D+_*V+g*ie+m*De,r[14]=p*v+_*Y+g*_e+m*re,r[3]=b*A+M*w+x*te+C*Q,r[7]=b*P+M*I+x*$+C*Ie,r[11]=b*D+M*V+x*ie+C*De,r[15]=b*v+M*Y+x*_e+C*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],h=e[13],l=e[2],u=e[6],f=e[10],d=e[14],p=e[3],_=e[7],g=e[11],m=e[15];return p*(+r*c*u-s*h*u-r*a*f+n*h*f+s*a*d-n*c*d)+_*(+t*c*d-t*h*f+r*o*f-s*o*d+s*h*l-r*c*l)+g*(+t*h*u-t*a*d-r*o*u+n*o*d+r*a*l-n*h*l)+m*(-s*a*l-t*c*u+t*a*f+s*o*u-n*o*f+n*c*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8],u=e[9],f=e[10],d=e[11],p=e[12],_=e[13],g=e[14],m=e[15],b=u*g*h-_*f*h+_*c*d-a*g*d-u*c*m+a*f*m,M=p*f*h-l*g*h-p*c*d+o*g*d+l*c*m-o*f*m,x=l*_*h-p*u*h+p*a*d-o*_*d-l*a*m+o*u*m,C=p*u*c-l*_*c-p*a*f+o*_*f+l*a*g-o*u*g,A=t*b+n*M+s*x+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return e[0]=b*P,e[1]=(_*f*r-u*g*r-_*s*d+n*g*d+u*s*m-n*f*m)*P,e[2]=(a*g*r-_*c*r+_*s*h-n*g*h-a*s*m+n*c*m)*P,e[3]=(u*c*r-a*f*r-u*s*h+n*f*h+a*s*d-n*c*d)*P,e[4]=M*P,e[5]=(l*g*r-p*f*r+p*s*d-t*g*d-l*s*m+t*f*m)*P,e[6]=(p*c*r-o*g*r-p*s*h+t*g*h+o*s*m-t*c*m)*P,e[7]=(o*f*r-l*c*r+l*s*h-t*f*h-o*s*d+t*c*d)*P,e[8]=x*P,e[9]=(p*u*r-l*_*r-p*n*d+t*_*d+l*n*m-t*u*m)*P,e[10]=(o*_*r-p*a*r+p*n*h-t*_*h-o*n*m+t*a*m)*P,e[11]=(l*a*r-o*u*r-l*n*h+t*u*h+o*n*d-t*a*d)*P,e[12]=C*P,e[13]=(l*_*s-p*u*s+p*n*f-t*_*f-l*n*g+t*u*g)*P,e[14]=(p*a*s-o*_*s-p*n*c+t*_*c+o*n*g-t*a*g)*P,e[15]=(o*u*s-l*a*s+l*n*c-t*u*c-o*n*f+t*a*f)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,h=r*o,l=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,l*a+n,l*c-s*o,0,h*c-s*a,l*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,h=r+r,l=o+o,u=a+a,f=r*h,d=r*l,p=r*u,_=o*l,g=o*u,m=a*u,b=c*h,M=c*l,x=c*u,C=n.x,A=n.y,P=n.z;return s[0]=(1-(_+m))*C,s[1]=(d+x)*C,s[2]=(p-M)*C,s[3]=0,s[4]=(d-x)*A,s[5]=(1-(f+m))*A,s[6]=(g+b)*A,s[7]=0,s[8]=(p+M)*P,s[9]=(g-b)*P,s[10]=(1-(f+_))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ar.set(s[0],s[1],s[2]).length(),o=ar.set(s[4],s[5],s[6]).length(),a=ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);let h=1/r,l=1/o,u=1/a;return Qn.elements[0]*=h,Qn.elements[1]*=h,Qn.elements[2]*=h,Qn.elements[4]*=l,Qn.elements[5]*=l,Qn.elements[6]*=l,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,t.setFromRotationMatrix(Qn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ni,c=!1){let h=this.elements,l=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===ni)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Mo)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=l,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=u,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ni,c=!1){let h=this.elements,l=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===ni)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Mo)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=l,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=u,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=p,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new L,Qn=new ot,Cm=new L(0,0,0),Im=new L(1,1,1),$i=new L,ba=new L,Ln=new L,Tf=new ot,wf=new wn,ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],l=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wf.setFromEuler(this),this.setFromQuaternion(wf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pm=0,Ef=new L,lr=new wn,Ri=new ot,Sa=new L,oo=new L,Lm=new L,Dm=new wn,Af=new L(1,0,0),Rf=new L(0,1,0),Cf=new L(0,0,1),If={type:"added"},Nm={type:"removed"},cr={type:"childadded",child:null},Jc={type:"childremoved",child:null},Ot=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new ri,n=new wn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new ft}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(Af,e)}rotateY(e){return this.rotateOnAxis(Rf,e)}rotateZ(e){return this.rotateOnAxis(Cf,e)}translateOnAxis(e,t){return Ef.copy(e).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Af,e)}translateY(e){return this.translateOnAxis(Rf,e)}translateZ(e){return this.translateOnAxis(Cf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sa.copy(e):Sa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(oo,Sa,this.up):Ri.lookAt(Sa,oo,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Ri),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(If),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nm),Jc.child=e,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(If),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,Lm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,Dm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let u=c[h];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),h=o(e.textures),l=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let h in a){let l=a[h];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ot.DEFAULT_UP=new L(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new L,Ci=new L,$c=new L,Ii=new L,hr=new L,ur=new L,Pf=new L,Qc=new L,eh=new L,th=new L,nh=new At,ih=new At,sh=new At,Li=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ei.subVectors(s,t),Ci.subVectors(n,t),$c.subVectors(e,t);let o=ei.dot(ei),a=ei.dot(Ci),c=ei.dot($c),h=Ci.dot(Ci),l=Ci.dot($c),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(h*c-a*l)*f,p=(o*l-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ii.x),c.addScaledVector(o,Ii.y),c.addScaledVector(a,Ii.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return nh.setScalar(0),ih.setScalar(0),sh.setScalar(0),nh.fromBufferAttribute(e,t),ih.fromBufferAttribute(e,n),sh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(nh,r.x),o.addScaledVector(ih,r.y),o.addScaledVector(sh,r.z),o}static isFrontFacing(e,t,n,s){return ei.subVectors(n,t),Ci.subVectors(e,t),ei.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ei.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;hr.subVectors(s,n),ur.subVectors(r,n),Qc.subVectors(e,n);let c=hr.dot(Qc),h=ur.dot(Qc);if(c<=0&&h<=0)return t.copy(n);eh.subVectors(e,s);let l=hr.dot(eh),u=ur.dot(eh);if(l>=0&&u<=l)return t.copy(s);let f=c*u-l*h;if(f<=0&&c>=0&&l<=0)return o=c/(c-l),t.copy(n).addScaledVector(hr,o);th.subVectors(e,r);let d=hr.dot(th),p=ur.dot(th);if(p>=0&&d<=p)return t.copy(r);let _=d*h-c*p;if(_<=0&&h>=0&&p<=0)return a=h/(h-p),t.copy(n).addScaledVector(ur,a);let g=l*p-d*u;if(g<=0&&u-l>=0&&d-p>=0)return Pf.subVectors(r,s),a=(u-l)/(u-l+(d-p)),t.copy(s).addScaledVector(Pf,a);let m=1/(g+_+f);return o=_*m,a=f*m,t.copy(n).addScaledVector(hr,o).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function rh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=Kh(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=rh(o,r,e+1/3),this.g=rh(o,r,e),this.b=rh(o,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=Zd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return St.workingToColorSpace(cn.copy(this),e),Math.round(gt(cn.r*255,0,255))*65536+Math.round(gt(cn.g*255,0,255))*256+Math.round(gt(cn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(cn.copy(this),t);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,l=(a+o)/2;if(a===o)c=0,h=0;else{let u=o-a;switch(h=l<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=h,e.l=l,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Wt){St.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,s=cn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Ta);let n=_o(Qi.h,Ta.h,t),s=_o(Qi.s,Ta.s,t),r=_o(Qi.l,Ta.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Ze;Ze.NAMES=Zd;var Um=0,yn=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=Rs,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qa,this.blendDst=Ya,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ya&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(n.stencilFail=this.stencilFail),this.stencilZFail!==As&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Bt=class extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new L,wa=new ze,Fm=0,Ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Za,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Za&&(e.usage=this.usage),e}};var So=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var To=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Rt=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Om=0,Gn=new ot,oh=new Ot,fr=new L,Dn=new Nn,ao=new Nn,nn=new L,zt=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jh(e)?To:So)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Dn.min,ao.min),Dn.expandByPoint(nn),nn.addVectors(Dn.max,ao.max),Dn.expandByPoint(nn)):(Dn.expandByPoint(ao.min),Dn.expandByPoint(ao.max))}Dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(nn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)nn.fromBufferAttribute(a,h),c&&(fr.fromBufferAttribute(e,h),nn.add(fr)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new L,c[D]=new L;let h=new L,l=new L,u=new L,f=new ze,d=new ze,p=new ze,_=new L,g=new L;function m(D,v,w){h.fromBufferAttribute(n,D),l.fromBufferAttribute(n,v),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,v),p.fromBufferAttribute(r,w),l.sub(h),u.sub(h),d.sub(f),p.sub(f);let I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(_.copy(l).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(I),g.copy(u).multiplyScalar(d.x).addScaledVector(l,-p.x).multiplyScalar(I),a[D].add(_),a[v].add(_),a[w].add(_),c[D].add(g),c[v].add(g),c[w].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,v=b.length;D<v;++D){let w=b[D],I=w.start,V=w.count;for(let Y=I,te=I+V;Y<te;Y+=3)m(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let M=new L,x=new L,C=new L,A=new L;function P(D){C.fromBufferAttribute(s,D),A.copy(C);let v=a[D];M.copy(v),M.sub(C.multiplyScalar(C.dot(v))).normalize(),x.crossVectors(A,v);let I=x.dot(c[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,I)}for(let D=0,v=b.length;D<v;++D){let w=b[D],I=w.start,V=w.count;for(let Y=I,te=I+V;Y<te;Y+=3)P(e.getX(Y+0)),P(e.getX(Y+1)),P(e.getX(Y+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,h=new L,l=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,g),a.add(l),c.add(l),h.add(l),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,c){let h=a.array,l=a.itemSize,u=a.normalized,f=new h.constructor(c.length*l),d=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*l;for(let m=0;m<l;m++)f[p++]=h[d++]}return new Ft(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=e(c,n);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let l=0,u=h.length;l<u;l++){let f=h[l],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let u=0,f=h.length;u<f;u++){let d=h[u];l.push(d.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let l=s[h];this.setAttribute(h,l.clone(t))}let r=e.morphAttributes;for(let h in r){let l=[],u=r[h];for(let f=0,d=u.length;f<d;f++)l.push(u[f].clone(t));this.morphAttributes[h]=l}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,l=o.length;h<l;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lf=new ot,ws=new ns,Ea=new En,Df=new L,Aa=new L,Ra=new L,Ca=new L,ah=new L,Ia=new L,Nf=new L,Pa=new L,Gt=class extends Ot{constructor(e=new zt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ia.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let l=a[c],u=r[c];l!==0&&(ah.fromBufferAttribute(u,e),o?Ia.addScaledVector(ah,l):Ia.addScaledVector(ah.sub(t),l))}t.add(Ia)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(Ea.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Ea,Df)===null||ws.origin.distanceToSquared(Df)>(e.far-e.near)**2))&&(Lf.copy(r).invert(),ws.copy(e.ray).applyMatrix4(Lf),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=b,C=M;x<C;x+=3){let A=a.getX(x),P=a.getX(x+1),D=a.getX(x+2);s=La(this,m,e,n,h,l,u,A,P,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let b=a.getX(g),M=a.getX(g+1),x=a.getX(g+2);s=La(this,o,e,n,h,l,u,b,M,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let x=b,C=M;x<C;x+=3){let A=x,P=x+1,D=x+2;s=La(this,m,e,n,h,l,u,A,P,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let b=g,M=g+1,x=g+2;s=La(this,o,e,n,h,l,u,b,M,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Bm(i,e,t,n,s,r,o,a){let c;if(e.side===Kt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===si,a),c===null)return null;Pa.copy(a),Pa.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Pa);return h<t.near||h>t.far?null:{distance:h,point:Pa.clone(),object:i}}function La(i,e,t,n,s,r,o,a,c,h){i.getVertexPosition(a,Aa),i.getVertexPosition(c,Ra),i.getVertexPosition(h,Ca);let l=Bm(i,e,t,n,Aa,Ra,Ca,Nf);if(l){let u=new L;Li.getBarycoord(Nf,Aa,Ra,Ca,u),s&&(l.uv=Li.getInterpolatedAttribute(s,a,c,h,u,new ze)),r&&(l.uv1=Li.getInterpolatedAttribute(r,a,c,h,u,new ze)),o&&(l.normal=Li.getInterpolatedAttribute(o,a,c,h,u,new L),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let f={a,b:c,c:h,normal:new L,materialIndex:0};Li.getNormal(Aa,Ra,Ca,f.normal),l.face=f,l.barycoord=u}return l}var is=class i extends zt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],l=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Rt(h,3)),this.setAttribute("normal",new Rt(l,3)),this.setAttribute("uv",new Rt(u,2));function p(_,g,m,b,M,x,C,A,P,D,v){let w=x/P,I=C/D,V=x/2,Y=C/2,te=A/2,$=P+1,ie=D+1,_e=0,Q=0,Ie=new L;for(let De=0;De<ie;De++){let re=De*I-Y;for(let he=0;he<$;he++){let Fe=he*w-V;Ie[_]=Fe*b,Ie[g]=re*M,Ie[m]=te,h.push(Ie.x,Ie.y,Ie.z),Ie[_]=0,Ie[g]=0,Ie[m]=A>0?1:-1,l.push(Ie.x,Ie.y,Ie.z),u.push(he/P),u.push(1-De/D),_e+=1}}for(let De=0;De<D;De++)for(let re=0;re<P;re++){let he=f+re+$*De,Fe=f+re+$*(De+1),je=f+(re+1)+$*(De+1),Xe=f+(re+1)+$*De;c.push(he,Fe,Xe),c.push(Fe,je,Xe),Q+=6}a.addGroup(d,Q,v),d+=Q,f+=_e}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=Gs(i[t]);for(let s in n)e[s]=n[s]}return e}function zm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var Kd={clone:Gs,merge:fn},km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=km,this.fragmentShader=Vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=zm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},wo=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},es=new L,Uf=new ze,Ff=new ze,qt=class extends wo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,Uf,Ff),t.subVectors(Ff,Uf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(go*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dr=-90,pr=1,$a=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(dr,pr,e,t);s.layers=this.layers,this.add(s);let r=new qt(dr,pr,e,t);r.layers=this.layers,this.add(r);let o=new qt(dr,pr,e,t);o.layers=this.layers,this.add(o);let a=new qt(dr,pr,e,t);a.layers=this.layers,this.add(a);let c=new qt(dr,pr,e,t);c.layers=this.layers,this.add(c);let h=new qt(dr,pr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let h of t)this.remove(h);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,l]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Eo=class extends Zt{constructor(e=[],t=ks,n,s,r,o,a,c,h,l){super(e,t,n,s,r,o,a,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qa=class extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new is(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:Hi});r.uniforms.tEquirect.value=t;let o=new Gt(s,r),a=t.minFilter;return t.minFilter===oi&&(t.minFilter=xn),new $a(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Mt=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hm={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(h,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let l=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=l.position.distanceTo(u.position),d=.02,p=.005;h.inputState.pinching&&f>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ao=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ro=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ds=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Za,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new L,ss=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},rs=class extends yn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mr,lo=new L,gr=new L,_r=new L,xr=new ze,co=new ze,jd=new ot,Da=new L,ho=new L,Na=new L,Of=new ze,lh=new ze,Bf=new ze,Ns=class extends Ot{constructor(e=new rs){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new zt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ds(t,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new ss(n,3,0,!1)),mr.setAttribute("uv",new ss(n,2,3,!1))}this.geometry=mr,this.material=e,this.center=new ze(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),jd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_r.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-_r.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ua(Da.set(-.5,-.5,0),_r,o,gr,s,r),Ua(ho.set(.5,-.5,0),_r,o,gr,s,r),Ua(Na.set(.5,.5,0),_r,o,gr,s,r),Of.set(0,0),lh.set(1,0),Bf.set(1,1);let a=e.ray.intersectTriangle(Da,ho,Na,!1,lo);if(a===null&&(Ua(ho.set(-.5,.5,0),_r,o,gr,s,r),lh.set(0,1),a=e.ray.intersectTriangle(Da,Na,ho,!1,lo),a===null))return;let c=e.ray.origin.distanceTo(lo);c<e.near||c>e.far||t.push({distance:c,point:lo.clone(),uv:Li.getInterpolation(lo,Da,ho,Na,Of,lh,Bf,new ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ua(i,e,t,n,s,r){xr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(co.x=r*xr.x-s*xr.y,co.y=s*xr.x+r*xr.y):co.copy(xr),i.copy(e),i.x+=co.x,i.y+=co.y,i.applyMatrix4(jd)}var zf=new L,kf=new At,Vf=new At,Gm=new L,Hf=new ot,Fa=new L,ch=new En,Gf=new ot,hh=new ns,Co=class extends Gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yh,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingBox.expandByPoint(Fa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new En),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingSphere.expandByPoint(Fa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ch.copy(this.boundingSphere),ch.applyMatrix4(s),e.ray.intersectsSphere(ch)!==!1&&(Gf.copy(s).invert(),hh.copy(e.ray).applyMatrix4(Gf),!(this.boundingBox!==null&&hh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;kf.fromBufferAttribute(s.attributes.skinIndex,e),Vf.fromBufferAttribute(s.attributes.skinWeight,e),zf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Vf.getComponent(r);if(o!==0){let a=kf.getComponent(r);Hf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Gm.copy(zf).applyMatrix4(Hf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Cr=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},Io=class extends Zt{constructor(e=null,t=1,n=1,s,r,o,a,c,h=sn,l=sn,u,f){super(null,o,a,c,h,l,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wf=new ot,Wm=new ot,Po=class i{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Wm;Wf.multiplyMatrices(a,t[r]),Wf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Io(t,e,e,Fn,Zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Cr),this.bones.push(o),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},os=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yr=new ot,Xf=new ot,Oa=[],qf=new Nn,Xm=new ot,uo=new Gt,fo=new En,Un=class extends Gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),qf.copy(e.boundingBox).applyMatrix4(yr),this.boundingBox.union(qf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),fo.copy(e.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(n),e.ray.intersectsSphere(fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),Xf.multiplyMatrices(n,yr),uo.matrixWorld=Xf,uo.raycast(e,Oa);for(let o=0,a=Oa.length;o<a;o++){let c=Oa[o];c.instanceId=r,c.object=this,t.push(c)}Oa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Io(new Float32Array(s*this.count),s,this.count,Dl,Zn));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},uh=new L,qm=new L,Ym=new ft,Wn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=uh.subVectors(n,t).cross(qm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(uh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ym.getNormalMatrix(e),s=this.coplanarPoint(uh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new En,Zm=new ze(.5,.5),Ba=new L,Ir=class{constructor(e=new Wn,t=new Wn,n=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],h=r[3],l=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],b=r[12],M=r[13],x=r[14],C=r[15];if(s[0].setComponents(h-o,d-l,m-p,C-b).normalize(),s[1].setComponents(h+o,d+l,m+p,C+b).normalize(),s[2].setComponents(h+a,d+u,m+_,C+M).normalize(),s[3].setComponents(h-a,d-u,m-_,C-M).normalize(),n)s[4].setComponents(c,f,g,x).normalize(),s[5].setComponents(h-c,d-f,m-g,C-x).normalize();else if(s[4].setComponents(h-c,d-f,m-g,C-x).normalize(),t===ni)s[5].setComponents(h+c,d+f,m+g,C+x).normalize();else if(t===Mo)s[5].setComponents(c,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){Es.center.set(0,0,0);let t=Zm.distanceTo(e.center);return Es.radius=.7071067811865476+t,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ba.x=s.normal.x>0?e.max.x:e.min.x,Ba.y=s.normal.y>0?e.max.y:e.min.y,Ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Pr=class extends yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},el=new L,tl=new L,Yf=new ot,po=new ns,za=new En,fh=new L,Zf=new L,Us=class extends Ot{constructor(e=new zt,t=new Pr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)el.fromBufferAttribute(t,s-1),tl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=el.distanceTo(tl);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),za.radius+=r,e.ray.intersectsSphere(za)===!1)return;Yf.copy(s).invert(),po.copy(e.ray).applyMatrix4(Yf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=this.isLineSegments?2:1,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=h){let m=l.getX(_),b=l.getX(_+1),M=ka(this,e,po,c,m,b,_);M&&t.push(M)}if(this.isLineLoop){let _=l.getX(p-1),g=l.getX(d),m=ka(this,e,po,c,_,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=h){let m=ka(this,e,po,c,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=ka(this,e,po,c,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ka(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(el.fromBufferAttribute(a,s),tl.fromBufferAttribute(a,r),t.distanceSqToSegment(el,tl,fh,Zf)>n)return;fh.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(fh);if(!(h<e.near||h>e.far))return{distance:h,point:Zf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Kf=new L,jf=new L,Lo=class extends Us{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Kf.fromBufferAttribute(t,s),jf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Kf.distanceTo(jf);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Do=class extends Us{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Lr=class extends yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jf=new ot,Th=new ns,Va=new En,Ha=new L,No=class extends Ot{constructor(e=new zt,t=new Lr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,e.ray.intersectsSphere(Va)===!1)return;Jf.copy(s).invert(),Th.copy(e.ray).applyMatrix4(Jf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,_=d;p<_;p++){let g=h.getX(p);Ha.fromBufferAttribute(u,g),$f(Ha,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,_=d;p<_;p++)Ha.fromBufferAttribute(u,p),$f(Ha,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $f(i,e,t,n,s,r,o){let a=Th.distanceSqToPoint(i);if(a<t){let c=new L;Th.closestPointToPoint(i,c),c.applyMatrix4(n);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Uo=class extends Zt{constructor(e,t,n,s,r,o,a,c,h){super(e,t,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fo=class extends Zt{constructor(e,t,n=cs,s,r,o,a=sn,c=sn,h,l=Sr,u=1){if(l!==Sr&&l!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,l,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Oo=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Bo=class i extends zt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],h=new L,l=new ze;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;h.x=e*Math.cos(d),h.y=e*Math.sin(d),o.push(h.x,h.y,h.z),a.push(0,0,1),l.x=(o[f]/e+1)/2,l.y=(o[f+1]/e+1)/2,c.push(l.x,l.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(a,3)),this.setAttribute("uv",new Rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},nl=class i extends zt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let l=[],u=[],f=[],d=[],p=0,_=[],g=n/2,m=0;b(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(l),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(f,3)),this.setAttribute("uv",new Rt(d,2));function b(){let x=new L,C=new L,A=0,P=(t-e)/n;for(let D=0;D<=r;D++){let v=[],w=D/r,I=w*(t-e)+e;for(let V=0;V<=s;V++){let Y=V/s,te=Y*c+a,$=Math.sin(te),ie=Math.cos(te);C.x=I*$,C.y=-w*n+g,C.z=I*ie,u.push(C.x,C.y,C.z),x.set($,P,ie).normalize(),f.push(x.x,x.y,x.z),d.push(Y,1-w),v.push(p++)}_.push(v)}for(let D=0;D<s;D++)for(let v=0;v<r;v++){let w=_[v][D],I=_[v+1][D],V=_[v+1][D+1],Y=_[v][D+1];(e>0||v!==0)&&(l.push(w,I,Y),A+=3),(t>0||v!==r-1)&&(l.push(I,V,Y),A+=3)}h.addGroup(m,A,0),m+=A}function M(x){let C=p,A=new ze,P=new L,D=0,v=x===!0?e:t,w=x===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),p++;let I=p;for(let V=0;V<=s;V++){let te=V/s*c+a,$=Math.cos(te),ie=Math.sin(te);P.x=v*ie,P.y=g*w,P.z=v*$,u.push(P.x,P.y,P.z),f.push(0,w,0),A.x=$*.5+.5,A.y=ie*.5*w+.5,d.push(A.x,A.y),p++}for(let V=0;V<s;V++){let Y=C+V,te=I+V;x===!0?l.push(te,te+1,Y):l.push(te+1,te,Y),D+=3}h.addGroup(m,D,x===!0?1:2),m+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ui=class i extends nl{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},il=class i extends zt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),h(n),l(),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(r.slice(),3)),this.setAttribute("uv",new Rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let M=new L,x=new L,C=new L;for(let A=0;A<t.length;A+=3)d(t[A+0],M),d(t[A+1],x),d(t[A+2],C),c(M,x,C,b)}function c(b,M,x,C){let A=C+1,P=[];for(let D=0;D<=A;D++){P[D]=[];let v=b.clone().lerp(x,D/A),w=M.clone().lerp(x,D/A),I=A-D;for(let V=0;V<=I;V++)V===0&&D===A?P[D][V]=v:P[D][V]=v.clone().lerp(w,V/I)}for(let D=0;D<A;D++)for(let v=0;v<2*(A-D)-1;v++){let w=Math.floor(v/2);v%2===0?(f(P[D][w+1]),f(P[D+1][w]),f(P[D][w])):(f(P[D][w+1]),f(P[D+1][w+1]),f(P[D+1][w]))}}function h(b){let M=new L;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(b),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function l(){let b=new L;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let x=g(b)/2/Math.PI+.5,C=m(b)/Math.PI+.5;o.push(x,1-C)}p(),u()}function u(){for(let b=0;b<o.length;b+=6){let M=o[b+0],x=o[b+2],C=o[b+4],A=Math.max(M,x,C),P=Math.min(M,x,C);A>.9&&P<.1&&(M<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),C<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,M){let x=b*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function p(){let b=new L,M=new L,x=new L,C=new L,A=new ze,P=new ze,D=new ze;for(let v=0,w=0;v<r.length;v+=9,w+=6){b.set(r[v+0],r[v+1],r[v+2]),M.set(r[v+3],r[v+4],r[v+5]),x.set(r[v+6],r[v+7],r[v+8]),A.set(o[w+0],o[w+1]),P.set(o[w+2],o[w+3]),D.set(o[w+4],o[w+5]),C.copy(b).add(M).add(x).divideScalar(3);let I=g(C);_(A,w+0,b,I),_(P,w+2,M,I),_(D,w+4,x,I)}}function _(b,M,x,C){C<0&&b.x===1&&(o[M]=b.x-1),x.x===0&&x.z===0&&(o[M]=C/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let l=n[s],f=n[s+1]-l,d=(o-l)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ze:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,c=new ot;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let h=Number.MAX_VALUE,l=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=h&&(h=l,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),f<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(gt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(gt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zo=class extends Xn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ze){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=h-this.aY;c=f*l-d*u+this.aX,h=f*u+d*l+this.aY}return n.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sl=class extends zo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,l,u){let f=(o-r)/h-(a-r)/(h+l)+(a-o)/l,d=(a-o)/l-(c-o)/(l+u)+(c-a)/u;f*=l,d*=l,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ga=new L,dh=new $h,ph=new $h,mh=new $h,Dr=class extends Xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,l;this.closed||a>0?h=s[(a-1)%r]:(Ga.subVectors(s[0],s[1]).add(s[0]),h=Ga);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(Ga.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Ga),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(l),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),dh.initNonuniformCatmullRom(h.x,u.x,f.x,l.x,p,_,g),ph.initNonuniformCatmullRom(h.y,u.y,f.y,l.y,p,_,g),mh.initNonuniformCatmullRom(h.z,u.z,f.z,l.z,p,_,g)}else this.curveType==="catmullrom"&&(dh.initCatmullRom(h.x,u.x,f.x,l.x,this.tension),ph.initCatmullRom(h.y,u.y,f.y,l.y,this.tension),mh.initCatmullRom(h.z,u.z,f.z,l.z,this.tension));return n.set(dh.calc(c),ph.calc(c),mh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Km(i,e){let t=1-i;return t*t*e}function jm(i,e){return 2*(1-i)*i*e}function Jm(i,e){return i*i*e}function xo(i,e,t,n){return Km(i,e)+jm(i,t)+Jm(i,n)}function $m(i,e){let t=1-i;return t*t*t*e}function Qm(i,e){let t=1-i;return 3*t*t*i*e}function eg(i,e){return 3*(1-i)*i*i*e}function tg(i,e){return i*i*i*e}function yo(i,e,t,n,s){return $m(i,e)+Qm(i,t)+eg(i,n)+tg(i,s)}var rl=class extends Xn{constructor(e=new ze,t=new ze,n=new ze,s=new ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ze){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yo(e,s.x,r.x,o.x,a.x),yo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ol=class extends Xn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yo(e,s.x,r.x,o.x,a.x),yo(e,s.y,r.y,o.y,a.y),yo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},al=class extends Xn{constructor(e=new ze,t=new ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ze){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nr=class extends Xn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends Xn{constructor(e=new ze,t=new ze,n=new ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ze){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xo(e,s.x,r.x,o.x),xo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends Xn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xo(e,s.x,r.x,o.x),xo(e,s.y,r.y,o.y),xo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ze){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],l=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Qf(a,c.x,h.x,l.x,u.x),Qf(a,c.y,h.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ze().fromArray(s))}return this}},ng=Object.freeze({__proto__:null,ArcCurve:sl,CatmullRomCurve3:Dr,CubicBezierCurve:rl,CubicBezierCurve3:ol,EllipseCurve:zo,LineCurve:al,LineCurve3:Nr,QuadraticBezierCurve:ll,QuadraticBezierCurve3:ko,SplineCurve:cl});var Fi=class i extends il{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var qn=class i extends zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),h=a+1,l=c+1,u=e/a,f=t/c,d=[],p=[],_=[],g=[];for(let m=0;m<l;m++){let b=m*f-o;for(let M=0;M<h;M++){let x=M*u-r;p.push(x,-b,0),_.push(0,0,1),g.push(M/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let b=0;b<a;b++){let M=b+h*m,x=b+h*(m+1),C=b+1+h*(m+1),A=b+1+h*m;d.push(M,x,A),d.push(x,C,A)}this.setIndex(d),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(_,3)),this.setAttribute("uv",new Rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ur=class i extends zt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],h=[],l=[],u=e,f=(t-e)/s,d=new L,p=new ze;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),h.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,l.push(p.x,p.y)}u+=f}for(let _=0;_<s;_++){let g=_*(n+1);for(let m=0;m<n;m++){let b=m+g,M=b,x=b+n+1,C=b+n+2,A=b+1;a.push(M,x,A),a.push(x,C,A)}}this.setIndex(a),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Oi=class i extends zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,l=[],u=new L,f=new L,d=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let b=[],M=m/n,x=0;m===0&&o===0?x=.5/t:m===n&&c===Math.PI&&(x=-.5/t);for(let C=0;C<=t;C++){let A=C/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+M*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(A+x,1-M),b.push(h++)}l.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let M=l[m][b+1],x=l[m][b],C=l[m+1][b],A=l[m+1][b+1];(m!==0||o>0)&&d.push(M,x,A),(m!==n-1||c<Math.PI)&&d.push(x,C,A)}this.setIndex(d),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(_,3)),this.setAttribute("uv",new Rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fs=class i extends zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],h=[],l=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let _=p/s*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),l.x=e*Math.cos(_),l.y=e*Math.sin(_),f.subVectors(u,l).normalize(),c.push(f.x,f.y,f.z),h.push(p/s),h.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let _=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,b=(s+1)*d+p;o.push(_,g,b),o.push(g,m,b)}this.setIndex(o),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Os=class i extends zt{constructor(e=new ko(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,h=new ze,l=new L,u=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(f,3)),this.setAttribute("uv",new Rt(d,2));function _(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),b(),m()}function g(M){l=e.getPointAt(M/t,l);let x=o.normals[M],C=o.binormals[M];for(let A=0;A<=s;A++){let P=A/s*Math.PI*2,D=Math.sin(P),v=-Math.cos(P);c.x=v*x.x+D*C.x,c.y=v*x.y+D*C.y,c.z=v*x.z+D*C.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=l.x+n*c.x,a.y=l.y+n*c.y,a.z=l.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=t;M++)for(let x=1;x<=s;x++){let C=(s+1)*(M-1)+(x-1),A=(s+1)*M+(x-1),P=(s+1)*M+x,D=(s+1)*(M-1)+x;p.push(C,A,D),p.push(A,P,D)}}function b(){for(let M=0;M<=t;M++)for(let x=0;x<=s;x++)h.x=M/t,h.y=x/s,d.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ng[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Yn=class extends yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xh,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends Yn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var hl=class extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ul=class extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ig(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ed(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Jd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fl=class extends Bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vh,endingEnd:vh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mh:r=e,a=2*t-n;break;case bh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Mh:o=e,c=2*n-t;break;case bh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let h=(n-t)*.5,l=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(c-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,g=_*p,m=-f*g+2*f*_-f*p,b=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,M=(-1-d)*g+(1.5+d)*_+.5*p,x=d*g-d*_;for(let C=0;C!==a;++C)r[C]=m*o[l+C]+b*o[h+C]+M*o[c+C]+x*o[u+C];return r}},dl=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,l=(n-t)/(s-t),u=1-l;for(let f=0;f!==a;++f)r[f]=o[h+f]*u+o[c+f]*l;return r}},pl=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wa(t,this.TimeBufferType),this.values=Wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wa(e.times,Array),values:Wa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case Ps:t=this.InterpolantFactoryMethodLinear;break;case Xa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Ps;case this.InterpolantFactoryMethodSmooth:return Xa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&ig(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=e[a],l=e[a+1];if(h!==l&&(a!==1||h!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[f+p]||_!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)t[c+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Ps;var zi=class extends Rn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Is;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Vo.prototype.ValueTypeName="color";var mi=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};mi.prototype.ValueTypeName="number";var ml=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),h=e*a;for(let l=h+a;h!==l;h+=4)wn.slerpFlat(r,0,o,h-a,o,h,c);return r}},gi=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}};gi.prototype.ValueTypeName="quaternion";gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Rn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Is;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};_i.prototype.ValueTypeName="vector";var Ho=class{constructor(e="",t=-1,n=[],s=Ud){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(og(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Rn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],h=[];c.push((a+r-1)%r,a,(a+1)%r),h.push(0,1,0);let l=sg(c);c=ed(c,1,l),h=ed(h,1,l),!s&&c[0]===0&&(c.push(r),h.push(h[0])),o.push(new mi(".morphTargetInfluences["+t[a].name+"]",c,h).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let h=e[a],l=h.name.match(r);if(l&&l.length>1){let u=l[1],f=s[u];f||(s[u]=f=[]),f.push(h)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,p,_){if(d.length!==0){let g=[],m=[];Jd(d,g,m,p),g.length!==0&&_.push(new u(f,g,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,h=e.hierarchy||[];for(let u=0;u<h.length;u++){let f=h[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let _=0;_<f[p].morphTargets.length;_++)d[f[p].morphTargets[_]]=-1;for(let _ in d){let g=[],m=[];for(let b=0;b!==f[p].morphTargets.length;++b){let M=f[p];g.push(M.time),m.push(M.morphTarget===_?1:0)}s.push(new mi(".morphTargetInfluence["+_+"]",g,m))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(_i,d+".position",f,"pos",s),n(gi,d+".quaternion",f,"rot",s),n(_i,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function rg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return _i;case"color":return Vo;case"quaternion":return gi;case"bool":case"boolean":return zi;case"string":return ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function og(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=rg(i.type);if(i.times===void 0){let t=[],n=[];Jd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var fi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},gl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return h.push(l,u),this},this.removeHandler=function(l){let u=h.indexOf(l);return u!==-1&&h.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=h.length;u<f;u+=2){let d=h[u],p=h[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},$d=new gl,xi=class{constructor(e){this.manager=e!==void 0?e:$d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pi={},wh=class extends Error{constructor(e,t){super(e),this.response=t}},Fr=class extends xi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=fi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Pi[e]!==void 0){Pi[e].push({onLoad:t,onProgress:n,onError:s});return}Pi[e]=[],Pi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let l=Pi[e],u=h.body.getReader(),f=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,_=0,g=new ReadableStream({start(m){b();function b(){u.read().then(({done:M,value:x})=>{if(M)m.close();else{_+=x.byteLength;let C=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let A=0,P=l.length;A<P;A++){let D=l[A];D.onProgress&&D.onProgress(C)}m.enqueue(x),b()}},M=>{m.error(M)})}}});return new Response(g)}else throw new wh(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(c){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(l=>new DOMParser().parseFromString(l,a));case"json":return h.json();default:if(a==="")return h.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return h.arrayBuffer().then(p=>d.decode(p))}}}).then(h=>{fi.add(`file:${e}`,h);let l=Pi[e];delete Pi[e];for(let u=0,f=l.length;u<f;u++){let d=l[u];d.onLoad&&d.onLoad(h)}}).catch(h=>{let l=Pi[e];if(l===void 0)throw this.manager.itemError(e),h;delete Pi[e];for(let u=0,f=l.length;u<f;u++){let d=l[u];d.onError&&d.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vr=new WeakMap,_l=class extends xi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=vr.get(o);u===void 0&&(u=[],vr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Tr("img");function c(){l(),t&&t(this);let u=vr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}vr.delete(this),r.manager.itemEnd(e)}function h(u){l(),s&&s(u),fi.remove(`image:${e}`);let f=vr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function l(){a.removeEventListener("load",c,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Go=class extends xi{constructor(e){super(e)}load(e,t,n,s){let r=new Zt,o=new _l(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Bs=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Wo=class extends Bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gh=new ot,td=new L,nd=new L,Xo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;td.setFromMatrixPosition(e.matrixWorld),t.position.copy(td),nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nd),t.updateMatrixWorld(),gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Eh=class extends Xo{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ls*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},qo=class extends Bs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},id=new ot,mo=new L,_h=new L,Ah=class extends Xo{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),mo.setFromMatrixPosition(e.matrixWorld),n.position.copy(mo),_h.copy(n.position),_h.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(_h),n.updateMatrixWorld(),s.makeTranslation(-mo.x,-mo.y,-mo.z),id.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(id,n.coordinateSystem,n.reversedDepth)}},vn=class extends Bs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zs=class extends wo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rh=class extends Xo{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends Bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Rh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var xh=new WeakMap,Yo=class extends xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(h=>{if(xh.has(o)===!0)s&&s(xh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(h),r.manager.itemEnd(e),h});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(h){return fi.add(`image-bitmap:${e}`,h),t&&t(h),r.manager.itemEnd(e),h}).catch(function(h){s&&s(h),xh.set(c,h),fi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});fi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xl=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Qh="\\[\\]\\.:\\/",ag=new RegExp("["+Qh+"]","g"),eu="[^"+Qh+"]",lg="[^"+Qh.replace("\\.","")+"]",cg=/((?:WC+[\/:])*)/.source.replace("WC",eu),hg=/(WCOD+)?/.source.replace("WCOD",lg),ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),dg=new RegExp("^"+cg+hg+ug+fg+"$"),pg=["material","materials","bones","map"],Ch=class{constructor(e,t,n){let s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ag,"")}static parseTrackName(e){let t=dg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===h){h=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Ch;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Iv=new Float32Array(1);var sd=new ot,Zo=class{constructor(e,t,n=0,s=1/0){this.ray=new ns(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sd),this}intersectObject(e,t=!0,n=[]){return Ih(e,this,n,t),n.sort(rd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ih(e[s],this,n,t);return n.sort(rd),n}};function rd(i,e){return i.distance-e.distance}function Ih(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ih(r[o],e,t,!0)}}function tu(i,e,t,n){let s=mg(n);switch(t){case Vh:return i*e;case Dl:return i*e/s.components*s.byteLength;case Nl:return i*e/s.components*s.byteLength;case Gh:return i*e*2/s.components*s.byteLength;case Ul:return i*e*2/s.components*s.byteLength;case Hh:return i*e*3/s.components*s.byteLength;case Fn:return i*e*4/s.components*s.byteLength;case Fl:return i*e*4/s.components*s.byteLength;case jo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $o:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:case kl:return Math.max(i,16)*Math.max(e,8)/4;case Ol:case zl:return Math.max(i,8)*Math.max(e,8)/2;case Vl:case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sc:case rc:case oc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ac:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case cc:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mg(i){switch(i){case ai:case Oh:return{byteLength:1,components:1};case zr:case Bh:case kr:return{byteLength:2,components:1};case Pl:case Ll:return{byteLength:2,components:4};case cs:case Il:case Zn:return{byteLength:4,components:1};case zh:case kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function bp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _g(i){let e=new WeakMap;function t(a,c){let h=a.array,l=a.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,l),a.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,h){let l=c.array,u=c.updateRanges;if(i.bindBuffer(h,a),u.length===0)i.bufferSubData(h,0,l);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let _=u[d];i.bufferSubData(h,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var xg=`#ifdef USE_ALPHAHASH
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
#endif`,vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tg=`#ifdef USE_AOMAP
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
#endif`,wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eg=`#ifdef USE_BATCHING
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
#endif`,Ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pg=`#ifdef USE_IRIDESCENCE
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
#endif`,Lg=`#ifdef USE_BUMPMAP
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Og=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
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
} // validated`,Hg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gg=`vec3 transformedNormal = objectNormal;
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
#endif`,Zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r0=`#ifdef USE_GRADIENTMAP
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
}`,o0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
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
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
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
#endif`,g0=`struct PhysicalMaterial {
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
}`,_0=`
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A0=`#if defined( USE_POINTS_UV )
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
#endif`,R0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,L0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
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
#endif`,N0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k0=`#ifdef USE_NORMALMAP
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
#endif`,V0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,__=`varying vec2 vUv;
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
}`,v_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,S_=`#include <common>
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
}`,E_=`#define DISTANCE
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
}`,I_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,N_=`#define LAMBERT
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
}`,U_=`#define MATCAP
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
}`,F_=`#define MATCAP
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
}`,B_=`#define NORMAL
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
}`,H_=`#define STANDARD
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
}`,X_=`uniform float size;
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
}`,q_=`uniform vec3 diffuse;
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
}`,Z_=`uniform vec3 color;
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
}`,K_=`uniform float rotation;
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
}`,j_=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:xg,alphahash_pars_fragment:yg,alphamap_fragment:vg,alphamap_pars_fragment:Mg,alphatest_fragment:bg,alphatest_pars_fragment:Sg,aomap_fragment:Tg,aomap_pars_fragment:wg,batching_pars_vertex:Eg,batching_vertex:Ag,begin_vertex:Rg,beginnormal_vertex:Cg,bsdfs:Ig,iridescence_fragment:Pg,bumpmap_pars_fragment:Lg,clipping_planes_fragment:Dg,clipping_planes_pars_fragment:Ng,clipping_planes_pars_vertex:Ug,clipping_planes_vertex:Fg,color_fragment:Og,color_pars_fragment:Bg,color_pars_vertex:zg,color_vertex:kg,common:Vg,cube_uv_reflection_fragment:Hg,defaultnormal_vertex:Gg,displacementmap_pars_vertex:Wg,displacementmap_vertex:Xg,emissivemap_fragment:qg,emissivemap_pars_fragment:Yg,colorspace_fragment:Zg,colorspace_pars_fragment:Kg,envmap_fragment:jg,envmap_common_pars_fragment:Jg,envmap_pars_fragment:$g,envmap_pars_vertex:Qg,envmap_physical_pars_fragment:h0,envmap_vertex:e0,fog_vertex:t0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:s0,gradientmap_pars_fragment:r0,lightmap_pars_fragment:o0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:l0,lights_pars_begin:c0,lights_toon_fragment:u0,lights_toon_pars_fragment:f0,lights_phong_fragment:d0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:_0,lights_fragment_maps:x0,lights_fragment_end:y0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:M0,logdepthbuf_pars_vertex:b0,logdepthbuf_vertex:S0,map_fragment:T0,map_pars_fragment:w0,map_particle_fragment:E0,map_particle_pars_fragment:A0,metalnessmap_fragment:R0,metalnessmap_pars_fragment:C0,morphinstance_vertex:I0,morphcolor_vertex:P0,morphnormal_vertex:L0,morphtarget_pars_vertex:D0,morphtarget_vertex:N0,normal_fragment_begin:U0,normal_fragment_maps:F0,normal_pars_fragment:O0,normal_pars_vertex:B0,normal_vertex:z0,normalmap_pars_fragment:k0,clearcoat_normal_fragment_begin:V0,clearcoat_normal_fragment_maps:H0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:W0,opaque_fragment:X0,packing:q0,premultiplied_alpha_fragment:Y0,project_vertex:Z0,dithering_fragment:K0,dithering_pars_fragment:j0,roughnessmap_fragment:J0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:e_,shadowmap_vertex:t_,shadowmask_pars_fragment:n_,skinbase_vertex:i_,skinning_pars_vertex:s_,skinning_vertex:r_,skinnormal_vertex:o_,specularmap_fragment:a_,specularmap_pars_fragment:l_,tonemapping_fragment:c_,tonemapping_pars_fragment:h_,transmission_fragment:u_,transmission_pars_fragment:f_,uv_pars_fragment:d_,uv_pars_vertex:p_,uv_vertex:m_,worldpos_vertex:g_,background_vert:__,background_frag:x_,backgroundCube_vert:y_,backgroundCube_frag:v_,cube_vert:M_,cube_frag:b_,depth_vert:S_,depth_frag:T_,distanceRGBA_vert:w_,distanceRGBA_frag:E_,equirect_vert:A_,equirect_frag:R_,linedashed_vert:C_,linedashed_frag:I_,meshbasic_vert:P_,meshbasic_frag:L_,meshlambert_vert:D_,meshlambert_frag:N_,meshmatcap_vert:U_,meshmatcap_frag:F_,meshnormal_vert:O_,meshnormal_frag:B_,meshphong_vert:z_,meshphong_frag:k_,meshphysical_vert:V_,meshphysical_frag:H_,meshtoon_vert:G_,meshtoon_frag:W_,points_vert:X_,points_frag:q_,shadow_vert:Y_,shadow_frag:Z_,sprite_vert:K_,sprite_frag:j_},Ne={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},vi={basic:{uniforms:fn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:fn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:fn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:fn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:fn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:fn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:fn([Ne.points,Ne.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:fn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:fn([Ne.common,Ne.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:fn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:fn([Ne.sprite,Ne.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:fn([Ne.common,Ne.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:fn([Ne.lights,Ne.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};vi.physical={uniforms:fn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var uc={r:0,b:0,g:0},Ws=new ri,J_=new ot;function $_(i,e,t,n,s,r,o){let a=new Ze(0),c=r===!0?0:1,h,l,u=null,f=0,d=null;function p(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function _(M){let x=!1,C=p(M);C===null?m(a,c):C&&C.isColor&&(m(C,1),x=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,x){let C=p(x);C&&(C.isCubeTexture||C.mapping===Ko)?(l===void 0&&(l=new Gt(new is(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Gs(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Ws.copy(x.backgroundRotation),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),l.material.uniforms.envMap.value=C,l.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(Ws)),l.material.toneMapped=St.getTransfer(C.colorSpace)!==Dt,(u!==C||f!==C.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=C,f=C.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):C&&C.isTexture&&(h===void 0&&(h=new Gt(new qn(2,2),new hn({name:"BackgroundMaterial",uniforms:Gs(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=C,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=St.getTransfer(C.colorSpace)!==Dt,C.matrixAutoUpdate===!0&&C.updateMatrix(),h.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||f!==C.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,f=C.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function m(M,x){M.getRGB(uc,Jh(i)),n.buffers.color.setClear(uc.r,uc.g,uc.b,x,o)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:_,addToRenderList:g,dispose:b}}function Q_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(w,I,V,Y,te){let $=!1,ie=u(Y,V,I);r!==ie&&(r=ie,h(r.object)),$=d(w,Y,V,te),$&&p(w,Y,V,te),te!==null&&e.update(te,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,x(w,I,V,Y),te!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function c(){return i.createVertexArray()}function h(w){return i.bindVertexArray(w)}function l(w){return i.deleteVertexArray(w)}function u(w,I,V){let Y=V.wireframe===!0,te=n[w.id];te===void 0&&(te={},n[w.id]=te);let $=te[I.id];$===void 0&&($={},te[I.id]=$);let ie=$[Y];return ie===void 0&&(ie=f(c()),$[Y]=ie),ie}function f(w){let I=[],V=[],Y=[];for(let te=0;te<t;te++)I[te]=0,V[te]=0,Y[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:Y,object:w,attributes:{},index:null}}function d(w,I,V,Y){let te=r.attributes,$=I.attributes,ie=0,_e=V.getAttributes();for(let Q in _e)if(_e[Q].location>=0){let De=te[Q],re=$[Q];if(re===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(re=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(re=w.instanceColor)),De===void 0||De.attribute!==re||re&&De.data!==re.data)return!0;ie++}return r.attributesNum!==ie||r.index!==Y}function p(w,I,V,Y){let te={},$=I.attributes,ie=0,_e=V.getAttributes();for(let Q in _e)if(_e[Q].location>=0){let De=$[Q];De===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(De=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(De=w.instanceColor));let re={};re.attribute=De,De&&De.data&&(re.data=De.data),te[Q]=re,ie++}r.attributes=te,r.attributesNum=ie,r.index=Y}function _(){let w=r.newAttributes;for(let I=0,V=w.length;I<V;I++)w[I]=0}function g(w){m(w,0)}function m(w,I){let V=r.newAttributes,Y=r.enabledAttributes,te=r.attributeDivisors;V[w]=1,Y[w]===0&&(i.enableVertexAttribArray(w),Y[w]=1),te[w]!==I&&(i.vertexAttribDivisor(w,I),te[w]=I)}function b(){let w=r.newAttributes,I=r.enabledAttributes;for(let V=0,Y=I.length;V<Y;V++)I[V]!==w[V]&&(i.disableVertexAttribArray(V),I[V]=0)}function M(w,I,V,Y,te,$,ie){ie===!0?i.vertexAttribIPointer(w,I,V,te,$):i.vertexAttribPointer(w,I,V,Y,te,$)}function x(w,I,V,Y){_();let te=Y.attributes,$=V.getAttributes(),ie=I.defaultAttributeValues;for(let _e in $){let Q=$[_e];if(Q.location>=0){let Ie=te[_e];if(Ie===void 0&&(_e==="instanceMatrix"&&w.instanceMatrix&&(Ie=w.instanceMatrix),_e==="instanceColor"&&w.instanceColor&&(Ie=w.instanceColor)),Ie!==void 0){let De=Ie.normalized,re=Ie.itemSize,he=e.get(Ie);if(he===void 0)continue;let Fe=he.buffer,je=he.type,Xe=he.bytesPerElement,j=je===i.INT||je===i.UNSIGNED_INT||Ie.gpuType===Il;if(Ie.isInterleavedBufferAttribute){let ce=Ie.data,Ae=ce.stride,Ee=Ie.offset;if(ce.isInstancedInterleavedBuffer){for(let se=0;se<Q.locationSize;se++)m(Q.location+se,ce.meshPerAttribute);w.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let se=0;se<Q.locationSize;se++)g(Q.location+se);i.bindBuffer(i.ARRAY_BUFFER,Fe);for(let se=0;se<Q.locationSize;se++)M(Q.location+se,re/Q.locationSize,je,De,Ae*Xe,(Ee+re/Q.locationSize*se)*Xe,j)}else{if(Ie.isInstancedBufferAttribute){for(let ce=0;ce<Q.locationSize;ce++)m(Q.location+ce,Ie.meshPerAttribute);w.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let ce=0;ce<Q.locationSize;ce++)g(Q.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Fe);for(let ce=0;ce<Q.locationSize;ce++)M(Q.location+ce,re/Q.locationSize,je,De,re*Xe,re/Q.locationSize*ce*Xe,j)}}else if(ie!==void 0){let De=ie[_e];if(De!==void 0)switch(De.length){case 2:i.vertexAttrib2fv(Q.location,De);break;case 3:i.vertexAttrib3fv(Q.location,De);break;case 4:i.vertexAttrib4fv(Q.location,De);break;default:i.vertexAttrib1fv(Q.location,De)}}}}b()}function C(){D();for(let w in n){let I=n[w];for(let V in I){let Y=I[V];for(let te in Y)l(Y[te].object),delete Y[te];delete I[V]}delete n[w]}}function A(w){if(n[w.id]===void 0)return;let I=n[w.id];for(let V in I){let Y=I[V];for(let te in Y)l(Y[te].object),delete Y[te];delete I[V]}delete n[w.id]}function P(w){for(let I in n){let V=n[I];if(V[w.id]===void 0)continue;let Y=V[w.id];for(let te in Y)l(Y[te].object),delete Y[te];delete V[w.id]}}function D(){v(),o=!0,r!==s&&(r=s,h(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:v,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function ex(i,e,t){let n;function s(h){n=h}function r(h,l){i.drawArrays(n,h,l),t.update(l,n,1)}function o(h,l,u){u!==0&&(i.drawArraysInstanced(n,h,l,u),t.update(l,n,u))}function a(h,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,l,0,u);let d=0;for(let p=0;p<u;p++)d+=l[p];t.update(d,n,1)}function c(h,l,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<h.length;p++)o(h[p],l[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,h,0,l,0,f,0,u);let p=0;for(let _=0;_<u;_++)p+=l[_]*f[_];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function tx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Fn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let D=P===kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==ai&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Zn&&!D)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",l=c(h);l!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=p>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:C,maxSamples:A}}function nx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Wn,a=new ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=l(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?l(null):h();else{let b=r?0:n,M=b*4,x=m.clippingState||null;c.value=x,x=l(p,f,M,d);for(let C=0;C!==M;++C)x[C]=t[C];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(u,f,d,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let m=d+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,x=d;M!==_;++M,x+=4)o.copy(u[M]).applyMatrix4(b,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function ix(i){let e=new WeakMap;function t(o,a){return a===Or?o.mapping=ks:a===Rl&&(o.mapping=Vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Or||a===Rl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new Qa(c.height);return h.fromEquirectangularTexture(i,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Xr=4,Qd=[.125,.215,.35,.446,.526,.582],Ys=20,nu=new zs,ep=new Ze,iu=null,su=0,ru=0,ou=!1,qs=(1+Math.sqrt(5))/2,Wr=1/qs,tp=[new L(-qs,Wr,0),new L(qs,Wr,0),new L(-Wr,0,qs),new L(Wr,0,qs),new L(0,qs,-Wr),new L(0,qs,Wr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],sx=new L,pc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=sx}=r;iu=this._renderer.getRenderTarget(),su=this._renderer.getActiveCubeFace(),ru=this._renderer.getActiveMipmapLevel(),ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(iu,su,ru),this._renderer.xr.enabled=ou,e.scissorTest=!1,fc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===Vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),iu=this._renderer.getRenderTarget(),su=this._renderer.getActiveCubeFace(),ru=this._renderer.getActiveMipmapLevel(),ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:kr,format:Fn,colorSpace:rn,depthBuffer:!1},s=np(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=np(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rx(r)),this._blurMaterial=ox(r,e,t)}return s}_compileMaterial(e){let t=new Gt(this._lodPlanes[0],e);this._renderer.compile(t,nu)}_sceneToCubeUV(e,t,n,s,r){let c=new qt(90,1,t,n),h=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(ep),u.toneMapping=Gi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Bt({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),g=new Gt(new is,_),m=!1,b=e.background;b?b.isColor&&(_.color.copy(b),e.background=null,m=!0):(_.color.copy(ep),m=!0);for(let M=0;M<6;M++){let x=M%3;x===0?(c.up.set(0,h[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+l[M],r.y,r.z)):x===1?(c.up.set(0,0,h[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+l[M],r.z)):(c.up.set(0,h[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+l[M]));let C=this._cubeSize;fc(s,x*C,M>2?C:0,C,C),u.setRenderTarget(s),m&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ks||e.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ip());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;fc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,nu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=tp[(s-r-1)%tp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new Gt(this._lodPlanes[s],h),f=h.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ys-1),_=r/p,g=isFinite(r)?1+Math.floor(l*_):Ys;g>Ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ys}`);let m=[],b=0;for(let P=0;P<Ys;++P){let D=P/_,v=Math.exp(-D*D/2);m.push(v),P===0?b+=v:P<g&&(b+=2*v)}for(let P=0;P<m.length;P++)m[P]=m[P]/b;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=p,f.mipInt.value=M-n;let x=this._sizeLods[s],C=3*x*(s>M-Xr?s-M+Xr:0),A=4*(this._cubeSize-x);fc(t,C,A,3*x,2*x),c.setRenderTarget(t),c.render(u,nu)}};function rx(i){let e=[],t=[],n=[],s=i,r=i-Xr+1+Qd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Xr?c=Qd[o-i+Xr-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),l=-h,u=1+h,f=[l,l,u,l,u,u,l,l,u,u,l,u],d=6,p=6,_=3,g=2,m=1,b=new Float32Array(_*p*d),M=new Float32Array(g*p*d),x=new Float32Array(m*p*d);for(let A=0;A<d;A++){let P=A%3*2/3-1,D=A>2?0:-1,v=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];b.set(v,_*p*A),M.set(f,g*p*A);let w=[A,A,A,A,A,A];x.set(w,m*p*A)}let C=new zt;C.setAttribute("position",new Ft(b,_)),C.setAttribute("uv",new Ft(M,g)),C.setAttribute("faceIndex",new Ft(x,m)),e.push(C),s>Xr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function np(i,e,t){let n=new pi(i,e,t);return n.texture.mapping=Ko,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ox(i,e,t){let n=new Float32Array(Ys),s=new L(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:Ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gu(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function ip(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gu(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function sp(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function gu(){return`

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
	`}function ax(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===Or||c===Rl,l=c===ks||c===Vs;if(h||l){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new pc(i)),u=h?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return h&&d&&d.height>0||l&&d&&s(d)?(t===null&&(t=new pc(i)),u=h?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,h=6;for(let l=0;l<h;l++)a[l]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function lx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cx(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function h(u){let f=[],d=u.index,p=u.attributes.position,_=0;if(d!==null){let b=d.array;_=d.version;for(let M=0,x=b.length;M<x;M+=3){let C=b[M+0],A=b[M+1],P=b[M+2];f.push(C,A,A,P,P,C)}}else if(p!==void 0){let b=p.array;_=p.version;for(let M=0,x=b.length/3-1;M<x;M+=3){let C=M+0,A=M+1,P=M+2;f.push(C,A,A,P,P,C)}}else return;let g=new(jh(f)?To:So)(f,1);g.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function l(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:l}}function hx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function h(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function l(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function u(f,d,p,_){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)h(f[m]/o,d[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,p);let m=0;for(let b=0;b<p;b++)m+=d[b]*_[b];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function ux(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function fx(i,e,t){let n=new WeakMap,s=new At;function r(o,a,c){let h=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=l!==void 0?l.length:0,f=n.get(a);if(f===void 0||f.count!==u){let v=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let x=a.attributes.position.count*M,C=1;x>e.maxTextureSize&&(C=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*C*4*u),P=new bo(A,x,C,u);P.type=Zn,P.needsUpdate=!0;let D=M*4;for(let w=0;w<u;w++){let I=g[w],V=m[w],Y=b[w],te=x*C*4*w;for(let $=0;$<I.count;$++){let ie=$*D;d===!0&&(s.fromBufferAttribute(I,$),A[te+ie+0]=s.x,A[te+ie+1]=s.y,A[te+ie+2]=s.z,A[te+ie+3]=0),p===!0&&(s.fromBufferAttribute(V,$),A[te+ie+4]=s.x,A[te+ie+5]=s.y,A[te+ie+6]=s.z,A[te+ie+7]=0),_===!0&&(s.fromBufferAttribute(Y,$),A[te+ie+8]=s.x,A[te+ie+9]=s.y,A[te+ie+10]=s.z,A[te+ie+11]=Y.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new ze(x,C)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<h.length;_++)d+=h[_];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function dx(i,e,t,n){let s=new WeakMap;function r(c){let h=n.render.frame,l=c.geometry,u=e.get(c,l);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var Sp=new Zt,rp=new Fo(1,1),Tp=new bo,wp=new Ja,Ep=new Eo,op=[],ap=[],lp=new Float32Array(16),cp=new Float32Array(9),hp=new Float32Array(4);function Yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=op[s];if(r===void 0&&(r=new Float32Array(s),op[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gc(i,e){let t=ap[e];t===void 0&&(t=new Int32Array(e),ap[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function px(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;hp.set(n),i.uniformMatrix2fv(this.addr,!1,hp),$t(t,n)}}function yx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;cp.set(n),i.uniformMatrix3fv(this.addr,!1,cp),$t(t,n)}}function vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;lp.set(n),i.uniformMatrix4fv(this.addr,!1,lp),$t(t,n)}}function Mx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function wx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function Cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rp.compareFunction=qh,r=rp):r=Sp,t.setTexture2D(e||r,s)}function Ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wp,s)}function Px(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ep,s)}function Lx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Tp,s)}function Dx(i){switch(i){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return _x;case 35674:return xx;case 35675:return yx;case 35676:return vx;case 5124:case 35670:return Mx;case 35667:case 35671:return bx;case 35668:case 35672:return Sx;case 35669:case 35673:return Tx;case 5125:return wx;case 36294:return Ex;case 36295:return Ax;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Lx}}function Nx(i,e){i.uniform1fv(this.addr,e)}function Ux(i,e){let t=Yr(e,this.size,2);i.uniform2fv(this.addr,t)}function Fx(i,e){let t=Yr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ox(i,e){let t=Yr(e,this.size,4);i.uniform4fv(this.addr,t)}function Bx(i,e){let t=Yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function zx(i,e){let t=Yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kx(i,e){let t=Yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Vx(i,e){i.uniform1iv(this.addr,e)}function Hx(i,e){i.uniform2iv(this.addr,e)}function Gx(i,e){i.uniform3iv(this.addr,e)}function Wx(i,e){i.uniform4iv(this.addr,e)}function Xx(i,e){i.uniform1uiv(this.addr,e)}function qx(i,e){i.uniform2uiv(this.addr,e)}function Yx(i,e){i.uniform3uiv(this.addr,e)}function Zx(i,e){i.uniform4uiv(this.addr,e)}function Kx(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Sp,r[o])}function jx(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||wp,r[o])}function Jx(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ep,r[o])}function $x(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Tp,r[o])}function Qx(i){switch(i){case 5126:return Nx;case 35664:return Ux;case 35665:return Fx;case 35666:return Ox;case 35674:return Bx;case 35675:return zx;case 35676:return kx;case 5124:case 35670:return Vx;case 35667:case 35671:return Hx;case 35668:case 35672:return Gx;case 35669:case 35673:return Wx;case 5125:return Xx;case 36294:return qx;case 36295:return Yx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return $x}}var lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dx(t.type)}},cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qx(t.type)}},hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},au=/(\w+)(\])?(\[|\.)?/g;function up(i,e){i.seq.push(e),i.map[e.id]=e}function ey(i,e,t){let n=i.name,s=n.length;for(au.lastIndex=0;;){let r=au.exec(n),o=au.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){up(t,h===void 0?new lu(a,i,e):new cu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new hu(a),up(t,u)),t=u}}}var qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);ey(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function fp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ty=37297,ny=0;function iy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var dp=new ft;function sy(i){St._getMatrix(dp,St.workingColorSpace,i);let e=`mat3( ${dp.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case vo:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+iy(i.getShaderSource(e),a)}else return r}function ry(i,e){let t=sy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function oy(i,e){let t;switch(e){case Rd:t="Linear";break;case Cd:t="Reinhard";break;case Id:t="Cineon";break;case Al:t="ACESFilmic";break;case Ld:t="AgX";break;case Dd:t="Neutral";break;case Pd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dc=new L;function ay(){St.getLuminanceCoefficients(dc);let i=dc.x.toFixed(4),e=dc.y.toFixed(4),t=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ly(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function cy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ta(i){return i!==""}function mp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function uu(i){return i.replace(uy,dy)}var fy=new Map;function dy(i,e){let t=mt[e];if(t===void 0){let n=fy.get(e);if(n!==void 0)t=mt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return uu(t)}var py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(i){return i.replace(py,my)}function my(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xp(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Lh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===yl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function _y(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ks:case Vs:e="ENVMAP_TYPE_CUBE";break;case Ko:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Vs:e="ENVMAP_MODE_REFRACTION";break}return e}function yy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Uh:e="ENVMAP_BLENDING_MULTIPLY";break;case Ed:e="ENVMAP_BLENDING_MIX";break;case Ad:e="ENVMAP_BLENDING_ADD";break}return e}function vy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function My(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=gy(t),h=_y(t),l=xy(t),u=yy(t),f=vy(t),d=ly(t),p=cy(r),_=s.createProgram(),g,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ta).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ta).join(`
`),m.length>0&&(m+=`
`)):(g=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),m=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?mt.tonemapping_pars_fragment:"",t.toneMapping!==Gi?oy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,ry("linearToOutputTexel",t.outputColorSpace),ay(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),o=uu(o),o=mp(o,t),o=gp(o,t),a=uu(a),a=mp(a,t),a=gp(a,t),o=_p(o),a=_p(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=b+g+o,x=b+m+a,C=fp(s,s.VERTEX_SHADER,M),A=fp(s,s.FRAGMENT_SHADER,x);s.attachShader(_,C),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(I){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(_)||"",Y=s.getShaderInfoLog(C)||"",te=s.getShaderInfoLog(A)||"",$=V.trim(),ie=Y.trim(),_e=te.trim(),Q=!0,Ie=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,C,A);else{let De=pp(s,C,"vertex"),re=pp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+$+`
`+De+`
`+re)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(ie===""||_e==="")&&(Ie=!1);Ie&&(I.diagnostics={runnable:Q,programLog:$,vertexShader:{log:ie,prefix:g},fragmentShader:{log:_e,prefix:m}})}s.deleteShader(C),s.deleteShader(A),D=new qr(s,_),v=hy(s,_)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let v;this.getAttributes=function(){return v===void 0&&P(this),v};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,ty)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ny++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=A,this}var by=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new du(e),t.set(e,n)),n}},du=class{constructor(e){this.id=by++,this.code=e,this.usedTimes=0}};function Sy(i,e,t,n,s,r,o){let a=new Ar,c=new fu,h=new Set,l=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return h.add(v),v===0?"uv":`uv${v}`}function g(v,w,I,V,Y){let te=V.fog,$=Y.geometry,ie=v.isMeshStandardMaterial?V.environment:null,_e=(v.isMeshStandardMaterial?t:e).get(v.envMap||ie),Q=_e&&_e.mapping===Ko?_e.image.height:null,Ie=p[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let De=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,re=De!==void 0?De.length:0,he=0;$.morphAttributes.position!==void 0&&(he=1),$.morphAttributes.normal!==void 0&&(he=2),$.morphAttributes.color!==void 0&&(he=3);let Fe,je,Xe,j;if(Ie){let Ke=vi[Ie];Fe=Ke.vertexShader,je=Ke.fragmentShader}else Fe=v.vertexShader,je=v.fragmentShader,c.update(v),Xe=c.getVertexShaderID(v),j=c.getFragmentShaderID(v);let ce=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Ee=Y.isInstancedMesh===!0,se=Y.isBatchedMesh===!0,Be=!!v.map,$e=!!v.matcap,S=!!_e,J=!!v.aoMap,q=!!v.lightMap,oe=!!v.bumpMap,ge=!!v.normalMap,ye=!!v.displacementMap,me=!!v.emissiveMap,Je=!!v.metalnessMap,ct=!!v.roughnessMap,pt=v.anisotropy>0,R=v.clearcoat>0,y=v.dispersion>0,W=v.iridescence>0,ne=v.sheen>0,de=v.transmission>0,ee=pt&&!!v.anisotropyMap,ve=R&&!!v.clearcoatMap,ue=R&&!!v.clearcoatNormalMap,Ce=R&&!!v.clearcoatRoughnessMap,Oe=W&&!!v.iridescenceMap,fe=W&&!!v.iridescenceThicknessMap,Te=ne&&!!v.sheenColorMap,Ge=ne&&!!v.sheenRoughnessMap,He=!!v.specularMap,be=!!v.specularColorMap,lt=!!v.specularIntensityMap,B=de&&!!v.transmissionMap,Se=de&&!!v.thicknessMap,E=!!v.gradientMap,F=!!v.alphaMap,U=v.alphaTest>0,k=!!v.alphaHash,ae=!!v.extensions,Me=Gi;v.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Me=i.toneMapping);let tt={shaderID:Ie,shaderType:v.type,shaderName:v.name,vertexShader:Fe,fragmentShader:je,defines:v.defines,customVertexShaderID:Xe,customFragmentShaderID:j,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:se,batchingColor:se&&Y._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&Y.instanceColor!==null,instancingMorph:Ee&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:rn,alphaToCoverage:!!v.alphaToCoverage,map:Be,matcap:$e,envMap:S,envMapMode:S&&_e.mapping,envMapCubeUVHeight:Q,aoMap:J,lightMap:q,bumpMap:oe,normalMap:ge,displacementMap:f&&ye,emissiveMap:me,normalMapObjectSpace:ge&&v.normalMapType===Bd,normalMapTangentSpace:ge&&v.normalMapType===Xh,metalnessMap:Je,roughnessMap:ct,anisotropy:pt,anisotropyMap:ee,clearcoat:R,clearcoatMap:ve,clearcoatNormalMap:ue,clearcoatRoughnessMap:Ce,dispersion:y,iridescence:W,iridescenceMap:Oe,iridescenceThicknessMap:fe,sheen:ne,sheenColorMap:Te,sheenRoughnessMap:Ge,specularMap:He,specularColorMap:be,specularIntensityMap:lt,transmission:de,transmissionMap:B,thicknessMap:Se,gradientMap:E,opaque:v.transparent===!1&&v.blending===Rs&&v.alphaToCoverage===!1,alphaMap:F,alphaTest:U,alphaHash:k,combine:v.combine,mapUv:Be&&_(v.map.channel),aoMapUv:J&&_(v.aoMap.channel),lightMapUv:q&&_(v.lightMap.channel),bumpMapUv:oe&&_(v.bumpMap.channel),normalMapUv:ge&&_(v.normalMap.channel),displacementMapUv:ye&&_(v.displacementMap.channel),emissiveMapUv:me&&_(v.emissiveMap.channel),metalnessMapUv:Je&&_(v.metalnessMap.channel),roughnessMapUv:ct&&_(v.roughnessMap.channel),anisotropyMapUv:ee&&_(v.anisotropyMap.channel),clearcoatMapUv:ve&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:ue&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&_(v.sheenRoughnessMap.channel),specularMapUv:He&&_(v.specularMap.channel),specularColorMapUv:be&&_(v.specularColorMap.channel),specularIntensityMapUv:lt&&_(v.specularIntensityMap.channel),transmissionMapUv:B&&_(v.transmissionMap.channel),thicknessMapUv:Se&&_(v.thicknessMap.channel),alphaMapUv:F&&_(v.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ge||pt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!$.attributes.uv&&(Be||F),fog:!!te,useFog:v.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ae,skinning:Y.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:he,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:Be&&v.map.isVideoTexture===!0&&St.getTransfer(v.map.colorSpace)===Dt,decodeVideoTextureEmissive:me&&v.emissiveMap.isVideoTexture===!0&&St.getTransfer(v.emissiveMap.colorSpace)===Dt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===un,flipSided:v.side===Kt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ae&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&v.extensions.multiDraw===!0||se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return tt.vertexUv1s=h.has(1),tt.vertexUv2s=h.has(2),tt.vertexUv3s=h.has(3),h.clear(),tt}function m(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)w.push(I),w.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(b(w,v),M(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function b(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function M(v,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),v.push(a.mask)}function x(v){let w=p[v.type],I;if(w){let V=vi[w];I=Kd.clone(V.uniforms)}else I=v.uniforms;return I}function C(v,w){let I;for(let V=0,Y=l.length;V<Y;V++){let te=l[V];if(te.cacheKey===w){I=te,++I.usedTimes;break}}return I===void 0&&(I=new My(i,w,v,r),l.push(I)),I}function A(v){if(--v.usedTimes===0){let w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),v.destroy()}}function P(v){c.remove(v)}function D(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:C,releaseProgram:A,releaseShaderCache:P,programs:l,dispose:D}}function Ty(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function wy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,p,_,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),e++,m}function a(u,f,d,p,_,g){let m=o(u,f,d,p,_,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function c(u,f,d,p,_,g){let m=o(u,f,d,p,_,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function h(u,f){t.length>1&&t.sort(u||wy),n.length>1&&n.sort(f||yp),s.length>1&&s.sort(f||yp)}function l(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:l,sort:h}}function Ey(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new vp,i.set(n,[o])):s>=r.length?(o=new vp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ay(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ze};break;case"SpotLight":t={position:new L,direction:new L,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Ry(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Cy=0;function Iy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Py(i){let e=new Ay,t=Ry(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new L);let s=new L,r=new ot,o=new ot;function a(h){let l=0,u=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,p=0,_=0,g=0,m=0,b=0,M=0,x=0,C=0,A=0,P=0;h.sort(Iy);for(let v=0,w=h.length;v<w;v++){let I=h[v],V=I.color,Y=I.intensity,te=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)l+=V.r*Y,u+=V.g*Y,f+=V.b*Y;else if(I.isLightProbe){for(let ie=0;ie<9;ie++)n.probe[ie].addScaledVector(I.sh.coefficients[ie],Y);P++}else if(I.isDirectionalLight){let ie=e.get(I);if(ie.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let _e=I.shadow,Q=t.get(I);Q.shadowIntensity=_e.intensity,Q.shadowBias=_e.bias,Q.shadowNormalBias=_e.normalBias,Q.shadowRadius=_e.radius,Q.shadowMapSize=_e.mapSize,n.directionalShadow[d]=Q,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=I.shadow.matrix,b++}n.directional[d]=ie,d++}else if(I.isSpotLight){let ie=e.get(I);ie.position.setFromMatrixPosition(I.matrixWorld),ie.color.copy(V).multiplyScalar(Y),ie.distance=te,ie.coneCos=Math.cos(I.angle),ie.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),ie.decay=I.decay,n.spot[_]=ie;let _e=I.shadow;if(I.map&&(n.spotLightMap[C]=I.map,C++,_e.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[_]=_e.matrix,I.castShadow){let Q=t.get(I);Q.shadowIntensity=_e.intensity,Q.shadowBias=_e.bias,Q.shadowNormalBias=_e.normalBias,Q.shadowRadius=_e.radius,Q.shadowMapSize=_e.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=$,x++}_++}else if(I.isRectAreaLight){let ie=e.get(I);ie.color.copy(V).multiplyScalar(Y),ie.halfWidth.set(I.width*.5,0,0),ie.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=ie,g++}else if(I.isPointLight){let ie=e.get(I);if(ie.color.copy(I.color).multiplyScalar(I.intensity),ie.distance=I.distance,ie.decay=I.decay,I.castShadow){let _e=I.shadow,Q=t.get(I);Q.shadowIntensity=_e.intensity,Q.shadowBias=_e.bias,Q.shadowNormalBias=_e.normalBias,Q.shadowRadius=_e.radius,Q.shadowMapSize=_e.mapSize,Q.shadowCameraNear=_e.camera.near,Q.shadowCameraFar=_e.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=$,n.pointShadowMatrix[p]=I.shadow.matrix,M++}n.point[p]=ie,p++}else if(I.isHemisphereLight){let ie=e.get(I);ie.skyColor.copy(I.color).multiplyScalar(Y),ie.groundColor.copy(I.groundColor).multiplyScalar(Y),n.hemi[m]=ie,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==d||D.pointLength!==p||D.spotLength!==_||D.rectAreaLength!==g||D.hemiLength!==m||D.numDirectionalShadows!==b||D.numPointShadows!==M||D.numSpotShadows!==x||D.numSpotMaps!==C||D.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,D.directionalLength=d,D.pointLength=p,D.spotLength=_,D.rectAreaLength=g,D.hemiLength=m,D.numDirectionalShadows=b,D.numPointShadows=M,D.numSpotShadows=x,D.numSpotMaps=C,D.numLightProbes=P,n.version=Cy++)}function c(h,l){let u=0,f=0,d=0,p=0,_=0,g=l.matrixWorldInverse;for(let m=0,b=h.length;m<b;m++){let M=h[m];if(M.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(M.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function Mp(i){let e=new Py(i),t=[],n=[];function s(l){h.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function o(l){n.push(l)}function a(){e.setup(t)}function c(l){e.setupView(t,l)}let h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ly(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Mp(i),e.set(s,[a])):r>=o.length?(a=new Mp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ny=`uniform sampler2D shadow_pass;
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
}`;function Uy(i,e,t){let n=new Ir,s=new ze,r=new ze,o=new At,a=new hl({depthPacking:Od}),c=new ul,h={},l=t.maxTextureSize,u={[si]:Kt,[Kt]:si,[un]:un},f=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:Dy,fragmentShader:Ny}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new zt;p.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Gt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lh;let m=this.type;this.render=function(A,P,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let v=i.getRenderTarget(),w=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Hi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let Y=m!==yi&&this.type===yi,te=m===yi&&this.type!==yi;for(let $=0,ie=A.length;$<ie;$++){let _e=A[$],Q=_e.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",_e,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let Ie=Q.getFrameExtents();if(s.multiply(Ie),r.copy(Q.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/Ie.x),s.x=r.x*Ie.x,Q.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/Ie.y),s.y=r.y*Ie.y,Q.mapSize.y=r.y)),Q.map===null||Y===!0||te===!0){let re=this.type!==yi?{minFilter:sn,magFilter:sn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new pi(s.x,s.y,re),Q.map.texture.name=_e.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let De=Q.getViewportCount();for(let re=0;re<De;re++){let he=Q.getViewport(re);o.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),V.viewport(o),Q.updateMatrices(_e,re),n=Q.getFrustum(),x(P,D,Q.camera,_e,this.type)}Q.isPointLightShadow!==!0&&this.type===yi&&b(Q,D),Q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(v,w,I)};function b(A,P){let D=e.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new pi(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,D,f,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,D,d,_,null)}function M(A,P,D,v){let w=null,I=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)w=I;else if(w=D.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let V=w.uuid,Y=P.uuid,te=h[V];te===void 0&&(te={},h[V]=te);let $=te[Y];$===void 0&&($=w.clone(),te[Y]=$,P.addEventListener("dispose",C)),w=$}if(w.visible=P.visible,w.wireframe=P.wireframe,v===yi?w.side=P.shadowSide!==null?P.shadowSide:P.side:w.side=P.shadowSide!==null?P.shadowSide:u[P.side],w.alphaMap=P.alphaMap,w.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,w.map=P.map,w.clipShadows=P.clipShadows,w.clippingPlanes=P.clippingPlanes,w.clipIntersection=P.clipIntersection,w.displacementMap=P.displacementMap,w.displacementScale=P.displacementScale,w.displacementBias=P.displacementBias,w.wireframeLinewidth=P.wireframeLinewidth,w.linewidth=P.linewidth,D.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let V=i.properties.get(w);V.light=D}return w}function x(A,P,D,v,w){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===yi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let Y=e.update(A),te=A.material;if(Array.isArray(te)){let $=Y.groups;for(let ie=0,_e=$.length;ie<_e;ie++){let Q=$[ie],Ie=te[Q.materialIndex];if(Ie&&Ie.visible){let De=M(A,Ie,v,w);A.onBeforeShadow(i,A,P,D,Y,De,Q),i.renderBufferDirect(D,null,Y,De,A,Q),A.onAfterShadow(i,A,P,D,Y,De,Q)}}}else if(te.visible){let $=M(A,te,v,w);A.onBeforeShadow(i,A,P,D,Y,$,null),i.renderBufferDirect(D,null,Y,$,A,null),A.onAfterShadow(i,A,P,D,Y,$,null)}}let V=A.children;for(let Y=0,te=V.length;Y<te;Y++)x(V[Y],P,D,v,w)}function C(A){A.target.removeEventListener("dispose",C);for(let D in h){let v=h[D],w=A.target.uuid;w in v&&(v[w].dispose(),delete v[w])}}}var Fy={[vl]:Ml,[bl]:wl,[Sl]:El,[Cs]:Tl,[Ml]:vl,[wl]:bl,[El]:Sl,[Tl]:Cs};function Oy(i,e){function t(){let B=!1,Se=new At,E=null,F=new At(0,0,0,0);return{setMask:function(U){E!==U&&!B&&(i.colorMask(U,U,U,U),E=U)},setLocked:function(U){B=U},setClear:function(U,k,ae,Me,tt){tt===!0&&(U*=Me,k*=Me,ae*=Me),Se.set(U,k,ae,Me),F.equals(Se)===!1&&(i.clearColor(U,k,ae,Me),F.copy(Se))},reset:function(){B=!1,E=null,F.set(-1,0,0,0)}}}function n(){let B=!1,Se=!1,E=null,F=null,U=null;return{setReversed:function(k){if(Se!==k){let ae=e.get("EXT_clip_control");k?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),Se=k;let Me=U;U=null,this.setClear(Me)}},getReversed:function(){return Se},setTest:function(k){k?ce(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(k){E!==k&&!B&&(i.depthMask(k),E=k)},setFunc:function(k){if(Se&&(k=Fy[k]),F!==k){switch(k){case vl:i.depthFunc(i.NEVER);break;case Ml:i.depthFunc(i.ALWAYS);break;case bl:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case Sl:i.depthFunc(i.EQUAL);break;case Tl:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}F=k}},setLocked:function(k){B=k},setClear:function(k){U!==k&&(Se&&(k=1-k),i.clearDepth(k),U=k)},reset:function(){B=!1,E=null,F=null,U=null,Se=!1}}}function s(){let B=!1,Se=null,E=null,F=null,U=null,k=null,ae=null,Me=null,tt=null;return{setTest:function(Ke){B||(Ke?ce(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(Ke){Se!==Ke&&!B&&(i.stencilMask(Ke),Se=Ke)},setFunc:function(Ke,ht,Ve){(E!==Ke||F!==ht||U!==Ve)&&(i.stencilFunc(Ke,ht,Ve),E=Ke,F=ht,U=Ve)},setOp:function(Ke,ht,Ve){(k!==Ke||ae!==ht||Me!==Ve)&&(i.stencilOp(Ke,ht,Ve),k=Ke,ae=ht,Me=Ve)},setLocked:function(Ke){B=Ke},setClear:function(Ke){tt!==Ke&&(i.clearStencil(Ke),tt=Ke)},reset:function(){B=!1,Se=null,E=null,F=null,U=null,k=null,ae=null,Me=null,tt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,h=new WeakMap,l={},u={},f=new WeakMap,d=[],p=null,_=!1,g=null,m=null,b=null,M=null,x=null,C=null,A=null,P=new Ze(0,0,0),D=0,v=!1,w=null,I=null,V=null,Y=null,te=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,_e=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(_e=parseFloat(/^WebGL (\d)/.exec(Q)[1]),ie=_e>=1):Q.indexOf("OpenGL ES")!==-1&&(_e=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),ie=_e>=2);let Ie=null,De={},re=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),Fe=new At().fromArray(re),je=new At().fromArray(he);function Xe(B,Se,E,F){let U=new Uint8Array(4),k=i.createTexture();i.bindTexture(B,k),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ae=0;ae<E;ae++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,F,0,i.RGBA,i.UNSIGNED_BYTE,U):i.texImage2D(Se+ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,U);return k}let j={};j[i.TEXTURE_2D]=Xe(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(Cs),oe(!1),ge(Ph),ce(i.CULL_FACE),J(Hi);function ce(B){l[B]!==!0&&(i.enable(B),l[B]=!0)}function Ae(B){l[B]!==!1&&(i.disable(B),l[B]=!1)}function Ee(B,Se){return u[B]!==Se?(i.bindFramebuffer(B,Se),u[B]=Se,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Se),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function se(B,Se){let E=d,F=!1;if(B){E=f.get(Se),E===void 0&&(E=[],f.set(Se,E));let U=B.textures;if(E.length!==U.length||E[0]!==i.COLOR_ATTACHMENT0){for(let k=0,ae=U.length;k<ae;k++)E[k]=i.COLOR_ATTACHMENT0+k;E.length=U.length,F=!0}}else E[0]!==i.BACK&&(E[0]=i.BACK,F=!0);F&&i.drawBuffers(E)}function Be(B){return p!==B?(i.useProgram(B),p=B,!0):!1}let $e={[ts]:i.FUNC_ADD,[cd]:i.FUNC_SUBTRACT,[hd]:i.FUNC_REVERSE_SUBTRACT};$e[ud]=i.MIN,$e[fd]=i.MAX;let S={[dd]:i.ZERO,[pd]:i.ONE,[md]:i.SRC_COLOR,[qa]:i.SRC_ALPHA,[Md]:i.SRC_ALPHA_SATURATE,[yd]:i.DST_COLOR,[_d]:i.DST_ALPHA,[gd]:i.ONE_MINUS_SRC_COLOR,[Ya]:i.ONE_MINUS_SRC_ALPHA,[vd]:i.ONE_MINUS_DST_COLOR,[xd]:i.ONE_MINUS_DST_ALPHA,[bd]:i.CONSTANT_COLOR,[Sd]:i.ONE_MINUS_CONSTANT_COLOR,[Td]:i.CONSTANT_ALPHA,[wd]:i.ONE_MINUS_CONSTANT_ALPHA};function J(B,Se,E,F,U,k,ae,Me,tt,Ke){if(B===Hi){_===!0&&(Ae(i.BLEND),_=!1);return}if(_===!1&&(ce(i.BLEND),_=!0),B!==ld){if(B!==g||Ke!==v){if((m!==ts||x!==ts)&&(i.blendEquation(i.FUNC_ADD),m=ts,x=ts),Ke)switch(B){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ls:i.blendFunc(i.ONE,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}b=null,M=null,C=null,A=null,P.set(0,0,0),D=0,g=B,v=Ke}return}U=U||Se,k=k||E,ae=ae||F,(Se!==m||U!==x)&&(i.blendEquationSeparate($e[Se],$e[U]),m=Se,x=U),(E!==b||F!==M||k!==C||ae!==A)&&(i.blendFuncSeparate(S[E],S[F],S[k],S[ae]),b=E,M=F,C=k,A=ae),(Me.equals(P)===!1||tt!==D)&&(i.blendColor(Me.r,Me.g,Me.b,tt),P.copy(Me),D=tt),g=B,v=!1}function q(B,Se){B.side===un?Ae(i.CULL_FACE):ce(i.CULL_FACE);let E=B.side===Kt;Se&&(E=!E),oe(E),B.blending===Rs&&B.transparent===!1?J(Hi):J(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let F=B.stencilWrite;a.setTest(F),F&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),me(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(B){w!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),w=B)}function ge(B){B!==od?(ce(i.CULL_FACE),B!==I&&(B===Ph?i.cullFace(i.BACK):B===ad?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),I=B}function ye(B){B!==V&&(ie&&i.lineWidth(B),V=B)}function me(B,Se,E){B?(ce(i.POLYGON_OFFSET_FILL),(Y!==Se||te!==E)&&(i.polygonOffset(Se,E),Y=Se,te=E)):Ae(i.POLYGON_OFFSET_FILL)}function Je(B){B?ce(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function ct(B){B===void 0&&(B=i.TEXTURE0+$-1),Ie!==B&&(i.activeTexture(B),Ie=B)}function pt(B,Se,E){E===void 0&&(Ie===null?E=i.TEXTURE0+$-1:E=Ie);let F=De[E];F===void 0&&(F={type:void 0,texture:void 0},De[E]=F),(F.type!==B||F.texture!==Se)&&(Ie!==E&&(i.activeTexture(E),Ie=E),i.bindTexture(B,Se||j[B]),F.type=B,F.texture=Se)}function R(){let B=De[Ie];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function de(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ce(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Oe(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function fe(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Te(B){Fe.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Fe.copy(B))}function Ge(B){je.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),je.copy(B))}function He(B,Se){let E=h.get(Se);E===void 0&&(E=new WeakMap,h.set(Se,E));let F=E.get(B);F===void 0&&(F=i.getUniformBlockIndex(Se,B.name),E.set(B,F))}function be(B,Se){let F=h.get(Se).get(B);c.get(Se)!==F&&(i.uniformBlockBinding(Se,F,B.__bindingPointIndex),c.set(Se,F))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Ie=null,De={},u={},f=new WeakMap,d=[],p=null,_=!1,g=null,m=null,b=null,M=null,x=null,C=null,A=null,P=new Ze(0,0,0),D=0,v=!1,w=null,I=null,V=null,Y=null,te=null,Fe.set(0,0,i.canvas.width,i.canvas.height),je.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Ae,bindFramebuffer:Ee,drawBuffers:se,useProgram:Be,setBlending:J,setMaterial:q,setFlipSided:oe,setCullFace:ge,setLineWidth:ye,setPolygonOffset:me,setScissorTest:Je,activeTexture:ct,bindTexture:pt,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:W,texImage2D:Oe,texImage3D:fe,updateUBOMapping:He,uniformBlockBinding:be,texStorage2D:ue,texStorage3D:Ce,texSubImage2D:ne,texSubImage3D:de,compressedTexSubImage2D:ee,compressedTexSubImage3D:ve,scissor:Te,viewport:Ge,reset:lt}}function By(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ze,l=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,y){return d?new OffscreenCanvas(R,y):Tr("canvas")}function _(R,y,W){let ne=1,de=pt(R);if((de.width>W||de.height>W)&&(ne=W/Math.max(de.width,de.height)),ne<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ee=Math.floor(ne*de.width),ve=Math.floor(ne*de.height);u===void 0&&(u=p(ee,ve));let ue=y?p(ee,ve):u;return ue.width=ee,ue.height=ve,ue.getContext("2d").drawImage(R,0,0,ee,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ee+"x"+ve+")."),ue}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,y,W,ne,de=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ee=y;if(y===i.RED&&(W===i.FLOAT&&(ee=i.R32F),W===i.HALF_FLOAT&&(ee=i.R16F),W===i.UNSIGNED_BYTE&&(ee=i.R8)),y===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.R8UI),W===i.UNSIGNED_SHORT&&(ee=i.R16UI),W===i.UNSIGNED_INT&&(ee=i.R32UI),W===i.BYTE&&(ee=i.R8I),W===i.SHORT&&(ee=i.R16I),W===i.INT&&(ee=i.R32I)),y===i.RG&&(W===i.FLOAT&&(ee=i.RG32F),W===i.HALF_FLOAT&&(ee=i.RG16F),W===i.UNSIGNED_BYTE&&(ee=i.RG8)),y===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RG8UI),W===i.UNSIGNED_SHORT&&(ee=i.RG16UI),W===i.UNSIGNED_INT&&(ee=i.RG32UI),W===i.BYTE&&(ee=i.RG8I),W===i.SHORT&&(ee=i.RG16I),W===i.INT&&(ee=i.RG32I)),y===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),W===i.UNSIGNED_INT&&(ee=i.RGB32UI),W===i.BYTE&&(ee=i.RGB8I),W===i.SHORT&&(ee=i.RGB16I),W===i.INT&&(ee=i.RGB32I)),y===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),W===i.UNSIGNED_INT&&(ee=i.RGBA32UI),W===i.BYTE&&(ee=i.RGBA8I),W===i.SHORT&&(ee=i.RGBA16I),W===i.INT&&(ee=i.RGBA32I)),y===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),y===i.RGBA){let ve=de?vo:St.getTransfer(ne);W===i.FLOAT&&(ee=i.RGBA32F),W===i.HALF_FLOAT&&(ee=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ee=ve===Dt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(R,y){let W;return R?y===null||y===cs||y===Vr?W=i.DEPTH24_STENCIL8:y===Zn?W=i.DEPTH32F_STENCIL8:y===zr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===cs||y===Vr?W=i.DEPTH_COMPONENT24:y===Zn?W=i.DEPTH_COMPONENT32F:y===zr&&(W=i.DEPTH_COMPONENT16),W}function C(R,y){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==sn&&R.minFilter!==xn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function A(R){let y=R.target;y.removeEventListener("dispose",A),D(y),y.isVideoTexture&&l.delete(y)}function P(R){let y=R.target;y.removeEventListener("dispose",P),w(y)}function D(R){let y=n.get(R);if(y.__webglInit===void 0)return;let W=R.source,ne=f.get(W);if(ne){let de=ne[y.__cacheKey];de.usedTimes--,de.usedTimes===0&&v(R),Object.keys(ne).length===0&&f.delete(W)}n.remove(R)}function v(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let W=R.source,ne=f.get(W);delete ne[y.__cacheKey],o.memory.textures--}function w(R){let y=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(y.__webglFramebuffer[ne]))for(let de=0;de<y.__webglFramebuffer[ne].length;de++)i.deleteFramebuffer(y.__webglFramebuffer[ne][de]);else i.deleteFramebuffer(y.__webglFramebuffer[ne]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ne])}else{if(Array.isArray(y.__webglFramebuffer))for(let ne=0;ne<y.__webglFramebuffer.length;ne++)i.deleteFramebuffer(y.__webglFramebuffer[ne]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ne=0;ne<y.__webglColorRenderbuffer.length;ne++)y.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ne]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let W=R.textures;for(let ne=0,de=W.length;ne<de;ne++){let ee=n.get(W[ne]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(W[ne])}n.remove(R)}let I=0;function V(){I=0}function Y(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function te(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function $(R,y){let W=n.get(R);if(R.isVideoTexture&&Je(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let ne=R.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(W,R,y);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+y)}function ie(R,y){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){j(W,R,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+y)}function _e(R,y){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){j(W,R,y);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+y)}function Q(R,y){let W=n.get(R);if(R.version>0&&W.__version!==R.version){ce(W,R,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+y)}let Ie={[di]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[br]:i.MIRRORED_REPEAT},De={[sn]:i.NEAREST,[Cl]:i.NEAREST_MIPMAP_NEAREST,[Hs]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Br]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},re={[zd]:i.NEVER,[Xd]:i.ALWAYS,[kd]:i.LESS,[qh]:i.LEQUAL,[Vd]:i.EQUAL,[Wd]:i.GEQUAL,[Hd]:i.GREATER,[Gd]:i.NOTEQUAL};function he(R,y){if(y.type===Zn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===xn||y.magFilter===Br||y.magFilter===Hs||y.magFilter===oi||y.minFilter===xn||y.minFilter===Br||y.minFilter===Hs||y.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ie[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ie[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ie[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,De[y.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,De[y.minFilter]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,re[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===sn||y.minFilter!==Hs&&y.minFilter!==oi||y.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Fe(R,y){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",A));let ne=y.source,de=f.get(ne);de===void 0&&(de={},f.set(ne,de));let ee=te(y);if(ee!==R.__cacheKey){de[ee]===void 0&&(de[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),de[ee].usedTimes++;let ve=de[R.__cacheKey];ve!==void 0&&(de[R.__cacheKey].usedTimes--,ve.usedTimes===0&&v(y)),R.__cacheKey=ee,R.__webglTexture=de[ee].texture}return W}function je(R,y,W){return Math.floor(Math.floor(R/W)/y)}function Xe(R,y,W,ne){let ee=R.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,W,ne,y.data);else{ee.sort((fe,Te)=>fe.start-Te.start);let ve=0;for(let fe=1;fe<ee.length;fe++){let Te=ee[ve],Ge=ee[fe],He=Te.start+Te.count,be=je(Ge.start,y.width,4),lt=je(Te.start,y.width,4);Ge.start<=He+1&&be===lt&&je(Ge.start+Ge.count-1,y.width,4)===be?Te.count=Math.max(Te.count,Ge.start+Ge.count-Te.start):(++ve,ee[ve]=Ge)}ee.length=ve+1;let ue=i.getParameter(i.UNPACK_ROW_LENGTH),Ce=i.getParameter(i.UNPACK_SKIP_PIXELS),Oe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let fe=0,Te=ee.length;fe<Te;fe++){let Ge=ee[fe],He=Math.floor(Ge.start/4),be=Math.ceil(Ge.count/4),lt=He%y.width,B=Math.floor(He/y.width),Se=be,E=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,lt,B,Se,E,W,ne,y.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ue),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,Oe)}}function j(R,y,W){let ne=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ne=i.TEXTURE_3D);let de=Fe(R,y),ee=y.source;t.bindTexture(ne,R.__webglTexture,i.TEXTURE0+W);let ve=n.get(ee);if(ee.version!==ve.__version||de===!0){t.activeTexture(i.TEXTURE0+W);let ue=St.getPrimaries(St.workingColorSpace),Ce=y.colorSpace===Wi?null:St.getPrimaries(y.colorSpace),Oe=y.colorSpace===Wi||ue===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let fe=_(y.image,!1,s.maxTextureSize);fe=ct(y,fe);let Te=r.convert(y.format,y.colorSpace),Ge=r.convert(y.type),He=M(y.internalFormat,Te,Ge,y.colorSpace,y.isVideoTexture);he(ne,y);let be,lt=y.mipmaps,B=y.isVideoTexture!==!0,Se=ve.__version===void 0||de===!0,E=ee.dataReady,F=C(y,fe);if(y.isDepthTexture)He=x(y.format===Hr,y.type),Se&&(B?t.texStorage2D(i.TEXTURE_2D,1,He,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,He,fe.width,fe.height,0,Te,Ge,null));else if(y.isDataTexture)if(lt.length>0){B&&Se&&t.texStorage2D(i.TEXTURE_2D,F,He,lt[0].width,lt[0].height);for(let U=0,k=lt.length;U<k;U++)be=lt[U],B?E&&t.texSubImage2D(i.TEXTURE_2D,U,0,0,be.width,be.height,Te,Ge,be.data):t.texImage2D(i.TEXTURE_2D,U,He,be.width,be.height,0,Te,Ge,be.data);y.generateMipmaps=!1}else B?(Se&&t.texStorage2D(i.TEXTURE_2D,F,He,fe.width,fe.height),E&&Xe(y,fe,Te,Ge)):t.texImage2D(i.TEXTURE_2D,0,He,fe.width,fe.height,0,Te,Ge,fe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){B&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,F,He,lt[0].width,lt[0].height,fe.depth);for(let U=0,k=lt.length;U<k;U++)if(be=lt[U],y.format!==Fn)if(Te!==null)if(B){if(E)if(y.layerUpdates.size>0){let ae=tu(be.width,be.height,y.format,y.type);for(let Me of y.layerUpdates){let tt=be.data.subarray(Me*ae/be.data.BYTES_PER_ELEMENT,(Me+1)*ae/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,Me,be.width,be.height,1,Te,tt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,be.width,be.height,fe.depth,Te,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,U,He,be.width,be.height,fe.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?E&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,be.width,be.height,fe.depth,Te,Ge,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,U,He,be.width,be.height,fe.depth,0,Te,Ge,be.data)}else{B&&Se&&t.texStorage2D(i.TEXTURE_2D,F,He,lt[0].width,lt[0].height);for(let U=0,k=lt.length;U<k;U++)be=lt[U],y.format!==Fn?Te!==null?B?E&&t.compressedTexSubImage2D(i.TEXTURE_2D,U,0,0,be.width,be.height,Te,be.data):t.compressedTexImage2D(i.TEXTURE_2D,U,He,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?E&&t.texSubImage2D(i.TEXTURE_2D,U,0,0,be.width,be.height,Te,Ge,be.data):t.texImage2D(i.TEXTURE_2D,U,He,be.width,be.height,0,Te,Ge,be.data)}else if(y.isDataArrayTexture)if(B){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,F,He,fe.width,fe.height,fe.depth),E)if(y.layerUpdates.size>0){let U=tu(fe.width,fe.height,y.format,y.type);for(let k of y.layerUpdates){let ae=fe.data.subarray(k*U/fe.data.BYTES_PER_ELEMENT,(k+1)*U/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,k,fe.width,fe.height,1,Te,Ge,ae)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Te,Ge,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,fe.width,fe.height,fe.depth,0,Te,Ge,fe.data);else if(y.isData3DTexture)B?(Se&&t.texStorage3D(i.TEXTURE_3D,F,He,fe.width,fe.height,fe.depth),E&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Te,Ge,fe.data)):t.texImage3D(i.TEXTURE_3D,0,He,fe.width,fe.height,fe.depth,0,Te,Ge,fe.data);else if(y.isFramebufferTexture){if(Se)if(B)t.texStorage2D(i.TEXTURE_2D,F,He,fe.width,fe.height);else{let U=fe.width,k=fe.height;for(let ae=0;ae<F;ae++)t.texImage2D(i.TEXTURE_2D,ae,He,U,k,0,Te,Ge,null),U>>=1,k>>=1}}else if(lt.length>0){if(B&&Se){let U=pt(lt[0]);t.texStorage2D(i.TEXTURE_2D,F,He,U.width,U.height)}for(let U=0,k=lt.length;U<k;U++)be=lt[U],B?E&&t.texSubImage2D(i.TEXTURE_2D,U,0,0,Te,Ge,be):t.texImage2D(i.TEXTURE_2D,U,He,Te,Ge,be);y.generateMipmaps=!1}else if(B){if(Se){let U=pt(fe);t.texStorage2D(i.TEXTURE_2D,F,He,U.width,U.height)}E&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Ge,fe)}else t.texImage2D(i.TEXTURE_2D,0,He,Te,Ge,fe);g(y)&&m(ne),ve.__version=ee.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ce(R,y,W){if(y.image.length!==6)return;let ne=Fe(R,y),de=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let ee=n.get(de);if(de.version!==ee.__version||ne===!0){t.activeTexture(i.TEXTURE0+W);let ve=St.getPrimaries(St.workingColorSpace),ue=y.colorSpace===Wi?null:St.getPrimaries(y.colorSpace),Ce=y.colorSpace===Wi||ve===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Oe=y.isCompressedTexture||y.image[0].isCompressedTexture,fe=y.image[0]&&y.image[0].isDataTexture,Te=[];for(let k=0;k<6;k++)!Oe&&!fe?Te[k]=_(y.image[k],!0,s.maxCubemapSize):Te[k]=fe?y.image[k].image:y.image[k],Te[k]=ct(y,Te[k]);let Ge=Te[0],He=r.convert(y.format,y.colorSpace),be=r.convert(y.type),lt=M(y.internalFormat,He,be,y.colorSpace),B=y.isVideoTexture!==!0,Se=ee.__version===void 0||ne===!0,E=de.dataReady,F=C(y,Ge);he(i.TEXTURE_CUBE_MAP,y);let U;if(Oe){B&&Se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,F,lt,Ge.width,Ge.height);for(let k=0;k<6;k++){U=Te[k].mipmaps;for(let ae=0;ae<U.length;ae++){let Me=U[ae];y.format!==Fn?He!==null?B?E&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ae,0,0,Me.width,Me.height,He,Me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ae,lt,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?E&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ae,0,0,Me.width,Me.height,He,be,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ae,lt,Me.width,Me.height,0,He,be,Me.data)}}}else{if(U=y.mipmaps,B&&Se){U.length>0&&F++;let k=pt(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,F,lt,k.width,k.height)}for(let k=0;k<6;k++)if(fe){B?E&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Te[k].width,Te[k].height,He,be,Te[k].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,lt,Te[k].width,Te[k].height,0,He,be,Te[k].data);for(let ae=0;ae<U.length;ae++){let tt=U[ae].image[k].image;B?E&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ae+1,0,0,tt.width,tt.height,He,be,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ae+1,lt,tt.width,tt.height,0,He,be,tt.data)}}else{B?E&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,He,be,Te[k]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,lt,He,be,Te[k]);for(let ae=0;ae<U.length;ae++){let Me=U[ae];B?E&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ae+1,0,0,He,be,Me.image[k]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ae+1,lt,He,be,Me.image[k])}}}g(y)&&m(i.TEXTURE_CUBE_MAP),ee.__version=de.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Ae(R,y,W,ne,de,ee){let ve=r.convert(W.format,W.colorSpace),ue=r.convert(W.type),Ce=M(W.internalFormat,ve,ue,W.colorSpace),Oe=n.get(y),fe=n.get(W);if(fe.__renderTarget=y,!Oe.__hasExternalTextures){let Te=Math.max(1,y.width>>ee),Ge=Math.max(1,y.height>>ee);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,ee,Ce,Te,Ge,y.depth,0,ve,ue,null):t.texImage2D(de,ee,Ce,Te,Ge,0,ve,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),me(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,de,fe.__webglTexture,0,ye(y)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,de,fe.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(R,y,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let ne=y.depthTexture,de=ne&&ne.isDepthTexture?ne.type:null,ee=x(y.stencilBuffer,de),ve=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=ye(y);me(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,ee,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,ee,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ee,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,R)}else{let ne=y.textures;for(let de=0;de<ne.length;de++){let ee=ne[de],ve=r.convert(ee.format,ee.colorSpace),ue=r.convert(ee.type),Ce=M(ee.internalFormat,ve,ue,ee.colorSpace),Oe=ye(y);W&&me(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Ce,y.width,y.height):me(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,Ce,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(y.depthTexture);ne.__renderTarget=y,(!ne.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),$(y.depthTexture,0);let de=ne.__webglTexture,ee=ye(y);if(y.depthTexture.format===Sr)me(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(y.depthTexture.format===Hr)me(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function Be(R){let y=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let ne=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ne){let de=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ne.removeEventListener("dispose",de)};ne.addEventListener("dispose",de),y.__depthDisposeCallback=de}y.__boundDepthTexture=ne}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let ne=R.texture.mipmaps;ne&&ne.length>0?se(y.__webglFramebuffer[0],R):se(y.__webglFramebuffer,R)}else if(W){y.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ne]),y.__webglDepthbuffer[ne]===void 0)y.__webglDepthbuffer[ne]=i.createRenderbuffer(),Ee(y.__webglDepthbuffer[ne],R,!1);else{let de=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,ee)}}else{let ne=R.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ee(y.__webglDepthbuffer,R,!1);else{let de=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(R,y,W){let ne=n.get(R);y!==void 0&&Ae(ne.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Be(R)}function S(R){let y=R.texture,W=n.get(R),ne=n.get(y);R.addEventListener("dispose",P);let de=R.textures,ee=R.isWebGLCubeRenderTarget===!0,ve=de.length>1;if(ve||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=y.version,o.memory.textures++),ee){W.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer[ue]=[];for(let Ce=0;Ce<y.mipmaps.length;Ce++)W.__webglFramebuffer[ue][Ce]=i.createFramebuffer()}else W.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer=[];for(let ue=0;ue<y.mipmaps.length;ue++)W.__webglFramebuffer[ue]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ue=0,Ce=de.length;ue<Ce;ue++){let Oe=n.get(de[ue]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&me(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ue=0;ue<de.length;ue++){let Ce=de[ue];W.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ue]);let Oe=r.convert(Ce.format,Ce.colorSpace),fe=r.convert(Ce.type),Te=M(Ce.internalFormat,Oe,fe,Ce.colorSpace,R.isXRRenderTarget===!0),Ge=ye(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,Te,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,W.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),he(i.TEXTURE_CUBE_MAP,y);for(let ue=0;ue<6;ue++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ce=0;Ce<y.mipmaps.length;Ce++)Ae(W.__webglFramebuffer[ue][Ce],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce);else Ae(W.__webglFramebuffer[ue],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(y)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let ue=0,Ce=de.length;ue<Ce;ue++){let Oe=de[ue],fe=n.get(Oe),Te=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Te=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,fe.__webglTexture),he(Te,Oe),Ae(W.__webglFramebuffer,R,Oe,i.COLOR_ATTACHMENT0+ue,Te,0),g(Oe)&&m(Te)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ue=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,ne.__webglTexture),he(ue,y),y.mipmaps&&y.mipmaps.length>0)for(let Ce=0;Ce<y.mipmaps.length;Ce++)Ae(W.__webglFramebuffer[Ce],R,y,i.COLOR_ATTACHMENT0,ue,Ce);else Ae(W.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,ue,0);g(y)&&m(ue),t.unbindTexture()}R.depthBuffer&&Be(R)}function J(R){let y=R.textures;for(let W=0,ne=y.length;W<ne;W++){let de=y[W];if(g(de)){let ee=b(R),ve=n.get(de).__webglTexture;t.bindTexture(ee,ve),m(ee),t.unbindTexture()}}}let q=[],oe=[];function ge(R){if(R.samples>0){if(me(R)===!1){let y=R.textures,W=R.width,ne=R.height,de=i.COLOR_BUFFER_BIT,ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(R),ue=y.length>1;if(ue)for(let Oe=0;Oe<y.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let Ce=R.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Oe=0;Oe<y.length;Oe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Oe]);let fe=n.get(y[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,W,ne,0,0,W,ne,de,i.NEAREST),c===!0&&(q.length=0,oe.length=0,q.push(i.COLOR_ATTACHMENT0+Oe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(q.push(ee),oe.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,oe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Oe=0;Oe<y.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Oe]);let fe=n.get(y[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ye(R){return Math.min(s.maxSamples,R.samples)}function me(R){let y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Je(R){let y=o.render.frame;l.get(R)!==y&&(l.set(R,y),R.update())}function ct(R,y){let W=R.colorSpace,ne=R.format,de=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==rn&&W!==Wi&&(St.getTransfer(W)===Dt?(ne!==Fn||de!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),y}function pt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=Y,this.resetTextureUnits=V,this.setTexture2D=$,this.setTexture2DArray=ie,this.setTexture3D=_e,this.setTextureCube=Q,this.rebindTextures=$e,this.setupRenderTarget=S,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=me}function zy(i,e){function t(n,s=Wi){let r,o=St.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===Pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===Il)return i.INT;if(n===cs)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===kr)return i.HALF_FLOAT;if(n===Vh)return i.ALPHA;if(n===Hh)return i.RGB;if(n===Fn)return i.RGBA;if(n===Sr)return i.DEPTH_COMPONENT;if(n===Hr)return i.DEPTH_STENCIL;if(n===Dl)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===Gh)return i.RG;if(n===Ul)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===jo||n===Jo||n===$o||n===Qo)if(o===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ol||n===Bl||n===zl||n===kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===Hl||n===Gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vl||n===Hl)return o===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Kl||n===jl||n===Jl||n===$l||n===Ql||n===ec||n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ql)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ec)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ic)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sc||n===rc||n===oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sc)return o===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ac||n===lc||n===cc||n===hc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vy=`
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

}`,pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Oo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:ky,fragmentShader:Vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mu=class extends Ni{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,l=null,u=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",g=new pu,m={},b=t.getContextAttributes(),M=null,x=null,C=[],A=[],P=new ze,D=null,v=new qt;v.viewport=new At;let w=new qt;w.viewport=new At;let I=[v,w],V=new xl,Y=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ce=C[j];return ce===void 0&&(ce=new Rr,C[j]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(j){let ce=C[j];return ce===void 0&&(ce=new Rr,C[j]=ce),ce.getGripSpace()},this.getHand=function(j){let ce=C[j];return ce===void 0&&(ce=new Rr,C[j]=ce),ce.getHandSpace()};function $(j){let ce=A.indexOf(j.inputSource);if(ce===-1)return;let Ae=C[ce];Ae!==void 0&&(Ae.update(j.inputSource,j.frame,h||o),Ae.dispatchEvent({type:j.type,data:j.inputSource}))}function ie(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",_e);for(let j=0;j<C.length;j++){let ce=A[j];ce!==null&&(A[j]=null,C[j].disconnect(ce))}Y=null,te=null,g.reset();for(let j in m)delete m[j];e.setRenderTarget(M),d=null,f=null,u=null,s=null,x=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(j){h=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",_e),b.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ee=null,se=null;b.depth&&(se=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=b.stencil?Hr:Sr,Ee=b.stencil?Vr:cs);let Be={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new pi(f.textureWidth,f.textureHeight,{format:Fn,type:ai,depthTexture:new Fo(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ae={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new pi(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),Xe.setContext(s),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function _e(j){for(let ce=0;ce<j.removed.length;ce++){let Ae=j.removed[ce],Ee=A.indexOf(Ae);Ee>=0&&(A[Ee]=null,C[Ee].disconnect(Ae))}for(let ce=0;ce<j.added.length;ce++){let Ae=j.added[ce],Ee=A.indexOf(Ae);if(Ee===-1){for(let Be=0;Be<C.length;Be++)if(Be>=A.length){A.push(Ae),Ee=Be;break}else if(A[Be]===null){A[Be]=Ae,Ee=Be;break}if(Ee===-1)break}let se=C[Ee];se&&se.connect(Ae)}}let Q=new L,Ie=new L;function De(j,ce,Ae){Q.setFromMatrixPosition(ce.matrixWorld),Ie.setFromMatrixPosition(Ae.matrixWorld);let Ee=Q.distanceTo(Ie),se=ce.projectionMatrix.elements,Be=Ae.projectionMatrix.elements,$e=se[14]/(se[10]-1),S=se[14]/(se[10]+1),J=(se[9]+1)/se[5],q=(se[9]-1)/se[5],oe=(se[8]-1)/se[0],ge=(Be[8]+1)/Be[0],ye=$e*oe,me=$e*ge,Je=Ee/(-oe+ge),ct=Je*-oe;if(ce.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ct),j.translateZ(Je),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),se[10]===-1)j.projectionMatrix.copy(ce.projectionMatrix),j.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let pt=$e+Je,R=S+Je,y=ye-ct,W=me+(Ee-ct),ne=J*S/R*pt,de=q*S/R*pt;j.projectionMatrix.makePerspective(y,W,ne,de,pt,R),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function re(j,ce){ce===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ce.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ce=j.near,Ae=j.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(Ae=g.depthFar)),V.near=w.near=v.near=ce,V.far=w.far=v.far=Ae,(Y!==V.near||te!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),Y=V.near,te=V.far),V.layers.mask=j.layers.mask|6,v.layers.mask=V.layers.mask&3,w.layers.mask=V.layers.mask&5;let Ee=j.parent,se=V.cameras;re(V,Ee);for(let Be=0;Be<se.length;Be++)re(se[Be],Ee);se.length===2?De(V,v,w):V.projectionMatrix.copy(v.projectionMatrix),he(j,V,Ee)};function he(j,ce,Ae){Ae===null?j.matrix.copy(ce.matrixWorld):(j.matrix.copy(Ae.matrixWorld),j.matrix.invert(),j.matrix.multiply(ce.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ce.projectionMatrix),j.projectionMatrixInverse.copy(ce.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ls*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(j){return m[j]};let Fe=null;function je(j,ce){if(l=ce.getViewerPose(h||o),p=ce,l!==null){let Ae=l.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Ee=!1;Ae.length!==V.cameras.length&&(V.cameras.length=0,Ee=!0);for(let S=0;S<Ae.length;S++){let J=Ae[S],q=null;if(d!==null)q=d.getViewport(J);else{let ge=u.getViewSubImage(f,J);q=ge.viewport,S===0&&(e.setRenderTargetTextures(x,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(x))}let oe=I[S];oe===void 0&&(oe=new qt,oe.layers.enable(S),oe.viewport=new At,I[S]=oe),oe.matrix.fromArray(J.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(J.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(q.x,q.y,q.width,q.height),S===0&&(V.matrix.copy(oe.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ee===!0&&V.cameras.push(oe)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let S=u.getDepthInformation(Ae[0]);S&&S.isValid&&S.texture&&g.init(S,s.renderState)}if(se&&se.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let S=0;S<Ae.length;S++){let J=Ae[S].camera;if(J){let q=m[J];q||(q=new Oo,m[J]=q);let oe=u.getCameraImage(J);q.sourceTexture=oe}}}}for(let Ae=0;Ae<C.length;Ae++){let Ee=A[Ae],se=C[Ae];Ee!==null&&se!==void 0&&se.update(Ee,ce,h||o)}Fe&&Fe(j,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),p=null}let Xe=new bp;Xe.setAnimationLoop(je),this.setAnimationLoop=function(j){Fe=j},this.dispose=function(){}}},Xs=new ri,Hy=new ot;function Gy(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Jh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,M,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),l(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,b,M):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Kt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Kt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=e.get(m),M=b.envMap,x=b.envMapRotation;M&&(g.envMap.value=M,Xs.copy(x),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),g.envMapRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(Xs)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,b,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Kt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wy(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,M){let x=M.program;n.uniformBlockBinding(b,x)}function h(b,M){let x=s[b.id];x===void 0&&(p(b),x=l(b),s[b.id]=x,b.addEventListener("dispose",g));let C=M.program;n.updateUBOMapping(b,C);let A=e.render.frame;r[b.id]!==A&&(f(b),r[b.id]=A)}function l(b){let M=u();b.__bindingPointIndex=M;let x=i.createBuffer(),C=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let M=s[b.id],x=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,P=x.length;A<P;A++){let D=Array.isArray(x[A])?x[A]:[x[A]];for(let v=0,w=D.length;v<w;v++){let I=D[v];if(d(I,A,v,C)===!0){let V=I.__offset,Y=Array.isArray(I.value)?I.value:[I.value],te=0;for(let $=0;$<Y.length;$++){let ie=Y[$],_e=_(ie);typeof ie=="number"||typeof ie=="boolean"?(I.__data[0]=ie,i.bufferSubData(i.UNIFORM_BUFFER,V+te,I.__data)):ie.isMatrix3?(I.__data[0]=ie.elements[0],I.__data[1]=ie.elements[1],I.__data[2]=ie.elements[2],I.__data[3]=0,I.__data[4]=ie.elements[3],I.__data[5]=ie.elements[4],I.__data[6]=ie.elements[5],I.__data[7]=0,I.__data[8]=ie.elements[6],I.__data[9]=ie.elements[7],I.__data[10]=ie.elements[8],I.__data[11]=0):(ie.toArray(I.__data,te),te+=_e.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,M,x,C){let A=b.value,P=M+"_"+x;if(C[P]===void 0)return typeof A=="number"||typeof A=="boolean"?C[P]=A:C[P]=A.clone(),!0;{let D=C[P];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return C[P]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function p(b){let M=b.uniforms,x=0,C=16;for(let P=0,D=M.length;P<D;P++){let v=Array.isArray(M[P])?M[P]:[M[P]];for(let w=0,I=v.length;w<I;w++){let V=v[w],Y=Array.isArray(V.value)?V.value:[V.value];for(let te=0,$=Y.length;te<$;te++){let ie=Y[te],_e=_(ie),Q=x%C,Ie=Q%_e.boundary,De=Q+Ie;x+=Ie,De!==0&&C-De<_e.storage&&(x+=C-De),V.__data=new Float32Array(_e.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=_e.storage}}}let A=x%C;return A>0&&(x+=C-A),b.__size=x,b.__cache={},this}function _(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:h,dispose:m}}var mc=class{constructor(e={}){let{canvas:t=qd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,b=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,C=!1;this._outputColorSpace=Wt;let A=0,P=0,D=null,v=-1,w=null,I=new At,V=new At,Y=null,te=new Ze(0),$=0,ie=t.width,_e=t.height,Q=1,Ie=null,De=null,re=new At(0,0,ie,_e),he=new At(0,0,ie,_e),Fe=!1,je=new Ir,Xe=!1,j=!1,ce=new ot,Ae=new L,Ee=new At,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function $e(){return D===null?Q:1}let S=n;function J(T,H){return t.getContext(T,H)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",E,!1),t.addEventListener("webglcontextrestored",F,!1),t.addEventListener("webglcontextcreationerror",U,!1),S===null){let H="webgl2";if(S=J(H,T),S===null)throw J(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let q,oe,ge,ye,me,Je,ct,pt,R,y,W,ne,de,ee,ve,ue,Ce,Oe,fe,Te,Ge,He,be,lt;function B(){q=new lx(S),q.init(),He=new zy(S,q),oe=new tx(S,q,e,He),ge=new Oy(S,q),oe.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),ye=new ux(S),me=new Ty,Je=new By(S,q,ge,me,oe,He,ye),ct=new ix(x),pt=new ax(x),R=new _g(S),be=new Q_(S,R),y=new cx(S,R,ye,be),W=new dx(S,y,R,ye),fe=new fx(S,oe,Je),ue=new nx(me),ne=new Sy(x,ct,pt,q,oe,be,ue),de=new Gy(x,me),ee=new Ey,ve=new Ly(q),Oe=new $_(x,ct,pt,ge,W,d,c),Ce=new Uy(x,W,oe),lt=new Wy(S,ye,oe,ge),Te=new ex(S,q,ye),Ge=new hx(S,q,ye),ye.programs=ne.programs,x.capabilities=oe,x.extensions=q,x.properties=me,x.renderLists=ee,x.shadowMap=Ce,x.state=ge,x.info=ye}B();let Se=new mu(x,S);this.xr=Se,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let T=q.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=q.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(T){T!==void 0&&(Q=T,this.setSize(ie,_e,!1))},this.getSize=function(T){return T.set(ie,_e)},this.setSize=function(T,H,K=!0){if(Se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ie=T,_e=H,t.width=Math.floor(T*Q),t.height=Math.floor(H*Q),K===!0&&(t.style.width=T+"px",t.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(ie*Q,_e*Q).floor()},this.setDrawingBufferSize=function(T,H,K){ie=T,_e=H,Q=K,t.width=Math.floor(T*K),t.height=Math.floor(H*K),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(re)},this.setViewport=function(T,H,K,Z){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,H,K,Z),ge.viewport(I.copy(re).multiplyScalar(Q).round())},this.getScissor=function(T){return T.copy(he)},this.setScissor=function(T,H,K,Z){T.isVector4?he.set(T.x,T.y,T.z,T.w):he.set(T,H,K,Z),ge.scissor(V.copy(he).multiplyScalar(Q).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(T){ge.setScissorTest(Fe=T)},this.setOpaqueSort=function(T){Ie=T},this.setTransparentSort=function(T){De=T},this.getClearColor=function(T){return T.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,K=!0){let Z=0;if(T){let G=!1;if(D!==null){let pe=D.texture.format;G=pe===Fl||pe===Ul||pe===Nl}if(G){let pe=D.texture.type,O=pe===ai||pe===cs||pe===zr||pe===Vr||pe===Pl||pe===Ll,X=Oe.getClearColor(),le=Oe.getClearAlpha(),Le=X.r,Pe=X.g,Ue=X.b;O?(p[0]=Le,p[1]=Pe,p[2]=Ue,p[3]=le,S.clearBufferuiv(S.COLOR,0,p)):(_[0]=Le,_[1]=Pe,_[2]=Ue,_[3]=le,S.clearBufferiv(S.COLOR,0,_))}else Z|=S.COLOR_BUFFER_BIT}H&&(Z|=S.DEPTH_BUFFER_BIT),K&&(Z|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",E,!1),t.removeEventListener("webglcontextrestored",F,!1),t.removeEventListener("webglcontextcreationerror",U,!1),Oe.dispose(),ee.dispose(),ve.dispose(),me.dispose(),ct.dispose(),pt.dispose(),W.dispose(),be.dispose(),lt.dispose(),ne.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Ve),Se.removeEventListener("sessionend",Re),nt.stop()};function E(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let T=ye.autoReset,H=Ce.enabled,K=Ce.autoUpdate,Z=Ce.needsUpdate,G=Ce.type;B(),ye.autoReset=T,Ce.enabled=H,Ce.autoUpdate=K,Ce.needsUpdate=Z,Ce.type=G}function U(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function k(T){let H=T.target;H.removeEventListener("dispose",k),ae(H)}function ae(T){Me(T),me.remove(T)}function Me(T){let H=me.get(T).programs;H!==void 0&&(H.forEach(function(K){ne.releaseProgram(K)}),T.isShaderMaterial&&ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,K,Z,G,pe){H===null&&(H=se);let O=G.isMesh&&G.matrixWorld.determinant()<0,X=Sn(T,H,K,Z,G);ge.setMaterial(Z,O);let le=K.index,Le=1;if(Z.wireframe===!0){if(le=y.getWireframeAttribute(K),le===void 0)return;Le=2}let Pe=K.drawRange,Ue=K.attributes.position,rt=Pe.start*Le,xt=(Pe.start+Pe.count)*Le;pe!==null&&(rt=Math.max(rt,pe.start*Le),xt=Math.min(xt,(pe.start+pe.count)*Le)),le!==null?(rt=Math.max(rt,0),xt=Math.min(xt,le.count)):Ue!=null&&(rt=Math.max(rt,0),xt=Math.min(xt,Ue.count));let yt=xt-rt;if(yt<0||yt===1/0)return;be.setup(G,Z,X,K,le);let vt,qe=Te;if(le!==null&&(vt=R.get(le),qe=Ge,qe.setIndex(vt)),G.isMesh)Z.wireframe===!0?(ge.setLineWidth(Z.wireframeLinewidth*$e()),qe.setMode(S.LINES)):qe.setMode(S.TRIANGLES);else if(G.isLine){let Ye=Z.linewidth;Ye===void 0&&(Ye=1),ge.setLineWidth(Ye*$e()),G.isLineSegments?qe.setMode(S.LINES):G.isLineLoop?qe.setMode(S.LINE_LOOP):qe.setMode(S.LINE_STRIP)}else G.isPoints?qe.setMode(S.POINTS):G.isSprite&&qe.setMode(S.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),qe.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))qe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ye=G._multiDrawStarts,Et=G._multiDrawCounts,dt=G._multiDrawCount,pn=le?R.get(le).bytesPerElement:1,Zi=me.get(Z).currentProgram.getUniforms();for(let mn=0;mn<dt;mn++)Zi.setValue(S,"_gl_DrawID",mn),qe.render(Ye[mn]/pn,Et[mn])}else if(G.isInstancedMesh)qe.renderInstances(rt,yt,G.count);else if(K.isInstancedBufferGeometry){let Ye=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Et=Math.min(K.instanceCount,Ye);qe.renderInstances(rt,yt,Et)}else qe.render(rt,yt)};function tt(T,H,K){T.transparent===!0&&T.side===un&&T.forceSinglePass===!1?(T.side=Kt,T.needsUpdate=!0,_t(T,H,K),T.side=si,T.needsUpdate=!0,_t(T,H,K),T.side=un):_t(T,H,K)}this.compile=function(T,H,K=null){K===null&&(K=T),m=ve.get(K),m.init(H),M.push(m),K.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),T!==K&&T.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let Z=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let pe=G.material;if(pe)if(Array.isArray(pe))for(let O=0;O<pe.length;O++){let X=pe[O];tt(X,K,G),Z.add(X)}else tt(pe,K,G),Z.add(pe)}),m=M.pop(),Z},this.compileAsync=function(T,H,K=null){let Z=this.compile(T,H,K);return new Promise(G=>{function pe(){if(Z.forEach(function(O){me.get(O).currentProgram.isReady()&&Z.delete(O)}),Z.size===0){G(T);return}setTimeout(pe,10)}q.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Ke=null;function ht(T){Ke&&Ke(T)}function Ve(){nt.stop()}function Re(){nt.start()}let nt=new bp;nt.setAnimationLoop(ht),typeof self<"u"&&nt.setContext(self),this.setAnimationLoop=function(T){Ke=T,Se.setAnimationLoop(T),T===null?nt.stop():nt.start()},Se.addEventListener("sessionstart",Ve),Se.addEventListener("sessionend",Re),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(H),H=Se.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,H,D),m=ve.get(T,M.length),m.init(H),M.push(m),ce.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),je.setFromProjectionMatrix(ce,ni,H.reversedDepth),j=this.localClippingEnabled,Xe=ue.init(this.clippingPlanes,j),g=ee.get(T,b.length),g.init(),b.push(g),Se.enabled===!0&&Se.isPresenting===!0){let pe=x.xr.getDepthSensingMesh();pe!==null&&Qe(pe,H,-1/0,x.sortObjects)}Qe(T,H,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(Ie,De),Be=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,Be&&Oe.addToRenderList(g,T),this.info.render.frame++,Xe===!0&&ue.beginShadows();let K=m.state.shadowsArray;Ce.render(K,T,H),Xe===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=g.opaque,G=g.transmissive;if(m.setupLights(),H.isArrayCamera){let pe=H.cameras;if(G.length>0)for(let O=0,X=pe.length;O<X;O++){let le=pe[O];at(Z,G,T,le)}Be&&Oe.render(T);for(let O=0,X=pe.length;O<X;O++){let le=pe[O];xe(g,T,le,le.viewport)}}else G.length>0&&at(Z,G,T,H),Be&&Oe.render(T),xe(g,T,H);D!==null&&P===0&&(Je.updateMultisampleRenderTarget(D),Je.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(x,T,H),be.resetDefaultState(),v=-1,w=null,M.pop(),M.length>0?(m=M[M.length-1],Xe===!0&&ue.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Qe(T,H,K,Z){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||je.intersectsSprite(T)){Z&&Ee.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ce);let O=W.update(T),X=T.material;X.visible&&g.push(T,O,X,K,Ee.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||je.intersectsObject(T))){let O=W.update(T),X=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ee.copy(T.boundingSphere.center)):(O.boundingSphere===null&&O.computeBoundingSphere(),Ee.copy(O.boundingSphere.center)),Ee.applyMatrix4(T.matrixWorld).applyMatrix4(ce)),Array.isArray(X)){let le=O.groups;for(let Le=0,Pe=le.length;Le<Pe;Le++){let Ue=le[Le],rt=X[Ue.materialIndex];rt&&rt.visible&&g.push(T,O,rt,K,Ee.z,Ue)}}else X.visible&&g.push(T,O,X,K,Ee.z,null)}}let pe=T.children;for(let O=0,X=pe.length;O<X;O++)Qe(pe[O],H,K,Z)}function xe(T,H,K,Z){let G=T.opaque,pe=T.transmissive,O=T.transparent;m.setupLightsView(K),Xe===!0&&ue.setGlobalState(x.clippingPlanes,K),Z&&ge.viewport(I.copy(Z)),G.length>0&&we(G,H,K),pe.length>0&&we(pe,H,K),O.length>0&&we(O,H,K),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function at(T,H,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Z.id]===void 0&&(m.state.transmissionRenderTarget[Z.id]=new pi(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?kr:ai,minFilter:oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:St.workingColorSpace}));let pe=m.state.transmissionRenderTarget[Z.id],O=Z.viewport||I;pe.setSize(O.z*x.transmissionResolutionScale,O.w*x.transmissionResolutionScale);let X=x.getRenderTarget(),le=x.getActiveCubeFace(),Le=x.getActiveMipmapLevel();x.setRenderTarget(pe),x.getClearColor(te),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),Be&&Oe.render(K);let Pe=x.toneMapping;x.toneMapping=Gi;let Ue=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),m.setupLightsView(Z),Xe===!0&&ue.setGlobalState(x.clippingPlanes,Z),we(T,K,Z),Je.updateMultisampleRenderTarget(pe),Je.updateRenderTargetMipmap(pe),q.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let xt=0,yt=H.length;xt<yt;xt++){let vt=H[xt],qe=vt.object,Ye=vt.geometry,Et=vt.material,dt=vt.group;if(Et.side===un&&qe.layers.test(Z.layers)){let pn=Et.side;Et.side=Kt,Et.needsUpdate=!0,Tt(qe,K,Z,Ye,Et,dt),Et.side=pn,Et.needsUpdate=!0,rt=!0}}rt===!0&&(Je.updateMultisampleRenderTarget(pe),Je.updateRenderTargetMipmap(pe))}x.setRenderTarget(X,le,Le),x.setClearColor(te,$),Ue!==void 0&&(Z.viewport=Ue),x.toneMapping=Pe}function we(T,H,K){let Z=H.isScene===!0?H.overrideMaterial:null;for(let G=0,pe=T.length;G<pe;G++){let O=T[G],X=O.object,le=O.geometry,Le=O.group,Pe=O.material;Pe.allowOverride===!0&&Z!==null&&(Pe=Z),X.layers.test(K.layers)&&Tt(X,H,K,le,Pe,Le)}}function Tt(T,H,K,Z,G,pe){T.onBeforeRender(x,H,K,Z,G,pe),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(x,H,K,Z,T,pe),G.transparent===!0&&G.side===un&&G.forceSinglePass===!1?(G.side=Kt,G.needsUpdate=!0,x.renderBufferDirect(K,H,Z,G,T,pe),G.side=si,G.needsUpdate=!0,x.renderBufferDirect(K,H,Z,G,T,pe),G.side=un):x.renderBufferDirect(K,H,Z,G,T,pe),T.onAfterRender(x,H,K,Z,G,pe)}function _t(T,H,K){H.isScene!==!0&&(H=se);let Z=me.get(T),G=m.state.lights,pe=m.state.shadowsArray,O=G.state.version,X=ne.getParameters(T,G.state,pe,H,K),le=ne.getProgramCacheKey(X),Le=Z.programs;Z.environment=T.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(T.isMeshStandardMaterial?pt:ct).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Le===void 0&&(T.addEventListener("dispose",k),Le=new Map,Z.programs=Le);let Pe=Le.get(le);if(Pe!==void 0){if(Z.currentProgram===Pe&&Z.lightsStateVersion===O)return wt(T,X),Pe}else X.uniforms=ne.getUniforms(T),T.onBeforeCompile(X,x),Pe=ne.acquireProgram(X,le),Le.set(le,Pe),Z.uniforms=X.uniforms;let Ue=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ue.clippingPlanes=ue.uniform),wt(T,X),Z.needsLights=hi(T),Z.lightsStateVersion=O,Z.needsLights&&(Ue.ambientLightColor.value=G.state.ambient,Ue.lightProbe.value=G.state.probe,Ue.directionalLights.value=G.state.directional,Ue.directionalLightShadows.value=G.state.directionalShadow,Ue.spotLights.value=G.state.spot,Ue.spotLightShadows.value=G.state.spotShadow,Ue.rectAreaLights.value=G.state.rectArea,Ue.ltc_1.value=G.state.rectAreaLTC1,Ue.ltc_2.value=G.state.rectAreaLTC2,Ue.pointLights.value=G.state.point,Ue.pointLightShadows.value=G.state.pointShadow,Ue.hemisphereLights.value=G.state.hemi,Ue.directionalShadowMap.value=G.state.directionalShadowMap,Ue.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ue.spotShadowMap.value=G.state.spotShadowMap,Ue.spotLightMatrix.value=G.state.spotLightMatrix,Ue.spotLightMap.value=G.state.spotLightMap,Ue.pointShadowMap.value=G.state.pointShadowMap,Ue.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=Pe,Z.uniformsList=null,Pe}function ut(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=qr.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function wt(T,H){let K=me.get(T);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function Sn(T,H,K,Z,G){H.isScene!==!0&&(H=se),Je.resetTextureUnits();let pe=H.fog,O=Z.isMeshStandardMaterial?H.environment:null,X=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:rn,le=(Z.isMeshStandardMaterial?pt:ct).get(Z.envMap||O),Le=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Pe=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ue=!!K.morphAttributes.position,rt=!!K.morphAttributes.normal,xt=!!K.morphAttributes.color,yt=Gi;Z.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(yt=x.toneMapping);let vt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,qe=vt!==void 0?vt.length:0,Ye=me.get(Z),Et=m.state.lights;if(Xe===!0&&(j===!0||T!==w)){let gn=T===w&&Z.id===v;ue.setState(Z,T,gn)}let dt=!1;Z.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Et.state.version||Ye.outputColorSpace!==X||G.isBatchedMesh&&Ye.batching===!1||!G.isBatchedMesh&&Ye.batching===!0||G.isBatchedMesh&&Ye.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ye.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ye.instancing===!1||!G.isInstancedMesh&&Ye.instancing===!0||G.isSkinnedMesh&&Ye.skinning===!1||!G.isSkinnedMesh&&Ye.skinning===!0||G.isInstancedMesh&&Ye.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ye.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ye.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ye.instancingMorph===!1&&G.morphTexture!==null||Ye.envMap!==le||Z.fog===!0&&Ye.fog!==pe||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ue.numPlanes||Ye.numIntersection!==ue.numIntersection)||Ye.vertexAlphas!==Le||Ye.vertexTangents!==Pe||Ye.morphTargets!==Ue||Ye.morphNormals!==rt||Ye.morphColors!==xt||Ye.toneMapping!==yt||Ye.morphTargetsCount!==qe)&&(dt=!0):(dt=!0,Ye.__version=Z.version);let pn=Ye.currentProgram;dt===!0&&(pn=_t(Z,H,G));let Zi=!1,mn=!1,io=!1,kt=pn.getUniforms(),Vn=Ye.uniforms;if(ge.useProgram(pn.program)&&(Zi=!0,mn=!0,io=!0),Z.id!==v&&(v=Z.id,mn=!0),Zi||w!==T){ge.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),kt.setValue(S,"projectionMatrix",T.projectionMatrix),kt.setValue(S,"viewMatrix",T.matrixWorldInverse);let Tn=kt.map.cameraPosition;Tn!==void 0&&Tn.setValue(S,Ae.setFromMatrixPosition(T.matrixWorld)),oe.logarithmicDepthBuffer&&kt.setValue(S,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&kt.setValue(S,"isOrthographic",T.isOrthographicCamera===!0),w!==T&&(w=T,mn=!0,io=!0)}if(G.isSkinnedMesh){kt.setOptional(S,G,"bindMatrix"),kt.setOptional(S,G,"bindMatrixInverse");let gn=G.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),kt.setValue(S,"boneTexture",gn.boneTexture,Je))}G.isBatchedMesh&&(kt.setOptional(S,G,"batchingTexture"),kt.setValue(S,"batchingTexture",G._matricesTexture,Je),kt.setOptional(S,G,"batchingIdTexture"),kt.setValue(S,"batchingIdTexture",G._indirectTexture,Je),kt.setOptional(S,G,"batchingColorTexture"),G._colorsTexture!==null&&kt.setValue(S,"batchingColorTexture",G._colorsTexture,Je));let Hn=K.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&fe.update(G,K,pn),(mn||Ye.receiveShadow!==G.receiveShadow)&&(Ye.receiveShadow=G.receiveShadow,kt.setValue(S,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Vn.envMap.value=le,Vn.flipEnvMap.value=le.isCubeTexture&&le.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(Vn.envMapIntensity.value=H.environmentIntensity),mn&&(kt.setValue(S,"toneMappingExposure",x.toneMappingExposure),Ye.needsLights&&nr(Vn,io),pe&&Z.fog===!0&&de.refreshFogUniforms(Vn,pe),de.refreshMaterialUniforms(Vn,Z,Q,_e,m.state.transmissionRenderTarget[T.id]),qr.upload(S,ut(Ye),Vn,Je)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(qr.upload(S,ut(Ye),Vn,Je),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&kt.setValue(S,"center",G.center),kt.setValue(S,"modelViewMatrix",G.modelViewMatrix),kt.setValue(S,"normalMatrix",G.normalMatrix),kt.setValue(S,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let gn=Z.uniformsGroups;for(let Tn=0,Vc=gn.length;Tn<Vc;Tn++){let bs=gn[Tn];lt.update(bs,pn),lt.bind(bs,pn)}}return pn}function nr(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function hi(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,H,K){let Z=me.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),me.get(T.texture).__webglTexture=H,me.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:K,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let K=me.get(T);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0};let it=S.createFramebuffer();this.setRenderTarget=function(T,H=0,K=0){D=T,A=H,P=K;let Z=!0,G=null,pe=!1,O=!1;if(T){let le=me.get(T);if(le.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(S.FRAMEBUFFER,null),Z=!1;else if(le.__webglFramebuffer===void 0)Je.setupRenderTarget(T);else if(le.__hasExternalTextures)Je.rebindTextures(T,me.get(T.texture).__webglTexture,me.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ue=T.depthTexture;if(le.__boundDepthTexture!==Ue){if(Ue!==null&&me.has(Ue)&&(T.width!==Ue.image.width||T.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(T)}}let Le=T.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(O=!0);let Pe=me.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Pe[H])?G=Pe[H][K]:G=Pe[H],pe=!0):T.samples>0&&Je.useMultisampledRTT(T)===!1?G=me.get(T).__webglMultisampledFramebuffer:Array.isArray(Pe)?G=Pe[K]:G=Pe,I.copy(T.viewport),V.copy(T.scissor),Y=T.scissorTest}else I.copy(re).multiplyScalar(Q).floor(),V.copy(he).multiplyScalar(Q).floor(),Y=Fe;if(K!==0&&(G=it),ge.bindFramebuffer(S.FRAMEBUFFER,G)&&Z&&ge.drawBuffers(T,G),ge.viewport(I),ge.scissor(V),ge.setScissorTest(Y),pe){let le=me.get(T.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+H,le.__webglTexture,K)}else if(O){let le=H;for(let Le=0;Le<T.textures.length;Le++){let Pe=me.get(T.textures[Le]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+Le,Pe.__webglTexture,K,le)}}else if(T!==null&&K!==0){let le=me.get(T.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,le.__webglTexture,K)}v=-1},this.readRenderTargetPixels=function(T,H,K,Z,G,pe,O,X=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let le=me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&O!==void 0&&(le=le[O]),le){ge.bindFramebuffer(S.FRAMEBUFFER,le);try{let Le=T.textures[X],Pe=Le.format,Ue=Le.type;if(!oe.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-Z&&K>=0&&K<=T.height-G&&(T.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+X),S.readPixels(H,K,Z,G,He.convert(Pe),He.convert(Ue),pe))}finally{let Le=D!==null?me.get(D).__webglFramebuffer:null;ge.bindFramebuffer(S.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(T,H,K,Z,G,pe,O,X=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let le=me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&O!==void 0&&(le=le[O]),le)if(H>=0&&H<=T.width-Z&&K>=0&&K<=T.height-G){ge.bindFramebuffer(S.FRAMEBUFFER,le);let Le=T.textures[X],Pe=Le.format,Ue=Le.type;if(!oe.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,rt),S.bufferData(S.PIXEL_PACK_BUFFER,pe.byteLength,S.STREAM_READ),T.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+X),S.readPixels(H,K,Z,G,He.convert(Pe),He.convert(Ue),0);let xt=D!==null?me.get(D).__webglFramebuffer:null;ge.bindFramebuffer(S.FRAMEBUFFER,xt);let yt=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await Yd(S,yt,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,rt),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,pe),S.deleteBuffer(rt),S.deleteSync(yt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,K=0){let Z=Math.pow(2,-K),G=Math.floor(T.image.width*Z),pe=Math.floor(T.image.height*Z),O=H!==null?H.x:0,X=H!==null?H.y:0;Je.setTexture2D(T,0),S.copyTexSubImage2D(S.TEXTURE_2D,K,0,0,O,X,G,pe),ge.unbindTexture()};let st=S.createFramebuffer(),Ht=S.createFramebuffer();this.copyTextureToTexture=function(T,H,K=null,Z=null,G=0,pe=null){pe===null&&(G!==0?(wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=G,G=0):pe=0);let O,X,le,Le,Pe,Ue,rt,xt,yt,vt=T.isCompressedTexture?T.mipmaps[pe]:T.image;if(K!==null)O=K.max.x-K.min.x,X=K.max.y-K.min.y,le=K.isBox3?K.max.z-K.min.z:1,Le=K.min.x,Pe=K.min.y,Ue=K.isBox3?K.min.z:0;else{let Hn=Math.pow(2,-G);O=Math.floor(vt.width*Hn),X=Math.floor(vt.height*Hn),T.isDataArrayTexture?le=vt.depth:T.isData3DTexture?le=Math.floor(vt.depth*Hn):le=1,Le=0,Pe=0,Ue=0}Z!==null?(rt=Z.x,xt=Z.y,yt=Z.z):(rt=0,xt=0,yt=0);let qe=He.convert(H.format),Ye=He.convert(H.type),Et;H.isData3DTexture?(Je.setTexture3D(H,0),Et=S.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Je.setTexture2DArray(H,0),Et=S.TEXTURE_2D_ARRAY):(Je.setTexture2D(H,0),Et=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,H.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,H.unpackAlignment);let dt=S.getParameter(S.UNPACK_ROW_LENGTH),pn=S.getParameter(S.UNPACK_IMAGE_HEIGHT),Zi=S.getParameter(S.UNPACK_SKIP_PIXELS),mn=S.getParameter(S.UNPACK_SKIP_ROWS),io=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,vt.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,vt.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Le),S.pixelStorei(S.UNPACK_SKIP_ROWS,Pe),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Ue);let kt=T.isDataArrayTexture||T.isData3DTexture,Vn=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let Hn=me.get(T),gn=me.get(H),Tn=me.get(Hn.__renderTarget),Vc=me.get(gn.__renderTarget);ge.bindFramebuffer(S.READ_FRAMEBUFFER,Tn.__webglFramebuffer),ge.bindFramebuffer(S.DRAW_FRAMEBUFFER,Vc.__webglFramebuffer);for(let bs=0;bs<le;bs++)kt&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,me.get(T).__webglTexture,G,Ue+bs),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,me.get(H).__webglTexture,pe,yt+bs)),S.blitFramebuffer(Le,Pe,O,X,rt,xt,O,X,S.DEPTH_BUFFER_BIT,S.NEAREST);ge.bindFramebuffer(S.READ_FRAMEBUFFER,null),ge.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||me.has(T)){let Hn=me.get(T),gn=me.get(H);ge.bindFramebuffer(S.READ_FRAMEBUFFER,st),ge.bindFramebuffer(S.DRAW_FRAMEBUFFER,Ht);for(let Tn=0;Tn<le;Tn++)kt?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Hn.__webglTexture,G,Ue+Tn):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Hn.__webglTexture,G),Vn?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,gn.__webglTexture,pe,yt+Tn):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,gn.__webglTexture,pe),G!==0?S.blitFramebuffer(Le,Pe,O,X,rt,xt,O,X,S.COLOR_BUFFER_BIT,S.NEAREST):Vn?S.copyTexSubImage3D(Et,pe,rt,xt,yt+Tn,Le,Pe,O,X):S.copyTexSubImage2D(Et,pe,rt,xt,Le,Pe,O,X);ge.bindFramebuffer(S.READ_FRAMEBUFFER,null),ge.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else Vn?T.isDataTexture||T.isData3DTexture?S.texSubImage3D(Et,pe,rt,xt,yt,O,X,le,qe,Ye,vt.data):H.isCompressedArrayTexture?S.compressedTexSubImage3D(Et,pe,rt,xt,yt,O,X,le,qe,vt.data):S.texSubImage3D(Et,pe,rt,xt,yt,O,X,le,qe,Ye,vt):T.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,pe,rt,xt,O,X,qe,Ye,vt.data):T.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,pe,rt,xt,vt.width,vt.height,qe,vt.data):S.texSubImage2D(S.TEXTURE_2D,pe,rt,xt,O,X,qe,Ye,vt);S.pixelStorei(S.UNPACK_ROW_LENGTH,dt),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,pn),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Zi),S.pixelStorei(S.UNPACK_SKIP_ROWS,mn),S.pixelStorei(S.UNPACK_SKIP_IMAGES,io),pe===0&&H.generateMipmaps&&S.generateMipmap(Et),ge.unbindTexture()},this.initRenderTarget=function(T){me.get(T).__webglFramebuffer===void 0&&Je.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Je.setTextureCube(T,0):T.isData3DTexture?Je.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Je.setTexture2DArray(T,0):Je.setTexture2D(T,0),ge.unbindTexture()},this.resetState=function(){A=0,P=0,D=null,ge.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};function Ap(i,e,t){let n={value:new At},s={value:new At},r=new Map,o=new ze,a=new L,c=l=>{if(l.transparent||l.isShaderMaterial)return l;if(r.has(l))return r.get(l);let u=l.clone();return u.transparent=!0,u.depthWrite=!0,u.onBeforeCompile=f=>{f.uniforms.clubAnkle=n,f.uniforms.clubHelmet=s,f.fragmentShader=`uniform vec4 clubAnkle,clubHelmet;
`+f.fragmentShader.replace("#include <opaque_fragment>",`
       #include <opaque_fragment>
       vec2 axis=clubHelmet.xy-clubAnkle.xy;
       float u=clamp(dot(gl_FragCoord.xy-clubAnkle.xy,axis)/max(1.,dot(axis,axis)),0.,1.);
       vec4 nearBody=mix(clubAnkle,clubHelmet,u);
       float d=distance(gl_FragCoord.xy,nearBody.xy);
       float front=smoothstep(.04,.40,nearBody.z-1./gl_FragCoord.w);
       float cover=mix(.2,.93,smoothstep(.03,.55,u));
       gl_FragColor.a*=1.-cover*front*(1.-smoothstep(.72,1.74,d/max(nearBody.w,.001)));
     `)},r.set(l,u),u};for(let l of t)l.traverse(u=>{u.isMesh&&(u.material=Array.isArray(u.material)?u.material.map(c):c(u.material))});function h(l,u,f,d,p){a.set(u,f,d).applyMatrix4(e.matrixWorldInverse);let _=-a.z;a.applyMatrix4(e.projectionMatrix),l.set((a.x+1)*o.x*.5,(a.y+1)*o.y*.5,_,p*e.projectionMatrix.elements[5]*o.y*.5/_)}return(l,u)=>{i.getDrawingBufferSize(o),h(n.value,l,.27,u,.56),h(s.value,l,1.62,u,.55)}}var Cn=[[-7,-1.7],[6.4,-2.25],[0,-5.24],[-11.8,6.65],[-13.55,-1.67],[12.86,-3.37],[11.68,6.67],[0,4.4]],ia=[[-4.27,1.52],[4.62,1.42],[3.1,-3.45],[-9.54,5.83],[-11.46,-1.05]],In=[2,2,4,4,2],We=(i,e,t)=>Math.max(e,Math.min(t,i)),sa=["#f4fbff","#ff6478","#20dacc","#9a7aff","#ffbb23","#65cc46","#268dff","#ff80c6"],_c=[0,12,28,18,14,24,10,12,8,15,12,18,9],On=(i,e)=>Number.isInteger(i)&&i>=0&&i<e,_u=i=>[On(i?.[0],8)?i[0]:0,On(i?.[1],4)?i[1]:0,[4,5].includes(i?.[2])?i[2]:0,On(i?.[3],64)?i[3]:0,On(i?.[4],3)?i[4]:0],xu=["\u{1F44B}","\u2764\uFE0F","\u{1F604}","\u{1F44F}","\u{1F389}","\u{1F483}","\u{1F44D}","\u2B50","\u{1F3D3}","\u{1F3E0}"];function Rp(i,e){let t=i%16,n=(i>>4)%16,s=(e?"Happy Flying Blue Brave Cosmic Swift Clever Golden Lucky Magic Tiny Wild Bright Cool Sunny Dancing":"Weso\u0142y Lotny B\u0142\u0119kitny Dzielny Kosmiczny Szybki Sprytny Z\u0142oty Szcz\u0119\u015Bliwy Magiczny Ma\u0142y Dziki Bystry Fajny S\u0142oneczny Ta\u0144cz\u0105cy").split(" "),r=(e?"Cat Tiger Lion Dolphin Fox Badger Bear Wolf Penguin Lynx Dragon Panda Eagle Bunny Beaver Hawk":"Kot Tygrys Lew Delfin Lis Borsuk Mi\u015B Wilk Pingwin Ry\u015B Smok Mi\u015B-Panda Orze\u0142 Kr\xF3lik B\xF3br Sok\xF3\u0142").split(" ");return s[n]+" "+r[t]}var Xy=[[0,0,2.52],[-7,-2.97,1.56],[6.4,-3.86,1.01],[12,7.92,1.08],[-12.6,8.48,.61],[-13.55,-4,.79],[-4.5,6.8,.99],[4.5,6.8,.99],[-10,-5.86,.69],[9.63,-5.66,.69]];function xc(i,e){let[t,n]=i.to,s=t-i.x,r=n-i.z,o=Math.hypot(s,r);if(o<.015||i.play>=0)return!1;let a=Math.min(o,e*5.7),c=i.x+a*s/o,h=i.z+a*r/o;if(!i.home)for(let[l,u,f]of Xy){let d=c-l,p=h-u;if(Math.hypot(d,p)>=f)continue;if(Math.hypot(t-l,n-u)<f+.03)return i.to=[i.x,i.z],!1;let g=Math.atan2(p,d)+(p*s-d*r>0?-1:1)*a*.89/f;c=l+f*Math.cos(g),h=u+f*Math.sin(g)}return i.x=c,i.z=h,i.a=Math.atan2(s,r),!0}function yc(i,e,t){i.to=i.home?[We(e,-4.32,4.32),We(t,-2.77,3.54)]:[We(e,-15.86,15.86),We(t,-5.68,11.67)]}function yu(i){return i<2?[i?1.12:-.68,4.52]:[Math.sin(i*2.4)*(3+i%2),4.48+Math.cos(i*2.4)*1.12]}var Qt=(i,e,t=4)=>Math.floor((Math.sin((e+i)*133.7)*43758.5453%1+1)%1*t),vc=(i,e)=>.5+.475*Math.sin(i*.0036+e),Mc=(i,e)=>.19+.62*Qt(i,e,100)/100;function bc(i){return JSON.parse(JSON.stringify(i,(e,t)=>typeof t=="number"?Math.round(t*1e3)/1e3:t))}function ra(i,e=1){let t=[930,660,490][e],n=[144,216,288][e],s=[.218,.162,.116][e],r=[.69,1,1.3][e];return{tier:e,pulse:t,goal:n,zones:s,pace:r,duration:[12e4,[28e3,34e3,38e3][e],t*[20,30,44][e],[34e3,38e3,41e3][e],26e3][i]}}var Zs=(i,e)=>(Qt(i,Math.floor(e/2)+23,3)+(e%2?1+Qt(i,e+16,2):0))%3;function hs(i,e){let t=i.turn[e],n=Math.min(5,2+Math.floor(t/2)+(i.tier===2?1:0)),s=[670,520,410][i.tier],r=[];for(let o=0;o<n;o++){let a=Qt(i.seed,t*9+o,9);r[o-1]===a&&(a=(a+4)%9),r.push(a)}return{notes:r,pulse:s,ready:i.shown[e]+n*s+170}}var us=(i,e)=>i.tier?Math.sin(i.seed+e*[0,.00115,.00184][i.tier])*[0,.62,.91][i.tier]:0,vu=()=>({lane:1,x:1,d:0,v:0,boost:0,ring:1});var Xi=Math.PI,Zr=(i,e=1)=>new Bt({color:i,transparent:e<1,opacity:e,depthWrite:e===1,toneMapped:!1}),Ks=i=>Math.abs(Math.sin(i*132.53)*131.05)%1;function qy(i,e){i.fillStyle="#653a21",i.fillRect(0,0,e,e);for(let t=0;t<36;t++)for(let n=-1;n<5;n++){let s=(n+t%3*.333)*e/4,r=t*e/36,o=Ks(67*n-t);i.fillStyle="hsl("+(28+o*5)+" 56% "+(51+17*o)+"%)",i.fillRect(s+1,r+1,e/4-1.6,e/36-1.67),i.fillStyle="#fff99636",i.fillRect(s+1,r+1,e/4-2,1.3);for(let a=0;a<23;a++)i.fillStyle=a%3?"#3b1a0a18":"#ffe19f34",i.fillRect(s+8+Ks(t*76+a*7+n)*98,r+1+Ks(a*16+n)*25,121*Ks(a*t+n),.39+1.11*Ks(a+9))}i.lineWidth=7,i.strokeStyle="#fffded",i.fillStyle="#923c46",i.fillRect(331,0,362,396),i.strokeRect(331,0,362,396),i.strokeRect(27,30,e-54,e-60),i.beginPath(),i.arc(e/2,393,181,0,2*Xi),i.stroke(),i.beginPath(),i.arc(e/2,172,476,0,Xi),i.stroke();for(let t=0;t<90;t++)i.fillStyle="#44202028",i.fillRect(32+t*10.88,817,4,36)}function Yy(i,e){i.fillStyle="#194472",i.fillRect(0,0,e,e);for(let t=0;t<1024;t++)i.strokeStyle=t%3?"#487b9a2c":"#092e4e41",i.beginPath(),i.moveTo(t,0),i.lineTo(t,1024),i.stroke();i.lineWidth=6,i.strokeStyle="#0bb7bf",i.strokeRect(60,48,e-120,e-96),i.lineWidth=3,i.strokeStyle="#ffdb75",i.strokeRect(72,59,e-144,e-118),i.beginPath(),i.arc(512,512,291,0,2*Xi),i.stroke();for(let t=0;t<3;t++)for(let n of[0,1])i.save(),i.translate(n?873:153,510+t*39),i.rotate(Xi/4),i.fillStyle="#099bb7",i.fillRect(-18,-18,36,36),i.restore()}function Cp({scene:i,prop:e,geo:t,box:n,ball:s,texture:r,floor:o,shadow:a,standard:c,batch:h,screen:l,cam:u}){let f=[],d=[],p=[],_=[],g=r(128,(re,he)=>{let Fe=re.createRadialGradient(64,64,1,64,64,62);Fe.addColorStop(0,"#ffffef"),Fe.addColorStop(.16,"#ffffff8e"),Fe.addColorStop(.56,"#ffffff2e"),Fe.addColorStop(1,"#ffffff00"),re.fillStyle=Fe,re.fillRect(0,0,he,he)}),m=(re,he,Fe,je,Xe,j)=>{let ce=new rs({map:g,color:j,transparent:!0,blending:ls,depthWrite:!1,opacity:.88}),Ae=new Ns(ce);return Ae.position.set(he,Fe,je),Ae.scale.setScalar(Xe),re.add(Ae),Ae},b=[[-7,-2.97],[6.4,-3.35],[0,-5.24],null,[-13.55,-4]],M=re=>{let he=new Mt;return re.add(he),he};function x(re,he,Fe,je,Xe,j,ce,Ae,Ee=0){let se=r(512,($e,S)=>{let J=$e.createLinearGradient(0,0,S,S);J.addColorStop(0,"#03254e"),J.addColorStop(1,"#150d3a"),$e.fillStyle=J,$e.fillRect(0,0,S,S);for(let q=0;q<21;q++)$e.fillStyle=q%2?"#ffffff0d":"#ffffff05",$e.fillRect(q*25,-4,23,S+10);$e.textAlign="center",$e.textBaseline="middle",$e.font="900 154px Arial",$e.scale(1,2.45),$e.fillStyle=Ae,$e.shadowColor=Ae,$e.shadowBlur=23,$e.fillText(he,256,108,435),$e.fillStyle="#fffeec",$e.shadowBlur=0,$e.fillText(he,256,105,435)});return t(new qn(j,ce),new Bt({map:se,toneMapped:!1}),Fe,je,Xe,re,Ee)}let C=a,A=[],P=[],D=[],v=[],w=[],I,V,Y,te=[];for(let re of[0,1,2,4]){let he=f[re]=M(i),Fe=d[re]=M(he),je=re===1||re===2,Xe=re===1?"#ab22ff":re===2?"#fc1c8b":re===4?"#ff8b22":"#138bff",j=re===1?"#0dece4":re===2?"#12ccff":re===4?"#18e7ff":"#03e7ff",ce=je?null:r(1024,re===0?Yy:qy),Ae=c(je?"#16122a":"#fff",{map:ce,metalness:je?.42:.1,roughness:je?.26:re===4?.36:.52});ce&&(Ae.bumpMap=ce,Ae.bumpScale=.046),o(0,-.013,0,38,34,c("#172659"),he),o(0,.001,re===4?2.54:0,re===4?11.2:je?18:6.62,re===4?10.2:je?18:7.61,Ae,he);let Ee=re===4?-4.6:re===0?-5.5:-4.8;n(0,4.35,Ee-6.73,44,11,.48,"#182042",Fe);for(let se of[-1,1]){n(11.04*se,4.5,0,.4,10,26,"#101735",Fe);for(let J=0;J<13;J++)n(se*(.5+J*.87),5.41,Ee-5.45,.76,9.78,.315,J%2?"#2b325c":"#1c2551",Fe),n(se*(.5+J*.87),4.09,Ee-5.177,.036,7.36,.1,J%2?"#7a92a8":"#3e528d",Fe);for(let J=0;J<3;J++){e("truss",se*9,0,Ee+J*4.86,0,Fe,2.3);let q=n(se*8.6,4.85,Ee+J*4.86,.098,7.1,.13,Zr(J%2?j:Xe),he)}if(!je)for(let J=0;J<3;J++){let q=se*(J===0?3.46:4.71),oe=J===0?Ee:J===1?Ee+3.46:Ee+10.2;e("terrace",q,-.58,oe,J===0?0:-se*Xi/2,Fe,J===0?.97:1),C(q,oe,6.6,2.4,he)}let Be=se*(je?3.92:4.51);e(je?"truss":"rig",Be,0,Ee+.44,-se*.4,Fe,je?1.38:.82);let $e=m(he,Be,je?5.68:5.25,Ee+.96,4.28,je?se===1?Xe:j:"#ffe9cb");if(p.push({flare:$e,k:re}),!je){re===4&&e("stadium",se*3.605,.04,Ee+.74,-se*.24,Fe,.864);for(let J=0;J<5;J++)n(se*3.91,.488,Ee+2.06+J*2.507,.27,1.01,2.5,"#162849",Fe),n(se*3.91,1.012,Ee+2.06+J*2.507,.246,.05,2.49,Zr(J%2?Xe:j),he),x(he,J%2?"\u2605  E D E K  \u2605":"C L U B",se*3.76,.592,Ee+2.06+J*2.507,2.43,.687,J%2?Xe:j,-se*Xi/2)}let S=new vn(se===1?Xe:j,je?22:14,9);if(S.position.set(se*2.69,je?2.27:2.99,je?1.058:-1.35),he.add(S),je){te.push({k:re,q:se,lamp:S});for(let J=0;J<3;J++)e("subwoofer",se*(2.94+J*1.59),0,-1.7-J*.9,-.35*se,Fe,1+J*.235);for(let J=0;J<4;J++){let q=J%2?Xe:j,oe=t(new Ui(.72,7.04,18,1,!0),new hn({uniforms:{paint:{value:new Ze(q)}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform vec3 paint;void main(){gl_FragColor=vec4(paint,.165*v.y*v.y+.018);}",side:un,transparent:!0,depthWrite:!1,blending:ls}),se*(2+J*1.27),3.12,-2.16,he);w.push({k:re,q:se,j:J,o:oe})}}}if(re===0){e("table",0,.026,0,0,Fe);for(let se of[-1,1]){e("stadium",0,0,se*3.57,se<0?0:Xi,Fe,.887);for(let Be of[-1,1])C(Be*.56,se*.96,.55,.44,he)}C(0,0,3.8,5.1,he)}if(re===4){V=e("hoop",0,0,0,0,he);for(let Be of[-1,1])x(he,"\u2605  \u2605  \u2605",Be*2.293,2.14,-3.05,1.78,.53,Xe);C(0,0,2.48,2.41,he);let se=Zr("#fbd353");for(let Be=0;Be<13;Be++)D.push(s(0,1,0,.041,se,he));Y=m(he,0,2.55,1.04,1.5,"#ffb341"),Y.visible=!1}if(re===1){e("bartop",0,0,0,0,Fe);let se=new vn("#f0e2ff",19,7);se.position.set(0,3.4,6.21),he.add(se),x(he,"N  E  O  N",0,4.145,.514,3.24,.434,Xe);for(let Be=0;Be<9;Be++){let $e=Be%3*1.11-1.11,S=2.15+(1-Math.floor(Be/3))*1.11,J=e("keycap",$e,S,.544,0,he),q=r(128,(me,Je)=>{me.fillStyle="#ffffff",me.textAlign="center",me.textBaseline="middle",me.font="900 91px Arial",me.fillText(String(Be+1),64,70)}),oe=t(new qn(.781,.781),new Bt({map:q,transparent:!0,depthWrite:!1,toneMapped:!1}),0,0,.34,J),ge=m(he,$e,S,1.05,1.79,"#ffbc17"),ye=[];J.traverse(me=>{me.isMesh&&me!==oe&&(me.material=me.material.clone(),ye.push(me.material))}),P.push({key:J,face:oe,skins:ye,rim:ge,x:$e,y:S})}}if(re===2){I=e("deck",0,0,-2.17,0,Fe,1.15);for(let se=0;se<41;se++){let Be=new Ze().setHSL((se*.017+.489)%1,.87,.56),$e=n((se-20)*.177,2.2,-2.92,.109,1,.136,Zr(Be),he);A.push($e)}for(let se=0;se<5;se++){let Be=t(new Fs(3.43+se*.511,.043,6,56,Xi),Zr(se%2?Xe:j),0,1.08,-2.66-se*.26,he)}for(let se=0;se<88;se++){let Be=n((se%11-5)*.775,.013,Math.floor(se/11)*.747-1.38,.726,.032,.703,c("#4d34c7",{metalness:.22,roughness:.27}),he);v.push(Be)}x(he,"D I S C O",0,2.63,-1.86,3.42,.84,Xe);for(let se of[-1,1])m(he,se*1.884,2.64,-1.68,1.53,j)}if(re===0||re===4)for(let se=0;se<30;se++){let Be=se%2?1:-1,$e=Math.floor(se/10),S=Be*(.93+Math.floor(se/2)%5*.84);_.push({id:"aud"+re+"-"+se,arena:re,x:S+b[re][0],z:Ee-$e*.86+.04+b[re][1],elev:.37+.66*$e,a:0,play:-1,skin:[(se*5+2)%8,se%4,0,0]})}h(Fe),he.position.set(b[re][0],0,b[re][1])}let $=new Un(new Fi(.034,0),Zr("#fff"),36);$.frustumCulled=!1,i.add($);let ie=new ot,_e=new L,Q=null,Ie="";function De(re,he,Fe,je,Xe,j,ce,Ae){for(let q of[0,1,2,4])f[q].visible=q===re&&!!he;if($.visible=!1,!he||re===3)return;let Ee=Math.max(0,he.ids.indexOf(Fe.me)),se=Fe.now-he.begin,Be=se-he.tap[Ee],$e=he.ball?.fx,S=he.begin+"-"+(re===0?$e?.[0]:he.tap[Ee]);if(re===0){let q=he.ids[1]===Fe.me?-1:1,oe=j?We(he.ball.p[Ee]*.298-q*.139,-.358,.358):0;ce.set(-7+oe*1.64,j?5.93:3.84,-2.97+q*(j?5.07:4.95)),Ae.set(-7+oe*.47,.908,-2.97+q*.32)}if(re===1){let q=hs(he,Ee),oe=se-he.shown[Ee],ge=Math.floor(oe/q.pulse),ye=oe>=0&&oe%q.pulse<q.pulse*.83?q.notes[ge]:-1;se<0&&(ye=-1);let me=Math.max(8.017,5.75/u.aspect);ce.set(6.4,j?5.28:2.17,-2.47+me),Ae.set(6.4,j?1.75:2.17,-3.35),Fe.keys=[],P.forEach(({key:Je,face:ct,skins:pt,rim:R,x:y,y:W},ne)=>{let de=Be>=0&&Be<269&&he.key[Ee]===ne&&he.tap[Ee]>=0,ee=ne===ye||de,ve=de?he.effect[Ee]?"#05ffbc":"#ff396e":"#ffca14",ue=["#1763db","#6a36ef","#ca3177","#e85228","#1468ac","#7132ba","#025681","#b92bba","#0f66d5"][ne];for(let Ce of pt)Ce.name==="ocean"&&(Ce.color.set(ee?ve:ue),Ce.emissive.set(ee?ve:ue),Ce.emissiveIntensity=ee?1.45:.24),Ce.name==="aqua"&&(Ce.emissive.set(ee?ve:"#61dbff"),Ce.emissiveIntensity=ee?.9:.42);Je.position.z=.544+(ne===ye?.118:de?-.154:0),ct.material.color.set(ee?"#17233b":"#ecf5ff"),R.visible=ee,R.material.color.set(ve),R.material.opacity=.59,Fe.keys.push([y+6.4,W,Je.position.z+.34-3.35])})}if(re===2){let q=Math.max(0,se/he.pulse),oe=(1-q%1)**3,ge=he.ids.length>2?1.78:1;ce.set(Math.sin(je*.62)*(j?.14:.464),j?3.51:2.58,(j?6.08:1.75)*ge),Ae.set(0,j?.91:1.07,-5.19),v.forEach((ye,me)=>{let Je=(.013*me+q*.069)%1,ct=null;for(let pt=0;pt<he.ids.length;pt++){let R=he.key[pt],y=R===0?-1:R===3?1:0,W=(pt-(he.ids.length-1)/2)*1.79+.41*y,ne=R===1?-.55:R===2?.77:.22;he.tap[pt]>=0&&se-he.tap[pt]<435&&Math.abs(ye.position.x-W)<.64&&Math.abs(ye.position.z-ne)<.55&&(ct=he.effect[pt]?he.effect[pt]>3?"#fff5b4":pt===Ee?"#80ff46":"#60edff":"#e52d3a")}ye.material.color.setHSL(Je,.9,.28),ct?ye.material.emissive.set(ct):ye.material.emissive.setHSL(Je,.94,.101+oe*.125)}),A.forEach((ye,me)=>{ye.scale.y=.12+1.58*Math.abs(Math.sin(me*.26+q*1.2))*Math.abs(Math.cos(me*.81-q))+.49*oe,ye.position.y=1.69+ye.scale.y*.5})}if(re===4){let q=us(he,se);V.position.x=q;let oe=us(he,se+560);ce.set(-13.55,j?3.99:3.05,j?7.384:6.056),Ae.set(-13.55,j?1.25:1.687,-1.91),Fe.rim=[-13.55+q,2.55,-3.09],Y.position.x=q,Y.visible=Be>=514&&Be<900&&he.effect[Ee]>0,Y.scale.setScalar(1+Math.max(0,1-Math.abs(Be-600)/400)*2);let ge=Ee?.754:-.268,ye=Math.abs(Fe.aimX-q)<.33;D[0].material.color.set(ye?"#71ff86":"#ffe393"),D.forEach((me,Je)=>{let ct=(Je+1)/14;me.visible=!!Fe.aiming&&Be>950,me.position.set(ge+((Fe.aimX??oe)-ge)*ct,1.25+1.3*ct+Math.sin(Xi*ct)*1.31,3.55-2.64*ct)})}for(let q of te)q.k===re&&(q.lamp.intensity=15+8*Math.sin(je*5+q.q));for(let q of w)q.k===re&&(q.o.rotation.z=q.q*(.21+Math.sin(je*1.68+q.j*1.23)*.38));let J=re===0?$e&&["hit","tap"].includes($e[1]):he.tap[Ee]>=0&&he.effect[Ee]>0&&Be>=(re===4?541:0);if(S!==Ie&&J){Ie=S;let q=re===4?Fe.rim:re===0?[-7+he.ball.b.x,.87+he.ball.b.y,-2.97+he.ball.b.z]:re===2?[(Ee-(he.ids.length-1)/2)*1.55,.18,-4.88]:Fe.keys[he.key[Ee]];q&&(Q={center:q,at:je,k:re})}if(Q&&je-Q.at<.46&&Q.k===re){$.visible=!0,$.count=re===0?10:36;for(let q=0;q<$.count;q++){let oe=(je-Q.at)/.46,ge=q*2.39,ye=(.36+Ks(q)*.83)*oe,me=(1-oe)*(re===0?.53:1);ie.makeRotationZ(q+oe*10),ie.scale(_e.set(me,2.6*me,me)),ie.setPosition(Q.center[0]+ye*Math.sin(ge),Q.center[1]+oe*(Ks(q+3)*1.81-1.18*oe),Q.center[2]+ye*Math.cos(ge)),$.setMatrixAt(q,ie),$.setColorAt(q,new Ze(["#fff9b0","#ffab21","#37f8ff"][q%3]))}$.instanceMatrix.needsUpdate=!0,$.instanceColor.needsUpdate=!0}}return{update:De,watchers:_}}var Ip=(...i)=>new L(...i),oa=Math.PI,li=(i,e=1)=>new Bt({color:i,opacity:e,transparent:e<1,depthWrite:e===1});function Zy(i){let e=i.map((t,n)=>({p:t,j:n})).sort((t,n)=>t.p.z-n.p.z||Number(t.p.me)-Number(n.p.me)||t.j-n.j);for(let t=1;t<e.length;t++){let n=e[t].p;for(let s=0;s<t;s++){let r=e[s].p,o=n.scale*1.35,a=Math.abs(n.x-r.x)/o;a>=1||(n.z=Math.max(n.z,r.z+3.49*n.scale*Math.sqrt(1-a**4)))}}}function Pp({scene:i,town:e,prop:t,geo:n,box:s,ball:r,texture:o,floor:a,shadow:c,standard:h,batch:l}){let u=new Mt,f=new Mt,d=new Mt,p=new Mt,_=new Mt;i.add(u),u.add(f,d,p),e.add(_);let g={value:0},m={value:0},b=n(new Oi(102,40,28),new hn({uniforms:{mist:m},side:Kt,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float mist;
   float h(vec2 p){return fract(sin(dot(mod(p,91.),vec2(34.15,61.73)))*5431.);}
   float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
   void main(){
    vec3 n=normalize(p);float y=max(.0,n.y);
    vec3 col=mix(vec3(.94,.99,.97),vec3(.039,.44,.98),smoothstep(.0,.37,y));
    float light=dot(n,normalize(vec3(-.72,.35,-1.)));
    vec2 uv=n.xz/(y+.04)*1.58;
    float w=(noise(uv)+noise(uv*2.7)*.4+noise(uv*6.)*.137)*.69;
    col=mix(col,vec3(1.,.98,.96),smoothstep(.53,.67,w)*smoothstep(.025,.15,y)*.94);
    col+=vec3(1.,.79,.45)*pow(max(light,0.),13.)*.65;
    gl_FragColor=vec4(mix(col,col*vec3(1.38,.68,.49)+vec3(.23,.015,.15),mist),1.);
    #include <colorspace_fragment>
   }`}),0,0,0,u);b.renderOrder=-2;let M=n(new qn(150,145,152,138),new hn({uniforms:{t:g,mist:m},vertexShader:`uniform float t;varying vec3 P;
     void main(){vec3 p=position;p.z+=.047*sin(p.x*2.+t*1.67)*cos(p.y*1.4-t*.9)+.022*sin(p.y*4.+p.x+t*3.);P=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:`varying vec3 P;uniform float t;uniform float mist;
    void main(){
     vec2 a=P.xz;vec3 v=normalize(cameraPosition-P);
     float ripple=sin(a.x*4.+sin(a.y*5.+t)+t*.72)*.26+sin(a.y*5.+cos(a.x*2.-t)*2.-t)*.48+sin(a.x*9.+a.y*13.+t*1.42)*.15;
     float f=pow(clamp(1.-v.y,0.,1.),4.);
     float d=distance(cameraPosition,P);
     vec3 col=mix(vec3(.008,.535,.64),vec3(.003,.149,.369),smoothstep(2.,21.,d+ripple*4.));
     col+=vec3(.05,.5,.5)*max(0.,ripple)*.45;
     col=mix(col,vec3(.32,.89,1.),clamp(f+ripple*.27,0.,1.));
     col+=smoothstep(.755,.827,ripple)*vec3(.71,.81,.81)*(1.-smoothstep(10.,23.,d));
     col=mix(col,vec3(1.,.94,.76),smoothstep(17.,62.,d)*.6);gl_FragColor=vec4(mix(col,col*vec3(1.25,.78,.85)+vec3(.065,.008,.03),mist),1.);
     #include <colorspace_fragment>
    }`}),0,-.55,0,u);M.rotation.x=-oa/2;function x(S,J,q,oe,ge){for(let ye=0;ye<2;ye++)r(S,-ge*.6+(ye?.34:0),J,1,ye?"#6cbd48":"#a66a56",d).scale.set(q*(ye?.94:1),ge,oe*(ye?.91:1))}x(-12,-14,5.25,4.2,3.8),t("tower",-12,1.49,-14,0,d,.76);for(let S=0;S<12;S++){let J=S<6?1:-1,q=-14-S%6*3.2,oe=J*(11.7+Math.sin(S)*1.39);x(oe,q,5.6,4.46,3.41+S%3),S!==6&&t("riviera"+S%3,oe+J*(S%3)*1.7,1.2+S%3*.69,q,-J*.65,d,1.19),t("tree",oe-3*J,.56,q+1,S,d,1.21+S%2*.18),t("palm",oe,1.4,q+2.35,S,d,1.48)}for(let S=0;S<14;S++){let J=S*6.7-42,q=-49+9*Math.sin(S);Math.abs(J)<8||(x(J,q,10.9,8,7.33+15*Math.abs(Math.cos(S))),t("riviera"+S%3,J,2.38,q+6.6,0,d,1.5))}x(.75,-42,5.18,4,4.1),t("tower",.75,1.86,-42,0,d,1.09);for(let S of[-1,1]){t("boat",S*9.04,-.48,-4.26,S*-.69,d,1.22),t("boat",S*6.88,-.52,-12.69,S*.51,d,.84),t("palm",S*4.21,-.51,-2.16,-S*.4,f,1.24),t("planter",S*3.63,.02,-1.79,-S*.37,f,.91),t("lifering",S*3.99,.76,.19,-S*.34,f,1.2),t("lamp",S*3.09,0,-2.77,0,f,.7);for(let J=0;J<11;J++){let q=S*(1.6+J*.61),oe=3.47+Math.pow(J-4,2)*.054;r(q,oe,-3.3,.061,"#faf1ae",f);let ge=S*(1.6+(J+1)*.61),ye=3.47+Math.pow(J-3,2)*.054,me=new Nr(Ip(q,oe,-3.3),Ip(ge,ye,-3.3));n(new Os(me,1,.022,5),"#523539",0,0,0,f);let Je=n(new Ui(.257,.459,3),["#ff3e47","#ffb309","#05c2ad","#fff9de"][J%4],(q+ge)/2,(oe+ye)/2-.208,-3.3,f);Je.rotation.z=oa+.11*S}}t("pontoon",0,0,0,0,f),t("boat",-3.98,-.49,-7.41,.63,f,.83),l(d),l(f);let C=new Mt,A=new Mt;p.add(C,A);for(let S of[-1,1])for(let J=0;J<16;J++)t("buoy",S*5.61,-.52,10.5-3.32*J,0,C,.86);t("goal",0,-.58,0,0,A,1.15);for(let S=0;S<30;S++)s(-5.22+S*.36,-.469,0,.36,.04,.45,S%2?"#122759":"#fffbee",A);l(C),l(A);let P=Array.from({length:5},(S,J)=>{let q=new Mt;return p.add(q),t("surfRing",0,-.61,0,0,q,1.21),t("star",0,1.178,0,0,q,.534),q}),D=Array.from({length:10},(S,J)=>r(0,-.406,0,.062,li("#fff7ab"),p)),v=Array.from({length:50},(S,J)=>{let q=J%2?1:-1;return s(q*(2.5+Math.sin(J)*1.6),-.397,0,.033,.012,.51,li("#d6fff5",.7),p)}),I=["#ff3f35","#1a6fff","#0bc78b","#ac58ff"].map((S,J)=>{let q=t("dinghy",0,-.55,0,0,p);q.traverse(ye=>{ye.isMesh&&/blue|coral|tile/i.test(ye.material.name)&&(ye.material=ye.material.clone(),ye.material.color.set(S))});let oe=li(S);for(let ye of[-1,1])s(ye*.506,.34,.15,.052,.11,1.24,oe,q,ye*-.062);let ge=new Un(new Fi(.043,0),li("#dbffff",.88),68);return ge.frustumCulled=!1,q.add(ge),{ship:q,foam:ge}}),V=ia.map(([S,J])=>{let q=new Mt;e.add(q),q.position.set(S,0,J),t("star",0,0,0,0,q,.59);for(let ge=0;ge<5;ge++){let ye=r(.346*Math.sin(ge*1.257),.36*Math.cos(ge*1.257),0,.027,li("#fffdbb"),q);ye.scale.y=1.6}let oe=n(new Ur(.219,.248,36),li("#ffed87"),S,.061,J,e);return oe.rotation.x=-oa/2,{g:q,s:oe,claimed:null}}),Y=new vn("#ffd046",0,4);e.add(Y);let te=new ot,$=li("#fff7ab"),ie=li("#3dfad6",.72),_e=(S,J,q,oe=_)=>{let ge=n(new Ur(S,J,56),q,0,.081,0,oe);return ge.rotation.x=-oa/2,ge},Q=_e(.53,.6,ie),Ie=_e(.67,.84,$),De=Array.from({length:14},(S,J)=>{let q=new Mt;_.add(q);for(let oe of[-1,1])s(oe*.104,.074,0,.36,.027,.163,"#006e7e",q,oe*.65),s(oe*.104,.091,0,.304,.02,.094,$,q,oe*.65);return q}),re=_e(.13,.176,li("#fff043"),i),he=Array.from({length:6},(S,J)=>r(0,0,0,.055-J*.006,li("#ffe672",.79-J*.112),i)),Fe=[],je=o(512,(S,J)=>{S.fillStyle="#135f92",S.fillRect(0,0,J,J);for(let q=0;q<18;q++)S.fillStyle=q%2?"#03327729":"#2abbd433",S.fillRect(0,q*29,J,28);S.strokeStyle="#36cdbd",S.lineWidth=7,S.strokeRect(12,12,488,488),S.strokeStyle="#ffde9a",S.lineWidth=3,S.strokeRect(24,24,464,464),S.beginPath(),S.arc(256,256,141,0,2*oa),S.stroke()});a(-7,.019,-2.97,5.27,5.81,h("#fff",{map:je}),e),t("stadium",-7,0,-5.84,0,void 0,.886),t("stadium",-13.53,0,-5.1,0,void 0,.81);let Xe=new Mt;e.add(Xe);for(let S of[-1,1])t("truss",S*2.21,.04,-6.11,-S*.19,Xe,.93),t("truss",6.4+S*2.57,.04,-4.91,-S*.19,Xe,.72);let j=o(128,(S,J)=>{let q=S.createRadialGradient(64,64,0,64,64,63);q.addColorStop(0,"#ffffff"),q.addColorStop(.24,"#ffffff66"),q.addColorStop(1,"#ffffff00"),S.fillStyle=q,S.fillRect(0,0,J,J)}),ce=[];for(let S of[-1,1])for(let J of[1,2]){let q=new Ns(new rs({map:j,color:S===1?"#18eaff":"#ff2b80",transparent:!0,blending:ls,depthWrite:!1}));q.position.set((J===2?0:6.4)+S*(J===2?2.21:2.57),J===2?3.85:2.985,J===2?-5.77:-4.57),Xe.add(q),ce.push(q)}let Ae=new vn("#ff3a8a",0,8),Ee=new vn("#00e6ff",0,8);e.add(Ae,Ee);let se=Array.from({length:15},(S,J)=>s((J%5-2)*.788,.058,-5.8+Math.floor(J/5)*.682,.736,.009,.607,li("#fff"),Xe));function Be(S,J,q,oe,ge,ye,me,Je,ct){e.visible&&V.forEach((ve,ue)=>{let{g:Ce,s:Oe}=ve,fe=!!(S.gold&1<<ue);fe?ve.claimed==null&&(ve.claimed=ve.seen?ye:ye-1):ve.claimed=null,ve.seen=!0;let Te=fe?We((ye-ve.claimed)/.47,0,1):0;Ce.visible=Oe.visible=Te<1;let Ge=1+.22*Math.sin(Math.PI*Te)-Te*Te;Ce.scale.setScalar(Ge),Oe.scale.setScalar(1-Te),Ce.rotation.y=ye*1.66+ue+Te*5,Ce.position.y=.69+.107*Math.sin(ye*3+ue)+Te*1.68,Ce.rotation.z=Math.sin(ye+ue)*.11});let pt=!S.entered||S.modal==="shop"&&!oe,R=!!oe&&q===3;if(u.visible=pt||R||!!J.home,p.visible=R,f.visible=pt,g.value=ye,m.value=pt?.29:R?oe.tier*.34:0,pt){let ve=ct?Math.max(6.52,4.35/$e()):6.08+Math.sin(.36*ye)*.14;me.set(Math.sin(ye*.28)*.82,ct?1.74:1.37,ve),Je.set(0,ct?1.09:1.317,0)}let y=[];if(R&&oe.fleet){let ve=Math.max(0,oe.ids.indexOf(S.me)),ue=oe.fleet[ve],Ce=Math.max(0,S.now-oe.begin),Oe=oe.done?0:We((performance.now()-(oe.at||0))*.001,0,.098),fe=ue.d+Oe*ue.v,Te=3+fe,Ge=ct?1.95:2.89,He=(Zs(oe.seed,ue.ring)-1)*Ge,be=oe.goal-fe,lt=0;C.position.z=fe%3.32,A.position.z=Te-oe.goal,A.visible=be<40,S.finishZ=A.position.z,g.value=ye+fe*.57,M.position.z=fe%8;for(let Ve=0;Ve<P.length;Ve++){let Re=ue.ring-1+Ve,nt=P[Ve];nt.visible=Re>0&&Re*12<oe.goal&&fe-Re*12<1.78,nt.position.set((Zs(oe.seed,Re)-1)*Ge,Math.sin(Re+ye*2)*.049,Te-Re*12),nt.children[1].rotation.y=ye*3;let Qe=Math.max(0,fe-Re*12),xe=jt.smoothstep(fe-Re*12,-1.37,1.78);nt.scale.setScalar(Math.max(.002,1-xe)),nt.position.y-=xe*1.36;let at=We(Qe/1.94,0,1);nt.children[1].position.y=1.178+.83*at,nt.children[1].scale.setScalar(.534*(1-at)),nt.children[1].visible=at<1}let B=oe.fleet.map((Ve,Re)=>{let nt=oe.ids.length,Qe=nt>2?nt===3?.711:.586:.862,xe=(Ve.x-1)*Ge+(Re-(nt-1)*.5)*Qe*1.36,at=Te-(Ve.d+Oe*Ve.v),we=I[Re].ship,Tt=we.course!==oe.begin?1:1-Math.exp(-ge*20),_t=Number.isFinite(we.rawX)?we.rawX+(xe-we.rawX)*Tt:xe;we.rawX=_t;let ut=Number.isFinite(we.rawZ)?we.rawZ+(at-we.rawZ)*Tt:at;return we.rawZ=ut,we.course=oe.begin,{x:Tt===1?_t:we.position.x+We(_t-we.position.x,-ge*12.23,ge*12.23),z:ut,scale:Qe,me:ve===Re,prior:we.position,rawZ:ut}});Zy(B);let Se=B[ve].z-B[ve].rawZ,E=[];for(let Ve=0;Ve<B.length;Ve++){let Re=B[(ve+Ve)%B.length],nt=.98*Math.min(.24,ge)*13.41,Qe=Re.z-Se;Re.z=Ve===0||Math.abs(Re.prior.z-Qe)>7?Qe:Re.prior.z+We(Qe-Re.prior.z,-nt,nt);let xe=1.242*Re.scale,at=2.41*Re.scale;for(let we=0;we<3;we++)for(let Tt of E){let _t=Math.abs(Re.z-Tt.z)/at;if(_t>=1)continue;let ut=xe*Math.sqrt(1-_t**4);if(Math.abs(Re.x-Tt.x)>=ut)continue;let wt=Math.sign(Re.prior.x-Tt.prior.x)||Math.sign(Re.x-Tt.x)||1;Re.x=Tt.x+wt*ut}E.push(Re)}I.forEach(({ship:Ve,foam:Re},nt)=>{if(Ve.visible=nt<oe.ids.length,!Ve.visible)return;let Qe=oe.fleet[nt],xe=Qe.lane-Qe.x,{x:at,z:we,scale:Tt}=B[nt],_t=We(Qe.boost,0,1);Ve.position.x=at,Ve.position.z=we,Ve.position.y=-.566+Math.sin(ye*5.36+nt)*.04,Ve.rotation.z=.049*Math.sin(ye*4.66+nt)-We(xe,-1,1)*.178,Ve.rotation.x=.021+.068*_t,Ve.rotation.y=-We(xe,-1,1)*.29,Ve.scale.setScalar(Tt),y[nt]=[Ve.position.x,Ve.position.z+.29*Tt,Ve.position.y+.397*Tt,Ve.rotation.y,Ve.rotation.z,Tt];for(let ut=0;ut<68;ut++){let wt=(ye*1.72+ut*.149)%1;te.makeScale((1-wt*.7)*(_t+.8),1-wt,3.54),te.setPosition((ut%2?1:-1)*(.48+wt*.42+.066*Math.sin(ye+ut*4)),.06+Math.abs(Math.sin(ut*9))*(_t+.25)*.21*(1-wt),.21+wt*(2.15+_t*1.6)),Re.setMatrixAt(ut,te)}Re.material.color.set(_t>.22?"#fff9a7":"#c3fcff"),Re.instanceMatrix.needsUpdate=!0});let[F,U]=y[ve],k=We(ue.boost,0,1),ae=Math.max(...oe.fleet.map(Ve=>We(fe-Ve.d,0,4)*We((8-fe+Ve.d)/3,0,1))),Me=Ge*2+1.36*(y.length-1)*y[ve][5]+1.38,tt=Math.max(11.35,Me/(.787*$e())),Ke=ct?tt+.57*ae:8.33+.83*ae;(p.begin!==oe.begin||p.aspect!==$e())&&(p.zoom=Ke),p.begin=oe.begin,p.aspect=$e(),p.zoom+=(Ke-p.zoom)*(1-Math.exp(-ge*3.4));let ht=p.zoom;me.set(ct?F*.024:F*.77,ct?ht*.512:4.39+ae*.27,U+ht+k*.45),Je.set(ct?F*.055+He*.026:F*.41+He*.14,ct?.21:.318,U-(ct?ht*.339-ae*.31:2.48-ae*.47)),D.forEach((Ve,Re)=>{let nt=(Re+ye*3%1)/10;Ve.visible=ue.ring*12<oe.goal&&ue.ring*12-fe>2.65,Ve.position.set(F+(He-F)*nt,-.41,2-(ue.ring*12-fe-2)*nt)}),v.forEach((Ve,Re)=>{Ve.position.z=(fe*1.21+Re*6.79)%26-18,Ve.visible=!!Ce,Ve.scale.z=1+k*2})}else M.position.z=0;if(_.visible=!!S.route&&e.visible,Y.intensity=0,_.visible){Q.position.set(J.x,.075,J.z);let[ve,ue]=Cn[S.route.i];ue+=.77,Y.position.set(ve,.85,ue-.69),Y.intensity=We(7.5-Math.hypot(J.x-ve,J.z-ue),0,4)*(1.4+.22*Math.sin(ye*5)),Ie.position.set(ve,.104,ue),Ie.scale.setScalar(.97+.076*Math.sin(ye*4));let Ce=Math.hypot(J.x-ve,J.z-ue),Oe=Math.atan2(ve-J.x,ue-J.z);De.forEach((fe,Te)=>{let Ge=.72+(ye*1.48+Te*.63)%8.82,He=We((Ge-.72)/.6,0,1),be=We((Math.min(9.54,Ce-.57)-Ge)/.85,0,1);fe.visible=be>0,fe.scale.setScalar(He*be),fe.position.set(J.x+Math.sin(Oe)*Ge,0,J.z+Math.cos(Oe)*Ge),fe.rotation.y=Oe})}let W=oe?.ball;re.visible=!!W?.mark&&W.receiver===oe.ids.indexOf(S.me),re.visible&&(re.position.set(-7+W.mark.end,.853,-2.97+(W.receiver?-1:1)*1.28),re.scale.setScalar(1+Math.sin(ye*13)*.11)),W?Fe.unshift(W.display||W.b):Fe.length=0,Fe.length>8&&Fe.pop(),he.forEach((ve,ue)=>{let Ce=Fe[ue+1];ve.visible=!!Ce&&W.phase==="live",ve.visible&&ve.position.set(-7+Ce.x,.841+Ce.y,-2.97+Ce.z)});let ne=q===1||q===2,de=q===2?0:6.4,ee=q===2?-5.77:-3.2;return Ae.position.set(de-1.69,2.45,ee+.3),Ee.position.set(de+1.55,2.86,ee+1.21),Ae.intensity=ne?19+Math.sin(ye*6)*4:0,Ee.intensity=ne?17:0,ce.forEach((ve,ue)=>ve.scale.setScalar((ne?2.46:.77)*(1+.23*Math.sin(ye*4+ue)))),se.forEach((ve,ue)=>{ve.material.color.setHSL((ye*.124+ue*.18)%1,.87,.49+.24*Math.cos(ue+ye*6))}),y}function $e(){return Math.max(.31,innerWidth/innerHeight)}return Be}function Dp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new zt,h=0;for(let l=0;l<i.length;++l){let u=i[l],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,d,l),h+=d}}if(t){let l=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+l);l+=i[f].attributes.position.count}c.setIndex(u)}for(let l in r){let u=Lp(r[l]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,u)}for(let l in o){let u=o[l][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[l].length;++_)d.push(o[l][_][f]);let p=Lp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(p)}}return c}function Lp(i){let e,t,n,s=-1,r=0;for(let h=0;h<i.length;++h){let l=i[h];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=l.gpuType),s!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*t}let o=new e(r),a=new Ft(o,t,n),c=0;for(let h=0;h<i.length;++h){let l=i[h];if(l.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=l.count;f<d;f++)for(let p=0;p<t;p++){let _=l.getComponent(f,p);a.setComponent(f+u,p,_)}}else o.set(l.array,c);c+=l.count*t}return s!==void 0&&(a.gpuType=s),a}function Mu(i,e){if(e===Wh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Gr||e===ea){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Gr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Sc=class extends xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ru(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Hu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let h=Vi.extractUrlBase(e);o=Vi.resolveURL(h,this.path)}else o=Vi.extractUrlBase(e);this.manager.itemStart(e);let a=function(h){s?s(h):console.error(h),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Fr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(h){try{r.parse(h,o,function(l){t(l),r.manager.itemEnd(e)},a)}catch(l){a(l)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Bp){try{o[bt.KHR_BINARY_GLTF]=new Gu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[bt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new ju(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){let u=this.pluginCallbacks[l](h);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let l=0;l<r.extensionsUsed.length;++l){let u=r.extensionsUsed[l],f=r.extensionsRequired||[];switch(u){case bt.KHR_MATERIALS_UNLIT:o[u]=new Eu;break;case bt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Wu(r,this.dracoLoader);break;case bt.KHR_TEXTURE_TRANSFORM:o[u]=new Xu;break;case bt.KHR_MESH_QUANTIZATION:o[u]=new qu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}h.setExtensions(o),h.setPlugins(a),h.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Ky(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},wu=class{constructor(e){this.parser=e,this.name=bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],h,l=new Ze(16777215);c.color!==void 0&&l.setRGB(c.color[0],c.color[1],c.color[2],rn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":h=new as(l),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new vn(l),h.distance=u;break;case"spot":h=new qo(l),h.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,h.angle=c.spot.outerConeAngle,h.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return h.position.set(0,0,0),Mi(h,c),c.intensity!==void 0&&(h.intensity=c.intensity),h.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(h),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Eu=class{constructor(){this.name=bt.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(e,t,n){let s=[];e.color=new Ze(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],rn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Wt))}return Promise.all(s)}},Au=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Ru=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ze(a,a)}return Promise.all(r)}},Cu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Iu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Pu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ze(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],rn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Wt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Lu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Du=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ze().setRGB(a[0],a[1],a[2],rn),Promise.all(r)}},Nu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Uu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ze().setRGB(a[0],a[1],a[2],rn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Wt)),Promise.all(r)}},Fu=class{constructor(e){this.parser=e,this.name=bt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ou=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Bu=class{constructor(e){this.parser=e,this.name=bt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},zu=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let h=n.options.manager.getHandler(a.uri);h!==null&&(c=h)}return n.loadTextureImage(e,o.source,c)}},ku=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let h=n.options.manager.getHandler(a.uri);h!==null&&(c=h)}return n.loadTextureImage(e,o.source,c)}},Vu=class{constructor(e){this.name=bt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,h=s.byteLength||0,l=s.count,u=s.byteStride,f=new Uint8Array(a,c,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(l,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(l*u);return o.decodeGltfBuffer(new Uint8Array(d),l,u,f,s.mode,s.filter),d})})}else return null}},Hu=class{constructor(e){this.name=bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let h of s.primitives)if(h.mode!==Kn.TRIANGLES&&h.mode!==Kn.TRIANGLE_STRIP&&h.mode!==Kn.TRIANGLE_FAN&&h.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let h in o)a.push(this.parser.getDependency("accessor",o[h]).then(l=>(c[h]=l,c[h])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(h=>{let l=h.pop(),u=l.isGroup?l.children:[l],f=h[0].count,d=[];for(let p of u){let _=new ot,g=new L,m=new wn,b=new L(1,1,1),M=new Un(p.geometry,p.material,f);for(let x=0;x<f;x++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,x),c.SCALE&&b.fromBufferAttribute(c.SCALE,x),M.setMatrixAt(x,_.compose(g,m,b));for(let x in c)if(x==="_COLOR_0"){let C=c[x];M.instanceColor=new os(C.array,C.itemSize,C.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&p.geometry.setAttribute(x,c[x]);Ot.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return l.isGroup?(l.clear(),l.add(...d),l):d[0]}))}},Bp="glTF",aa=12,Np={JSON:1313821514,BIN:5130562},Gu=class{constructor(e){this.name=bt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,aa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Bp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-aa,r=new DataView(e,aa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Np.JSON){let h=new Uint8Array(e,aa+o,a);this.content=n.decode(h)}else if(c===Np.BIN){let h=aa+o;this.body=e.slice(h,h+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},h={};for(let l in o){let u=Zu[l]||l.toLowerCase();a[u]=o[l]}for(let l in e.attributes){let u=Zu[l]||l.toLowerCase();if(o[l]!==void 0){let f=n.accessors[e.attributes[l]],d=Kr[f.componentType];h[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(l){return new Promise(function(u,f){s.decodeDracoFile(l,function(d){for(let p in d.attributes){let _=d.attributes[p],g=c[p];g!==void 0&&(_.normalized=g)}u(d)},a,h,rn,f)})})}},Xu=class{constructor(){this.name=bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},qu=class{constructor(){this.name=bt.KHR_MESH_QUANTIZATION}},Tc=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,h=a*3,l=s-t,u=(n-t)/l,f=u*u,d=f*u,p=e*h,_=p-h,g=-2*d+3*f,m=d-f,b=1-g,M=m-f+u;for(let x=0;x!==a;x++){let C=o[_+x+a],A=o[_+x+c]*l,P=o[p+x+a],D=o[p+x]*l;r[x]=b*C+M*A+g*P+m*D}return r}},jy=new wn,Yu=class extends Tc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return jy.fromArray(r).normalize().toArray(r),r}},Kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Up={9728:sn,9729:xn,9984:Cl,9985:Br,9986:Hs,9987:oi},Fp={33071:ui,33648:br,10497:di},bu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Jy={CUBICSPLINE:void 0,LINEAR:Ps,STEP:Is},Su={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $y(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Yn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),i.DefaultMaterial}function js(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Mi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Qy(i,e,t){let n=!1,s=!1,r=!1;for(let h=0,l=e.length;h<l;h++){let u=e[h];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let h=0,l=e.length;h<l;h++){let u=e[h];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(h){let l=h[0],u=h[1],f=h[2];return n&&(i.morphAttributes.position=l),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function ev(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function tv(i){let e,t=i.extensions&&i.extensions[bt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Tu(t.attributes):e=i.indices+":"+Tu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Tu(i.targets[n]);return e}function Tu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ku(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function nv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var iv=new ot,ju=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ky,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Go(this.options.manager):this.textureLoader=new Yo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return js(r,a,s),Mi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[h,l]of o.children.entries())r(l,a.children[h])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Vi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=bu[s.type],a=Kr[s.componentType],c=s.normalized===!0,h=new a(s.count*o);return Promise.resolve(new Ft(h,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=bu[s.type],h=Kr[s.componentType],l=h.BYTES_PER_ELEMENT,u=l*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,g;if(d&&d!==u){let m=Math.floor(f/d),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,M=t.cache.get(b);M||(_=new h(a,m*d,s.count*d/l),M=new Ds(_,d/l),t.cache.add(b,M)),g=new ss(M,c,f%d/l,p)}else a===null?_=new h(s.count*c):_=new h(a,f,s.count*c),g=new Ft(_,c,p);if(s.sparse!==void 0){let m=bu.SCALAR,b=Kr[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,C=new b(o[1],M,s.sparse.count*m),A=new h(o[2],x,s.sparse.count*c);a!==null&&(g=new Ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let P=0,D=C.length;P<D;P++){let v=C[P];if(g.setX(v,A[P*c]),c>=2&&g.setY(v,A[P*c+1]),c>=3&&g.setZ(v,A[P*c+2]),c>=4&&g.setW(v,A[P*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let h=this.loadImageSource(t,n).then(function(l){l.flipY=!1,l.name=o.name||a.name||"",l.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(l.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return l.magFilter=Up[f.magFilter]||xn,l.minFilter=Up[f.minFilter]||oi,l.wrapS=Fp[f.wrapS]||di,l.wrapT=Fp[f.wrapT]||di,l.generateMipmaps=!l.isCompressedTexture&&l.minFilter!==sn&&l.minFilter!==xn,s.associations.set(l,{textures:e}),l}).catch(function(){return null});return this.textureCache[c]=h,h}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",h=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){h=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let l=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(_){let g=new Zt(_);g.needsUpdate=!0,f(g)}),t.load(Vi.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return h===!0&&a.revokeObjectURL(c),Mi(u,o),u.userData.mimeType=o.mimeType||nv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=l,l}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[bt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[bt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[bt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Lr,yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Pr,yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Yn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},h=[];if(c[bt.KHR_MATERIALS_UNLIT]){let u=s[bt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),h.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ze(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],rn),a.opacity=f[3]}u.baseColorTexture!==void 0&&h.push(t.assignTexture(a,"map",u.baseColorTexture,Wt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),h.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=un);let l=r.alphaMode||Su.OPAQUE;if(l===Su.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,l===Su.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Bt&&(h.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ze(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Bt&&(h.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Bt){let u=r.emissiveFactor;a.emissive=new Ze().setRGB(u[0],u[1],u[2],rn)}return r.emissiveTexture!==void 0&&o!==Bt&&h.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Wt)),Promise.all(h).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Mi(u,r),t.associations.set(u,{materials:e}),r.extensions&&js(s,u,r),u})}createUniqueName(e){let t=Nt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Op(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let h=e[a],l=tv(h),u=s[l];if(u)o.push(u.promise);else{let f;h.extensions&&h.extensions[bt.KHR_DRACO_MESH_COMPRESSION]?f=r(h):f=Op(new zt,h,t),s[l]={primitive:h,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,h=o.length;c<h;c++){let l=o[c].material===void 0?$y(this.cache):this.getDependency("material",o[c].material);a.push(l)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let h=c.slice(0,c.length-1),l=c[c.length-1],u=[];for(let d=0,p=l.length;d<p;d++){let _=l[d],g=o[d],m,b=h[d];if(g.mode===Kn.TRIANGLES||g.mode===Kn.TRIANGLE_STRIP||g.mode===Kn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Co(_,b):new Gt(_,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Kn.TRIANGLE_STRIP?m.geometry=Mu(m.geometry,ea):g.mode===Kn.TRIANGLE_FAN&&(m.geometry=Mu(m.geometry,Gr));else if(g.mode===Kn.LINES)m=new Lo(_,b);else if(g.mode===Kn.LINE_STRIP)m=new Us(_,b);else if(g.mode===Kn.LINE_LOOP)m=new Do(_,b);else if(g.mode===Kn.POINTS)m=new No(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&ev(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Mi(m,r),g.extensions&&js(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&js(s,u[0],r),u[0];let f=new Mt;r.extensions&&js(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(jt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new zs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Mi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let h=0,l=o.length;h<l;h++){let u=o[h];if(u){a.push(u);let f=new ot;r!==null&&f.fromArray(r.array,h*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new Po(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],h=[],l=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],_=d.target,g=_.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,b=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",b)),h.push(p),l.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(h),Promise.all(l)]).then(function(u){let f=u[0],d=u[1],p=u[2],_=u[3],g=u[4],m=[];for(let M=0,x=f.length;M<x;M++){let C=f[M],A=d[M],P=p[M],D=_[M],v=g[M];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let w=n._createAnimationTracks(C,A,P,D,v);if(w)for(let I=0;I<w.length;I++)m.push(w[I])}let b=new Ho(r,void 0,m);return Mi(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,h=s.weights.length;c<h;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let h=0,l=a.length;h<l;h++)o.push(n.getDependency("node",a[h]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(h){let l=h[0],u=h[1],f=h[2];f!==null&&l.traverse(function(d){d.isSkinnedMesh&&d.bind(f,iv)});for(let d=0,p=u.length;d<p;d++)l.add(u[d]);return l})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(h){return s._getNodeRef(s.cameraCache,r.camera,h)})),s._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){a.push(h)}),this.nodeCache[e]=Promise.all(a).then(function(h){let l;if(r.isBone===!0?l=new Cr:h.length>1?l=new Mt:h.length===1?l=h[0]:l=new Ot,l!==h[0])for(let u=0,f=h.length;u<f;u++)l.add(h[u]);if(r.name&&(l.userData.name=r.name,l.name=o),Mi(l,r),r.extensions&&js(n,l,r),r.matrix!==void 0){let u=new ot;u.fromArray(r.matrix),l.applyMatrix4(u)}else r.translation!==void 0&&l.position.fromArray(r.translation),r.rotation!==void 0&&l.quaternion.fromArray(r.rotation),r.scale!==void 0&&l.scale.fromArray(r.scale);if(!s.associations.has(l))s.associations.set(l,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(l);s.associations.set(l,{...u})}return s.associations.get(l).nodes=e,l}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Mt;n.name&&(r.name=s.createUniqueName(n.name)),Mi(r,n),n.extensions&&js(t,r,n);let o=n.nodes||[],a=[];for(let c=0,h=o.length;c<h;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let l=0,u=c.length;l<u;l++)r.add(c[l]);let h=l=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof yn||f instanceof Zt)&&u.set(f,d);return l.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=h(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];fs[r.path]===fs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let h;switch(fs[r.path]){case fs.weights:h=mi;break;case fs.rotation:h=gi;break;case fs.translation:case fs.scale:h=_i;break;default:switch(n.itemSize){case 1:h=mi;break;case 2:case 3:default:h=_i;break}break}let l=s.interpolation!==void 0?Jy[s.interpolation]:Ps,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let p=new h(c[f]+"."+fs[r.path],t.array,u,l);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ku(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof gi?Yu:Tc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function sv(i,e,t){let n=e.attributes,s=new Nn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,h=a.max;if(c!==void 0&&h!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(h[0],h[1],h[2])),a.normalized){let l=Ku(Kr[a.componentType]);s.min.multiplyScalar(l),s.max.multiplyScalar(l)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,c=new L;for(let h=0,l=r.length;h<l;h++){let u=r[h];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let _=Ku(Kr[f.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new En;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Op(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Zu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return St.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),Mi(i,e),sv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Qy(i,e.targets,t):i})}async function zp(){let i=await fetch("edek.bin");if(!i.ok)throw Error("Edek World");let e=await i.arrayBuffer(),t=new DataView(e),n=4+t.getUint32(0,!0),[s,r]=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n-4))),o=new Mt,a={},c={};for(let[h,[l,u,f,d,p,_,g,m]]of Object.entries(s)){let b=a[h]=new Mt;b.name=h,b.position.set(u,f,d),l&&b.quaternion.set(_,g,m,p).normalize(),(a[l]||o).add(b)}for(let[h,l,u,f]of r){let d=new Float32Array(u*3),p=new Int8Array(u*3),_=new Uint16Array(f);for(let M=0;M<u;M++){for(let x=0;x<3;x++,n+=2)d[3*M+x]=t.getInt16(n,!0)/6e4;for(let x=0;x<3;x++)p[3*M+x]=t.getInt8(n++)}for(let M=0;M<f;M++,n+=2)_[M]=t.getUint16(n,!0);let g=new zt;g.setAttribute("position",new Ft(d,3)),g.setAttribute("normal",new Ft(p,3,!0)),g.setIndex(new Ft(_,1));let m=c[l]??(c[l]=rv(l)),b=new Gt(g,m);b.name=l,b.castShadow=!0,b.receiveShadow=!0,a[h].add(b)}if(n!==e.byteLength)throw Error("Geometry size mismatch");return o}function rv(i){if(i==="edek_belka"||i==="edek_led"||i.includes("wska\u017Anik"))return new Bt({color:i==="edek_led"?6942207:12450815});let[e,t,n,s]=i==="edek_bialy"?[16777215,.09,.43,.65]:i==="edek_srebrny"?[13951476,.53,.3,1.36]:i.includes("soczewka")||i.includes("kopu\u0142ka")?[406089,.8,.135,1.55]:i.includes("wizjera")?[1057590,.89,.108,1.42]:i==="edek_helm"?[1053985,.58,.183,1.21]:i==="edek_czarny"?[1317160,.49,.25,1.14]:i.includes("tytan")?[9015972,.72,.23,1.12]:i.includes("nieaktywny")?[1983829,.48,.41,.83]:i.includes("guma")||i.includes("chwyt")?[1514535,.15,.52,.49]:[857380,.58,.27,1.06];return new Yn({name:i,color:e,metalness:t,roughness:n,envMapIntensity:s,side:un})}var on=(...i)=>new L(...i),It=Math.PI,en=i=>(Math.sin(i*1121.33)*1333%1+1)%1,ov=new Wn(on(0,1,0),0),kp=new Zo;function bi(i,e){let t=document.createElement("canvas");t.width=i,t.height=i,e(t.getContext("2d"),i);let n=new Uo(t);return n.colorSpace=Wt,n.wrapS=n.wrapT=di,n.anisotropy=4,n}function av(i,e){let t=e/8;i.fillStyle="#916549",i.fillRect(0,0,e,e);for(let n=0;n<8;n++)for(let s=0;s<8;s++){let r=n*t,o=s*t;if(i.beginPath(),i.roundRect(r+2.6,o+2.6,t-5.2,t-5.2,12),i.fillStyle=["#e3b187","#f2ca98","#e6af80","#f3c995","#f6dcb3"][Math.floor(en(n*8+s)*5)],i.fill(),i.lineWidth=2.8,i.strokeStyle="#ffeed3",i.stroke(),(n+s)%4===0){i.fillStyle="#c37f5d41",i.beginPath();for(let a=0;a<8;a++){let c=a%2?7:22;i.lineTo(r+t*.5+c*Math.cos(a*It/4),o+t*.5+c*Math.sin(a*It/4))}i.fill()}}for(let n=0;n<e*86;n++)i.fillStyle=n%2?"#6229130e":"#fffee81c",i.fillRect(en(n)*e,en(3*n+1)*e,2,2)}function lv(i,e){i.fillStyle="#19b7c8",i.fillRect(0,0,e,e);for(let t=0;t<710;t++){i.fillStyle=t%3?"#97ffff38":"#eeffff94";let n=en(t)*e,s=en(-t-37)*e;i.beginPath(),i.ellipse(n,s,en(t-2)*18+3,1+en(t-7)*2,en(t-1)*.22,0,2*It),i.fill()}}function cv(i,e){let t=i.createLinearGradient(0,0,0,e);for(let[n,s]of[[0,"#4279dc"],[.36,"#6dd7ff"],[.53,"#fff7cd"],[.6,"#ffd9a1"],[1,"#575348"]])t.addColorStop(n,s);i.fillStyle=t,i.fillRect(0,0,e,e);for(let n=0;n<19;n++)i.fillStyle=n%2?"#fffef4":"#4379a2",i.fillRect(en(n)*e,e*(.26+en(n+4)*.37),e*.074,e*.12)}var Ju=(i,e,t)=>jt.lerp(i,e,1-Math.exp(-t));function hv(i,e){let t=i.createRadialGradient(e/2,e/2,1,e/2,e/2,e*.5);t.addColorStop(0,"#332231aa"),t.addColorStop(.46,"#4323265a"),t.addColorStop(1,"#59261900"),i.fillStyle=t,i.fillRect(0,0,e,e)}function uv(i,e){i.fillStyle="#2789a3",i.fillRect(0,0,e,e),i.lineWidth=11,i.strokeStyle="#fff4c9",i.strokeRect(21,21,e-42,e-42),i.strokeRect(e*.3,22,e*.4,e*.34),i.beginPath(),i.arc(e/2,e*.36,e*.202,0,2*It),i.stroke(),i.beginPath(),i.arc(e/2,e*.23,e*.51,0,It),i.stroke()}function Vp(i,e){i.fillStyle="#f8c46f",i.fillRect(0,0,e,e);for(let t=0;t<6;t++)i.beginPath(),i.strokeStyle=["#0f7f90","#fff0cc","#a64f3c","#e47c51","#fff0cc","#0f7f90"][t],i.lineWidth=e*.026,i.arc(e/2,e/2,e*(.355+t*.026),0,2*It),i.stroke();for(let t=0;t<40;t++)i.save(),i.translate(e/2,e/2),i.rotate(t*It/20),i.fillStyle=t%2?"#fff4c4":"#ae4733",i.fillRect(-6,e*.39,12,e*.066),i.restore()}async function Hp(i){let e=matchMedia("(pointer:coarse)").matches,t=new mc({canvas:i,antialias:!0,powerPreference:"high-performance",alpha:!1});t.setPixelRatio(Math.min(devicePixelRatio,e?1.48:1.55)),t.shadowMap.enabled=!0,t.shadowMap.type=yl,t.toneMapping=Al,t.toneMappingExposure=1.04;let n=new Ro,s=new qt(42,1,.065,125);n.background=new Ze("#ffedc5"),n.fog=new Ao("#ffefce",.014);let r=bi(512,cv);r.mapping=Or,n.environment=r,n.environmentIntensity=.365;let o=new Wo("#fff8ef","#f9b48c",.68);n.add(o);let a=new as("#ffe9c3",2.91);a.position.set(-16,19,8),a.castShadow=!0,a.shadow.mapSize.setScalar(e?1024:2048),Object.assign(a.shadow.camera,{left:-25,right:25,bottom:-23,top:23,far:78}),a.shadow.radius=3.1,a.shadow.bias=-16e-5,a.shadow.normalBias=.021,n.add(a);let c=new as("#b7eaff",.99);c.position.set(6,7,-12),n.add(c);let[h,l]=await Promise.all([new Sc().loadAsync("port.glb?v=4"),zp()]),u=h.scene,f=new Mt,d=new Mt,p=new Mt,_=new Mt;n.add(d,p),d.add(f,_),p.visible=!1;let g=new Mt;d.add(g);let m=new Mt,b=new Mt,M=new Mt;d.add(m,b,M);let x=bi(128,hv),C=bi(1024,av),A=bi(512,lv);C.repeat.set(4.5,2.7),A.repeat.set(11,11);let P=(E,F={})=>new Yn({color:E,...F});function D(E,F,U,k,ae=0,Me=f,tt=1){return E.position.set(F,U,k),E.rotation.y=ae,E.scale.setScalar(tt),Me.add(E),E}function v(E,F,U,k,ae=0,Me=f,tt=1){let Ke=u.getObjectByName(E).clone();return Ke.traverse(ht=>{ht.isMesh&&(ht.castShadow=!0,ht.receiveShadow=!0)}),D(Ke,F,U,k,ae,Me,tt)}function w(E,F,U,k,ae,Me=f,tt=0){let Ke=new Gt(E,typeof F=="object"?F:P(F));return Ke.receiveShadow=!0,D(Ke,U,k,ae,tt,Me)}let I=(E,F,U,k,ae,Me,tt,Ke,ht)=>w(new is(k,ae,Me),tt,E,F,U,Ke,ht),V=(E,F,U,k,ae,Me)=>w(new Oi(k,16,12),ae,E,F,U,Me);function Y(E,F,U,k,ae,Me,tt=d,Ke=!1){let ht=w(Ke?new Bo(k/2,64):new qn(k,ae),Me,E,F,U,tt);return ht.rotation.x=-It/2,ht}let te=new Bt({map:x,transparent:!0,opacity:.85,depthWrite:!1});function $(E,F,U,k,ae=d,Me=.032){return Y(E,Me,F,U,k,te,ae)}let ie=(E,F,U,k,ae,Me,tt)=>{let Ke=V(E,F,U,1,tt);return Ke.scale.set(k,ae,Me),Ke},_e=(E,F,U,k,ae,Me)=>{ie(E,F,U,k,Me,ae,"#9b887b"),ie(E,F+.31*Me,U,k*.98,Me*.77,ae*.98,"#8dc445")};Y(0,-.96,0,162,162,P("#ffffff",{map:A,roughness:.235,metalness:.18}));for(let E=0;E<29;E++){let F=E*2.39;_e(Math.cos(F)*41,-3,Math.sin(F)*31,6+en(E)*8,5+en(E+4)*7,4+en(E+9)*12)}_e(-14,-3,-19,7,5,4),v("tower",-14,.88,-19,0,f,.83),_e(16,-3,-19,6,6,6);let Q=[v("boat",-22,-.73,-3,.72,_),v("boat",21,-.74,2,-.44,_),v("boat",-7,-.71,-19,-.45,_,.8)];I(0,-.59,.66,34,1.08,24,"#c18260"),Y(0,-.006,.67,33.96,24,P("#ffffff",{map:C,bumpMap:C,bumpScale:.044}));for(let E=0;E<34;E++)I(E-16.5,.018,12.48,.97,.16,.51,E%3?"#f7ca89":"#eda15b");for(let E=0;E<16;E++)for(let F=0;F<9;F++){let U=F-15.73,k=3.12+E*.588;I(U,.008,k,.998,.028,.59,["#f2bd71","#f8c67b","#fbcf81"][Math.floor(en(F*16+E)*3)])}for(let E=0;E<24;E++)for(let F of[-16.73,16.73])I(F,.024,E-10.95,.49,.19,.934,"#fad198");for(let E=0;E<17;E++){let F=E*2-16;for(let U of[-1,1])I(16.55*U,.426,E*1.249-7.92,.17,.89,.181,"#864d30"),I(16.55*U,.76,E*1.249-7.68,.189,.164,1.29,"#c5793d");I(F,.32,12.39,.222,.8,.21,"#a85e3b"),I(F,.77,12.39,.26,.15,.25,"#ffc869"),E<16&&I(F+1,.575,12.39,2,.08,.08,"#fed89c")}for(let[E,F,U,k]of[["dance",0,-8.25,0],["sport",-6.64,-8.04,.094],["games",6.64,-8.04,-.094],["store",13.28,-7.01,-.21],["club",-13.28,-7.01,.21]])v(E,F,0,U,k),$(F,U+.55,8.4,4.7),$(F,U,6.6,3);for(let[E,F,U]of[[-10,-6,1.21],[10,-6,1.08],[-3.34,-7.28,1.15],[3.34,-7.28,1.28],[-16.37,2.35,1.12],[16.36,2.98,1.17],[-16.27,11.67,.9],[16.26,11.59,1],[-3.29,12.17,.54],[3.29,12.17,.53]])v("palm",E,0,F,E,M,U),$(E,F,3,2);for(let E=0;E<15;E++){let F=-19+E*2.74,U=-13.36-en(E);_e(F,-2.96,U,3.54,2.38,3.48),v("tree",F,.26,U,E,f,1.24+en(E+8)*1.13),E%2===0&&v("riviera"+E%3,F,.45,U-1.42,.09*(E-7),f,1.14)}for(let E of[-1,1])for(let F=0;F<4;F++){let U=E*(25.4+F*3.48),k=-12+F*4.29;_e(U,-2.67,k,5.86,5.41,4.52),v("riviera"+F%3,U,1.76,k,-E*.81,f,1.37),v("palm",U-E*2.56,1.26,k,0,f,1.18)}for(let E of[-1,1]){for(let[F,U,k]of[[4.5,6.8,.34],[10.23,.77,-.32],[15.5,1.34,.9],[3.05,-4.42,-.22]]){let ae=U===6.8?.61:1;v("planter",F*E,0,U,k*E,g,ae),$(F*E,U,4.4*ae,2.5*ae),$(F*E,U,3.41*ae,1.45*ae)}for(let[F,U]of[[10,-5.88],[3.97,-6.32],[4.29,7.04],[16.37,9.25]])v("lamp",F*E,0,U,0,g,U===7.04?.52:1),$(F*E,U,1.46,1.08);v("bench",4.48*E,0,6.18,It+.18*E,g,.68),v("bench",9.87*E,0,1.94,-E*.21,g)}let Ie=["#e73b51","#ffac0b","#17bbab","#fff2c6","#fe6866","#38aaff"];for(let E of[-1,1]){let F=new Dr([on(E*4,4.17,-6.32),on(E*9,3.57,-1.7),on(E*15.4,4.88,3.28)]);w(new Os(F,24,.022,6,!1),"#654d48",0,0,0,m);for(let U=0;U<19;U++){let k=F.getPoint((U+.5)/19);if(U%2)V(k.x,k.y-.094,k.z,.098,new Bt({color:"#fff7ac"}),m);else{let ae=w(new Ui(.278,.585,3),Ie[U/2%6],k.x,k.y-.278,k.z,m);ae.rotation.z=It+.19*E}}}Y(0,.009,0,6.97,6.97,P("#ffffff",{map:bi(512,Vp)}),d,!0),v("fountain",0,.01,0,0,g),$(0,0,5.89,5.89);let De=v("star",0,2.98,0,0,_,1.12),re=new Un(new Oi(.055,6,5),new Yn({color:"#82f7ff",emissive:"#13baba",roughness:.17}),160);re.frustumCulled=!1,_.add(re),v("umbrella",-15.51,.034,11.01,0,b),v("umbrella",-16.31,.03,4.36,0,b,.72),v("sofa",11.92,0,8.62,It,g),v("shelf",14.52,0,8.16,-It*.5,g);let he=Array.from({length:9},(E,F)=>I(6.4+F%3*.232-.232,1.725-Math.floor(F/3)*.204,-3.086,.164,.144,.012,new Bt({color:"#fff156"}),_)),Fe=v("deck",0,0,-6.76);for(let E=-2;E<=2;E++)for(let F=0;F<3;F++)I(E*.788,.029,-5.8+F*.682,.764,.04,.65,["#c676ed","#6575f8","#fc7894","#49bfda"][(E+F+4)%4]);v("cabinet",6.4,0,-3.86);for(let E of[-1,1])v("cabinet",6.4+E*1.57,0,-4.24,-E*.29,f,.85);Y(-13.55,.026,-2.14,4.48,5.54,P("#ffffff",{map:bi(512,uv)})),v("hoop",-13.55,0,-4);for(let E=0;E<3;E++)v(["phones","cap","crown"][E],11.95+E,1.44,-4.69,.2,f,2.42);I(12.97,.71,-4.69,3.38,1.42,.97,"#2ca6af"),I(12.97,1.425,-4.69,3.53,.1,1.07,"#ffdea2");let je=v("table",-7,.026,-2.97);$(-7,-2.97,3.11,4.7);let Xe=[0,1].map(E=>v("paddle",-7,1.14,-2.97+(E?-1.46:1.46),0,_)),j=V(-7,1.14,-2.97,.072,P("#ff6400",{emissive:"#ce4a00"}),_),ce=$(-7,-2.97,.264,.217,_,.845),Ae=V(-13.55,.36,-.5,.219,"#f46b19",_);for(let E=0;E<3;E++){let F=w(new Fs(.225,.008,5,28),"#4a1f2d",0,0,0,Ae);F.rotation.x=E*It/2,F.rotation.y=E*It/3}let Ee=[Ae,Ae.clone()];_.add(Ee[1]);let se=Ee.map((E,F)=>{let U=new Gt(new Oi(.238,25,18),new Bt({side:Kt,color:16769878}));return E.add(U),U}),Be=Math.floor((new Date().getMonth()+1)%12/3),$e=[["#ff4972","#f7fcff","#0ccfe4"],["#ff78ae","#ffed59","#8efa72"],["#f88f37","#40ffff","#ff5789"],["#ff7335","#ffbd27","#f57743"]][Be],S=new Un(new Fi(.078,0),new Bt({color:"#fff"}),120);S.frustumCulled=!1,_.add(S);for(let E=0;E<120;E++)S.setColorAt(E,new Ze($e[E%3]));let J=[0,1,2,3].map(E=>v("boat",-15,.188,4.26+E*.942,0,_,.292));for(let E=0;E<4;E++)I(-11.98,.039,4.26+E*.942,7.23,.025,.79,E%2?"#66cedb":"#22adc9");I(0,-.19,0,10,.37,8,"#efaf70",p);for(let[E,F]of[[0,3.98],[-4.55,.9],[4.55,.9]])I(E,1.92,-3.97,F,3.84,.22,"#1d9196",p);I(0,.554,-3.97,10,1.109,.22,"#1d9196",p),I(0,3.54,-3.97,10,.6,.22,"#1d9196",p),I(0,3.76,-3.81,10.22,.19,.33,"#fbb05b",p),I(0,.175,-3.81,10,.35,.19,"#ffecb4",p);for(let E=-8;E<=8;E++)(Math.abs(E)<4||Math.abs(E)===8)&&I(E*.568,1.96,-3.825,.039,3.49,.052,"#56b2a1",p);for(let E of[-3.04,3.04]){for(let F of[-1,1])I(E+F*1.028,2.2,-3.78,.165,2.34,.283,"#fff1c8",p),I(E,2.18+F*1.037,-3.78,2.339,.175,.42,"#fff1c8",p);I(E,2.16,-3.776,.084,2.05,.15,"#fff1c8",p),I(E,2.34,-3.776,2.056,.089,.15,"#fff1c8",p),I(E,1.067,-3.651,2.41,.138,.62,"#ee8046",p),v("boat",E*1.69,-.48,-9.17,.77,p,.78),$(E,-3.52,4.35,1.41,p)}for(let E of[-1,1])v("palm",E*6.13,-.65,-4.96,E*.79,p,1.04),v("planter",E*5.31,-.34,1.47,-E*1.216,p,1.037),v("lifering",E*5.22,.049,2.74,E*.007,p,.74),I(E*5.14,-.27,.05,.735,.428,8.35,"#c5722f",p),I(0,-.335,E*3.976,11.38,.22,.52,"#965c36",p),$(E*2.03,-2.62,1.35,.96,p);for(let E of[-1,1])I(E*4.89,1.76,-1.89,.23,3.54,4.14,"#287d85",p),I(E*4.78,.18,-1.89,.12,.32,4.15,"#ffd696",p),I(E*4.78,3.47,-1.89,.15,.23,4.15,"#ffc471",p),v("houselamp",E*2.03,0,-2.62,0,p,.87);let q=bi(256,(E,F)=>{E.fillStyle="#ffcb73",E.fillRect(0,0,F,F);for(let U=0;U<32;U++)E.fillStyle=U%2?"#eb8b5260":"#fadf9026",E.fillRect(0,U*8,256,5)});q.repeat.set(3,3),Y(0,.002,0,9.98,7.99,P("#fff",{map:q}),p);let oe=new vn("#ffd585",5,5);D(oe,-1.86,2.18,-2.29,0,p),D(new vn("#ffbb55",6.9,5),2.02,1.68,-2.53,0,p);let ge=$(0,-2.31,5.75,2.51,p),ye=[v("sofa",0,0,-2.38,0,p),v("shelf",-3.5,0,-2.46,.29,p),v("planter",3.65,0,-2.58,0,p),v("cabinet",3.6,0,.074,-.9,p),v("deck",-3.36,0,1.32,1.08,p,.68),Y(0,.014,0,5,5,P("#fff",{map:bi(512,Vp)}),p,!0)];v("star",0,2.79,-3.43,0,p,.79);function me(E){E.updateMatrixWorld(!0);let F=new Map;E.traverse(U=>{if(!U.isMesh)return;let k=U.material,ae=k.name||k.color.getHexString();F.has(ae)||F.set(ae,[k,[]]);let Me=U.geometry.clone();for(let tt of Object.keys(Me.attributes))["position","normal"].includes(tt)||Me.deleteAttribute(tt);Me.index||Me.setIndex(Array.from({length:Me.attributes.position.count},(tt,Ke)=>Ke)),Me.applyMatrix4(U.matrixWorld),F.get(ae)[1].push(Me)}),E.clear();for(let[U,k]of F.values()){let ae=w(Dp(k),U,0,0,0,E);ae.castShadow=!0;for(let Me of k)Me.dispose()}}let Je=Pp({scene:n,town:d,prop:v,geo:w,box:I,ball:V,texture:bi,floor:Y,shadow:$,standard:P,batch:me}),ct=Cp({scene:n,prop:v,geo:w,box:I,ball:V,texture:bi,floor:Y,shadow:$,standard:P,batch:me,screen:be,cam:s});me(f),me(g),me(M),me(m),me(b);let pt=Ap(t,s,[g,M,m,b,De,re,p]),R=["","cap","crown","phones","pack","wings"],y=[];l.traverse(E=>{if(E.isMesh){let F=new Un(E.geometry,E.material,64);F.castShadow=!0,F.receiveShadow=!0,F.frustumCulled=!1,F.instanceMatrix.setUsage(Yh),F.count=0,n.add(F),y.push({cloud:F,tint:E.name==="edek_srebrny"})}});let W=new Map,ne=new Ze;function de(E){let F=new Mt,U=l.clone(),k={},ae=[];return F.add(U),U.rotation.x=-It/2,U.scale.setScalar(1.84),U.traverse(Me=>{Me.isMesh?(ae.push(Me),Me.visible=!1):k[Me.name.replace(/^e_/,"")]=Me}),n.add(F),{root:F,body:U,parts:ae,bones:k,disk:$(0,0,1.42,.78,n),walk:0,v:0,wear:[],a:E.a}}function ee(E,F){let U=F.skin.join();if(U!==E.look){for(let k of E.wear)k.removeFromParent();E.wear=[],E.look=U;for(let k=1;k<=2;k++)if(F.skin[k]){let ae=v(R[F.skin[k]],0,0,0,0,k===1?E.bones.glowa_srodek:E.bones.tulow);ae.rotation.x=It/2,E.wear.push(ae)}}}function ve(E,F){let U=(ut,wt)=>{let Sn=ut.parent.getWorldQuaternion(new wn).invert();ut.quaternion.setFromUnitVectors(on(0,0,-1),wt.normalize()).premultiply(Sn)},k=E.ramie_P,ae=E.lokiec_P,Me=E.nadg_P,tt=F.localToWorld(on(0,-.183,0)),Ke=k.getWorldPosition(on()),ht=1.84*.698,Ve=.135*ht,Re=.115*ht,nt=.058*ht,Qe=tt.clone().sub(Ke),xe=We(Qe.length()-nt,.065,Ve+Re-.001);Qe.normalize();let at=on(F.position.z>-2.97?.58:-.58,-1,0);at.addScaledVector(Qe,-at.dot(Qe)).normalize();let we=(Ve*Ve-Re*Re+xe*xe)/(2*xe),Tt=Qe.clone().multiplyScalar(we).addScaledVector(at,Math.sqrt(Math.max(0,Ve*Ve-we*we))),_t=Qe.clone().multiplyScalar(xe).sub(Tt);U(k,Tt),U(ae,_t),U(Me,Qe);for(let ut of["sr","maly","wsk"])E[ut+"0_P"].rotation.y=-1.24,E[ut+"2_P"].rotation.y=-1.32;E.kciuk1_P.rotation.y=-.83}function ue(E,F,U,k,ae,Me,tt,Ke,ht,Ve,Re=0,nt=!1,Qe=null){ee(F,E);let{root:xe,body:at,bones:we,disk:Tt}=F;F.a+=Math.atan2(Math.sin(tt-F.a),Math.cos(tt-F.a))*(1-Math.exp(-U*12)),F.v=Ju(F.v,+Ke,U*11),F.walk+=U*(2+10*F.v);let _t=F.v,ut=Math.sin(F.walk),wt=ut*_t,Sn=Ve||ht===5,nr=Sn?.17*Math.abs(Math.sin(k*5))+.079*Re:ht===4?.35*Math.abs(Math.sin(k*7)):0;xe.position.set(ae,nr,Me),xe.rotation.y=nt?tt:F.a,xe.scale.setScalar(nt?.698:1),Tt.visible=!Qe,Qe?(xe.position.y=Qe[2],xe.scale.setScalar(.534*Qe[5]),xe.rotation.y=It+Qe[3],xe.rotation.x=.098,xe.rotation.z=-Qe[4]):(xe.rotation.x=0,xe.rotation.z=0),E.arena!==void 0&&(xe.scale.setScalar(.624),xe.position.y=E.elev-.388,Tt.visible=!1),Tt.position.set(ae,.058,Me),Tt.scale.setScalar(nt?.77:1),we.biodra.position.z=.42+.0035*Math.sin(k*3.4)+_t*(.026*Math.abs(ut)-.024),we.biodra.rotation.z=.153*wt,we.biodra.position.x=.022*Math.sin(F.walk+.46)*_t,we.tulow.rotation.set(-_t*.208+.027*Math.sin(k*3.4),Sn?.28*Math.sin(k*5):-.086*wt,-.28*wt),we.glowa.rotation.set(.064*Math.cos(k*2.7)+_t*.141,Sn?.17*Math.sin(k*5):-.03*Math.cos(k*2),.22*Math.sin(k*1.6)+.102*wt);for(let it of[-1,1]){let st=it===1?"_L":"_P",Ht=ht===0&&it<0,T=wt*it,H=_t*(.29+Math.max(0,it*Math.cos(F.walk))*.61);we["udo"+st].rotation.x=-T*.58-H*.56,we["kolano"+st].rotation.x=H,we["stopa"+st].rotation.x=T*.44-H*.44;let K=we["ramie"+st];K.rotation.order="ZXY",K.rotation.x=T*.47-(Sn?1.38+.69*Math.cos(k*5+it):Ht?.18:ht===3?.99:.095)-(it<0?Re*1.26:0),K.rotation.y=-it*(Ht?2.54+.34*Math.cos(12*k):Sn?1.37:.12+.04*Math.cos(k*3)),K.rotation.z=ht===3?-it*(.61+.28*Math.sin(k*14)):0,we["lokiec"+st].rotation.x=-(.22+_t*.54+(Sn?.61:0)),we["nadg"+st].rotation.y=Ht?.47*Math.sin(k*12):0}if(E.arena!==void 0)for(let it of["_L","_P"])we["udo"+it].rotation.x=-1.42,we["kolano"+it].rotation.x=1.48;if(E.id==="friend"||E.id==="guide"){let it=E.id==="friend",st=E.greeting||0,Ht=it?-1:1,T=it?"_P":"_L",H=jt.smoothstep(st,1.35,2.42)*(1-jt.smoothstep(st,2.61,3.64)),K=jt.smoothstep(st,.03,.68)*(1-jt.smoothstep(st,.83,1.78)),Z=jt.smoothstep(st,3.49,4.48)*(1-jt.smoothstep(st,5.7,6.99));we["ramie"+T].rotation.y=-Ht*(.12+2.044*H),we["ramie"+T].rotation.x=-.111,we["lokiec"+T].rotation.x=-.25,we.tulow.rotation.y=Ht*.117*H,xe.position.x+=Ht*.019*H,xe.position.y+=H*.056,xe.rotation.y+=it?-.18*H:.18*H;let G=it?"_L":"_P";we["ramie"+G].rotation.y=Ht*(.12+(2.32+.34*Math.cos(st*11))*(it?Z:K)),we["nadg"+G].rotation.y=.52*Math.sin(10*st)*(it?Z:K),it&&(we.ramie_P.rotation.y+=Z*(1.13+.71*Math.sin(st*6)),xe.position.y+=.13*Z*Math.abs(Math.sin(st*5)))}if(E.play===1){E.cabinet&&(xe.scale.setScalar(.68),Tt.scale.setScalar(.68));let it=E.direction%3-1;we.glowa.rotation.z+=.32*Re*it,we.ramie_P.rotation.y+=Re*(it>0?.51:1.55),we.ramie_L.rotation.y-=Re*(it<0?.51:1.55),E.hitOk?xe.position.y+=.183*Math.sin(Re*It):(we.tulow.rotation.x-=Re*.4,we.glowa.rotation.z+=.36*Re*Math.sin(Re*10))}let hi=it=>{let st=it*1.26;for(let Ht of["_L","_P"])we["udo"+Ht].rotation.x=-st*.52,we["kolano"+Ht].rotation.x=st,we["stopa"+Ht].rotation.x=-st*.48;xe.position.y-=.726*(1-Math.cos(st*.5))};if(E.play===4){let it=we.ramie_P,st=F.charge=Ju(F.charge||0,E.charge?1:0,U*11);hi(st),it.rotation.x=-.8-Re*1.82-st*.713,we.lokiec_P.rotation.x=-.81+.38*Re-st*.36,we.ramie_L.rotation.x=-.56-Re*1.76-st*.846,we.lokiec_L.rotation.x=-.733-st*.36,we.tulow.rotation.x=.072+Re*.17-st*.34,we.glowa.rotation.x=.23+st*.23,xe.position.y+=Math.sin(Re*It)*.18,Re>.71&&(xe.position.y+=(Re-.71)*.14)}if(E.play===2){let it=E.direction===0?-1:E.direction===3?1:0,st=Math.sin(Re*It)*Number(E.hitOk),Ht=it<0?"_L":"_P";we["udo"+Ht].rotation.x-=.919*st,we["kolano"+Ht].rotation.x+=1.02*st,we["stopa"+Ht].rotation.x-=.13*st,we.tulow.rotation.y+=it*Re*.36,we.glowa.rotation.z+=it*Re*.33,we.ramie_L.rotation.y-=Re*(it>0?1.31:.24),we.ramie_P.rotation.y+=Re*(it<0?1.31:.24),E.direction===1&&(xe.position.y+=st*.253),E.direction===2&&(we.tulow.rotation.x-=Re*.36,hi(st)),E.hitOk||(we.glowa.rotation.x-=Re*.39,xe.position.y*=.36),E.twirl>0&&(xe.rotation.y+=2*It*E.twirl*E.twirl*(3-2*E.twirl))}if(Qe)for(let it of["_L","_P"])we["ramie"+it].rotation.x=-1.05,we["lokiec"+it].rotation.x=-.57,we["udo"+it].rotation.x=-1.23,we["kolano"+it].rotation.x=1.17;if(nt)ve(we,Xe[Me<-2.97?1:0]);else for(let it of["sr","maly","wsk","kciuk"])for(let st of[0,1,2])we[it+st+"_P"]&&(we[it+st+"_P"].rotation.y=0);xe.updateMatrixWorld(!0),ne.set(sa[E.skin[0]]);for(let it=0;it<y.length;it++){let{cloud:st,tint:Ht}=y[it];Ht&&st.setColorAt(st.count,ne),st.setMatrixAt(st.count++,F.parts[it].matrixWorld)}}let Ce=-2,Oe=on(0,8.6,15.2),fe=on(0,1,1),Te=on(),Ge=!0,He=()=>{s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),t.setSize(innerWidth,innerHeight,!1)};addEventListener("resize",He),He();function be(E,F,U){return Te.set(E,F,U).project(s),[(Te.x+1)*innerWidth/2,(1-Te.y)*innerHeight/2,Te.z<1]}function lt(E,F){kp.setFromCamera({x:E/innerWidth*2-1,y:1-F/innerHeight*2},s);let U=kp.ray.intersectPlane(ov,on());return U?[U.x,U.z]:null}let B;function Se(E,F,U){B??(B=U);let{list:k,me:ae,rounds:Me,watch:tt,modal:Ke,now:ht,entered:Ve}=E,Re=k[ae]||{x:0,z:4.4},nt=Re.home,Qe=s.aspect<.82,xe=Re.play>=0?Re.play:tt,at=Me[xe],we=Me[0],Tt=Ke==="shop"&&Ve&&!at;p.visible=!!nt&&!Tt,d.visible=Ve&&!nt&&!at&&!Tt,j.parent!==(xe===0&&at?n:_)&&(xe===0&&at?n:_).add(...Xe,j,ce),Ae.parent!==(xe===4&&at?n:_)&&(xe===4&&at?n:_).add(...Ee);let _t=!!at&&(xe===2||xe===1);o.intensity=_t?.42:.675,a.intensity=_t?.584:at&&xe!==3?2.16:2.86,c.intensity=_t?.81:1.415,n.environmentIntensity=_t?.194:.37,a.color.set(_t?"#f4dbff":at?"#ffebcc":"#ffe1ac"),a.intensity=_t?.56:at&&xe!==3?2.36:3.31,o.intensity=_t?.4:at?.69:.52,n.fog.color.set(_t?"#1f1b56":"#ffefce"),n.fog.density=_t?.054:.014,n.background.set(nt&&!Tt?"#efa875":_t?"#0c0b21":at&&xe!==3?"#1a2544":"#ffedc5"),ge.visible=!!(k[nt]?.skin[3]&1),nt&&ye.forEach((O,X)=>{O.visible=!!(k[nt]?.skin[3]&1<<X)});let ut=on(0,0,0),wt=on(0,0,0);if(at){let O=[[-7,-2.97],[6.4,-2.51],[0,-4],[-11.7,5.72],[-13.55,-2.32]],[X,le]=O[xe],Le=xe===0&&at.ids[1]===ae;wt.set(X,xe===0?.97:xe===3?.3:1.04,le),xe?ut.set(X,xe===3?8:4.5,le+(xe===3?4.7:6)):ut.set(X,Qe?5.95:3.98,le+(Le?-1:1)*(Qe?3.78:4.12)),Qe&&xe!==0&&ut.sub(wt).multiplyScalar(xe===3?2.62:1.21).add(wt),xe===1&&(wt.set(X+(Qe?0:.99),Qe?.21:1.31,-3.06),ut.set(X-(Qe?0:1.6),Qe?3.35:2.27,Qe?4.21:2.59)),xe===4&&(wt.set(X,1.12,-1.64),ut.set(X,5.47,Qe?7.18:6.58)),xe===2&&(wt.set(X,.96,-5.18),ut.set(X,Qe?5.5:3.88,Qe?at.ids.length>2?8.73:2.84:.38))}else if(!Ve)wt.set(0,.68,2.38),ut.set(Math.sin(U*.19)*1.35,Qe?9.12:8.21,Qe?15.31:15.86);else if(nt)wt.set(.51*Re.x,1.06,.37*Re.z-.42),ut.copy(wt).add(on(0,Qe?5.83:4.74,Qe?10.92:8.13));else{let O=E.zoom||1;wt.set(We(Re.x*.988,-13.1,13.1),1.1,Re.z-(Qe?1.1:1.62));let X=jt.smoothstep(-Re.z,.25,3.2)*(1-jt.smoothstep(Math.abs(Re.x),.4,4.8));ut.copy(wt).add(on(0,(Qe?9.5:7.36)*O+3.1*X,(Qe?11.8:10.96)*O))}Ve&&!nt&&!at&&Ke!=="shop"&&(ut.x+=Math.sign(Re.x)*Math.max(0,Math.abs(Re.x)-11)*-.82);let Sn=Je(E,Re,xe,at,F,U,ut,wt,Qe);if(ct.update(xe,at,E,U,F,Qe,ut,wt),Tt){let O=document.querySelector("#sheet.wardrobe section").getBoundingClientRect(),X=innerWidth,le=innerHeight,Le=X<=le,Pe=Le?X:O.left,Ue=Le?O.top:le,rt=Math.min(68,Ue*.18),xt=Math.max(100,Math.min(Ue-rt-12,Pe*1.25)),yt=2.41*le/(2*Math.tan(s.fov*It/360)*xt);ut.set(yt*.215,1.08+yt*.083,.12+yt),wt.set(0,1.03,.12),s.setViewOffset(X,le,(X-Pe)*.5,(le-Ue-rt)*.5,X,le)}else s.view?.enabled&&s.clearViewOffset();let nr=Tt?"closet":Ve?nt?"room":at?xe:"town":"menu",hi=Ge||Ce!==nr,it=hi||Tt||Oe.distanceTo(ut)>8?1:1-Math.exp(-F*(at?8:6.7));Ge=!1,Ce=nr,Oe.lerp(ut,xe===3?1:it),fe.lerp(wt,xe===3?1:it),s.position.copy(Oe),s.lookAt(fe),s.updateMatrixWorld(),(d.visible||p.visible)&&pt(Re.x,Re.z),xe===1&&at&&(E.keyScreens=E.keys.map(([O,X,le])=>[...be(O,X,le),Math.abs(be(O+.528,X,le)[0]-be(O-.528,X,le)[0])])),xe===4&&at&&(E.basketScreen=be(...E.rim),E.pixelsPerUnit=be(-12.55,2.55,-3.09)[0]-be(-13.55,2.55,-3.09)[0]);let st=Me[1],Ht=st?Qt(st.seed,st.score[Math.max(0,st.ids.indexOf(ae))],9):Math.floor(U*2.7)%9;he.forEach((O,X)=>O.visible=X===Ht),A.offset.y=U*.008,A.offset.x=U*.003,De.rotation.y=.35*Math.sin(U*.92),De.rotation.z=U*.42,De.position.y=3.09+Math.sin(U*2.4)*.105,Q.forEach((O,X)=>{O.rotation.z=.065*Math.sin(U*2+X),O.position.y=-.733+Math.sin(1.57*U+X)*.139});let T=new ot;for(let O=0;O<160;O++){let X=Math.floor(O/16)*It/5,le=(O/16+U*.92)%1,Le=.37+le*1.37;re.setMatrixAt(O,T.makeTranslation(Le*Math.cos(X),1.99+1.67*le-3*le*le,Le*Math.sin(X)))}if(re.instanceMatrix.needsUpdate=!0,S.visible=E.festival&&!at&&Ve&&Ke!=="shop"||xe===2,S.visible){let O=ht%18e4*.001;for(let X=0;X<120;X++){let le=(O*(.21+.36*en(X))+en(X+1))%1,Le=X*2.39+O*.57,Pe=xe===2?1.68+en(X)*1.47:1.2+le*6;T.makeRotationZ(X+U*2),T.scale(on(.6,1.42,.51)),T.setPosition(Pe*Math.cos(Le),xe===2?5.97*(1-le):1.73+3.76*Math.sin(It*le)-le*1.6,(xe===2?-5:0)+Pe*Math.sin(Le)*.58),S.setMatrixAt(X,T)}S.instanceMatrix.needsUpdate=!0}if(at&&xe===0&&E.watch<0&&Number.isFinite(E.paddle)){let O=we.ids.indexOf(ae);if(O>=0){let X=we.ball.phase==="serve"&&we.ball.server===O?.575:.87;we.ball.p[O]=jt.lerp(we.ball.p[O],(O?-1:1)*We(E.paddle,-X,X),.72)}}for(let O=0;O<2;O++){let X=we?.ball,le=O?-1:1,Le=X?Math.abs(X.b.z-1.46*le):2;if(!X){Xe[O].position.set(-7+.31*le,.882,-2.97+.91*le),Xe[O].rotation.set(It/2,0,O*It+.53);continue}Xe[O].position.set(-7+(X?X.p[O]:.26*le),X?.99+We(X.b.y-.246,0,.148)*We(1.3-Le*2,0,1):1.116,-2.97+1.46*le);let Pe=X?.fx?.[1]==="hit"&&X.receiver!==O?We(1.11-Le*1.8,0,1):0;Xe[O].rotation.set(le*(.071+.39*Pe),O*It,le*(-.59+Pe*.5)),Xe[O].position.z-=le*.178*Pe}let H=new Set;y.forEach(O=>O.cloud.count=0);let K=Object.values(k).filter(O=>O.home===Re.home);if(at&&(xe===0||xe===4)&&K.push(...ct.watchers.filter(O=>O.arena===xe)),Ve||K.push({id:"guide",x:-.863,z:.104,skin:[0,0,0,0],play:-1,a:.19},{id:"friend",x:.884,z:.075,skin:[2,1,4,0],play:-1,a:-.31}),!nt)for(let O of Me)O?.ids.includes("cpu")&&K.push({id:"bot"+O.k,x:0,z:0,skin:[3,3,0,0],play:O.k,a:0});for(let O of K){if(!Ve&&!["guide","friend"].includes(O.id)||E.blocked.has(O.id)&&O.play<0||at&&O.play!==xe&&O.arena!==xe||Ke==="shop"&&O.id!==ae)continue;let X=Me[O.play],le=O.x,Le=O.z,Pe=O.a,Ue=0,rt=!!O.walking,xt=O.play===2,yt=null;if(X){let qe=X.ids.indexOf(O.id.startsWith("bot")?"cpu":O.id);if(O.hitOk=X.effect[qe]>0,O.charge=xe===4&&O.id===ae&&E.aiming&&ht-X.begin-X.tap[qe]>940,O.twirl=X.effect[qe]>=4&&O.play===2?We((ht-X.begin-X.tap[qe])/483,0,1):0,O.play===3&&xe===3&&Sn[qe])yt=Sn[qe],le=yt[0],Le=yt[1],Pe=It;else if(O.play===0)le=-7+X.ball.p[qe]+(qe?.163:-.163),Le=-2.97+(qe?-1.728:1.728),Pe=qe?0:It,Ue=Math.max(.22,1.12-Math.abs(X.ball.b.z-(qe?-1.46:1.46))*2),xe===0&&qe===(X.ids[1]===ae?1:0)&&(le-=qe?-.213:.213,Le+=qe?-.086:.086);else{let[Ye,Et]=Cn[O.play];if(le=Ye+(qe-(X.ids.length-1)/2)*(O.play===2?1.39:1.02),Le=Et+(O.play===3?1.59:O.play===4?1.57:.13),Pe=O.play===2?0:It,Ue=Math.max(0,1-(ht-X.begin-X.tap[qe])/360),O.play===1&&(Pe+=qe?.24:-.24,xe===1&&(le=Ye+(qe?2.85:-2.85),Le=Et-.8,Pe=qe?-.64:.64,xt=!1,O.cabinet=Qe,Qe&&(le=Ye+(qe?1.04:-1.04),Le=Et+2.917,Pe=qe?-.34:.34))),xe===2&&O.play===2){le=(qe-(X.ids.length-1)/2)*1.79;let dt=X.key[qe];le+=Ue*(dt===0?-.293:dt===3?.293:0),Le+=Ue*(dt===1?-.426:dt===2?.328:0)}xe===4&&O.play===4&&(Ue=Math.max(0,1-(ht-X.begin-X.tap[qe])/664))}}!X&&O.until>ht&&!rt&&(Pe=Pe*.12),Ve||(O.greeting=Math.max(0,U-B-.78)%7),Tt&&(le=0,Le=.12,Pe=.21+(Re.skin[2]?Math.sin(U*.93)*2.56:.16*Math.sin(U)),rt=!1),O.direction=X?.key?.[X.ids.indexOf(O.id.startsWith("bot")?"cpu":O.id)];let vt=W.get(O.id);if(vt||(vt=de(O),W.set(O.id,vt)),hi&&O.id===ae&&(vt.a=Pe,vt.v=+rt),H.add(O.id),ue(O,vt,F,U+(O.nick||0),le,Le,Pe,rt,Tt?-1:O.arena!==void 0?Math.sin(U*2+O.x)>.31?3:-1:O.until>ht?O.wave:-1,xt,Ue,O.play===0,yt),xe===3&&(E.finishTag=be(0,1.08,E.finishZ||-44)),xe>0&&xe!==3&&O.id===ae&&(E.youTag=be(le,2.25,Le)),yt&&O.id===ae){let[qe,Ye]=be(le,.901,Le),Et=0;for(let dt of Sn){if(dt===yt)continue;let[pn,Zi]=be(dt[0],.25,dt[1]),mn=1-jt.smoothstep(Math.abs(pn-qe),25,87);Et=Math.max(Et,mn*(1-jt.smoothstep(Math.abs(Zi-Ye+20),14,78)))}E.boatTag=[qe,Ye,Et]}O.tag=be(le,O.play===0?1.64:O.until>ht?2.59:2.22,Le)}for(let[O,X]of W)H.has(O)||(X.root.removeFromParent(),X.disk.removeFromParent(),X.disk.geometry.dispose(),W.delete(O));for(let{cloud:O}of y)O.instanceMatrix.needsUpdate=!0,O.instanceColor&&(O.instanceColor.needsUpdate=!0);let Z=we?.ball.display||we?.ball.b;j.position.set(-7+(Z?.x||0),.841+(Z?we.ball.phase==="point"?Math.max(-.762,Z.y):Math.max(.061,Z.y):.077),-2.97+(Z?.z??.68)),j.visible=!Z||we.ball.phase!=="point"||Z.y>-.761,ce.visible=j.visible,ce.position.y=Z&&(Math.abs(Z.x)>.77||Math.abs(Z.z)>1.38)?.014:.845,j.receiveShadow=!1,j.renderOrder=5,j.material.depthTest=xe!==0||we?.ball.phase==="point",ce.position.x=j.position.x,ce.position.z=j.position.z;let G=Me[3];J.forEach((O,X)=>{let le=.5-.48*Math.cos(U*.57+X*1.91),Pe=-15.13+(G?X<G.ids.length?We(G.score[X]/(G.goal||18),0,1):.015:le)*6.66,Ue=Math.abs(O.position.z-Re.z),rt=d.visible?1-jt.smoothstep(Ue,.92,2.44):0;(!rt||hi||!O.yieldSide)&&(O.yieldSide=Math.sign((hi?Pe:O.position.x)-Re.x)||1);let xt=O.yieldSide,yt=We(1.43-(Pe-Re.x)*xt,0,9),vt=We(Pe+xt*rt*yt,-15.86,-7.72),qe=hi?vt:Ju(O.position.x,vt,F*(6.2+rt*19));O.position.x=We(qe,-15.86,-7.72),O.rotation.z=.055*Math.sin(U*6+X)});let pe=Me[4];Ee.forEach((O,X)=>{if(O.visible=!!pe||X===0,se[X].visible=!!pe&&xe===4,se[X].material.color.set(pe?.ids[X]===ae?"#ffea70":"#6addff"),!pe){O.position.set(-13.55,.259,-.53);return}let le=ht-pe.begin-pe.tap[X];if(!(pe.tap[X]>=0&&le>=0&&le<935)){let Et=W.get(pe.ids[X])?.charge||0;O.position.set(-13.55+(X?.754:-.268),1.089+.095*Math.sin(U*4+X)*(1-Et)+Et*.324,-.527-.06*Et);return}let Pe=We(le/560,0,1),Ue=We((le-560)/372,0,1),rt=X?1:-1,xt=xe===4?us(pe,pe.tap[X]+560):0,yt=pe.offset?.[X]||rt,vt=Math.abs(yt)>.58&&!!pe.offset?.[X],qe=!pe.effect[X]&&!vt,Ye=-13.55+(X?.754:-.268)*(1-Pe)+xt*Pe+(pe.effect[X]?0:Math.sign(yt)*(Pe*(vt?.861:.405)+Ue*.62));O.rotation.x=U*6,O.position.set(Ye,1.36+1.19*Pe+Math.sin(Pe*It)*1.245-2.32*Ue*Ue+(qe?1.07*Math.sin(It*Ue)+.214*Pe:0),-.45-2.64*Pe+(qe?1.39:.21)*Ue)}),t.render(n,s)}return{draw:Se,point:lt,screen:be,renderer:t}}var jn=(i,e=-1,t=1)=>Math.min(t,Math.max(e,i)),ca=.008333333333333333,ds=1.46,Js=.037,$u=i=>i?-1:1,wc=()=>({x:0,brush:0,drive:0}),la=9.81;function Qu(i,e){let t=la+i.top*1.6;return i.y+=i.vy*e-t*e*e/2,i.vy-=t*e,i.x+=i.vx*e+.96*i.spin*e*e,i.vx+=1.92*i.spin*e,i.z+=i.vz*e,i.y<=Js&&i.vy<0&&Math.abs(i.x)<.768&&Math.abs(i.z)<1.372?(i.y=Js+(Js-i.y)*.86,i.vy*=-.86,i.vx=i.vx*.92+i.spin*.33,i.vz*=.95+.1*i.top,i.spin*=.72,i.top*=.66,!0):!1}function fv(i){let e={...i},t=i.x,n=i.z;for(let s=0;s<180;s++){let r=Math.abs((Math.sign(e.vz)*ds-e.z)/e.vz);if(Qu(e,Math.min(ca,r))&&(t=e.x,n=e.z),Math.abs(e.z)>=ds-1e-8||e.y<-.01)break}return{x:t,z:n,end:e.x,height:e.y}}var Ec=class{constructor(e,t,n,s=()=>{}){this.mode=e,this.level=t,this.seed=n,this.event=s,this.p=[{...wc(),v:0},{...wc(),v:0}],this.users=[wc(),wc()],this.score=[0,0],this.best=0,this.total=0,this.clock=0,this.last=-1,this.reason="",this.serve()}random(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}serve(){let e=this.score[0]+this.score[1];this.server=(e>=8?e:Math.floor(e/2))%2,this.phase="serve",this.time=e?1.18:2.05,this.rally=0,this.receiver=1-this.server,this.p[this.server].x=jn(this.p[this.server].x,-.575,.575),this.b={x:this.p[this.server].x,z:ds*$u(this.server),y:.29,vx:0,vy:0,vz:0,spin:0,top:0},this.mark=null,this.bounces=0,this.age=0,this.aiTime=0,this.aiX=0}get radius(){return this.mode==="solo"?[.256,.216,.177][this.level]:.214}strike(e,t=!1){let n=this.p[e],s=this.b,r=this.mode==="solo"&&e===1,o=$u(e),a=jn((s.x-n.x)/this.radius),c=jn(.58*n.brush+.42*a+.21*n.v),h=jn(n.drive,0,1),l=t?.65*n.x+.13*c:-.49*s.x+.45*a+.31*n.brush+.145*n.v;if(t&&Math.abs(l)<.12&&(l=(this.random()>.5?1:-1)*.23),r){let p=this.random(),_=p>.5?1:-1;this.level===2&&this.random()<.54&&(_=this.p[0].x>0?-1:1),l=_*([.22,.31,.4][this.level]+.26*this.random()),h=.12+this.random()*[.12,.52,.86][this.level],c=(this.random()-.5)*[.42,.84,1.35][this.level]}t||(this.rally++,this.total++,this.best=Math.max(this.best,this.rally));let u=(this.mode==="solo"?[2.97,3.36,3.94][this.level]:3.32)+Math.min(1.02,Math.max(0,this.rally-1)*.082)+h*.79,f=.97+.045*h,d=(ds+f)/u;if(s.z=o*ds,s.y=jn(s.y,.17,.535),s.top=t?0:h,s.spin=c*(t?.58:1),t){u=3.36;let p=.72/u;s.y=.334,s.vy=(Js-s.y)/p+la*p/2,d=p+2*.86*(la*p-s.vy)/la+.185,this.bounces=-1}else s.vy=(Js-s.y)/d+(la+1.6*h)*d/2,d+=(ds-f)/(u*(.95+.1*h)),this.bounces=0;if(s.vz=-o*u,l=jn(l,-.72,.72),s.vx=(l-s.x)/d-.68*s.spin*d,this.receiver=1-e,this.phase="live",this.mark=fv(s),this.age=0,this.event(t?"serve":"hit",e,s),this.receiver===1&&this.mode==="solo"){this.aiTime=[.34,.265,.2][this.level]+this.random()*.1;let p=(this.random()-.5)*[.43,.3,.18][this.level];this.random()<[.23,.105,.038][this.level]&&(p+=Math.sign(p)*.25),this.aiX=jn(this.mark.end+p,-.85,.85)}}point(e,t){this.age=0,this.score[e]++,this.last=e,this.reason=t,this.phase=this.score[e]>=5&&this.score[e]-this.score[1-e]>=2?"end":"point",this.time=1.42,this.mark=null,this.event(this.phase,e,this.b)}step(e=ca){if(this.phase==="end")return;this.time-=e,this.clock+=e,this.age+=e;for(let n=0;n<2;n++){let s=this.p[n],r=this.users[n],o=4.6;n===1&&this.mode==="solo"&&(o=[1.29,1.87,2.38][this.level],this.phase==="serve"&&this.server===1?r.x=.37*Math.sin(this.clock*3):this.phase==="live"&&this.receiver===1?this.age>=this.aiTime&&(r.x=this.aiX):this.age>.26&&(r.x=s.x*.91));let a=jn((r.x-s.x)*(n===1&&this.mode==="solo"?24:30),-o,o);s.v=(s.v||0)*.87+.13*a/o,s.x+=a*e,this.phase==="serve"&&n===this.server&&(s.x=jn(s.x,-.575,.575)),s.brush=r.brush,s.drive=r.drive,r.drive=Math.max(0,r.drive-e*2.35),r.brush*=Math.exp(-e*3.4)}let t=this.b;if(this.phase==="point"){let n=t.z;t.y>-.86&&(Qu(t,e),n*t.z<=0&&t.y<.21&&(t.z=n,t.vz*=-.23),t.y<-.762&&t.vy<0&&(t.y=-.761,t.vy*=-.58,t.vz*=.67,t.vx*=.71)),this.time<=0&&this.serve()}else if(this.phase==="serve")t.x=this.p[this.server].x,t.y=.552-.218*(1-jn(this.time/.3,0,1))**2+.146*Math.sin(Math.PI*jn(this.time/.59,0,1)),this.time<=0&&this.strike(this.server,!0);else{let n=this.receiver,s=$u(n),r=t.z,o=t.vz*s>0?jn((ds-r*s)/(t.vz*s),0,e):e,a=Qu(t,o);if(r*t.z<=0&&t.y<Js+.1525&&Math.abs(t.x)<.916){t.vz*=-.22,t.vy*=.35,this.point(n,"net");return}if(a){if(this.bounces===1){this.point(1-n,"double");return}if(this.bounces===0!=t.z*s>0){this.point(n,"out");return}this.bounces++,this.event("tap",n,t)}if(t.y<Js-.006&&this.bounces<1){this.point(n,"out");return}t.z*s>=ds-1e-8&&(this.bounces<1?this.point(n,"out"):Math.abs(this.p[n].x-t.x)<=this.radius&&t.y>.06?this.strike(n):this.point(1-n,"miss"))}}};var ef=(i,e)=>[i,e].sort().join("-"),Ac=class{constructor(e=1){this.port=e,this.users=new Map,this.q=In.map(()=>[]),this.rounds=In.map(()=>null),this.busy=new Set,this.serial=0,this.last=Date.now(),this.next=0,this.nextPos=0,this.event=0,this.links=new Set}say(e,t){e&&e.send(t)}all(e){for(let t of this.users.values())t.send(e)}state(){return["state",[...this.users.values()].map(e=>bc(e.p)),this.q,this.rounds.map(e=>e?.ids||null),this.port,Date.now()]}cast(){this.all(this.state())}join(e,t,n){if(this.users.size>=32)return;this.users.has(t)&&(t=t.slice(0,12)+String(++this.serial).padStart(4,"0"));let s=parseInt(t.slice(0,4),16)%256;for(;[...this.users.values()].some(h=>h.p.nick===s);)s=(s+1)%256;let[r,o]=yu(this.users.size),c={p:{id:t,nick:s,x:r,z:o,a:0,to:[r,o],skin:_u(n),play:-1,home:""},send:e,last:Date.now(),action:0,stamp:Date.now(),count:0,requests:new Set,blocked:new Set};this.users.set(t,c),e(["hello",t,this.port]),this.cast();for(let h of this.rounds)h&&e(this.frame(h));return t}wait(e){return this.q.findIndex(t=>t.includes(e))}leaveQ(e){let t=this.q[this.wait(e)];t&&t.splice(t.indexOf(e),1)}stand(e,t){let[n,s]=Cn[t],r=[...this.users.values()].map(h=>h.p).filter(h=>h!==e&&!h.home),o=[.87,2.17].flatMap(h=>[-.77,.77,-2.24,2.24].map(l=>[l,h]));t===4&&o.splice(0,o.length,[-.72,.57],[.72,.57],[-2.08,.57],[2.08,.57],[-.72,1.97],[.72,1.97]),t===2&&o.splice(0,o.length,[-.76,.66],[.76,.66],[-2.19,1.64],[2.19,1.64]);let[a,c]=o.find(([h,l])=>r.every(u=>Math.hypot(n+h-u.x,s+l-u.z)>1.21))||o[e.nick%o.length];e.x=n+a,e.z=s+c,e.to=[e.x,e.z],e.a=0}closeHome(e){for(let t of this.users.values())t.p.id!==e&&t.p.home===e&&this.reset(t.p)}reset(e){e.home="",e.play=-1,[e.x,e.z]=yu(e.nick%10),e.to=[e.x,e.z]}remove(e){let t=this.users.get(e);if(t){this.leaveQ(e),this.users.delete(e),this.end(t.p.play,e);for(let n of this.users.values())n.p.home===e&&this.reset(n.p),n.requests.delete(e),n.blocked.delete(e),this.links.delete(ef(e,n.p.id));this.cast()}}near(e,t){return!e.home&&Math.hypot(e.x-Cn[t][0],e.z-Cn[t][1])<=3.35}receive(e,t,n=Date.now()){let s=this.users.get(e);if(!s||!Array.isArray(t)||(n-s.stamp>=1e3&&(s.stamp=n,s.count=0),++s.count>32))return;s.last=n;let r=s.p,[o,a,c,h]=t;if(o==="tick"){s.send(["time",n]);return}if(o==="go"&&r.play<0&&Number.isFinite(a)&&Number.isFinite(c)){yc(r,a,c),this.wait(e)>=0&&Math.hypot(a-Cn[this.wait(e)][0],c-Cn[this.wait(e)][1])>3.4&&(this.leaveQ(e),this.cast()),this.busy.add(e);return}if(o==="hit"){let l=this.rounds[r.play];if(!l||l.ended||n<l.begin||!Number.isFinite(a))return;let u=l.ids.indexOf(e);if(u<0)return;let f=n-l.begin;if(l.k===0){l.g.users[u]={x:We(a,-.88,.88),drive:We(Number.isFinite(c)?c:0,0,1),brush:We(Number.isFinite(h)?h:0,-1,1)};return}if(f>=l.duration||l.done)return;if(l.k===3){On(a,3)&&(l.fleet[u].lane=a);return}if(f-l.tap[u]<108)return;let d=Number.isFinite(c)?We(c,f-190,f):f,p=0,_=l.pulse,g=Math.floor(d/_);if(l.k===1){let m=hs(l,u);if(f<m.ready||!On(a,9))return;l.key[u]=a,a===m.notes[l.idx[u]]?(p=1,l.idx[u]++,l.idx[u]===m.notes.length&&(p=3,l.turn[u]++,l.idx[u]=0,l.shown[u]=f+590)):(l.idx[u]=0,l.shown[u]=f+570)}if(l.k===2){if(!On(a,4)||l.turn[u]===g&&l.tap[u]>=0)return;l.key[u]=a,a===Qt(l.seed,g)&&(l.turn[u]!==g-1&&(l.chain[u]=0),p=Math.abs(d%_-_*.5)<_*.217?2:1,(l.chain[u]+1)%5===0&&(p+=3),l.turn[u]=g)}if(l.k===4){if(f-l.tap[u]<955||f>=l.duration-640)return;let b=(Number.isFinite(h)?We(h,-1.7,1.7):us(l,d))-us(l,d);l.offset[u]=b;let M=Math.abs(vc(d*l.pace,l.seed)-Mc(l.seed,l.turn[u]));p=Math.abs(b)>.53?0:M<l.zones*.426?3:M<l.zones?2:0,p&&Number.isFinite(h)&&Math.abs(b)<.29&&p++,l.turn[u]++}l.chain[u]=p?l.chain[u]+1:0,l.tap[u]=f,l.score[u]+=p,l.effect[u]=p,l.next=0;return}if(o==="wave"&&On(a,10)&&n-(s.wave||0)>1300){s.wave=n;for(let l of this.users.values())!l.blocked.has(e)&&!s.blocked.has(l.p.id)&&l.p.home===r.home&&l.send(["wave",e,a]);return}if(!(n-s.action<74&&o!=="exit")){if(s.action=n,o==="exit"){this.leaveQ(e),r.play>=0?this.end(r.play,e):(r.home&&(this.closeHome(e),this.reset(r)),this.cast());return}if(!(r.play>=0)){if(o==="goto"&&On(a,8))this.closeHome(e),this.leaveQ(e),r.home="",this.stand(r,a),this.cast();else if(o==="join"&&On(a,5)&&this.near(r,a)&&this.wait(e)<0){r.to=[r.x,r.z];let l=this.rounds[a];if(c===!0&&(l||this.q[a].length)){s.send(["occupied",a]);return}if(l&&!l.bot&&n<l.begin&&l.ids.length<In[a]){l.ids.push(e),l.score.push(0),l.effect.push(0),l.tap.push(-1e3),l.turn.push(0),l.fleet.push(vu());for(let u of["chain","shown","key","idx","offset"])l[u].push(0);r.play=a,this.cast(),this.all(this.frame(l));return}this.stand(r,a),this.q[a].push(e),!this.rounds[a]&&(this.q[a].length>=2||c===!0)?this.start(a,n,h):this.cast()}else if(o==="bot"&&On(a,5)&&this.wait(e)===a&&!this.rounds[a])this.start(a,n,c);else if(o==="wear")r.skin=_u(a),this.cast();else if(o==="home"&&(a===e||this.links.has(ef(e,a)))&&this.users.has(a)){let l=this.users.get(a);if(a!==e&&l.p.home!==a)return;this.leaveQ(e),a!==e&&this.closeHome(e);let u=[...this.users.values()].filter(f=>f.p.home===a&&f!==s).length;r.home=a,r.x=[-.74,.74,-2.14,2.14][u%4],r.z=1.36-Math.floor(u/4)*.7%3.4,r.a=0,r.to=[r.x,r.z],this.cast()}else if(["pal","unpal","block","unblock","invite"].includes(o)&&this.users.has(a)&&a!==e){let l=this.users.get(a),u=ef(e,a);if(o==="unblock"){s.blocked.delete(a);return}if(o==="block"||o==="unpal"){o==="block"&&s.blocked.add(a),this.links.delete(u),s.requests.delete(a),l.requests.delete(e),l.p.home===e&&this.reset(l.p),s.p.home===a&&this.reset(r),l.send(["unpal",e]),s.send(["unpal",a]),this.cast();return}if(l.blocked.has(e)||s.blocked.has(a)||n-(s.social||0)<1500)return;if(s.social=n,o==="invite"&&r.home===e&&this.links.has(u)){l.send(["invite",e]);return}if(o!=="pal")return;s.requests.has(a)?(this.links.add(u),l.send(["pal",e]),s.send(["pal",a]),l.requests.delete(e),s.requests.delete(a)):l.requests.has(e)||(l.requests.add(e),l.send(["request",e]))}}}}start(e,t,n){let s=this.q[e].splice(0,In[e]),r=s.length===1;r&&s.push("cpu");let o=c=>s.map(()=>c),a=this.rounds[e]={ids:s,k:e,bot:r,seed:1+Math.floor(Math.random()*777),begin:t+2800,score:o(0),effect:o(0),tap:o(-1e3),turn:o(0),idx:o(0),shown:o(0),chain:o(0),key:o(-1),offset:o(0),fleet:s.map(vu),...ra(e,r&&On(n,3)?n:1),elapsed:0};e===0&&(a.g=new Ec(r?"solo":"room",a.tier,a.seed,(c,h)=>{a.fx=[++this.serial,c,h]}),a.score=a.g.score);for(let c of s){let h=this.users.get(c);h&&(h.p.play=e,h.p.to=[h.p.x,h.p.z])}this.cast(),this.all(this.frame(a))}frame(e){let{ids:t,k:n,seed:s,begin:r,score:o,tap:a,effect:c,turn:h,duration:l,fx:u}=e,f={ids:t,k:n,seed:s,begin:r,score:o,tap:a,effect:c,turn:h,duration:l,tier:e.tier,chain:e.chain,key:e.key};if(n===1&&Object.assign(f,{shown:e.shown,idx:e.idx}),n===3&&Object.assign(f,{fleet:e.fleet,done:e.done||0}),n===4&&(f.offset=e.offset),n===0){let{p:d,b:p,phase:_,rally:g,server:m,receiver:b,mark:M}=e.g;f.ball={p:d.map(x=>x.x),b:p,phase:_,rally:g,server:m,receiver:b,mark:M,fx:u,last:e.g.last,reason:e.g.reason}}return["round",bc(f),Date.now()]}end(e,t=""){let n=this.rounds[e];if(n){this.rounds[e]=null;for(let s of n.ids){let r=this.users.get(s);r&&(r.p.play=-1,this.stand(r.p,e))}this.all(["end",e,n.ids,n.score,t]),this.cast(),this.q[e].length>=2&&this.start(e,Date.now())}}advance(e=Date.now()){let t=Math.max(.001,Math.min(.25,(e-this.last)/1e3));this.last=e;let n=[];for(let[s,r]of this.users){if(e-r.last>8e4){this.remove(s);continue}let o=r.p;xc(o,t)&&this.busy.add(s),this.busy.has(s)&&e>=this.nextPos&&n.push([s,o.x,o.z,o.a,...o.to])}n.length&&(this.all(["pos",bc(n)]),this.nextPos=e+125,this.busy.clear());for(let s of this.rounds){if(!s||e<s.begin)continue;let r=e-s.begin;if(s.k){if(s.k===3){if(!s.done){let o=s.elapsed,a=We((r-o)*.001,0,.17);s.elapsed=r;let c=[];for(let h=0;h<s.fleet.length;h++){let l=s.fleet[h],u=Zs(s.seed,l.ring);if(h===1&&s.bot&&l.ring*12-l.d<4.2+s.tier*2&&(l.lane=Qt(s.seed,l.ring+5,10)<[3,6,9][s.tier]?u:(u+1)%3),l.x+=We(l.lane-l.x,-a*3.48,a*3.48),l.boost=Math.max(0,l.boost-a),l.v+=([5.5,6.9,8.5][s.tier]+(l.boost>0?4.8:0)-l.v)*(1-Math.exp(-a*6)),l.d+=l.v*a,l.d>=l.ring*12&&l.d<s.goal){let f=Math.abs(l.x-u)<.43;l.ring++,s.tap[h]=r,s.effect[h]=+f,f?(l.boost=1.28,s.chain[h]++):s.chain[h]=0}l.d>=s.goal&&c.push([h,(l.d-s.goal)/l.v]),s.score[h]=Math.min(s.goal-1,Math.floor(l.d))}c.length&&(s.score[c.sort((h,l)=>l[1]-h[1])[0][0]]=s.goal,s.done=r)}}else if(s.bot){if(s.k===1){let o=hs(s,1);if(r>=o.ready&&r-s.tap[1]>[1250,805,539][s.tier]){let a=Qt(s.seed,Math.floor(r/73),100)>[27,16,6][s.tier];s.key[1]=o.notes[s.idx[1]],s.tap[1]=r,a?++s.idx[1]===o.notes.length?(s.idx[1]=0,s.turn[1]++,s.shown[1]=r+590,s.effect[1]=3):s.effect[1]=1:(s.idx[1]=0,s.shown[1]=r+560,s.effect[1]=0),s.score[1]+=s.effect[1]}}else if(s.k===2){let o=Math.floor(r/s.pulse);r%s.pulse>s.pulse*.52&&s.cpuBeat!==o&&(s.cpuBeat=o,Qt(s.seed,o+45,10)<[5,7,9][s.tier]&&(s.turn[1]=o,s.key[1]=Qt(s.seed,o),s.tap[1]=r,s.effect[1]=1+ +(Qt(s.seed,o+81,10)<[2,5,7][s.tier]),s.score[1]+=s.effect[1]))}else if(r-s.tap[1]>[2370,1770,1250][s.tier]){s.turn[1]++,s.tap[1]=r;let o=Qt(s.seed,s.turn[1],10);s.effect[1]=o<[3,2,1][s.tier]?0:o>7?3:2,s.score[1]+=s.effect[1]}}}else{let o=Math.min(r/1e3,s.elapsed+.28);for(;s.elapsed+ca<=o;)s.g.step(),s.elapsed+=ca}if(r>s.duration||s.k===0&&(Math.max(...s.score)>=3||s.g.phase==="end")||s.done&&r-s.done>1590){this.end(s.k);continue}e>=(s.next||0)&&(this.all(this.frame(s)),s.next=e+(s.k===0||s.k===3?45:77))}}};var ke=i=>document.getElementById(i),em=ke("bar"),da=ke("lobby"),rf=ke("dock"),Cc=ke("tags"),Qr=ke("signs"),Si=ke("sheet"),er=ke("view"),ys=ke("play"),Fc=(i,e)=>{try{localStorage.setItem(i,JSON.stringify(e))}catch{}},Oc=(i,e)=>{try{return JSON.parse(localStorage.getItem(i))??e}catch{return e}},pv=()=>[...crypto.getRandomValues(new Uint8Array(24))].map(i=>i.toString(16).padStart(2,"0")).join(""),Ic=new URLSearchParams(location.search),gf=Oc("harbour.key",pv());Fc("harbour.key",gf);var Yi=()=>Fc("harbour.v1",et),no=(Ic.get("lang")||Oc("harbour.lang",navigator.language.slice(0,2)==="pl"?"pl":"en"))==="en",z=(i,e)=>no?e:i,et={stars:{},tiers:{},coins:25,xp:0,skin:[0,0,0,33,0],owned:[0,6,11],pals:{},muted:!1,days:{},played:{},...Oc("harbour.v1",{})},N={list:{},me:"",watch:-1,modal:"",now:Date.now(),rounds:[],entered:!1,blocked:new Set(Oc("harbour.ignored",[])),zoom:1,port:0,q:[[],[],[],[],[]],net:"off"},Pt=()=>N.list[N.me],Bn=i=>i==="cpu"?z("Bot Edka","Club bot"):Rp(N.list[i]?.nick??et.pals[i]??0,no),qi=()=>no?["Ping-pong","Neon Rush","Disco","Regatta","Hoops","Workshop","My house","Fountain"]:["Ping-pong","Neony","Disco","Regaty","Kosz","Warsztat","M\xF3j domek","Fontanna"],Mn=matchMedia("(pointer:coarse)").matches,vs=()=>z("Ty","You"),Gp=()=>z(["\u0141atwy","\u015Aredni","Trudny"],["Easy","Medium","Hard"]),pa=i=>et.tiers[i]||0,Wp=(i,e)=>et.stars[i]&1<<e?"\u2605 ":"",mv=()=>z(["Zdob\u0105d\u017A 3 punkty. Przesuwaj doln\u0105 rakietk\u0119 pod pi\u0142k\u0119. Kliknij lub stuknij tu\u017C przed odbiciem, \u017Ceby zagra\u0107 mocniej.","Patrz, kt\xF3re liczby zapalaj\u0105 si\u0119 po kolei. Gdy us\u0142yszysz sygna\u0142, powt\xF3rz je na automacie. Pe\u0142ny wz\xF3r daje 2 dodatkowe punkty.","Trafiaj w strza\u0142ki w rytm muzyki. W zielonym polu zdobywasz 2 punkty. Pi\u0119\u0107 trafie\u0144 z rz\u0119du daje premi\u0119.","\u0141\xF3d\u017A p\u0142ynie sama. Wybierz lewy, \u015Brodkowy lub prawy tor. Trafiaj w z\u0142ote obr\u0119cze, \u017Ceby przyspiesza\u0107.","Rzu\u0107 na zielonym polu. Za \u015Brodek zdob\u0119dziesz 3 punkty. Mo\u017Cesz te\u017C przeci\u0105gn\u0105\u0107 w stron\u0119 kosza i pu\u015Bci\u0107, by zdoby\u0107 dodatkowy punkt."],["First to 3 wins. Slide the bottom paddle under the ball. Tap or click just before contact for a smash.","Watch the numbers light up. Repeat them in order after the chime. Finish the pattern for 2 extra points.","Match the arrows to the music. Hit the green zone for 2 points. Five hits in a row earn a bonus.","Your boat moves forward on its own. Pick the left, centre or right lane. Pass through gold rings to speed up.","Shoot on green. Hit the centre for 3 points. Drag towards the hoop and release for a bonus point."]),ha=i=>z([Mn?"Przesu\u0144 palcem \xB7 Stuknij, aby \u015Bci\u0105\u0107":"Mysz lub \u2190 \u2192 \xB7 Kliknij, aby \u015Bci\u0105\u0107",Mn?"Powt\xF3rz wz\xF3r na automacie":"Powt\xF3rz wz\xF3r \xB7 Klikaj lub wciskaj 1\u20139",Mn?"Dotknij strza\u0142ki w rytm":"Wci\u015Bnij strza\u0142k\u0119 w rytm",Mn?"Dotknij toru ze z\u0142ot\u0105 obr\u0119cz\u0105":"\u2190 \u2192 Zmie\u0144 tor \xB7 \u2191 Wr\xF3\u0107 na \u015Brodek",Mn?"Przeci\u0105gnij do kosza lub rzu\u0107 na zielonym":"Celuj mysz\u0105 lub rzu\u0107 spacj\u0105 na zielonym"],[Mn?"Slide to move \xB7 Tap to smash":"Mouse or \u2190 \u2192 \xB7 Click to smash",Mn?"Repeat the pattern on the machine":"Repeat the pattern \xB7 Click or press 1\u20139",Mn?"Tap on the beat":"Press the arrow on the beat",Mn?"Tap the lane with the gold ring":"\u2190 \u2192 Switch lanes \xB7 \u2191 Centre",Mn?"Drag towards the hoop or shoot on green":"Drag to aim or press Space on green"])[i],gv=()=>no?["No hat","Cap","Crown","Headphones","Pack","Wings","Sofa","Books","Flowers","Arcade","DJ booth","Rug"]:["Bez czapki","Czapka","Korona","S\u0142uchawki","Plecak","Skrzyd\u0142a","Sofa","Ksi\u0105\u017Cki","Kwiaty","Automat","Konsola DJ","Dywan"],eo=Array.from({length:8},(i,e)=>'<span class="propIcon" aria-hidden="true" style="background-position:'+e%4*100/3+"% "+(e<4?0:100)+'%"></span>'),_v=["\u25CB","\u{1F9E2}","\u{1F451}","\u{1F3A7}","\u{1F392}","\u{1FABD}","\u{1F6CB}\uFE0F","\u{1F4DA}","\u{1F33C}","\u{1F579}\uFE0F","\u{1F39A}\uFE0F","\u{1F7E0}"],xv={map:"M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z M9 3v16m6-14v16",face:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M8 14q4 6 8 0M8 9v1m8-1v1",people:"M2 20v-2a6 5 0 0 1 12 0v2M12 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 4q6 4 0 7m1 3q5 1 5 6",shirt:"M8 3q4 7 8 0l6 4-2 5-3-1v10H7V11l-3 1-2-5z",home:"M2 11l10-9 10 9M5 10v11h5v-6h4v6h5V10",flag:"M5 22V3q4-3 8 0t8 0v11q-4 3-8 0t-8 0",close:"M5 5l14 14M19 5 5 19",back:"M10 5l-7 7 7 7M3 12h18",sound:"M3 9h4l5-5v16l-5-5H3z M16 9q3 3 0 6M19 6q6 6 0 12",mute:"M3 9h4l5-5v16l-5-5H3z M16 9l6 6m0-6-6 6",more:"M4 12h1m6 0h1m6 0h1",play:"M7 3v18l14-9z"},$s=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.28" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+xv[i]+'"/></svg>',Ct=(i,e,t="",n="")=>'<button type="button" class="'+t+'" data-act="'+i+'" '+n+">"+e+"</button>",ma=(i,e,t)=>Ct(i,$s(e),"round",'aria-label="'+t+'" title="'+t+'"'),of=()=>'<b class="cash">\u25CF '+et.coins+"</b>",tm=()=>1+Math.floor(et.xp/60),Ut=()=>Pt()?.play>=0?Pt().play:N.watch,Ms,ms,zn,ps=0,af=0,yv=0,Xp,Pc=0,lf=Number(Ic.get("pier"))||0,bn="",Lc=null,qp,jr=-1,_s=new Set,Dc=new Set,Bc=new Set,xs=null,Pn={},_f=!1,ua=new Audio,dn,zc="",fa=0;function Vt(i=520,e=.103,t="sine",n=.044){if(!dn||et.muted||document.hidden)return;let s=dn.createOscillator(),r=dn.createGain(),o=dn.currentTime;s.type=t,s.frequency.value=i,r.gain.setValueAtTime(1e-4,o),r.gain.exponentialRampToValueAtTime(n,o+.007),r.gain.exponentialRampToValueAtTime(1e-4,o+e),s.connect(r).connect(dn.destination),s.start(o),s.stop(o+e+.03)}function cf(){if(!(et.muted||navigator.userActivation&&!navigator.userActivation.hasBeenActive))try{dn??(dn=new AudioContext),dn.state==="suspended"&&dn.resume()}catch{}}function Qs(){fa++,ua.pause(),ke("speech").innerHTML="",zc=""}function hf(i){if(document.hidden)return;Qs(),zc=i;let e=fa,t=ke("speech"),n=i==="hello"?z("Cze\u015B\u0107, jestem Edek!","Hi, I'm Edek!"):z("Brawo, brawo!","Great shot!");if(t.textContent=n,et.muted){setTimeout(()=>{e===fa&&Qs()},2100);return}ua=new Audio("voice/"+z("pl","en")+"-"+i+".mp3"),ua.volume=.8,ua.onended=()=>setTimeout(()=>{e===fa&&Qs()},540),ua.play().catch(()=>{e===fa&&(t.innerHTML=n+Ct("retry","\u21BB","tiny"))})}function an(i,e=2450){let t=ke("notice");t.innerHTML=i,clearTimeout(Xp),Xp=setTimeout(()=>t.innerHTML="",e)}function nm(){document.documentElement.lang=z("pl","en"),Fc("harbour.lang",z("pl","en"));try{localStorage.setItem("edek.lang",z("pl","en"))}catch{}document.title=z("Klub Edka","Edek Club")+" | EDEK World"}function uf(){da.hidden=!1,da.innerHTML='<div class="top">'+ma("catalog","back",z("Katalog gier","All games"))+"<div>"+Ct("lang",z("EN","PL"),"round")+ma("mute",et.muted?"mute":"sound",z("D\u017Awi\u0119k","Sound"))+'</div></div><h1 class="logo"><img alt="'+z("Klub Edka","Edek Club")+'" src="logo-'+z("pl","en")+'.webp?v=3"></h1><div class="welcome">'+Ct("enter",$s("play")+z("Wejd\u017A do klubu","Enter the club")+(Mn?"":" <kbd>E</kbd>"),"start")+"<small>"+z("5 minigier\u3000\u2022\u3000Graj z lud\u017Ami lub z botem","5 games\u3000\u2022\u3000Play with friends or a bot")+"</small></div>"}function Yt(...i){zn?zn.receive(N.me,i):ms?.readyState===1&&ms.send(JSON.stringify(i))}function im(){let i=++ps,e=["127.0.0.1","localhost"].includes(location.hostname)?"ws://127.0.0.1:9841":"wss://klub-edka.edekkids.workers.dev/club";ms=new WebSocket(e+"?v=3&pier="+lf);let t=setTimeout(()=>{i===ps&&!N.me&&ms.close()},8e3);ms.onopen=()=>{i===ps&&Yt("enter",gf,et.skin)},ms.onmessage=n=>{i===ps&&(clearTimeout(t),rm(JSON.parse(n.data)))},ms.onclose=()=>{clearTimeout(t),i===ps&&(N.me&&an(z("\u0141\u0105cz\u0119 ponownie z portem\u2026","Rejoining the harbour\u2026")),sm(),N.net="wait",Jn(),++Pc<=2?(Pc>1&&(lf=0),setTimeout(()=>{i===ps&&im()},850)):vv())}}function sm(){N.me="",N.list={},N.rounds=[],N.q=In.map(()=>[]),N.watch=-1,Dc.clear(),_s.clear(),Bc.clear(),xs=null,tn(),Cc.replaceChildren(),ys.replaceChildren()}function vv(){++ps,N.net="local",zn=new Ac(0),zn.join(i=>rm(structuredClone(i)),gf.slice(0,16),et.skin),an(z("Brak po\u0142\u0105czenia. Mo\u017Cesz gra\u0107 z botem.","Offline. You can play with a bot."),4100)}function Yp(){++ps,ms?.close(),zn=null,sm(),Pc=0,N.net="wait",Jn(),im()}function ga(){let i=new Date,e=i.getFullYear()+"-"+i.getMonth()+"-"+i.getDate();return et.days.date!==e&&(et.days={date:e,wave:0,win:0,games:[],gift:!1}),et.days}function Mv(i){let e=ga(),t=N.gold=e.gold||0;if(!(t===31||Ut()>=0||i.home||N.modal))for(let n=0;n<ia.length;n++){let[s,r]=ia[n];if(!(t&1<<n)&&Math.hypot(i.x-s,i.z-r)<.91){N.gold=e.gold=t|1<<n;let o=N.gold.toString(2).split("1").length-1,a=o===5?11:1;et.coins+=a,Yi(),ke("bar").querySelector(".cash")&&(ke("bar").querySelector(".cash").textContent="\u25CF "+et.coins),an(z("Skarby portu ","Port treasures ")+o+"/5\u3000 +"+a+z(o===5?" monet":" moneta",o===5?" coins":" coin")),Vt(739,.12),setTimeout(()=>Vt(988,.235),83);break}}}function Zp(){let i=ga();!i.gift&&i.wave&&i.win&&i.games.length>=2&&(et.coins+=20,i.gift=!0,an(z("Misja dnia! +20 monet","Daily quest! +20 coins")),Vt(980,.41)),Yi()}function rm(i){let[e,t,n,s,r,o]=i;if(e==="hello"){N.me=t,N.port=n,N.net=zn?"local":"ok",lf=n,Pc=0;return}if(e==="occupied"){wi("venue",String(t)),an(z("Kto\u015B w\u0142a\u015Bnie do\u0142\u0105czy\u0142. Mo\u017Cesz zagra\u0107 z nim.","Someone just joined. You can play together."));return}if(e==="time"){af=t-Date.now();return}if(e==="state"){let a=Pt()?.home,c=Pt()?.play??-1,h={};for(let u of t){let f=N.list[u.id];f&&(u.until=f.until,u.wave=f.wave),h[u.id]=u}N.list=h,N.q=n,N.port=r,af=o-Date.now();let l=Pt();if(!l)return;if(tf!==null&&!l.home&&N.entered){let u=tf;tf=null,setTimeout(()=>{Ut()<0&&!N.modal&&gs("jump:"+u)},530)}l.play>=0&&c<0&&(tn(),N.watch=-1,xs=null,an(""),Qs()),a!==void 0&&l.home!==a&&(tn(),an(l.home?l.home===N.me?z("Tw\xF3j domek","Your house"):Bn(l.home):z("Plac klubowy","Club square")));for(let u=0;u<5;u++)s[u]||(N.rounds[u]=null);N.modal==="shop"&&(l.skin=[...et.skin]),N.entered&&(Jn(),["people","venue","map","person"].includes(N.modal)&&Ti());return}if(e==="pos"){for(let[a,c,h,l,u,f]of t){let d=N.list[a];d&&(a===N.me&&Math.hypot(d.x-c,d.z-h)<.87&&Date.now()-d.cmd<180||(d.x=c,d.z=h,d.a=l,d.to=[u,f],d.moved=N.now+177))}return}if(e==="wave"){let a=N.list[t];if(!a||N.blocked.has(t))return;a.until=N.now+2470,a.wave=n,Vt(650+n*46,.14),t===N.me&&(ga().wave=1,Zp());return}if(e==="round"){Object.assign(t,ra(t.k,t.tier??1));let a=N.rounds[t.k];N.rounds[t.k]=t,t.at=performance.now(),t.ball&&(t.prev=a?.ball?.b,t.at=performance.now()),(!a||a.begin!==t.begin||a.ids.length!==t.ids.length)&&(Ut()===t.k&&(jr=-1,Uc(t),Jn()),(N.modal==="venue"||N.modal==="map")&&Ti(),kn()>=0&&Jn());let c=t.ball?.fx;Ut()===t.k&&c&&c[0]!==qp&&(qp=c[0],Vt(c[1]==="tap"?425:706,.072,"triangle",.14));return}if(e==="end"){let a=n.indexOf(N.me),c=N.watch===t,h=N.rounds[t]?.tier??0;if(N.rounds[t]=null,a===-1&&!c){N.modal==="venue"&&setTimeout(Ti,60);return}if(N.watch=-1,ys.innerHTML="",a>=0&&Pt()&&(Pt().play=-1),r){r!==N.me&&an(z("Gracz opu\u015Bci\u0142 rund\u0119.","A player left the round.")),Jn();return}let l=Math.max(...s),u=s.filter(p=>p===l).length>1,f=a>=0&&s[a]===l&&!u,d=0;if(a>=0){d=f?14:u?9:6,et.coins+=d,et.xp+=f?24:12;let p=ga();p.games.includes(t)||p.games.push(t),f&&(n.includes("cpu")&&(et.stars[t]=(et.stars[t]||0)|1<<h),p.win=1,hf("score")),et.played[t]=Math.max(et.played[t]||0,s[a]),Zp(),Vt(f?784:480,.32)}Lc={k:t,stage:h,ids:n,names:n.map(Bn),score:s,win:f,tie:u,earn:d,viewing:c},Jn(),wi("result");return}N.blocked.has(t)&&e!=="unpal"||(e==="request"&&(_s.add(t),an(Bn(t)+" "+z("chce si\u0119 zaprzyja\u017Ani\u0107","sent a friend request")+Ct("person:"+t,"\u2192","tiny"),4800)),e==="pal"&&(Dc.add(t),_s.delete(t),et.pals[t]=N.list[t]?.nick??0,Yi(),an("\u2665 "+Bn(t))),e==="unpal"&&(Dc.delete(t),_s.delete(t),delete et.pals[t],Yi()),e==="invite"&&(Bc.add(t),an(Bn(t)+" "+z("zaprasza do domku","invites you home")+Ct("visit:"+t,"\u2192","tiny"),4900)),["people","person"].includes(N.modal)&&Ti())}var tf=/^[0-4]$/.test(Ic.get("game")||"")?Number(Ic.get("game")):null;function bv(i){let e=N.rounds[i],t=N.q[i],n=t.indexOf(N.me),s=Math.max(0,Math.floor(n/In[i])*In[i]),r=t.slice(s,s+In[i]);return'<section class="queue"><header>'+eo[i]+" "+qi()[i]+"\u3000\u2022\u3000"+z("Poczekalnia","Waiting room")+'</header><b><i class="spin"></i> '+(e?z("Trwa runda. Twoje miejsce w kolejce ","Game in progress. Your place in line ")+(n+1):z("Czekasz na 1 gracza","Waiting for 1 more player"))+"</b><article>"+[0,1].map(o=>"<span>"+(r[o]?r[o]===N.me?vs():Bn(r[o]):z("+ Wolne miejsce","+ Open spot"))+"</span>").join("")+"</article><div>"+Ct("share",z("Zapro\u015B","Invite"))+(e?"":Ct("bot:"+i,z("Graj z botem","Play bot"),"gold"))+Ct("leave",z("Opu\u015B\u0107 kolejk\u0119","Leave queue"))+"</div></section>"}function Sv(i){let e=N.route?.i;N.route=null;let t=ke("nearby");if(!t||i.home||N.modal||Ut()>=0||kn()>=0){t&&(t.hidden=!0);return}let n=Cn.slice(0,7).map(([h,l])=>Math.hypot(i.x-h,i.z-l)),s=n.indexOf(Math.min(...n)),r=n[s]<=3.65,o=r?s:N.q.findIndex(h=>h.length);o<0&&(o=i.z>7.5&&i.x<0?3:Math.abs(i.x)<2.7&&i.z>=2?0:s),e!=null&&o!==e&&n[e]<=4.1&&n[e]<n[o]+.65&&!N.q[o]?.length&&(o=e),N.route={i:o},t.hidden=!1;let a=o>=5?z("Otw\xF3rz","Open"):N.q[o].length?z("Do\u0142\u0105cz","Join"):z("Zagraj","Play"),c=Ct("near",(Mn?"":z("Naci\u015Bnij","Press")+" <kbd>E</kbd> \xB7 ")+a+" "+eo[o]+" "+qi()[o],"goPlay")+"<small>"+(Mn?z("Dotknij ziemi, aby i\u015B\u0107","Tap the ground to walk"):z("WASD lub strza\u0142ki \xB7 Ruch\u3000 M \xB7 Mapa","WASD or arrows \xB7 Move\u3000 M \xB7 Map"))+"</small>";t.dataset.sig!==c&&(t.dataset.sig=c,t.innerHTML=c)}function kn(){return N.q.findIndex(i=>i.includes(N.me))}function nf(i,e){i._html!==e&&(i._html=e,i.innerHTML=e)}function Jn(){if(!N.entered)return;let i=Pt(),e=Ut(),t=kn(),n=i?.home;(n||e>=0)&&Qr.replaceChildren();let s=(e>=0?Ct("leave",$s("back")+z("Wyjd\u017A","Leave"),"pill"):Ct("map",'<i class="'+N.net+'"></i>'+(N.net==="ok"?"Port "+N.port+"\u3000"+$s("people")+Object.keys(N.list).length:N.net==="local"?z("Solo","Offline"):z("\u0141\u0105czenie\u2026","Joining\u2026")),"pill"))+"<div>"+(e<0?Ct("tasks","\u2605 "+tm()+" "+of(),"pill"):"")+ma("mute",et.muted?"mute":"sound",z("D\u017Awi\u0119k","Sound"))+ma("more","more",z("Opcje","Options"))+"</div>";nf(em,s);let r=(a,c,h)=>Ct(a,$s(c)+"<span>"+h+"</span>","tool");rf.hidden=e>=0||!i;let o=(t>=0?bv(t):n?"":'<div id="nearby"></div>')+"<nav>"+r(n?"leave":"map",n?"back":"map",n?z("Plac","Square"):z("Mapa","Map"))+r("people","people",z("Gracze","Players"))+r("emotes","face",z("Gesty","Emotes"))+r("shop","shirt",z("Str\xF3j","Style"))+r(n===N.me?"decorate":"home","home",n===N.me?z("Meble","Decor"):z("Domek","Home"))+"</nav>";if(nf(rf,o),!n&&e<0)for(let a=0;a<7;a++){let c=Qr.children[a]||document.createElement("button");c.dataset.act="venue:"+a,c.classList.add("pin");let h="<b>"+eo[a]+"</b><span>"+qi()[a]+(N.rounds[a]?" <i></i>":N.q[a]?.length?" \u2022 "+(t===a?z("Czekasz","Waiting"):z("Do\u0142\u0105cz","Join")):"")+"</span>";nf(c,h),c.setAttribute("aria-label",qi()[a]),c.isConnected||Qr.append(c)}}function wi(i,e=""){_f=!1,ke("tip")?.remove(),N.modal=i,bn=e,Pn={},Si.hidden=!1,Ti()}function tn(){N.modal="",bn="",Si.hidden=!0,Si.replaceChildren()}function Ti(){let i=N.modal,e=Pt();if(!i)return;let t="",n="",s="",r="",o=(l,u,f=!1)=>Ct(l,u,"row"+(f?" selected":"")),a=(l,u)=>Ct(l,u,"primary"),c=+bn;if(i==="map"){s="atlas";let l=0,u=z(["Odbij pi\u0142k\u0119","Powt\xF3rz wz\xF3r","Ta\u0144cz w rytm","Steruj \u0142odzi\u0105","Traf do kosza"],["Return the ball","Copy the pattern","Dance on beat","Steer your boat","Sink a basket"]),f=qi().slice(0,5).map((d,p)=>{let _=!!N.q[p]?.length,m=N.rounds[p]?z("Trwa gra","Live"):_?kn()===p?z("Czekasz","Waiting"):z("Kto\u015B czeka!","Player waiting!"):(In[p]===2?"2":"2\u20134")+z(" graczy"," players"),b=[0,1,2].map(M=>{let x=!!Wp(p,M);return x&&l++,'<i class="'+(x?"won":"")+'">\u2605</i>'}).join("");return Ct("jump:"+p,'<b style="background-position:'+p*25+'% 50%"><span>'+b+"</span></b><span>"+d+"<small>"+u[p]+"</small></span><em>"+m+"</em>","snapshot"+(_?" popular":""))}).join("");t=z("Wybierz gr\u0119","Pick a game")+" <small>\u2605 "+l+"/15</small>",n='<div class="adventures">'+f+'</div><div class="landmarks">'+qi().slice(5).map((d,p)=>Ct("jump:"+(p+5),"<b>"+eo[p+5]+"</b>"+d,"destination")).join("")+"</div>"+Ct("share",z("Zapro\u015B do portu","Invite to harbour"),"primary")+(zn?Ct("retryNet",z("Po\u0142\u0105cz ponownie","Reconnect")):"")}else if(i==="venue"){if(c>=5)return wi(c===5?"shop":"decorate");let l=N.rounds[c],u=kn(),f=N.q[c].filter(m=>m!==N.me),d=pa(c),p=ra(c,d);t=qi()[c],s="venue";let _=l&&l.begin>N.now&&l.ids.length<In[c]&&!l.ids.includes("cpu"),g=l?_?z("Do\u0142\u0105cz teraz","Join now"):z("Czekaj na nast\u0119pn\u0105 rund\u0119","Queue for next round"):f.length?z("Do\u0142\u0105cz do gry","Join game"):z("Graj online","Play online");n='<div class="lesson"><p>'+mv()[c]+" "+([1,2,4].includes(c)?z("Wygrywa najwy\u017Cszy wynik.","Highest score wins."):c===3?z("Dop\u0142y\u0144 pierwszy do mety!","Reach the finish first!"):"")+"</p>"+wv(c)+"</div>",l&&(n+="<p>"+l.ids.map(Bn).join(" \u2022 ")+(_?" \xB7 "+z("Wolne miejsca ","Open spots ")+(In[c]-l.ids.length)+' \xB7 <b id="startsIn"></b>':"")+"</p>"+a("watch:"+c,z("Ogl\u0105daj na \u017Cywo","Watch live"))),u===c?n+=o("leave",z("Opu\u015B\u0107 kolejk\u0119","Leave queue")):zn||(n+='<div class="online">'+(f.length?"<b>"+Bn(f[0])+z(" czeka na gracza"," is waiting")+"</b>":"")+Ct("join:"+c,$s("people")+g+" \xB7 "+(In[c]===2?"2":"2\u20134")+z(" graczy"," players")+(!Mn&&!l?" <kbd>E</kbd>":""),"primary")+"</div>"),!l&&!f.length&&(n+='<div class="levels"><small>'+z("Poziom bota","Bot level")+"\u3000\u2022\u3000"+[z("do 3 punkt\xF3w","first to 3"),p.duration/1e3+" s",Math.round(6e4/p.pulse)+" BPM",p.goal+" m",z(["du\u017Ce pole","\u015Brednie pole","ma\u0142e pole"],["wide target","medium target","small target"])[d]][c]+"</small><div>"+Gp().map((m,b)=>Ct("level:"+b,Wp(c,b)+m,b===d?"chosen":"",'aria-pressed="'+(b===d)+'"')).join("")+"</div>"+Ct("solo:"+c,$s("play")+z("Zagraj z botem","Play against bot"),"primary gold")+"</div>")}else if(i==="shop"||i==="decorate"){let l=i==="shop",u=et.skin;t=l?z("Tw\xF3j Edek","Your Edek"):z("Urz\u0105d\u017A domek","Decorate"),s=l?"wardrobe":"",n=(l?"":of())+(l?'<div class="colors">'+sa.map((f,d)=>Ct("color:"+d,u[0]===d?"\u2713":"","swatch",'style="background:'+f+'" aria-label="'+z("Kolor ","Colour ")+(d+1)+'"')).join("")+"</div>":""),n+='<div class="grid">'+gv().map((f,d)=>{if(l?d>5:d<6)return"";let p=d>=6?u[3]&1<<d-6:d<4?u[1]===d:u[2]===d;return o("item:"+d,_v[d]+" "+f+(et.owned.includes(d)?p?" \u2713":"":'<b class="price">\u25CF '+_c[d]+"</b>"),p)}).join("")+"</div>",l?n+=a("close",z("Gotowe","Done")):n+=a("home",z("Wejd\u017A do domku","Enter house"))}else if(i==="people"){t=z("Ludzie w porcie","People in port"),r=z("Gesty i zaproszenia bez pisania wiadomo\u015Bci.","Emotes and invitations without free text."),n=Object.keys(N.list).sort((u,f)=>Number(_s.has(f))-Number(_s.has(u))).map(u=>{let f=N.list[u];return o("person:"+u,'<i style="background:'+sa[f.skin[0]]+'"></i>'+Bn(u)+(u===N.me?z(" \u2022 Ty"," \u2022 You"):N.blocked.has(u)?" \u2298":_s.has(u)?" +":Bc.has(u)?" \u{1F3E0}":et.pals[u]!=null?" \u2665":"")+(f.play>=0?" "+eo[f.play]:""))}).join(""),Object.keys(N.list).length<2&&(n+="<p>"+z("Jeste\u015B tu pierwszy. Zapro\u015B kogo\u015B do wsp\xF3lnej gry!","First here. Invite someone to play!")+"</p>");let l=Object.keys(et.pals).filter(u=>!N.list[u]);l.length&&(n+="<small>"+z("Znajomi poza portem","Offline friends")+"</small>"+l.map(u=>o("forget:"+u,Bn(u)+" \xD7")).join("")),n+=a(zn?"retryNet":"share",zn?z("Po\u0142\u0105cz online","Reconnect"):z("Kopiuj link do portu","Copy harbour link"))}else if(i==="person"){let l=bn,u=N.list[l];if(!u)return wi("people");t=Bn(l),r=u.play>=0?qi()[u.play]:u.home?z("W domku","At home"):z("Na placu","On the square"),l===N.me?n=a("shop",z("Zmie\u0144 wygl\u0105d","Change look"))+o("tasks",z("Moje zadania","My tasks")):N.blocked.has(l)?n=o("unblock:"+l,z("Odblokuj","Unblock")):(u.play>=0?n+=a("watch:"+u.play,z("Kibicuj","Spectate")):!u.home&&!e.home&&(n+=o("follow:"+l,z("Podejd\u017A","Walk over"))),Dc.has(l)?(e.home===N.me&&(n+=a("invite:"+l,z("Zapro\u015B do domku","Invite home"))),u.home===l&&(n+=a("visit:"+l,z("Odwied\u017A domek","Visit house")))):n+=a("pal:"+l,_s.has(l)?z("Przyjmij zaproszenie","Accept request"):et.pals[l]!=null?z("Odn\xF3w znajomo\u015B\u0107 w porcie","Reconnect as friends"):z("Dodaj do znajomych","Add friend")),et.pals[l]!=null&&(n+=o("unpal:"+l,z("Usu\u0144 ze znajomych","Remove friend"))),n+=o("block:"+l,z("Ukryj i zablokuj","Hide and block")))}else if(i==="emotes")t=z("Poka\u017C gest","Emotes"),n='<div class="gestures">'+xu.map((l,u)=>Ct("wave:"+u,l)).join("")+"</div>";else if(i==="tasks"){let l=ga();t=z("Misja dnia","Daily quest"),r=z("Poziom ","Level ")+tm()+" \xB7 "+et.xp%60+" / 60 XP",n='<progress max="60" value="'+et.xp%60+'"></progress>'+[z("Poka\u017C gest","Use an emote"),z("Zagraj w dwie r\xF3\u017Cne gry","Play two different games"),z("Wygraj rund\u0119","Win a round")].map((u,f)=>"<p>"+([l.wave,l.games.length>=2,l.win][f]?"\u2705 ":"\u25CB ")+u+"</p>").join("")+a("map",l.gift?z("Odebrano 20 monet","20 coins collected"):z("Zagraj o 20 monet","Play for 20 coins")),n+="<p>"+z("Znajd\u017A z\u0142ote z\u0119batki na placu","Find the gold gears on the square")+"\u3000"+((l.gold||0).toString(2).split("1").length-1)+"/5\u3000"+z("Premia +10 monet","Bonus +10 coins")+"</p>"}else if(i==="result"&&Lc){let l=Lc;s="scorecard",t=l.tie?z("Remis!","Tie!"):l.win?z("Wygrywasz!","You win!"):z("Koniec rundy","Round over"),r=(l.win?z("Brawo, brawo! ","Great shot! "):"")+qi()[l.k]+(l.earn?" \xB7 +"+l.earn+z(" monet"," coins"):"");let u=l.ids.includes("cpu");n=(l.win&&u?'<div class="earned">\u2605 '+Gp()[l.stage]+" \xB7 "+z("Zdobywasz gwiazdk\u0119!","You earn a star!")+"</div>":"")+l.names.map((f,d)=>'<p class="points">'+(l.ids[d]===N.me?vs()+" \xB7 ":"")+f+"\u3000<b>"+l.score[d]+"</b></p>").join("")+(l.viewing?"":(u&&l.win&&l.stage<2?Ct("next:"+l.k,z("Nast\u0119pny poziom","Next level")+" \u2192","gold primary"):"")+a((u?"solo:":"join:")+l.k,z("Rewan\u017C","Rematch"))+o("venue:"+l.k,z("Zasady i poziom","Rules and level")))+o("close",z("Wr\xF3\u0107 do portu","Back to port"))}else if(i==="more")t=z("Klub Edka","Edek Club"),n=o("lang",z("English","Polski"))+o("mute",et.muted?z("W\u0142\u0105cz d\u017Awi\u0119k","Sound on"):z("Wycisz","Mute"))+o("zoom",z("Zmie\u0144 odleg\u0142o\u015B\u0107 kamery","Camera distance"))+o("help",z("Jak gra\u0107?","How to play"))+o("catalog",z("Wszystkie gry","All games"))+(zn?a("retryNet",z("Po\u0142\u0105cz ponownie","Reconnect")):"");else if(i==="help")t=z("Witaj w porcie!","Welcome!"),r=z("Dotknij ziemi lub u\u017Cyj strza\u0142ek. Wybierz gr\u0119 bezpo\u015Brednio na placu lub na mapie.","Tap the ground or use the arrow keys. Choose a game on the square or map."),n="<p>"+z("Grasz z innymi osobami. Wymieniacie tylko gotowe gesty. Gracza mo\u017Cna ukry\u0107 w menu Gracze. Runda online trwa tak\u017Ce przy otwartych opcjach.","This is a shared world. Only preset emotes can be exchanged. Hide a player in Players. Online rounds continue with options open.")+"</p><small>"+z("Monety, wystr\xF3j i lista znajomych pozostaj\u0105 w tej przegl\u0105darce.","Coins, decor and friends are saved in this browser.")+"</small>"+a("close",z("Rozumiem","Got it"));else return tn();let h=Si.firstElementChild?.getAttribute("aria-label")===t?Si.firstElementChild.scrollTop:0;Si.className=s,Si.innerHTML='<section role="dialog" aria-modal="true" aria-label="'+t+'"><div class="head"><h2>'+(i==="venue"?eo[c]:"")+t+"</h2>"+(i==="shop"?of():"")+ma("close","close",z("Zamknij","Close"))+"</div>"+(r?"<p>"+r+"</p>":"")+n+"</section>",h&&(Si.firstElementChild.scrollTop=h)}var Kp="",ff="",df="",Nc=0,to=0,tr=null,jp=0,sf=0;function xf(i,e){let t=Pt();!t||Ut()>=0||(t.cmd=Date.now(),yc(t,i,e),Yt("go",i,e),_f=!1,ke("tip")&&ke("tip").remove())}function pf(i,e){Pt()&&(Yt("goto",i),e&&(xs={at:Date.now()+285,i,follow:e}))}function Tv(i,e){tn();let t=Pt();if(!t)return;let n=t.home||Math.hypot(t.x-Cn[i][0],t.z-Cn[i][1])>2.93;kn()!==-1&&kn()!==i&&(n=!0),kn()===i&&e?Yt("bot",i,pa(i)):n?pf(i,e?"solo":"join"):Yt("join",i,e,pa(i))}function Jp(){let i=Pt();i&&(i.skin=[...et.skin]),Yi(),Yt("wear",et.skin),Vt(720,.075),Ti()}function gs(i){cf();let[e,t]=i.split(":"),n=+t,s=Pt();if(e==="hit"){ci(n);return}if(e!=="mute"&&Vt(405,.058,"triangle",.053),e==="enter"){N.entered=!0,da.hidden=!0,_f=!0,Yp(),hf("hello"),yv=performance.now();return}if(e==="retry"){hf(zc);return}if(e==="catalog"){location.assign("/gry/?lang="+z("pl","en"));return}if(e==="lang"){no=!no,nm(),Qs();let r=new URL(location.href);r.searchParams.set("lang",z("pl","en")),history.replaceState(null,"",r),N.entered?(Jn(),tn(),Cc.replaceChildren(),N.rounds[Ut()]&&Uc(N.rounds[Ut()])):uf();return}if(e==="mute"){et.muted=!et.muted,Yi(),Qs(),et.muted||(cf(),Vt(603)),N.entered?(Jn(),Ti()):uf();return}if(e==="zoom"){N.zoom=N.zoom===1?.79:N.zoom===.79?1.31:1,tn();return}if(e==="close"){tn();return}if(e==="retryNet"){Yp();return}if(e==="share"){let r=new URL(location.href);r.search="?pier="+N.port+(kn()>=0?"&game="+kn():""),r.hash="",navigator.clipboard?.writeText(r.href).then(()=>an(z("Link do portu skopiowany","Link copied"))).catch(()=>an(r.href,6600)),navigator.clipboard||an(r.href,6600);return}if(!(!s&&e!=="more"&&e!=="help")){if(e==="jump"){if(tn(),n===6){Yt("home",N.me);return}pf(n,n===7?"":"open");return}if(e==="watch"){tn(),kn()>=0&&Yt("exit"),N.rounds[n]&&(N.watch=n,Uc(N.rounds[n]),Jn());return}if(e==="solo"||e==="join"){Tv(n,e==="solo");return}if(e==="bot"){Yt("bot",n,pa(n));return}if(e==="level"){et.tiers[+bn]=n,Yi(),Ti();return}if(e==="try"){$r(n);return}if(e==="next"){et.tiers[n]=Math.min(2,Lc.stage+1),Yi(),wi("venue",String(n));return}if(e==="near"){N.route&&gs("venue:"+N.route.i);return}if(e==="leave"){tn(),xs=null,N.watch<0?Yt("exit"):(N.watch=-1,ys.innerHTML="",Jn());return}if(e==="color"){et.skin[0]=n,Jp();return}if(e==="item"){if(!et.owned.includes(n)){if(et.coins<_c[n]){an(z("Zagraj, aby zdoby\u0107 monety","Play to earn more coins"));return}et.coins-=_c[n],et.owned.push(n)}let r=et.skin;n<4?r[1]=n:n<6?r[2]=r[2]===n?0:n:r[3]^=1<<n-6,Jp(),Jn();return}if(e==="wave"){Yt("wave",n),tn();return}if(e==="visit"){Bc.delete(t),Yt("home",t),tn();return}if(e==="home"){s.home!==N.me&&Yt("home",N.me),tn();return}if(e==="follow"){let r=N.list[t];tn(),r&&xf(r.x+.68,r.z);return}if(e==="forget"){delete et.pals[t],Yi(),Ti();return}if(["pal","unpal","block","unblock","invite"].includes(e)){(e==="block"||e==="unblock")&&(e==="block"?N.blocked.add(t):N.blocked.delete(t),Fc("harbour.ignored",[...N.blocked])),(e==="pal"||e==="invite")&&an(z("Zaproszenie wys\u0142ane","Request sent")),Yt(e,t),tn();return}if(e==="venue"&&n===5){pf(5,"shop");return}if(e==="venue"&&n===6){Yt("home",N.me);return}wi(e,t)}}document.addEventListener("click",i=>{let e=i.target.closest("button[data-act]");e?gs(e.dataset.act):i.target===Si&&tn()});var Jr=["\u2190","\u2191","\u2193","\u2192"],$p=["#ff5647","#418aff","#11bf91","#ac58ff"];function wv(i){let e=(s,r)=>s.map((o,a)=>Ct("try:"+a,o,a===r?"lit":"")).join(""),t=['<div class="racket"><b></b><i id="demoBat"></i><input aria-label="'+z("Przesu\u0144 rakietk\u0119","Slide the paddle")+'" id="trial" type="range" min="0" max="100" value="18"></div>',e([1,2,3,4,5,6,7,8,9],4),e(Jr,2),"<strong>\u25EF</strong>"+e(["\u2190","\u2191","\u2192"],2),'<div class="meter"><b style="left:50%"></b><i id="demoPointer"></i></div>'+Ct("try:0",z("Rzu\u0107","Shoot"),"lit")][i],n=z(["Przesu\u0144 rakietk\u0119 pod pi\u0142k\u0119","Najpierw 5, potem 2","Naci\u015Bnij \u2193","Wybierz prawy tor \u2192","Rzu\u0107 na zielonym"],["Slide the paddle under the ball","Press 5, then 2","Press \u2193","Choose the right lane \u2192","Shoot on green"])[i];return'<div class="trial t'+i+'">'+t+'</div><small id="lessonTip" aria-live="polite">'+z("Spr\xF3buj","Try it")+"\u3000\u2022\u3000"+n+"</small>"}function $r(i){if(N.modal!=="venue"||!ke("lessonTip"))return;let e=+bn;if(e===1){let n=!ke("lessonTip").dataset.one,s=Si.querySelectorAll(".trial button");if(n&&i===4){s[4].classList.remove("lit"),s[1].classList.add("lit"),ke("lessonTip").dataset.one="yes",ke("lessonTip").textContent=z("Teraz 2","Now 2"),Vt(490);return}if(!n&&i===1){s[1].classList.remove("lit"),ke("lessonTip").classList.add("done"),ke("lessonTip").textContent=z("\u2713 Brawo! W grze zapami\u0119taj wz\xF3r.","\u2713 Great! Remember the pattern in the game."),Vt(780);return}delete ke("lessonTip").dataset.one,s[1].classList.remove("lit"),s[4].classList.add("lit"),ke("lessonTip").textContent=z("Spr\xF3buj ponownie \xB7 5, potem 2","Try again \xB7 5, then 2");return}let t=e===0?Math.abs(i-76)<10:e===1?i===4:e===2||e===3?i===2:Math.abs(parseFloat(ke("demoPointer").style.left)-50)<16;ke("lessonTip").textContent=t?z("\u2713 \u015Awietnie! Wybierz, z kim grasz.","\u2713 Great! Pick who to play with."):z("Jeszcze raz!","Try again!"),t&&!ke("lessonTip").classList.contains("done")&&Vt(880,.196),ke("lessonTip").classList.toggle("done",t)}document.addEventListener("input",i=>{i.target.id==="trial"&&(ke("demoBat").style.left=i.target.value+"%",$r(+i.target.value))});function Uc(i){tn(),ys.className="k"+i.k,ff="",df="",to=0,N.paddle=0,Nc=0,jr=-1;let e=N.watch===i.k,t=i.k===0?"":i.k===1?Array.from({length:9},(n,s)=>Ct("hit:"+s,s+1,"pad",'aria-label="'+(s+1)+'"')).join(""):i.k===2?Jr.map((n,s)=>Ct("hit:"+s,n,"pad")).join(""):i.k===3?["\u2190","\u2191","\u2192"].map((n,s)=>Ct("hit:"+s,n,"pad",'aria-label="'+z(["Lewo","\u015Arodek","Prawo"],["Left","Centre","Right"])[s]+'"')).join(""):'<div class="meter"><b id="green" style="width:'+i.zones*200+'%"></b><i id="cursor"></i></div>'+Ct("hit:0",z("Rzu\u0107!","Shoot!")+(Mn?"":" <kbd>"+z("Spacja","Space")+"</kbd>"),"primary");N.rudder=1,N.aiming=!1,N.aimX=null,N.smashAt=0,N.swipeUntil=0,ys.innerHTML='<div id="board"></div><div id="counter"></div><div id="event"></div><div id="bonus"></div>'+(i.k===2||i.k===4?e?"":'<div id="who">'+vs()+"</div>":"")+(i.k===3?'<div id="course"></div><div id="finish">'+z("META","FINISH")+"</div>"+(e?"":'<div id="pilot">'+vs()+"</div>"):"")+'<div id="buttons" class="'+(e?"spectating":"")+'"><div id="guide"></div>'+(i.k===2&&!e?'<div class="timing"><i></i></div>':"")+'<div id="pads">'+t+"</div></div>"}function ci(i,e){let t=Ut(),n=N.rounds[t];t<=0||N.watch>=0||!n||N.now<n.begin||(t===3&&(i=We(i,0,2),N.rudder=i),!(t===1&&N.now-n.begin<hs(n,n.ids.indexOf(N.me)).ready)&&(t!==4&&Vt([427,518,613,732,825][i%5],.121),e!=null?Yt("hit",i,N.now-n.begin,e):Yt("hit",i,N.now-n.begin)))}function om(){let i=N.rounds[0];!i||i.ball.phase!=="live"||i.ids[i.ball.receiver]!==N.me||(N.smashAt=N.now,Nc=0,kc(to,1,0),Vt(525,.07))}function kc(i,e=0,t=0){if(!(Pt()?.play!==0||!N.rounds[0])&&(to=We(i,-.87,.87),N.paddle=to,N.now-N.smashAt<180&&(e=1),performance.now()-Nc>=45)){Nc=performance.now();let n=N.rounds[0].ids[0]===N.me?1:-1;Yt("hit",n*to,e,t*n)}}function Ev(i,e){if(!dn||et.muted||document.hidden)return;let t=[55,55,82.407,73.42,49,65.41,73.42,82.407][i%8];Vt(t,e*79e-5,"triangle",.14),Vt([330,493,415,370,294,392,440,493][i%8],e*4e-4,"sine",.065);let n=(r,o,a,c,h)=>{let l=dn.createOscillator(),u=dn.createGain();l.frequency.setValueAtTime(r,c),l.frequency.exponentialRampToValueAtTime(o,c+a),u.gain.setValueAtTime(h,c),u.gain.exponentialRampToValueAtTime(1e-4,c+a),l.connect(u).connect(dn.destination),l.start(c),l.stop(c+a)},s=dn.currentTime;n(137,49,.19,s,.15),n(4320,2290,.045,s+e*5e-4,.045),i%2&&n(310,142,.119,s,.083)}function Av(i,e){let t=N.watch>=0,n=t?0:Math.max(0,i.ids.indexOf(N.me)),s=e-i.begin,r=Math.max(0,Math.ceil((i.duration-s)/1e3));ke("board")||Uc(i);let o=i.pulse,a=i.ids.map((d,p)=>'<span class="'+(p===n&&!t?"mine":"")+'">'+(i.k===3?'<i style="background:'+$p[p]+'"></i>':"")+"<strong>"+(p===n&&!t?vs():Bn(d))+"</strong> <b>"+(i.score[p]-(i.k===4&&s-i.tap[p]<560?i.effect[p]:0))+(i.k===3?" m":i.k===0?"/3":"")+"</b></span>").join("")+"<em>"+Math.min(Math.ceil(i.duration/1e3),r)+"s</em>";if(a!==Kp||!ke("board").children.length){ke("board").innerHTML=a,Kp=a;let d=ke("course");d&&(d.childElementCount!==i.ids.length+1&&(d.innerHTML=i.ids.map((p,_)=>'<div><small></small><i style="background:'+$p[_]+'"></i></div>').join("")+"<span>\u{1F3C1}</span>"),i.score.forEach((p,_)=>{let g=d.children[_],m=p-i.score[n];g.firstElementChild.textContent=_===n?t?"\u25C6":vs():(m>0?"+":"")+m+" m",g.lastElementChild.style.left=We(p*100/i.goal,0,100)+"%"}))}if(ke("counter").textContent=s<0?Math.ceil(-s/1e3):"",s<0){let d=i.k===0?z("Zdob\u0105d\u017A 3 punkty","First to 3"):i.k===3?z("Do mety ","Finish at ")+i.goal+" m":i.k===1?z("Zapami\u0119taj kolejno\u015B\u0107","Remember the order"):z("Zdob\u0105d\u017A najwi\u0119cej punkt\xF3w","Score the most points");ke("guide").textContent=t?z("Na \u017Cywo","Watching live"):d+" \xB7 "+ha(i.k);return}i.k===2&&!t&&ke("bonus").parentElement!==ke("buttons")&&ke("buttons").insertBefore(ke("bonus"),ke("guide"));let c="",h=-1,l="",u="";if(t&&i.k!==0){ke("guide").textContent=z("Na \u017Cywo","Watching live");return}let f=s-i.tap[n]-(i.k===4?560:0);if(i.k)if(i.k===1){let d=hs(i,n),p=s-i.shown[n],_=Math.floor(p/d.pulse),g=s<d.ready;g&&p>=0&&(h=d.notes[_]??-1),c=g?p<0?i.effect[n]?z("Brawo! Premia +2","Great! Bonus +2"):z("Jeszcze raz","Try again"):z("Patrz i zapami\u0119taj","Watch and remember"):ha(1),l=z("Wz\xF3r ","Pattern ")+(i.turn[n]+1)+"\u3000"+d.notes.map((b,M)=>g?M===_?"\u25C6":"\u25C7":M<i.idx[n]?"\u25CF":"\u25CB").join(" ");let m=i.shown[n]+"-"+(g?_:"repeat");jr!==m&&(jr=m,h>=0&&Vt(270*Math.pow(2,h/9),.256,"triangle",.13),g||(Vt(880,.092),Vt(660,.111))),ys.classList.toggle("listen",g)}else if(i.k===2){let d=Math.floor(s/o);h=Qt(i.seed,d),jr!==d&&(Ev(d,o),jr=d);let p=s%o/o;c=ha(2)+"\u3000"+Jr[h],ys.style.setProperty("--pos",p*100+"%"),ys.style.setProperty("--pulse",1-Math.abs(p-.5)*1.5);let _=Qt(i.seed,d+1);l=z("Dalej\u3000","Next\u3000")+Jr[_]+"\u3000"+Jr[Qt(i.seed,d+2)]+"\u3000"+Jr[Qt(i.seed,d+3)],i.turn[n]===d&&i.tap[n]>=0&&(c="\u2713\u3000"+z("Seria \xD7","Streak \xD7")+i.chain[n])}else if(i.k===3){let d=i.fleet[n],p=Zs(i.seed,d.ring);h=N.rudder;let _=i.goal-i.score[n];c=i.done?_<=0?z("Jeste\u015B na mecie!","You finished!"):z("Rywal na mecie","Opponent finished"):d.ring*12>=i.goal?z("Prosto do mety!","Go for the finish!"):z("Obr\u0119cz\u3000","Ring\u3000")+["\u2190","\u2191","\u2192"][p]+"\u3000"+Math.max(0,12*d.ring-i.score[n])+" m",d.boost>.09?l=z("TURBO  \xD7","TURBO  \xD7")+i.chain[n]:l=z("Do mety ","Finish in ")+_+" m",i.done&&(l=_<=0?z("Pierwsze miejsce!","First place!"):z("Do mety zabrak\u0142o ","Still to go ")+_+" m"),ke("pilot")&&(ke("pilot").textContent=vs()+(i.done?"":" \xB7 "+Math.round(d.v*3.6)+" km/h")),!i.done&&f<500&&i.tap[n]>=0&&(u=i.effect[n]?"\u26A1":z("Obok!","Miss!"))}else ke("cursor").style.left=vc(s*i.pace,i.seed)*100+"%",ke("green").style.left=Mc(i.seed,i.turn[n])*100+"%",c=s-i.tap[n]<955?z("Lot pi\u0142ki\u2026","In the air\u2026"):N.aiming?z("Pu\u015B\u0107 na zielonym","Release on green"):ha(4),i.chain[n]>1&&(l=z("Seria \xD7","Streak \xD7")+i.chain[n]);else{let d=i.ball,p=d.receiver===n;c=t?z("Na \u017Cywo","Watching live"):d.phase==="point"?d.last===n?z("Tw\xF3j punkt!","Your point!"):z("Punkt rywala","Opponent scores"):d.phase==="serve"?d.server===n?z("Tw\xF3j serwis \xB7 Wybierz stron\u0119","Your serve \xB7 Pick a side"):z("Serwuje rywal","Opponent serves"):ha(0),d.phase==="live"&&(l=p&&Math.abs(d.b.z-(n?-1.46:1.46))<.98?z("Teraz!","Now!"):d.rally?z("Wymiana \xD7","Rally \xD7")+d.rally:""),d.phase==="point"&&(l=d.reason==="net"?z("Siatka","Net"):d.reason==="out"?z("Aut","Out"):""),d.b.top>.51&&d.phase==="live"&&(l=z("\u015ACI\u0118CIE!","SMASH!"))}i.k>0&&i.k!==3&&f>=0&&f<435&&i.tap[n]>=0&&(u=i.effect[n]?(i.k===2&&i.effect[n]>=2?z("W rytm! ","Perfect! "):i.k===4&&i.effect[n]>=3?z("Czysto! ","Swish! "):"")+"+"+i.effect[n]:z("Pud\u0142o","Miss")),df!==i.tap[n]&&i.tap[n]>=0&&(i.k!==4||f>=0)&&(Vt(i.effect[n]?853:168,.138),df=i.tap[n],i.k===3&&i.effect[n]&&(Vt(272,.39,"triangle",.13),Vt(408,.26,"sine",.065))),ke("event").textContent!==u&&(ke("event").textContent=u),ke("bonus").textContent!==l&&(ke("bonus").textContent=l),c!==ke("guide").textContent&&(ke("guide").textContent=c),ff!==h&&(document.querySelectorAll(".pad").forEach((d,p)=>d.classList.toggle("on",p===h)),ff=h)}function am(i){let e=N.rounds[0]?.ids[1]===N.me?-1:1,[t]=Ms.screen(-7-.86*e,1.05,-2.97+1.46*e),[n]=Ms.screen(-7+.86*e,1.05,-2.97+1.46*e);return(i-(t+n)*.5)*1.72/Math.max(145,n-t)}function lm(i){if(!Pt()||N.modal||Ut()>=0)return;let t=Ms.point(i.clientX,i.clientY);t&&xf(...t)}er.onpointerdown=i=>{!N.entered||!Pt()||N.modal||tr||(cf(),er.setPointerCapture(i.pointerId),tr={id:i.pointerId,x:i.clientX,y:i.clientY,t:performance.now()},Pt().play===0?(kc(am(i.clientX)),om()):Pt().play===3?ci(Math.floor(i.clientX*3/innerWidth)):Pt().play===4?(N.aiming=!0,N.aimX=0):lm(i))};er.onpointermove=i=>{let e=tr;if(!N.modal&&Pt()?.play===0&&(!e&&i.pointerType==="mouse"||e?.id===i.pointerId)){let t=e?(e.y-i.clientY)/45:0,n=e?(i.clientX-e.x)/62:0;kc(am(i.clientX),t,n),e&&(e.x=i.clientX,e.y=i.clientY)}else if(e?.id===i.pointerId&&Pt()?.play===4)N.aimX=We((i.clientX-innerWidth*.5)/(N.pixelsPerUnit||100),-1.8,1.8);else if(e?.id===i.pointerId&&Pt()?.play===3){let t=We(Math.floor(i.clientX*3/innerWidth),0,2);N.rudder!==t&&ci(t)}else e?.id===i.pointerId&&performance.now()-e.t>77&&(lm(i),e.t=performance.now())};er.onpointerup=i=>{let e=tr;if(e?.id===i.pointerId&&Pt()?.play===4&&N.aiming&&ci(0,We((i.clientX-innerWidth*.5)/(N.pixelsPerUnit||100),-1.7,1.7)),e?.id===i.pointerId&&Pt()?.play===2){let t=i.clientX-e.x,n=i.clientY-e.y;Math.hypot(t,n)>23&&ci(Math.abs(t)>Math.abs(n)?t>0?3:0:n>0?2:1)}tr=null,N.aiming=!1};er.onpointercancel=er.onlostpointercapture=()=>{tr=null,N.aiming=!1};var Rc=["ArrowLeft","ArrowUp","ArrowDown","ArrowRight"];window.onkeydown=i=>{let e=i.code;if(!N.entered&&Ms&&(e==="KeyE"||e==="Enter")&&!i.repeat){i.preventDefault(),gs("enter");return}if(N.modal==="venue"&&!i.repeat&&e==="KeyE"){gs(N.rounds[+bn]?"watch:"+bn:zn?"solo:"+bn:"join:"+bn);return}if(e==="Escape"){if(!N.modal&&kn()>=0){gs("leave");return}N.modal?tn():Ut()>=0?gs("leave"):N.entered&&wi("more");return}if(N.modal==="venue"&&!i.repeat&&(+bn==1&&/^Digit[1-9]$/.test(e)&&$r(+e[5]-1),+bn==2&&Rc.includes(e)&&(i.preventDefault(),$r(Rc.indexOf(e))),+bn==3&&/^Digit[1-5]$/.test(e)&&$r(+e[5]-1),+bn==4&&e==="Space"&&(i.preventDefault(),$r(0))),!(!N.entered||N.modal)&&((Rc.includes(e)||e==="Space")&&i.preventDefault(),!i.repeat)){if(Pn[e]=!0,Ut()===0&&e==="Space"&&om(),Ut()>0){let t=Rc.indexOf(e);Ut()===2&&t>=0&&ci(t),Ut()===3&&((e==="ArrowLeft"||e==="KeyA")&&ci(N.rudder-1),(e==="ArrowRight"||e==="KeyD")&&ci(N.rudder+1),(e==="ArrowUp"||e==="KeyW")&&ci(1)),Ut()===4&&e==="Space"&&ci(0),e.startsWith("Digit")&&+e[5]&&ci(+e[5]-1);return}e==="KeyM"&&Ut()<0&&wi("map"),e==="KeyE"&&Ut()<0&&kn()<0&&gs(Pt()?.home?"leave":"near")}};window.onkeyup=i=>{delete Pn[i.code]};window.onblur=()=>{Pn={},tr=null};document.addEventListener("visibilitychange",()=>{document.hidden?(Qs(),dn?.suspend()):dn&&!et.muted&&dn.resume().catch(()=>{})});function Rv(){let i=Pt(),e=new Set,t=[];if(i&&Ut()<0&&!N.modal)for(let f of Object.values(N.list)){if(f.home!==i.home||N.blocked.has(f.id)||!f.tag)continue;let[d,p,_]=f.tag;if(f!==i&&(!_||d<-20||p<54||d>innerWidth+20||p>innerHeight-62))continue;f===i&&(p=We(p,innerHeight<520?84:103,innerHeight-73));let g="tag"+f.id,m=ke(g);m||(m=document.createElement("button"),m.className="tag"+(f===i?" me":""),m.id=g,m.dataset.act="person:"+f.id,Cc.append(m));let b=(f.until>N.now?"<strong>"+xu[f.wave]+"</strong>":"")+(f===i?vs()+" \u2022 ":"")+Bn(f.id);m.dataset.title!==b&&(m.dataset.title=b,m.innerHTML=b),m.half=m.offsetWidth*.5,t.push({node:m,x:d,y:p,w:m.half+5,person:f}),e.add(g)}for(let f of[...Cc.children])e.has(f.id)||f.remove();t.sort((f,d)=>f.x-d.x);for(let f=0;f<2;f++)for(let d=0;d<t.length;d++){let p=t[d];for(let _ of t.slice(d+1)){if(Math.abs(p.y-_.y)>26)continue;let g=p.w+_.w-(_.x-p.x);g>0&&g<156&&(p.x-=g*.5,_.x+=g*.5)}p.x=We(p.x,p.w,innerWidth-p.w)}for(let f of t)f.node.style.left=f.x+"px",f.node.style.top=f.y+"px";if(!Qr.childElementCount||(Qr.hidden=!!N.modal,N.modal))return;let n=[[-7,-2.62],[6.4,-3.98],[0,-5.58],[-11.7,4.14],[-13.55,-4],[12.9,-4.76],[12,7.99]],s=innerWidth,r=innerHeight,o=r<=520,a=N.route?.i,c=em.getBoundingClientRect().bottom+10,h=Math.min(r-15,rf.getBoundingClientRect().top-13,(ke("nearby")?.getBoundingClientRect().top||r)-13),l=t.map(f=>({x:f.x,w:f.w,top:f.y-f.node.offsetHeight-7,bottom:f.y+6}));if(i?.tag){let[f,d]=i.tag,p=Ms.screen(i.x,0,i.z)[1];l.push({x:f,w:Math.max(28,(p-d)*.34),top:d-8,bottom:p+12})}for(let f of["notice","speech"]){let d=ke(f).getBoundingClientRect();d.height&&l.push({x:s*.5,w:d.width*.5+7,top:d.top-6,bottom:d.bottom+6})}let u=[...Qr.children].map((f,d)=>{let[p,_]=n[d],g=[1.63,2.61,2.08,.61,4.18,2.26,2.24][d],[m,b,M]=Ms.screen(p,g,_),x=d===a?0:N.q[d]?.length?1:2;return{X:m,Y:b,ok:M,el:f,i:d,priority:x}}).sort((f,d)=>f.priority-d.priority||f.i-d.i);for(let{X:f,Y:d,ok:p,el:_,i:g}of u){let m=g===a,b=_.offsetWidth*.5+7,M=_.offsetHeight,x=We(f,b,s-b),C=c+M,A=We(d,C,h);if(m&&i?.tag){let I=t.find(V=>V.person===i);if(I){let V=Math.abs(x-I.x)-b-I.w,Y=We(1-(V-8)/95,0,1),te=Math.max(C,I.y-I.node.offsetHeight-21);A-=Y*Math.max(0,A-te)}}let P=Math.min(f,s-f,d+24,h+24-d),D=m?1:p?We((P+12)/35,0,1):0,v=I=>l.some(V=>Math.abs(x-V.x)<b+V.w&&I+9>V.top&&I-M-4<V.bottom);if(D&&v(A)){let I=l.flatMap(V=>[V.top-10,V.bottom+5+M]).filter(V=>V>=C&&V<=h&&!v(V)).sort((V,Y)=>Math.abs(V-A)-Math.abs(Y-A));I.length&&(m||Math.abs(I[0]-A)<(o?65:108))?A=I[0]:m?A=C:D=0}let w=m?f<0?"\u2190":f>s?"\u2192":d<c?"\u2191":d>h?"\u2193":"":"";_.dataset.edge!==w&&(_.dataset.edge=w),_.classList.toggle("goal",m),D>0&&(_.style.left=x+"px",_.style.top=A+"px",l.push({x,w:b,top:A-M-6,bottom:A+9})),_.style.opacity=D,_.style.pointerEvents=D>.55?"auto":"none",_.inert=D<.55}}var Qp=-1;function Cv(i){let e=i%18e4<31e3;if(N.festival!==e&&(N.festival=e,N.entered&&e&&!zc&&!N.modal&&Ut()<0&&!Pt()?.home&&an(z("\u015Awi\u0119to \u015Bwiate\u0142 przy fontannie!","Light festival at the fountain!"))),e&&N.entered&&!N.modal&&Ut()<0&&!Pt()?.home){let t=Math.floor(i/510);t!==Qp&&(Qp=t,Vt([392,493,587,784,587,440,523,659][t%8],.31,"sine",.018))}}function mf(i){if(i-sf<15){requestAnimationFrame(mf);return}let e=We((i-sf)/1e3,.002,.083);sf=i;let t=N.now=Date.now()+af;if(ke("startsIn")){let r=N.rounds[+bn];r&&t<r.begin?ke("startsIn").textContent=Math.ceil((r.begin-t)/1e3)+" s":Ti()}if(ke("demoPointer")&&(ke("demoPointer").style.left=50+42*Math.sin(i*.0024)+"%"),zn?.advance(Date.now()),xs&&Date.now()>xs.at){let{i:r,follow:o}=xs;xs=null,o==="open"?wi("venue",String(r)):o==="shop"?wi("shop"):Yt("join",r,o==="solo",pa(r))}let n=Pt();if(n){Cv(t);let r=+!!(Pn.ArrowRight||Pn.KeyD)-+!!(Pn.ArrowLeft||Pn.KeyA),o=+!!(Pn.ArrowDown||Pn.KeyS)-+!!(Pn.ArrowUp||Pn.KeyW);Ut()<0&&!N.modal&&(r||o)&&i-jp>87&&(xf(n.x+r*.79,n.z+o*.79),jp=i),n.play===0&&N.rounds[0]&&(r||o||Pn.Space)&&kc(to+r*e*2.9,o<0||Pn.Space?1:0,r*.66);for(let a of Object.values(N.list)){let c=xc(a,e);a.walking=c||t<a.moved}Mv(n),Sv(n),Ut()>=0&&N.rounds[Ut()]&&Av(N.rounds[Ut()],t)}let s=N.rounds[0];if(s?.prev&&Math.abs(s.prev.z-s.ball.b.z)<.64){let r=s.ball.b,o=We((i-s.at)/52,0,1);s.ball.display={x:r.x*o+s.prev.x*(1-o),y:r.y*o+s.prev.y*(1-o),z:r.z*o+s.prev.z*(1-o)}}if(Ms.draw(N,e,i*.001),N.entered&&Rv(),Ut()===1&&N.keyScreens&&document.querySelectorAll(".k1 .pad").forEach((r,o)=>{let[a,c,,h]=N.keyScreens[o];r.style.cssText="left:"+a+"px;top:"+c+"px;width:"+h+"px;height:"+h+"px"}),N.youTag&&ke("who")){let[r,o,a]=N.youTag;ke("who").hidden=!a||o<105,ke("who").style.left=r+"px",ke("who").style.top=o+"px"}if(N.finishTag&&ke("finish")){let[r,o,a]=N.finishTag;ke("finish").hidden=!a||o<78||N.finishZ<-37,ke("finish").style.left=r+"px",ke("finish").style.top=o+"px"}if(N.boatTag&&ke("pilot")){let[r,o,a]=N.boatTag,c=ke("pilot"),h=a*We(innerWidth*.205,65,123)*(r>innerWidth*.5?-1:1);c.style.left=We(r+h,51,innerWidth-51)+"px",c.style.top=o+"px",c.style.setProperty("--shift",We(-h,-35,35)+"px")}requestAnimationFrame(mf)}nm();Hp(er).then(i=>{Ms=i,uf(),requestAnimationFrame(mf),setInterval(()=>{N.entered&&Yt("tick")},14e3)}).catch(i=>{console.error(i),da.innerHTML='<div class="error">'+z("Nie uda\u0142o si\u0119 otworzy\u0107 portu. W\u0142\u0105cz WebGL i spr\xF3buj ponownie.","Could not open the harbour. Enable WebGL and try again.")+Ct("reload",z("Od\u015Bwie\u017C","Reload"))+"</div>",da.querySelector("button").onclick=()=>location.reload()});})();
