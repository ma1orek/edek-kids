(()=>{var Lo=.011111111111111112,Mt=18,Rp=4.55,sl=.36,Fo=7,lt=(s,e,t)=>Math.min(t,Math.max(e,s)),ot=(s,e,t)=>s+(e-s)*t,il=s=>s*s*(3-2*s),Dp=1,Ip=2,Nu=4,rl=8,Zt=(s,e)=>s.y+(e-s.x)*s.a;function Up(s){let e=[0,3.04,.13,-2.62,.16,2.96,0,-3.1,-.38,2.7,.1,-2.95,0,3.2,.35,-2.78,.06,3.2,0],t=[0,1.43,1.86,1.53,1.94,1.54,1.75,1.68,2.03,1.52,1.96,1.67,2.02,1.92,1.62,2.06,1.83,1.98,2.04],n=0;return e.map((i,r)=>{let o=r%6===0,a=[7,9,13,16].includes(r),c=[4,8,11,14,17].includes(r),l=(s%2?-1:1)*(i+(o||r<3?0:Math.sin(s*.17+r*38)*.17));return n+=t[r],{x:l,y:n,w:o?3.7:r===1?2.18:r<4?2.45:c?2.14:a?2.32:2.18,camp:o,ice:a,tilt:c,i:r,a:0,av:0}})}function Qu(s,e,t,n){let i=n.x+(e-(t-1)/2)*.73;return{id:s,slot:e,x:i,y:n.y,v:0,vy:0,m:"stand",l:n.i,best:n.i,d:Math.sign(-i)||1,t:0,buttons:0,buffer:0,coyote:.1,brace:!1,tension:0,land:0,grip:0,end:0,wind:0}}function vr(s=["solo"],e=2,t=0){let n=Up(e);return{seed:e,levels:n,ps:s.map((i,r)=>Qu(i,r,s.length,n[t])),time:0,stage:t/6,checkpoint:t,high:t,tries:3,falls:0,saves:0,picked:0,status:"play",cool:0,points:0,seq:0,event:"",stamp:0,wind:0}}function An(s,e){s.event=e,s.stamp=++s.seq}function _i(s,e){s.m=e,s.t=0}function Pp(s){s.ps=s.ps.map((e,t)=>Qu(e.id,t,s.ps.length,s.levels[s.checkpoint])),s.status="play",s.cool=0,s.levels.forEach(e=>{e.a=0,e.av=0}),An(s,"reset")}function Ou(s,e,t,n){e.x=lt(n,t.x-t.w/2,t.x+t.w/2),e.y=Zt(t,e.x),e.land=lt(.65-e.vy*.08,.5,1.3),e.vy=0,e.l=t.i,e.best=Math.max(e.best,e.l),s.high=Math.max(s.high,e.l),_i(e,"stand"),e.coyote=.11,e.grip=0,An(s,"land")}function Lp(s,e,t,n){let i=t.x+n*t.w*.5;if(e.d=-n,Zt(t,i)-e.y<.33){ol(s,e,t,i+e.d*.49,!1),e.duration=.255;return}e.x0=e.x,e.y0=e.y,_i(e,"grip"),e.v=e.vy=0,e.target=t.i,e.buffer=0,e.grip=0,An(s,"grip")}function ol(s,e,t,n,i){e.x0=e.x,e.y0=e.y,e.v=e.vy=0,e.target=t.i,e.finish=n,e.duration=i?.78:.42,e.buffer=0,_i(e,i?"rescue":"up"),i&&An(s,"reel")}function Fp(s,e,t,n){let i=+!!(t&Ip)-+!!(t&Dp),r=!!(t&Nu),o=!!(t&rl);r&&!(e.buttons&Nu)&&(e.buffer=.16),e.buttons=t,e.t+=n,e.buffer-=n,e.coyote-=n,e.land=Math.max(0,e.land-n*4.8);let a=s.levels[e.l],c=s.levels[e.target],l=e.m==="stand";if(e.brace=l&&o,e.wind=e.l>=12?s.wind:0,e.tension=0,e.m==="rescue"||e.m==="up"){let u=lt(e.t/e.duration,0,1),d=e.m==="rescue";d&&(e.tension=1),e.x=ot(e.x0,e.finish,il(d?u:Math.pow(u,1.55))),e.y=ot(e.y0,Zt(c,e.finish),il(u))+Math.sin(u*Math.PI)*(d?.57:.32),u===1&&(Ou(s,e,c,e.finish),e.buffer=0,d&&(s.saves++,An(s,"rescue")));return}if(e.m==="grip"){let u=c.x-e.d*c.w/2,d=il(lt(e.t/.23,0,1));e.x=ot(e.x0,u-e.d*.24,d),e.y=ot(e.y0,Zt(c,u)-.976,d)+.052*Math.sin(Math.PI*d),e.grip+=n*(r?1:-.7),e.grip=Math.max(0,e.grip),e.grip>=.255?ol(s,e,c,u+e.d*.57,!1):(e.t>2.65||i===-e.d&&e.t>.28)&&(_i(e,"air"),e.v=-e.d*1.6,e.vy=-2);return}if(l&&a.i===Mt){e.brace=!0,e.v=0,e.d=0,e.x=ot(e.x,(e.slot-(s.ps.length-1)/2)*.7,.06);return}if(i&&!o&&(e.d=i),(l||e.coyote>0)&&e.buffer>0&&!o&&(_i(e,"air"),e.vy=7.65,e.coyote=0,e.buffer=0,e.v=i?i*3.94:e.v*.8,An(s,"jump")),e.m==="stand"){let u=a.ice?6.3:a.tilt&&!i?2.25:31;e.v+=lt(i*4.4-e.v,-u*n,u*n),a.ice&&!i&&(e.v*=Math.exp(-n*.95)),e.v+=(-a.a*55+e.wind*7)*n,e.brace&&(e.v=0),e.v=lt(e.v,-5.7,5.7),e.x+=e.v*n,e.y=Zt(a,e.x),e.coyote=.105,Math.abs(e.x-a.x)>a.w/2+.065&&(_i(e,"air"),e.vy=0,An(s,"slip"));return}if(e.m==="hang"){e.v+=(i*4-e.v*1.9)*n,e.vy-=16*n,e.x+=e.v*n,e.y+=e.vy*n;return}let h=e.y;e.v+=lt(i*4.6-e.v,-n*14,n*14)+e.wind*n*3.6,e.vy-=18*n,e.x+=e.v*n,e.y+=e.vy*n;for(let u=Math.min(e.l+1,Mt);u>=Math.max(0,e.l-2);u--){let d=s.levels[u],f=Zt(d,e.x),g=Math.abs(e.x-d.x)-d.w/2;if(e.vy<=0&&h>=f-.018&&e.y<=f&&g<.04){Ou(s,e,d,e.x);return}if(u===e.l+1&&e.vy<3.6&&e.vy>-6&&e.y<f-.01&&e.y>=f-1.09&&g<.42&&g>-.96&&(r||e.vy<0)){Lp(s,e,d,Math.sign(e.x-d.x)||-e.d);return}}(e.y<a.y-1.16&&e.vy<0&&s.ps.some(u=>u.m==="stand"||u.m==="grip")||s.ps.length===1&&e.y<a.y-1.18)&&(_i(e,"hang"),An(s,"hang"))}var Np=s=>["stand","up","grip","rescue"].includes(s.m),Op=s=>({x:s.x-s.w*.28,y:s.y+.23});function Qp(s){let e=s.ps;return e.length===1?[[Op(s.levels[e[0].l]),e[0]]]:e.slice(1).map((t,n)=>[e[n],t])}function kp(s,e,t,n){let i=e.x-s.x,r=e.y-s.y,o=Math.hypot(i,r)||.01,a=o-t;if(s.m&&(s.tension=Math.max(s.tension,o/t)),e.tension=Math.max(e.tension,o/t),a<=0)return;let c=d=>!d.m||d.brace||Np(d)&&d.m!=="stand"?0:d.m==="stand"?.085:1,l=c(s),h=c(e);if(l+h===0)return;let u=(d,f)=>{if(!f)return;let g=f*i/o,A=f*r/o;if(d.m==="stand")d.v=lt(d.v+g*n*55,-4.7,4.7),d.x+=g*.065;else{d.x+=g,d.y+=A;let m=(d.v*i+d.vy*r)/o;m*f<0&&(d.v-=m*i/o*.78,d.vy-=m*r/o*.78),d.m==="air"&&d.vy<1&&r*f>0&&d.y<(f>0?e:s).y-.8&&d.t>.25&&_i(d,"hang")}};u(s,a*l/(l+h)),u(e,-a*h/(l+h))}function Hp(s,e){for(let t of s.levels){let n=s.ps.filter(a=>a.m==="stand"&&a.l===t.i).sort((a,c)=>a.x-c.x||a.slot-c.slot);if(n.length<2)continue;let i=t.camp?.63:.54,r=n.reduce((a,c)=>a+c.x,0)/n.length,o=i*(n.length-1)/2;r=lt(r,t.x-t.w/2+o+.11,t.x+t.w/2-o-.11);for(let a=0;a<n.length;a++){let c=n[a];if(Math.abs(c.v)>.4||c.buttons&3||c.l===Mt)continue;let l=r+a*i-o;(a&&n[a-1].x>c.x-i+.03||a<n.length-1&&n[a+1].x<c.x+i-.03)&&(c.x=ot(c.x,l,e*11),c.y=Zt(t,c.x))}}}function Gp(s,e){s.ps.length>1&&Hp(s,e);let t=s.ps.length===1,n=Qp(s);for(let i=0;i<4;i++)for(let[r,o]of n)r.m==="rescue"||o.m==="rescue"||kp(r,o,t&&o.m==="hang"?3.25:Rp,e);for(let i of s.ps){if(i.m!=="hang")continue;let r=t?i:s.ps.filter(o=>o.brace&&o!==i).sort((o,a)=>Math.abs(o.slot-i.slot)-Math.abs(a.slot-i.slot))[0];if(r&&r.buttons&rl){if(i.grip+=e,i.grip>sl){let o=s.levels[r.l],a=Math.sign(i.x-r.x)||1;ol(s,i,o,lt(r.x+a*.66,o.x-o.w*.32,o.x+o.w*.32),!0)}}else i.grip=0}}function No(s){let e=0;for(let t=s.picked;t;t&=t-1)e++;return e}function ku(s,e,t=Lo){if(s.status==="fall"){s.cool-=t,s.cool<=0&&(s.tries>0?Pp(s):s.status="lost");return}if(s.status!=="play")return;s.time+=t,s.wind=Math.sin(s.time*1.5+s.seed)*(.55+.45*Math.sin(s.time*.66));for(let o of s.levels)if(o.tilt){let a=0;for(let c of s.ps)c.l===o.i&&c.m==="stand"&&(a+=(c.x-o.x)*(c.buttons&rl?.08:1));o.av+=(-a*6-o.a*19-o.av*4)*t,o.a=lt(o.a+o.av*t,-.31,.31)}for(let o=0;o<s.ps.length;o++)Fp(s,s.ps[o],e[o]||0,t);Gp(s,t);let n=!1;for(let o of s.ps){let a=s.levels[o.l];o.m==="stand"&&!a.camp&&!(s.picked&1<<o.l)&&Math.abs(o.x-a.x)<.48&&(s.picked|=1<<o.l,An(s,"star")),(o.m==="hang"&&o.t>Fo||o.y<s.levels[Math.max(...s.ps.map(c=>c.l))].y-8.6||o.y<a.y-4.9&&o.m==="air")&&(n=!0)}if(n){s.falls++,s.tries--,s.status="fall",s.cool=1.28,An(s,"fall");return}let i=Math.min(...s.ps.map(o=>o.best)),r=6*Math.floor(i/6);r>s.checkpoint&&(s.checkpoint=r,s.stage=Math.min(2,r/6),r===Mt?(s.status="won",An(s,"won")):(s.tries=3,An(s,"camp"))),s.points=s.high*100+No(s)*40+(s.status==="won"?s.tries*60+Math.max(0,600-Math.floor(s.time*4)):0)}var Oo={"pl-start":"Hej, tu Edek!","pl-camp":"Ale tu wysoko!","pl-help":"Trzymaj lin\u0119!","pl-save":"Uff, uda\u0142o si\u0119!","pl-win":"Hurra! Szczyt zdobyty!","en-start":"Hey, it's Edek! Let's climb!","en-camp":"Wow, look how high we are!","en-help":"Hold the rope!","en-save":"Phew! We made it!","en-win":"Hooray! We're at the top!"};function al(s,e,t){let n=s.geometry.attributes.position,i=s.geometry.userData.rest,r=s.userData;r.air=ot(r.air??t,t,1-Math.exp(-e*3.1));let o=Math.min(1,Math.abs(r.air));r.phase=((r.phase??0)+e*(1.9+o*1.35))%(Math.PI*2);let a=1.52-1.42*Math.tanh(r.air*3.7);r.dir=ot(r.dir??a,a,1-Math.exp(-e*2.85));for(let c=0;c<n.count;c++){let l=i[c*3],h=i[c*3+1],u=l*8-r.phase+h*.65,d=(.085+.035*o)*Math.sin(u)+.023*Math.sin(u*2+.45),f=.165-.12*Math.min(1,o*1.7);n.setXYZ(c,l*Math.cos(r.dir+d),h+l*(.024*Math.cos(u)-f),l*Math.sin(r.dir+d))}n.needsUpdate=!0,s.geometry.computeVertexNormals()}var Sd=0,Jl=1,Cd=2;var Kl=1,ka=2,Kn=3,Dn=0,Ot=1,Qt=2,mi=0,Zi=1,ds=2,ql=3,Zl=4,bd=5,bi=100,Td=101,Bd=102,Rd=103,Dd=104,Id=200,Ud=201,Pd=202,Ld=203,fa=204,pa=205,Fd=206,Nd=207,Od=208,Qd=209,kd=210,Hd=211,Gd=212,zd=213,Vd=214,Ha=0,Ga=1,za=2,ji=3,Va=4,Wa=5,Ya=6,Xa=7,jl=0,Wd=1,Yd=2,gi=0,Xd=1,Jd=2,Kd=3,qd=4,Zd=5,jd=6,$d=7,Ql="attached",ef="detached",$l=300,fs=301,ps=302,nr=303,Ja=304,go=306,xn=1e3,Hn=1001,Vs=1002,Ft=1003,Ka=1004;var ms=1005;var Yt=1006,ir=1007;var Un=1008;var Pn=1009,eh=1010,th=1011,sr=1012,qa=1013,Pi=1014,nn=1015,rr=1016,Za=1017,ja=1018,or=1020,nh=35902,ih=35899,sh=1021,rh=1022,Jt=1023,Ws=1026,ar=1027,$a=1028,ec=1029,oh=1030,tc=1031;var nc=1033,Ao=33776,wo=33777,xo=33778,_o=33779,ic=35840,sc=35841,rc=35842,oc=35843,ac=36196,cc=37492,lc=37496,hc=37808,uc=37809,dc=37810,fc=37811,pc=37812,mc=37813,gc=37814,Ac=37815,wc=37816,xc=37817,_c=37818,yc=37819,Mc=37820,vc=37821,Ec=36492,Sc=36494,Cc=36495,bc=36283,Tc=36284,Bc=36285,Rc=36286,tf=2200,nf=2201,sf=2202,$i=2300,es=2301,da=2302,Ji=2400,Ki=2401,Qr=2402,Dc=2500,ah=2501,ch=0,yo=1,cr=2,rf=3200,of=3201;var lh=0,af=1,Ai="",wt="srgb",Nt="srgb-linear",kr="linear",nt="srgb";var Xi=7680;var kl=519,cf=512,lf=513,hf=514,hh=515,uf=516,df=517,ff=518,pf=519,ma=35044;var uh="300 es",Bn=2e3,Hr=2001;var zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hu=1234567,Lr=Math.PI/180,ts=180/Math.PI;function Rn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[s&255]+Ht[s>>8&255]+Ht[s>>16&255]+Ht[s>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function Ge(s,e,t){return Math.max(e,Math.min(t,s))}function dh(s,e){return(s%e+e)%e}function Vp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Wp(s,e,t){return s!==e?(t-s)/(e-s):0}function Fr(s,e,t){return(1-t)*s+t*e}function Yp(s,e,t,n){return Fr(s,e,1-Math.exp(-t*n))}function Xp(s,e=1){return e-Math.abs(dh(s,e*2)-e)}function Jp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Kp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function qp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Zp(s,e){return s+Math.random()*(e-s)}function jp(s){return s*(.5-Math.random())}function $p(s){s!==void 0&&(Hu=s);let e=Hu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function em(s){return s*Lr}function tm(s){return s*ts}function nm(s){return(s&s-1)===0&&s!==0}function im(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function sm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function rm(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Tn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function tt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var fh={DEG2RAD:Lr,RAD2DEG:ts,generateUUID:Rn,clamp:Ge,euclideanModulo:dh,mapLinear:Vp,inverseLerp:Wp,lerp:Fr,damp:Yp,pingpong:Xp,smoothstep:Jp,smootherstep:Kp,randInt:qp,randFloat:Zp,randFloatSpread:jp,seededRandom:$p,degToRad:em,radToDeg:tm,isPowerOfTwo:nm,ceilPowerOfTwo:im,floorPowerOfTwo:sm,setQuaternionFromProperEuler:rm,normalize:tt,denormalize:Tn},fe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],g=r[o+2],A=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=A;return}if(u!==A||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*A,E=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let C=Math.sqrt(y),b=Math.atan2(C,p*E);m=Math.sin(m*b)/C,a=Math.sin(a*b)/C}let x=a*E;if(c=c*m+d*x,l=l*m+f*x,h=h*m+g*x,u=u*m+A*x,m===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cl.copy(this).projectOnVector(e),this.sub(cl)}reflect(e){return this.sub(cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cl=new B,Gu=new Tt,Oe=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],A=i[0],m=i[3],p=i[6],E=i[1],y=i[4],x=i[7],C=i[2],b=i[5],D=i[8];return r[0]=o*A+a*E+c*C,r[3]=o*m+a*y+c*b,r[6]=o*p+a*x+c*D,r[1]=l*A+h*E+u*C,r[4]=l*m+h*y+u*b,r[7]=l*p+h*x+u*D,r[2]=d*A+f*E+g*C,r[5]=d*m+f*y+g*b,r[8]=d*p+f*x+g*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/g;return e[0]=u*A,e[1]=(i*l-h*n)*A,e[2]=(a*n-i*o)*A,e[3]=d*A,e[4]=(h*t-i*c)*A,e[5]=(i*r-a*t)*A,e[6]=f*A,e[7]=(n*c-l*t)*A,e[8]=(o*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ll.makeScale(e,t)),this}rotate(e){return this.premultiply(ll.makeRotation(-e)),this}translate(e,t){return this.premultiply(ll.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ll=new Oe;function ph(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ys(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function mf(){let s=Ys("canvas");return s.style.display="block",s}var zu={};function Xs(s){s in zu||(zu[s]=!0,console.warn(s))}function gf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Vu=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wu=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function om(){let s={enabled:!0,workingColorSpace:Nt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===nt&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===nt&&(i.r=zs(i.r),i.g=zs(i.g),i.b=zs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ai?kr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Xs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Xs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Nt]:{primaries:e,whitePoint:n,transfer:kr,toXYZ:Vu,fromXYZ:Wu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:Vu,fromXYZ:Wu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),s}var Xe=om();function ai(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ss,ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ss===void 0&&(Ss=Ys("canvas")),Ss.width=e.width,Ss.height=e.height;let i=Ss.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},am=0,Js=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(hl(i[o].image)):r.push(hl(i[o]))}else r=hl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function hl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ga.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cm=0,ul=new B,Bt=class s extends zn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Hn,i=Hn,r=Yt,o=Un,a=Jt,c=Pn,l=s.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Rn(),this.name="",this.source=new Js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ul).x}get height(){return this.source.getSize(ul).y}get depth(){return this.source.getSize(ul).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$l)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xn:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case Vs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xn:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case Vs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=$l;Bt.DEFAULT_ANISOTROPY=1;var qe=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],A=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-A)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+A)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(f+1)/2,C=(p+1)/2,b=(h+d)/4,D=(u+A)/4,L=(g+m)/4;return y>x&&y>C?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=b/n,r=D/n):x>C?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=b/i,r=L/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=D/r,i=L/r),this.set(n,i,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(u-A)*(u-A)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-A)/E,this.z=(d-h)/E,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Aa=class extends zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qe(0,0,e,t),this.scissorTest=!1,this.viewport=new qe(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Bt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Js(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Aa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gr=class extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wa=class extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qo.copy(n.boundingBox)),Qo.applyMatrix4(e.matrixWorld),this.union(Qo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),ko.subVectors(this.max,Er),Cs.subVectors(e.a,Er),bs.subVectors(e.b,Er),Ts.subVectors(e.c,Er),yi.subVectors(bs,Cs),Mi.subVectors(Ts,bs),zi.subVectors(Cs,Ts);let t=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-zi.z,zi.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,zi.z,0,-zi.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-zi.y,zi.x,0];return!dl(t,Cs,bs,Ts,ko)||(t=[1,0,0,0,1,0,0,0,1],!dl(t,Cs,bs,Ts,ko))?!1:(Ho.crossVectors(yi,Mi),t=[Ho.x,Ho.y,Ho.z],dl(t,Cs,bs,Ts,ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ei=[new B,new B,new B,new B,new B,new B,new B,new B],Sn=new B,Qo=new cn,Cs=new B,bs=new B,Ts=new B,yi=new B,Mi=new B,zi=new B,Er=new B,ko=new B,Ho=new B,Vi=new B;function dl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Vi.fromArray(s,r);let a=i.x*Math.abs(Vi.x)+i.y*Math.abs(Vi.y)+i.z*Math.abs(Vi.z),c=e.dot(Vi),l=t.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var lm=new cn,Sr=new B,fl=new B,jt=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);let t=Sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Sr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(fl)),this.expandByPoint(Sr.copy(e.center).sub(fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ti=new B,pl=new B,Go=new B,vi=new B,ml=new B,zo=new B,gl=new B,ns=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){pl.copy(e).add(t).multiplyScalar(.5),Go.copy(t).sub(e).normalize(),vi.copy(this.origin).sub(pl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Go),a=vi.dot(this.direction),c=-vi.dot(Go),l=vi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let A=1/h;u*=A,d*=A,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(pl).addScaledVector(Go,d),f}intersectSphere(e,t){ti.subVectors(e.center,this.origin);let n=ti.dot(this.direction),i=ti.dot(ti)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,i,r){ml.subVectors(t,e),zo.subVectors(n,e),gl.crossVectors(ml,zo);let o=this.direction.dot(gl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,e);let c=a*this.direction.dot(zo.crossVectors(vi,zo));if(c<0)return null;let l=a*this.direction.dot(ml.cross(vi));if(l<0||c+l>o)return null;let h=-a*vi.dot(gl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,g,A,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,g,A,m)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,g,A,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=A,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),o=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,A=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-A*l,t[9]=-a*c,t[2]=A-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,A=l*u;t[0]=d+A*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=A+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,A=l*u;t[0]=d-A*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=A-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,A=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+A,t[1]=c*u,t[5]=A*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,A=a*l;t[0]=c*h,t[4]=A-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-A*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,A=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+A,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=A*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hm,e,um)}lookAt(e,t,n){let i=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),Ei.crossVectors(n,on),Ei.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),Ei.crossVectors(n,on)),Ei.normalize(),Vo.crossVectors(on,Ei),i[0]=Ei.x,i[4]=Vo.x,i[8]=on.x,i[1]=Ei.y,i[5]=Vo.y,i[9]=on.y,i[2]=Ei.z,i[6]=Vo.z,i[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],A=n[6],m=n[10],p=n[14],E=n[3],y=n[7],x=n[11],C=n[15],b=i[0],D=i[4],L=i[8],v=i[12],M=i[1],R=i[5],N=i[9],G=i[13],W=i[2],J=i[6],V=i[10],te=i[14],k=i[3],oe=i[7],he=i[11],Se=i[15];return r[0]=o*b+a*M+c*W+l*k,r[4]=o*D+a*R+c*J+l*oe,r[8]=o*L+a*N+c*V+l*he,r[12]=o*v+a*G+c*te+l*Se,r[1]=h*b+u*M+d*W+f*k,r[5]=h*D+u*R+d*J+f*oe,r[9]=h*L+u*N+d*V+f*he,r[13]=h*v+u*G+d*te+f*Se,r[2]=g*b+A*M+m*W+p*k,r[6]=g*D+A*R+m*J+p*oe,r[10]=g*L+A*N+m*V+p*he,r[14]=g*v+A*G+m*te+p*Se,r[3]=E*b+y*M+x*W+C*k,r[7]=E*D+y*R+x*J+C*oe,r[11]=E*L+y*N+x*V+C*he,r[15]=E*v+y*G+x*te+C*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],A=e[7],m=e[11],p=e[15];return g*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+A*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],A=e[13],m=e[14],p=e[15],E=u*m*l-A*d*l+A*c*f-a*m*f-u*c*p+a*d*p,y=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,x=h*A*l-g*u*l+g*a*f-o*A*f-h*a*p+o*u*p,C=g*u*c-h*A*c-g*a*d+o*A*d+h*a*m-o*u*m,b=t*E+n*y+i*x+r*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/b;return e[0]=E*D,e[1]=(A*d*r-u*m*r-A*i*f+n*m*f+u*i*p-n*d*p)*D,e[2]=(a*m*r-A*c*r+A*i*l-n*m*l-a*i*p+n*c*p)*D,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*D,e[4]=y*D,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*D,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*p-t*c*p)*D,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*D,e[8]=x*D,e[9]=(g*u*r-h*A*r-g*n*f+t*A*f+h*n*p-t*u*p)*D,e[10]=(o*A*r-g*a*r+g*n*l-t*A*l-o*n*p+t*a*p)*D,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*D,e[12]=C*D,e[13]=(h*A*i-g*u*i+g*n*d-t*A*d-h*n*m+t*u*m)*D,e[14]=(g*a*i-o*A*i-g*n*c+t*A*c+o*n*m-t*a*m)*D,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*D,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,A=o*h,m=o*u,p=a*u,E=c*l,y=c*h,x=c*u,C=n.x,b=n.y,D=n.z;return i[0]=(1-(A+p))*C,i[1]=(f+x)*C,i[2]=(g-y)*C,i[3]=0,i[4]=(f-x)*b,i[5]=(1-(d+p))*b,i[6]=(m+E)*b,i[7]=0,i[8]=(g+y)*D,i[9]=(m-E)*D,i[10]=(1-(d+A))*D,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Bs.set(i[0],i[1],i[2]).length(),o=Bs.set(i[4],i[5],i[6]).length(),a=Bs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Cn.copy(this);let l=1/r,h=1/o,u=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Bn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),g,A;if(c)g=r/(o-r),A=o*r/(o-r);else if(a===Bn)g=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(a===Hr)g=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=A,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Bn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),g,A;if(c)g=1/(o-r),A=o/(o-r);else if(a===Bn)g=-2/(o-r),A=-(o+r)/(o-r);else if(a===Hr)g=-1/(o-r),A=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=A,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Bs=new B,Cn=new Fe,hm=new B(0,0,0),um=new B(1,1,1),Ei=new B,Vo=new B,on=new B,Yu=new Fe,Xu=new Tt,In=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dm=0,Ju=new B,Rs=new Tt,ni=new Fe,Wo=new B,Cr=new B,fm=new B,pm=new Tt,Ku=new B(1,0,0),qu=new B(0,1,0),Zu=new B(0,0,1),ju={type:"added"},mm={type:"removed"},Ds={type:"childadded",child:null},Al={type:"childremoved",child:null},dt=class s extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new B,t=new In,n=new Tt,i=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Oe}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(Ku,e)}rotateY(e){return this.rotateOnAxis(qu,e)}rotateZ(e){return this.rotateOnAxis(Zu,e)}translateOnAxis(e,t){return Ju.copy(e).applyQuaternion(this.quaternion),this.position.add(Ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ku,e)}translateY(e){return this.translateOnAxis(qu,e)}translateZ(e){return this.translateOnAxis(Zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wo.copy(e):Wo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Cr,Wo,this.up):ni.lookAt(Wo,Cr,this.up),this.quaternion.setFromRotationMatrix(ni),i&&(ni.extractRotation(i.matrixWorld),Rs.setFromRotationMatrix(ni),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ju),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mm),Al.child=e,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ju),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,fm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};dt.DEFAULT_UP=new B(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new B,ii=new B,wl=new B,si=new B,Is=new B,Us=new B,$u=new B,xl=new B,_l=new B,yl=new B,Ml=new qe,vl=new qe,El=new qe,oi=class s{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),bn.subVectors(e,t),i.cross(bn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){bn.subVectors(i,t),ii.subVectors(n,t),wl.subVectors(e,t);let o=bn.dot(bn),a=bn.dot(ii),c=bn.dot(wl),l=ii.dot(ii),h=ii.dot(wl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,si.x),c.addScaledVector(o,si.y),c.addScaledVector(a,si.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Ml.setScalar(0),vl.setScalar(0),El.setScalar(0),Ml.fromBufferAttribute(e,t),vl.fromBufferAttribute(e,n),El.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ml,r.x),o.addScaledVector(vl,r.y),o.addScaledVector(El,r.z),o}static isFrontFacing(e,t,n,i){return bn.subVectors(n,t),ii.subVectors(e,t),bn.cross(ii).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),bn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Is.subVectors(i,n),Us.subVectors(r,n),xl.subVectors(e,n);let c=Is.dot(xl),l=Us.dot(xl);if(c<=0&&l<=0)return t.copy(n);_l.subVectors(e,i);let h=Is.dot(_l),u=Us.dot(_l);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Is,o);yl.subVectors(e,r);let f=Is.dot(yl),g=Us.dot(yl);if(g>=0&&f<=g)return t.copy(r);let A=f*l-c*g;if(A<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Us,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return $u.subVectors(r,i),a=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector($u,a);let p=1/(m+A+d);return o=A*p,a=d*p,t.copy(n).addScaledVector(Is,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function Sl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Xe.workingColorSpace){if(e=dh(e,1),t=Ge(t,0,1),n=Ge(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Sl(o,r,e+1/3),this.g=Sl(o,r,e),this.b=Sl(o,r,e-1/3)}return Xe.colorSpaceToWorking(this,i),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=Af[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return Xe.workingToColorSpace(Gt.copy(this),e),Math.round(Ge(Gt.r*255,0,255))*65536+Math.round(Ge(Gt.g*255,0,255))*256+Math.round(Ge(Gt.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(Gt.copy(this),t);let n=Gt.r,i=Gt.g,r=Gt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=wt){Xe.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,n=Gt.g,i=Gt.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Yo);let n=Fr(Si.h,Yo.h,t),i=Fr(Si.s,Yo.s,t),r=Fr(Si.l,Yo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new be;be.NAMES=Af;var gm=0,Xt=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=Zi,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fa,this.blendDst=pa,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fa&&(n.blendSrc=this.blendSrc),this.blendDst!==pa&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$t=class extends Xt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var St=new B,Xo=new fe,Am=0,ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Am++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ma,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xo.fromBufferAttribute(this,t),Xo.applyMatrix3(e),this.setXY(t,Xo.x,Xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ma&&(e.usage=this.usage),e}};var Vr=class extends ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wr=class extends ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ze=class extends ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},wm=0,wn=new Fe,Cl=new dt,Ps=new B,an=new cn,br=new cn,Ut=new B,ft=class s extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ph(e)?Wr:Vr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Cl.lookAt(e),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(an.min,br.min),an.expandByPoint(Ut),Ut.addVectors(an.max,br.max),an.expandByPoint(Ut)):(an.expandByPoint(br.min),an.expandByPoint(br.max))}an.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ut.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ut));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ut.fromBufferAttribute(a,l),c&&(Ps.fromBufferAttribute(e,l),Ut.add(Ps)),i=Math.max(i,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ht(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new B,c[L]=new B;let l=new B,h=new B,u=new B,d=new fe,f=new fe,g=new fe,A=new B,m=new B;function p(L,v,M){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,v),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(A.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[L].add(A),a[v].add(A),a[M].add(A),c[L].add(m),c[v].add(m),c[M].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,v=E.length;L<v;++L){let M=E[L],R=M.start,N=M.count;for(let G=R,W=R+N;G<W;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let y=new B,x=new B,C=new B,b=new B;function D(L){C.fromBufferAttribute(i,L),b.copy(C);let v=a[L];y.copy(v),y.sub(C.multiplyScalar(C.dot(v))).normalize(),x.crossVectors(b,v);let R=x.dot(c[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,R)}for(let L=0,v=E.length;L<v;++L){let M=E[L],R=M.start,N=M.count;for(let G=R,W=R+N;G<W;G+=3)D(e.getX(G+0)),D(e.getX(G+1)),D(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),A=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,A),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,A),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let A=0,m=c.length;A<m;A++){a.isInterleavedBufferAttribute?f=c[A]*a.data.stride+a.offset:f=c[A]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new ht(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ed=new Fe,Wi=new ns,Jo=new jt,td=new B,Ko=new B,qo=new B,Zo=new B,bl=new B,jo=new B,nd=new B,$o=new B,et=class extends dt{constructor(e=new ft,t=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){jo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(bl.fromBufferAttribute(u,e),o?jo.addScaledVector(bl,h):jo.addScaledVector(bl.sub(t),h))}t.add(jo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(Jo.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Jo,td)===null||Wi.origin.distanceToSquared(td)>(e.far-e.near)**2))&&(ed.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(ed),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,A=d.length;g<A;g++){let m=d[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=E,C=y;x<C;x+=3){let b=a.getX(x),D=a.getX(x+1),L=a.getX(x+2);i=ea(this,p,e,n,l,h,u,b,D,L),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),A=Math.min(a.count,f.start+f.count);for(let m=g,p=A;m<p;m+=3){let E=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);i=ea(this,o,e,n,l,h,u,E,y,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,A=d.length;g<A;g++){let m=d[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=E,C=y;x<C;x+=3){let b=x,D=x+1,L=x+2;i=ea(this,p,e,n,l,h,u,b,D,L),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),A=Math.min(c.count,f.start+f.count);for(let m=g,p=A;m<p;m+=3){let E=m,y=m+1,x=m+2;i=ea(this,o,e,n,l,h,u,E,y,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function xm(s,e,t,n,i,r,o,a){let c;if(e.side===Ot?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Dn,a),c===null)return null;$o.copy(a),$o.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo($o);return l<t.near||l>t.far?null:{distance:l,point:$o.clone(),object:s}}function ea(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Ko),s.getVertexPosition(c,qo),s.getVertexPosition(l,Zo);let h=xm(s,e,t,n,Ko,qo,Zo,nd);if(h){let u=new B;oi.getBarycoord(nd,Ko,qo,Zo,u),i&&(h.uv=oi.getInterpolatedAttribute(i,a,c,l,u,new fe)),r&&(h.uv1=oi.getInterpolatedAttribute(r,a,c,l,u,new fe)),o&&(h.normal=oi.getInterpolatedAttribute(o,a,c,l,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new B,materialIndex:0};oi.getNormal(Ko,qo,Zo,d.normal),h.face=d,h.barycoord=u}return h}var Ks=class s extends ft{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2));function g(A,m,p,E,y,x,C,b,D,L,v){let M=x/D,R=C/L,N=x/2,G=C/2,W=b/2,J=D+1,V=L+1,te=0,k=0,oe=new B;for(let he=0;he<V;he++){let Se=he*R-G;for(let ze=0;ze<J;ze++){let at=ze*M-N;oe[A]=at*E,oe[m]=Se*y,oe[p]=W,l.push(oe.x,oe.y,oe.z),oe[A]=0,oe[m]=0,oe[p]=b>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(ze/D),u.push(1-he/L),te+=1}}for(let he=0;he<L;he++)for(let Se=0;Se<D;Se++){let ze=d+Se+J*he,at=d+Se+J*(he+1),mt=d+(Se+1)+J*(he+1),je=d+(Se+1)+J*he;c.push(ze,at,je),c.push(at,mt,je),k+=6}a.addGroup(f,k,v),f+=k,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function gs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function zt(s){let e={};for(let t=0;t<s.length;t++){let n=gs(s[t]);for(let i in n)e[i]=n[i]}return e}function _m(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function mh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var wf={clone:gs,merge:zt},ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends Xt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=_m(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Yr=class extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new B,id=new fe,sd=new fe,Ct=class extends Yr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ts*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,id,sd),t.subVectors(sd,id)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ls=-90,Fs=1,xa=class extends dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ct(Ls,Fs,e,t);i.layers=this.layers,this.add(i);let r=new Ct(Ls,Fs,e,t);r.layers=this.layers,this.add(r);let o=new Ct(Ls,Fs,e,t);o.layers=this.layers,this.add(o);let a=new Ct(Ls,Fs,e,t);a.layers=this.layers,this.add(a);let c=new Ct(Ls,Fs,e,t);c.layers=this.layers,this.add(c);let l=new Ct(Ls,Fs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xr=class extends Bt{constructor(e=[],t=fs,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_a=class extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Xr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ks(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:mi});r.uniforms.tEquirect.value=t;let o=new et(i,r),a=t.minFilter;return t.minFilter===Un&&(t.minFilter=Yt),new xa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Lt=class extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},vm={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let A of e.hand.values()){let m=t.getJointPose(A,n),p=this._getHandJoint(l,A);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vm)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Jr=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new be(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Kr=class extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},is=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ma,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Wt=new B,Ti=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Tn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Tn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Tn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Tn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ci=class extends Xt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ns,Tr=new B,Os=new B,Qs=new B,ks=new fe,Br=new fe,xf=new Fe,ta=new B,Rr=new B,na=new B,rd=new fe,Tl=new fe,od=new fe,Bi=class extends dt{constructor(e=new ci){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new is(t,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new Ti(n,3,0,!1)),Ns.setAttribute("uv",new Ti(n,2,3,!1))}this.geometry=Ns,this.material=e,this.center=new fe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),xf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Qs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;ia(ta.set(-.5,-.5,0),Qs,o,Os,i,r),ia(Rr.set(.5,-.5,0),Qs,o,Os,i,r),ia(na.set(.5,.5,0),Qs,o,Os,i,r),rd.set(0,0),Tl.set(1,0),od.set(1,1);let a=e.ray.intersectTriangle(ta,Rr,na,!1,Tr);if(a===null&&(ia(Rr.set(-.5,.5,0),Qs,o,Os,i,r),Tl.set(0,1),a=e.ray.intersectTriangle(ta,na,Rr,!1,Tr),a===null))return;let c=e.ray.origin.distanceTo(Tr);c<e.near||c>e.far||t.push({distance:c,point:Tr.clone(),uv:oi.getInterpolation(Tr,ta,Rr,na,rd,Tl,od,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ia(s,e,t,n,i,r){ks.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Br.x=r*ks.x-i*ks.y,Br.y=i*ks.x+r*ks.y):Br.copy(ks),s.copy(e),s.x+=Br.x,s.y+=Br.y,s.applyMatrix4(xf)}var ad=new B,cd=new qe,ld=new qe,Em=new B,hd=new Fe,sa=new B,Bl=new jt,ud=new Fe,Rl=new ns,qr=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ql,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sa),this.boundingBox.expandByPoint(sa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sa),this.boundingSphere.expandByPoint(sa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bl.copy(this.boundingSphere),Bl.applyMatrix4(i),e.ray.intersectsSphere(Bl)!==!1&&(ud.copy(i).invert(),Rl.copy(e.ray).applyMatrix4(ud),!(this.boundingBox!==null&&Rl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new qe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ql?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ef?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;cd.fromBufferAttribute(i.attributes.skinIndex,e),ld.fromBufferAttribute(i.attributes.skinWeight,e),ad.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=ld.getComponent(r);if(o!==0){let a=cd.getComponent(r);hd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Em.copy(ad).applyMatrix4(hd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Zs=class extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ss=class extends Bt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Ft,h=Ft,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dd=new Fe,Sm=new Fe,Zr=class s{constructor(e=[],t=[]){this.uuid=Rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Sm;dd.multiplyMatrices(a,t[r]),dd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ss(t,e,e,Jt,nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Zs),this.bones.push(o),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Ri=class extends ht{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hs=new Fe,fd=new Fe,ra=[],pd=new cn,Cm=new Fe,Dr=new et,Ir=new jt,jr=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Cm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),pd.copy(e.boundingBox).applyMatrix4(Hs),this.boundingBox.union(pd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),Ir.copy(e.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),e.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Hs),fd.multiplyMatrices(n,Hs),Dr.matrixWorld=fd,Dr.raycast(e,ra);for(let o=0,a=ra.length;o<a;o++){let c=ra[o];c.instanceId=r,c.object=this,t.push(c)}ra.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ss(new Float32Array(i*this.count),i,this.count,$a,nn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Dl=new B,bm=new B,Tm=new Oe,kn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Dl.subVectors(n,t).cross(bm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Dl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tm.getNormalMatrix(e),i=this.coplanarPoint(Dl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new jt,Bm=new fe(.5,.5),oa=new B,js=class{constructor(e=new kn,t=new kn,n=new kn,i=new kn,r=new kn,o=new kn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],A=r[9],m=r[10],p=r[11],E=r[12],y=r[13],x=r[14],C=r[15];if(i[0].setComponents(l-o,f-h,p-g,C-E).normalize(),i[1].setComponents(l+o,f+h,p+g,C+E).normalize(),i[2].setComponents(l+a,f+u,p+A,C+y).normalize(),i[3].setComponents(l-a,f-u,p-A,C-y).normalize(),n)i[4].setComponents(c,d,m,x).normalize(),i[5].setComponents(l-c,f-d,p-m,C-x).normalize();else if(i[4].setComponents(l-c,f-d,p-m,C-x).normalize(),t===Bn)i[5].setComponents(l+c,f+d,p+m,C+x).normalize();else if(t===Hr)i[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);let t=Bm.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(oa.x=i.normal.x>0?e.max.x:e.min.x,oa.y=i.normal.y>0?e.max.y:e.min.y,oa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $s=class extends Xt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ya=new B,Ma=new B,md=new Fe,Ur=new ns,aa=new jt,Il=new B,gd=new B,rs=class extends dt{constructor(e=new ft,t=new $s){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ya.fromBufferAttribute(t,i-1),Ma.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ya.distanceTo(Ma);e.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(i),aa.radius+=r,e.ray.intersectsSphere(aa)===!1)return;md.copy(i).invert(),Ur.copy(e.ray).applyMatrix4(md);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let A=f,m=g-1;A<m;A+=l){let p=h.getX(A),E=h.getX(A+1),y=ca(this,e,Ur,c,p,E,A);y&&t.push(y)}if(this.isLineLoop){let A=h.getX(g-1),m=h.getX(f),p=ca(this,e,Ur,c,A,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let A=f,m=g-1;A<m;A+=l){let p=ca(this,e,Ur,c,A,A+1,A);p&&t.push(p)}if(this.isLineLoop){let A=ca(this,e,Ur,c,g-1,f,g-1);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ca(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(ya.fromBufferAttribute(a,i),Ma.fromBufferAttribute(a,r),t.distanceSqToSegment(ya,Ma,Il,gd)>n)return;Il.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Il);if(!(l<e.near||l>e.far))return{distance:l,point:gd.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Ad=new B,wd=new B,$r=class extends rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Ad.fromBufferAttribute(t,i),wd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ad.distanceTo(wd);e.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},eo=class extends rs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},li=class extends Xt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xd=new Fe,Hl=new ns,la=new jt,ha=new B,Di=class extends dt{constructor(e=new ft,t=new li){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(i),la.radius+=r,e.ray.intersectsSphere(la)===!1)return;xd.copy(i).invert(),Hl.copy(e.ray).applyMatrix4(xd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,A=f;g<A;g++){let m=l.getX(g);ha.fromBufferAttribute(u,m),_d(ha,m,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,A=f;g<A;g++)ha.fromBufferAttribute(u,g),_d(ha,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _d(s,e,t,n,i,r,o){let a=Hl.distanceSqToPoint(s);if(a<t){let c=new B;Hl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var os=class extends Bt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},to=class extends Bt{constructor(e,t,n=Pi,i,r,o,a=Ft,c=Ft,l,h=Ws,u=1){if(h!==Ws&&h!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},no=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new fe:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,i=[],r=[],o=[],a=new B,c=new Fe;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ge(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Ge(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},io=class extends _n{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new fe){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},va=class extends io{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gh(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var ua=new B,Ul=new gh,Pl=new gh,Ll=new gh,as=class extends _n{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new B){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(ua.subVectors(i[0],i[1]).add(i[0]),l=ua);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ua.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ua),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),A=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);A<1e-4&&(A=1),g<1e-4&&(g=A),m<1e-4&&(m=A),Ul.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,A,m),Pl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,A,m),Ll.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,A,m)}else this.curveType==="catmullrom"&&(Ul.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Pl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ll.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Ul.calc(c),Pl.calc(c),Ll.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new B().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yd(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Rm(s,e){let t=1-s;return t*t*e}function Dm(s,e){return 2*(1-s)*s*e}function Im(s,e){return s*s*e}function Nr(s,e,t,n){return Rm(s,e)+Dm(s,t)+Im(s,n)}function Um(s,e){let t=1-s;return t*t*t*e}function Pm(s,e){let t=1-s;return 3*t*t*s*e}function Lm(s,e){return 3*(1-s)*s*s*e}function Fm(s,e){return s*s*s*e}function Or(s,e,t,n,i){return Um(s,e)+Pm(s,t)+Lm(s,n)+Fm(s,i)}var Ea=class extends _n{constructor(e=new fe,t=new fe,n=new fe,i=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new fe){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(e,i.x,r.x,o.x,a.x),Or(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sa=class extends _n{constructor(e=new B,t=new B,n=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new B){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(e,i.x,r.x,o.x,a.x),Or(e,i.y,r.y,o.y,a.y),Or(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends _n{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends _n{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends _n{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Nr(e,i.x,r.x,o.x),Nr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends _n{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Nr(e,i.x,r.x,o.x),Nr(e,i.y,r.y,o.y),Nr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(yd(a,c.x,l.x,h.x,u.x),yd(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new fe().fromArray(i))}return this}},Nm=Object.freeze({__proto__:null,ArcCurve:va,CatmullRomCurve3:as,CubicBezierCurve:Ea,CubicBezierCurve3:Sa,EllipseCurve:io,LineCurve:Ca,LineCurve3:ba,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:so,SplineCurve:Ba});var hi=class s extends ft{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],A=[],m=[];for(let p=0;p<h;p++){let E=p*d-o;for(let y=0;y<l;y++){let x=y*u-r;g.push(x,-E,0),A.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){let y=E+l*p,x=E+l*(p+1),C=E+1+l*(p+1),b=E+1+l*p;f.push(y,x,b),f.push(x,C,b)}this.setIndex(f),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(A,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var ro=class s extends ft{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new B,d=new B,f=[],g=[],A=[],m=[];for(let p=0;p<=n;p++){let E=[],y=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let C=0;C<=t;C++){let b=C/t;u.x=-e*Math.cos(i+b*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(i+b*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),A.push(d.x,d.y,d.z),m.push(b+x,1-y),E.push(l++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let y=h[p][E+1],x=h[p][E],C=h[p+1][E],b=h[p+1][E+1];(p!==0||o>0)&&f.push(y,x,b),(p!==n-1||c<Math.PI)&&f.push(x,C,b)}this.setIndex(f),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(A,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var oo=class s extends ft{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new B,u=new B,d=new B;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let A=g/i*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(A),u.y=(e+t*Math.cos(m))*Math.sin(A),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(A),h.y=e*Math.sin(A),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let A=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,E=(i+1)*f+g;o.push(A,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var er=class s extends ft{constructor(e=new so(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,c=new B,l=new fe,h=new B,u=[],d=[],f=[],g=[];A(),this.setIndex(g),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function A(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),E(),p()}function m(y){h=e.getPointAt(y/t,h);let x=o.normals[y],C=o.binormals[y];for(let b=0;b<=i;b++){let D=b/i*Math.PI*2,L=Math.sin(D),v=-Math.cos(D);c.x=v*x.x+L*C.x,c.y=v*x.y+L*C.y,c.z=v*x.z+L*C.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let x=1;x<=i;x++){let C=(i+1)*(y-1)+(x-1),b=(i+1)*y+(x-1),D=(i+1)*y+x,L=(i+1)*(y-1)+x;g.push(C,b,L),g.push(b,D,L)}}function E(){for(let y=0;y<=t;y++)for(let x=0;x<=i;x++)l.x=y/t,l.y=x/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Nm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var yn=class extends Xt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lh,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},en=class extends yn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ra=class extends Xt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Da=class extends Xt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function _f(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function yf(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Gl(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Ah(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function Om(s,e,t,n,i=30){let r=s.clone();r.name=e;let o=[];for(let c=0;c<r.tracks.length;++c){let l=r.tracks[c],h=l.getValueSize(),u=[],d=[];for(let f=0;f<l.times.length;++f){let g=l.times[f]*i;if(!(g<t||g>=n)){u.push(l.times[f]);for(let A=0;A<h;++A)d.push(l.values[f*h+A])}}u.length!==0&&(l.times=qi(u,l.times.constructor),l.values=qi(d,l.values.constructor),o.push(l))}r.tracks=o;let a=1/0;for(let c=0;c<r.tracks.length;++c)a>r.tracks[c].times[0]&&(a=r.tracks[c].times[0]);for(let c=0;c<r.tracks.length;++c)r.tracks[c].shift(-1*a);return r.resetDuration(),r}function Qm(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let o=0;o<i;++o){let a=t.tracks[o],c=a.ValueTypeName;if(c==="bool"||c==="string")continue;let l=s.tracks.find(function(p){return p.name===a.name&&p.ValueTypeName===c});if(l===void 0)continue;let h=0,u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,f=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);let g=a.times.length-1,A;if(r<=a.times[0]){let p=h,E=u-h;A=a.values.slice(p,E)}else if(r>=a.times[g]){let p=g*u+h,E=p+u-h;A=a.values.slice(p,E)}else{let p=a.createInterpolant(),E=h,y=u-h;p.evaluate(r),A=p.resultBuffer.slice(E,y)}c==="quaternion"&&new Tt().fromArray(A).normalize().conjugate().toArray(A);let m=l.times.length;for(let p=0;p<m;++p){let E=p*f+d;if(c==="quaternion")Tt.multiplyQuaternionsFlat(l.values,E,A,0,l.values,E);else{let y=f-d*2;for(let x=0;x<y;++x)l.values[E+x]-=A[x]}}}return s.blendMode=ah,s}var ao=class{static convertArray(e,t){return qi(e,t)}static isTypedArray(e){return _f(e)}static getKeyframeOrder(e){return yf(e)}static sortedArray(e,t,n){return Gl(e,t,n)}static flattenJSON(e,t,n,i){Ah(e,t,n,i)}static subclip(e,t,n,i,r=30){return Om(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return Qm(e,t,n,i)}},ui=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ia=class extends ui{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ji,endingEnd:Ji}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ki:r=e,a=2*t-n;break;case Qr:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ki:o=e,c=2*n-t;break;case Qr:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),A=g*g,m=A*g,p=-d*m+2*d*A-d*g,E=(1+d)*m+(-1.5-2*d)*A+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*A+.5*g,x=f*m-f*A;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+E*o[l+C]+y*o[c+C]+x*o[u+C];return r}},co=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Ua=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},tn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qi(t,this.TimeBufferType),this.values=qi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qi(e.times,Array),values:qi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ia(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $i:t=this.InterpolantFactoryMethodDiscrete;break;case es:t=this.InterpolantFactoryMethodLinear;break;case da:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $i;case this.InterpolantFactoryMethodLinear:return es;case this.InterpolantFactoryMethodSmooth:return da}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&_f(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===da,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let A=t[u+g];if(A!==t[d+g]||A!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};tn.prototype.ValueTypeName="";tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=es;var di=class extends tn{constructor(e,t,n){super(e,t,n)}};di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=$i;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}};lo.prototype.ValueTypeName="color";var Wn=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}};Wn.prototype.ValueTypeName="number";var Pa=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Tt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Yn=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Pa(this.times,this.values,this.getValueSize(),e)}};Yn.prototype.ValueTypeName="quaternion";Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends tn{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=$i;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}};Xn.prototype.ValueTypeName="vector";var cs=class{constructor(e="",t=-1,n=[],i=Dc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Rn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Hm(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(tn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=yf(c);c=Gl(c,1,h),l=Gl(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Wn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,A){if(f.length!==0){let m=[],p=[];Ah(f,m,p,g),m.length!==0&&A.push(new u(d,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let A=0;A<d[g].morphTargets.length;A++)f[d[g].morphTargets[A]]=-1;for(let A in f){let m=[],p=[];for(let E=0;E!==d[g].morphTargets.length;++E){let y=d[g];m.push(y.time),p.push(y.morphTarget===A?1:0)}i.push(new Wn(".morphTargetInfluence["+A+"]",m,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(Xn,f+".position",d,"pos",i),n(Yn,f+".quaternion",d,"rot",i),n(Xn,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function km(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Wn;case"vector":case"vector2":case"vector3":case"vector4":return Xn;case"color":return lo;case"quaternion":return Yn;case"bool":case"boolean":return di;case"string":return fi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Hm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=km(s.type);if(s.times===void 0){let t=[],n=[];Ah(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Gn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},La=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Mf=new La,Jn=class{constructor(e){this.manager=e!==void 0?e:Mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Jn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ri={},zl=class extends Error{constructor(e,t){super(e),this.response=t}},tr=class extends Jn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Gn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ri[e]!==void 0){ri[e].push({onLoad:t,onProgress:n,onError:i});return}ri[e]=[],ri[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ri[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,A=0,m=new ReadableStream({start(p){E();function E(){u.read().then(({done:y,value:x})=>{if(y)p.close();else{A+=x.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:A,total:f});for(let b=0,D=h.length;b<D;b++){let L=h[b];L.onProgress&&L.onProgress(C)}p.enqueue(x),E()}},y=>{p.error(y)})}}});return new Response(m)}else throw new zl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Gn.add(`file:${e}`,l);let h=ri[e];delete ri[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=ri[e];if(h===void 0)throw this.manager.itemError(e),l;delete ri[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Gs=new WeakMap,Fa=class extends Jn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Gn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Gs.get(o);u===void 0&&(u=[],Gs.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Ys("img");function c(){h(),t&&t(this);let u=Gs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Gs.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),Gn.remove(`image:${e}`);let d=Gs.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Gs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Gn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ls=class extends Jn{constructor(e){super(e)}load(e,t,n,i){let r=new Bt,o=new Fa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},hs=class extends dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ho=class extends hs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fl=new Fe,Md=new B,vd=new B,uo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Md.setFromMatrixPosition(e.matrixWorld),t.position.copy(Md),vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vd),t.updateMatrixWorld(),Fl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vl=class extends uo{constructor(){super(new Ct(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ts*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},fo=class extends hs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Vl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ed=new Fe,Pr=new B,Nl=new B,Wl=class extends uo{constructor(){super(new Ct(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new qe(2,1,1,1),new qe(0,1,1,1),new qe(3,1,1,1),new qe(1,1,1,1),new qe(3,0,1,1),new qe(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Pr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Pr),Nl.copy(n.position),Nl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Nl),n.updateMatrixWorld(),i.makeTranslation(-Pr.x,-Pr.y,-Pr.z),Ed.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ed,n.coordinateSystem,n.reversedDepth)}},Ii=class extends hs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},us=class extends Yr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yl=class extends uo{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ui=class extends hs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new Yl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var pi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ol=new WeakMap,po=class extends Jn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Gn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Ol.has(o)===!0)i&&i(Ol.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Gn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Ol.set(c,l),Gn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Gn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Na=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Oa=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Tt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;Tt.multiplyQuaternionsFlat(e,o,e,t,e,n),Tt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},wh="\\[\\]\\.:\\/",Gm=new RegExp("["+wh+"]","g"),xh="[^"+wh+"]",zm="[^"+wh.replace("\\.","")+"]",Vm=/((?:WC+[\/:])*)/.source.replace("WC",xh),Wm=/(WCOD+)?/.source.replace("WCOD",zm),Ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),Xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),Jm=new RegExp("^"+Vm+Wm+Ym+Xm+"$"),Km=["material","materials","bones","map"],Xl=class{constructor(e,t,n){let i=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},st=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gm,"")}static parseTrackName(e){let t=Jm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Km.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=Xl;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qa=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Ji,endingEnd:Ji};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=nf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case ah:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Dc:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===sf;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===tf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Ki,i.endingEnd=Ki):(e?i.endingStart=this.zeroSlopeAtStart?Ki:Ji:i.endingStart=Qr,t?i.endingEnd=this.zeroSlopeAtEnd?Ki:Ji:i.endingEnd=Qr)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},qm=new Float32Array(1),mo=class extends zn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let d=i[u],f=d.name,g=h[f];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}let A=t&&t._propertyBindings[u].binding.parsedPath;g=new Oa(st.create(n,f,A),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new co(new Float32Array(2),new Float32Array(2),1,qm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?cs.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Dc),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new Qa(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?cs.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};function _h(s,e,t,n){let i=Zm(n);switch(t){case sh:return s*e;case $a:return s*e/i.components*i.byteLength;case ec:return s*e/i.components*i.byteLength;case oh:return s*e*2/i.components*i.byteLength;case tc:return s*e*2/i.components*i.byteLength;case rh:return s*e*3/i.components*i.byteLength;case Jt:return s*e*4/i.components*i.byteLength;case nc:return s*e*4/i.components*i.byteLength;case Ao:case wo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xo:case _o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sc:case oc:return Math.max(s,16)*Math.max(e,8)/4;case ic:case rc:return Math.max(s,8)*Math.max(e,8)/2;case ac:case cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case dc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case fc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case pc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case mc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case gc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case wc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case _c:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case vc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ec:case Sc:case Cc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case bc:case Tc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Bc:case Rc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zm(s){switch(s){case Pn:case eh:return{byteLength:1,components:1};case sr:case th:case rr:return{byteLength:2,components:1};case Za:case ja:return{byteLength:2,components:4};case Pi:case qa:case nn:return{byteLength:4,components:1};case nh:case ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Yf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function eg(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],A=u[f];A.start<=g.start+g.count+1?g.count=Math.max(g.count,A.start+A.count-g.start):(++d,u[d]=A)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let A=u[f];s.bufferSubData(l,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ng=`#ifdef USE_ALPHAHASH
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
#endif`,ig=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ag=`#ifdef USE_AOMAP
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
#endif`,cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lg=`#ifdef USE_BATCHING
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
#endif`,hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ug=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pg=`#ifdef USE_IRIDESCENCE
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
#endif`,mg=`#ifdef USE_BUMPMAP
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
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Eg=`#define PI 3.141592653589793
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
} // validated`,Sg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cg=`vec3 transformedNormal = objectNormal;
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
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gg=`#ifdef USE_GRADIENTMAP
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
}`,zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yg=`uniform bool receiveShadow;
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
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jg=`PhysicalMaterial material;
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
#endif`,$g=`struct PhysicalMaterial {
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
}`,eA=`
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
#endif`,tA=`#if defined( RE_IndirectDiffuse )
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
#endif`,nA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,aA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hA=`#if defined( USE_POINTS_UV )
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
#endif`,uA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gA=`#ifdef USE_MORPHTARGETS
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
#endif`,AA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_A=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vA=`#ifdef USE_NORMALMAP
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
#endif`,EA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,SA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,CA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,TA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,BA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,RA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,DA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,UA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,PA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,LA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,FA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kA=`float getShadowMask() {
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
}`,HA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,GA=`#ifdef USE_SKINNING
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
#endif`,zA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VA=`#ifdef USE_SKINNING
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
#endif`,WA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,YA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,XA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,JA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,KA=`#ifdef USE_TRANSMISSION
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
#endif`,qA=`#ifdef USE_TRANSMISSION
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
#endif`,ZA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$A=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n0=`uniform sampler2D t2D;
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`#include <common>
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
}`,c0=`#if DEPTH_PACKING == 3200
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
}`,l0=`#define DISTANCE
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
}`,h0=`#define DISTANCE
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`uniform float scale;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 diffuse;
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
}`,A0=`#define LAMBERT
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
}`,w0=`#define LAMBERT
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
}`,x0=`#define MATCAP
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
}`,_0=`#define MATCAP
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
}`,y0=`#define NORMAL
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
}`,M0=`#define NORMAL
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
}`,v0=`#define PHONG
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
}`,E0=`#define PHONG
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
}`,S0=`#define STANDARD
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
}`,C0=`#define STANDARD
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
}`,b0=`#define TOON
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
}`,T0=`#define TOON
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
}`,B0=`uniform float size;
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
}`,R0=`uniform vec3 diffuse;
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
}`,D0=`#include <common>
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
}`,I0=`uniform vec3 color;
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
}`,U0=`uniform float rotation;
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
}`,P0=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:tg,alphahash_pars_fragment:ng,alphamap_fragment:ig,alphamap_pars_fragment:sg,alphatest_fragment:rg,alphatest_pars_fragment:og,aomap_fragment:ag,aomap_pars_fragment:cg,batching_pars_vertex:lg,batching_vertex:hg,begin_vertex:ug,beginnormal_vertex:dg,bsdfs:fg,iridescence_fragment:pg,bumpmap_pars_fragment:mg,clipping_planes_fragment:gg,clipping_planes_pars_fragment:Ag,clipping_planes_pars_vertex:wg,clipping_planes_vertex:xg,color_fragment:_g,color_pars_fragment:yg,color_pars_vertex:Mg,color_vertex:vg,common:Eg,cube_uv_reflection_fragment:Sg,defaultnormal_vertex:Cg,displacementmap_pars_vertex:bg,displacementmap_vertex:Tg,emissivemap_fragment:Bg,emissivemap_pars_fragment:Rg,colorspace_fragment:Dg,colorspace_pars_fragment:Ig,envmap_fragment:Ug,envmap_common_pars_fragment:Pg,envmap_pars_fragment:Lg,envmap_pars_vertex:Fg,envmap_physical_pars_fragment:Xg,envmap_vertex:Ng,fog_vertex:Og,fog_pars_vertex:Qg,fog_fragment:kg,fog_pars_fragment:Hg,gradientmap_pars_fragment:Gg,lightmap_pars_fragment:zg,lights_lambert_fragment:Vg,lights_lambert_pars_fragment:Wg,lights_pars_begin:Yg,lights_toon_fragment:Jg,lights_toon_pars_fragment:Kg,lights_phong_fragment:qg,lights_phong_pars_fragment:Zg,lights_physical_fragment:jg,lights_physical_pars_fragment:$g,lights_fragment_begin:eA,lights_fragment_maps:tA,lights_fragment_end:nA,logdepthbuf_fragment:iA,logdepthbuf_pars_fragment:sA,logdepthbuf_pars_vertex:rA,logdepthbuf_vertex:oA,map_fragment:aA,map_pars_fragment:cA,map_particle_fragment:lA,map_particle_pars_fragment:hA,metalnessmap_fragment:uA,metalnessmap_pars_fragment:dA,morphinstance_vertex:fA,morphcolor_vertex:pA,morphnormal_vertex:mA,morphtarget_pars_vertex:gA,morphtarget_vertex:AA,normal_fragment_begin:wA,normal_fragment_maps:xA,normal_pars_fragment:_A,normal_pars_vertex:yA,normal_vertex:MA,normalmap_pars_fragment:vA,clearcoat_normal_fragment_begin:EA,clearcoat_normal_fragment_maps:SA,clearcoat_pars_fragment:CA,iridescence_pars_fragment:bA,opaque_fragment:TA,packing:BA,premultiplied_alpha_fragment:RA,project_vertex:DA,dithering_fragment:IA,dithering_pars_fragment:UA,roughnessmap_fragment:PA,roughnessmap_pars_fragment:LA,shadowmap_pars_fragment:FA,shadowmap_pars_vertex:NA,shadowmap_vertex:OA,shadowmask_pars_fragment:kA,skinbase_vertex:HA,skinning_pars_vertex:GA,skinning_vertex:zA,skinnormal_vertex:VA,specularmap_fragment:WA,specularmap_pars_fragment:YA,tonemapping_fragment:XA,tonemapping_pars_fragment:JA,transmission_fragment:KA,transmission_pars_fragment:qA,uv_pars_fragment:ZA,uv_pars_vertex:jA,uv_vertex:$A,worldpos_vertex:e0,background_vert:t0,background_frag:n0,backgroundCube_vert:i0,backgroundCube_frag:s0,cube_vert:r0,cube_frag:o0,depth_vert:a0,depth_frag:c0,distanceRGBA_vert:l0,distanceRGBA_frag:h0,equirect_vert:u0,equirect_frag:d0,linedashed_vert:f0,linedashed_frag:p0,meshbasic_vert:m0,meshbasic_frag:g0,meshlambert_vert:A0,meshlambert_frag:w0,meshmatcap_vert:x0,meshmatcap_frag:_0,meshnormal_vert:y0,meshnormal_frag:M0,meshphong_vert:v0,meshphong_frag:E0,meshphysical_vert:S0,meshphysical_frag:C0,meshtoon_vert:b0,meshtoon_frag:T0,points_vert:B0,points_frag:R0,shadow_vert:D0,shadow_frag:I0,sprite_vert:U0,sprite_frag:P0},se={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},qn={basic:{uniforms:zt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:zt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new be(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:zt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:zt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:zt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new be(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:zt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:zt([se.points,se.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:zt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:zt([se.common,se.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:zt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:zt([se.sprite,se.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:zt([se.common,se.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:zt([se.lights,se.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};qn.physical={uniforms:zt([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Ic={r:0,b:0,g:0},As=new In,L0=new Fe;function F0(s,e,t,n,i,r,o){let a=new be(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function A(y){let x=!1,C=g(y);C===null?p(a,c):C&&C.isColor&&(p(C,1),x=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,x){let C=g(x);C&&(C.isCubeTexture||C.mapping===go)?(h===void 0&&(h=new et(new Ks(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:gs(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,D,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),As.copy(x.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(L0.makeRotationFromEuler(As)),h.material.toneMapped=Xe.getTransfer(C.colorSpace)!==nt,(u!==C||d!==C.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new et(new hi(2,2),new ln({name:"BackgroundMaterial",uniforms:gs(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(C.colorSpace)!==nt,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=C,d=C.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(Ic,mh(s)),n.buffers.color.setClear(Ic.r,Ic.g,Ic.b,x,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:A,addToRenderList:m,dispose:E}}function N0(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(M,R,N,G,W){let J=!1,V=u(G,N,R);r!==V&&(r=V,l(r.object)),J=f(M,G,N,W),J&&g(M,G,N,W),W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,x(M,R,N,G),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,R,N){let G=N.wireframe===!0,W=n[M.id];W===void 0&&(W={},n[M.id]=W);let J=W[R.id];J===void 0&&(J={},W[R.id]=J);let V=J[G];return V===void 0&&(V=d(c()),J[G]=V),V}function d(M){let R=[],N=[],G=[];for(let W=0;W<t;W++)R[W]=0,N[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:G,object:M,attributes:{},index:null}}function f(M,R,N,G){let W=r.attributes,J=R.attributes,V=0,te=N.getAttributes();for(let k in te)if(te[k].location>=0){let he=W[k],Se=J[k];if(Se===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(Se=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(Se=M.instanceColor)),he===void 0||he.attribute!==Se||Se&&he.data!==Se.data)return!0;V++}return r.attributesNum!==V||r.index!==G}function g(M,R,N,G){let W={},J=R.attributes,V=0,te=N.getAttributes();for(let k in te)if(te[k].location>=0){let he=J[k];he===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(he=M.instanceColor));let Se={};Se.attribute=he,he&&he.data&&(Se.data=he.data),W[k]=Se,V++}r.attributes=W,r.attributesNum=V,r.index=G}function A(){let M=r.newAttributes;for(let R=0,N=M.length;R<N;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){let N=r.newAttributes,G=r.enabledAttributes,W=r.attributeDivisors;N[M]=1,G[M]===0&&(s.enableVertexAttribArray(M),G[M]=1),W[M]!==R&&(s.vertexAttribDivisor(M,R),W[M]=R)}function E(){let M=r.newAttributes,R=r.enabledAttributes;for(let N=0,G=R.length;N<G;N++)R[N]!==M[N]&&(s.disableVertexAttribArray(N),R[N]=0)}function y(M,R,N,G,W,J,V){V===!0?s.vertexAttribIPointer(M,R,N,W,J):s.vertexAttribPointer(M,R,N,G,W,J)}function x(M,R,N,G){A();let W=G.attributes,J=N.getAttributes(),V=R.defaultAttributeValues;for(let te in J){let k=J[te];if(k.location>=0){let oe=W[te];if(oe===void 0&&(te==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),te==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor)),oe!==void 0){let he=oe.normalized,Se=oe.itemSize,ze=e.get(oe);if(ze===void 0)continue;let at=ze.buffer,mt=ze.type,je=ze.bytesPerElement,Y=mt===s.INT||mt===s.UNSIGNED_INT||oe.gpuType===qa;if(oe.isInterleavedBufferAttribute){let q=oe.data,pe=q.stride,Pe=oe.offset;if(q.isInstancedInterleavedBuffer){for(let Ee=0;Ee<k.locationSize;Ee++)p(k.location+Ee,q.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Ee=0;Ee<k.locationSize;Ee++)m(k.location+Ee);s.bindBuffer(s.ARRAY_BUFFER,at);for(let Ee=0;Ee<k.locationSize;Ee++)y(k.location+Ee,Se/k.locationSize,mt,he,pe*je,(Pe+Se/k.locationSize*Ee)*je,Y)}else{if(oe.isInstancedBufferAttribute){for(let q=0;q<k.locationSize;q++)p(k.location+q,oe.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let q=0;q<k.locationSize;q++)m(k.location+q);s.bindBuffer(s.ARRAY_BUFFER,at);for(let q=0;q<k.locationSize;q++)y(k.location+q,Se/k.locationSize,mt,he,Se*je,Se/k.locationSize*q*je,Y)}}else if(V!==void 0){let he=V[te];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(k.location,he);break;case 3:s.vertexAttrib3fv(k.location,he);break;case 4:s.vertexAttrib4fv(k.location,he);break;default:s.vertexAttrib1fv(k.location,he)}}}}E()}function C(){L();for(let M in n){let R=n[M];for(let N in R){let G=R[N];for(let W in G)h(G[W].object),delete G[W];delete R[N]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let N in R){let G=R[N];for(let W in G)h(G[W].object),delete G[W];delete R[N]}delete n[M.id]}function D(M){for(let R in n){let N=n[R];if(N[M.id]===void 0)continue;let G=N[M.id];for(let W in G)h(G[W].object),delete G[W];delete N[M.id]}}function L(){v(),o=!0,r!==i&&(r=i,l(r.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:v,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:D,initAttributes:A,enableAttribute:m,disableUnusedAttributes:E}}function O0(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let A=0;A<u;A++)g+=h[A]*d[A];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Q0(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(D){return!(D!==Jt&&n.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let L=D===rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Pn&&n.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==nn&&!L)}function c(D){if(D==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:A,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:C,maxSamples:b}}function k0(s){let e=this,t=null,n=0,i=!1,r=!1,o=new kn,a=new Oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,A=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let E=r?0:n,y=E*4,x=p.clippingState||null;c.value=x,x=h(g,d,y,f);for(let C=0;C!==y;++C)x[C]=t[C];p.clippingState=x,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let A=u!==null?u.length:0,m=null;if(A!==0){if(m=c.value,g!==!0||m===null){let p=f+A*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==A;++y,x+=4)o.copy(u[y]).applyMatrix4(E,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,m}}function H0(s){let e=new WeakMap;function t(o,a){return a===nr?o.mapping=fs:a===Ja&&(o.mapping=ps),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===nr||a===Ja)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new _a(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var hr=4,vf=[.125,.215,.35,.446,.526,.582],_s=20,yh=new us,Ef=new be,Mh=null,vh=0,Eh=0,Sh=!1,xs=(1+Math.sqrt(5))/2,lr=1/xs,Sf=[new B(-xs,lr,0),new B(xs,lr,0),new B(-lr,0,xs),new B(lr,0,xs),new B(0,xs,-lr),new B(0,xs,lr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],G0=new B,Lc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=G0}=r;Mh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),Eh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Mh,vh,Eh),this._renderer.xr.enabled=Sh,e.scissorTest=!1,Uc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),Eh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:rr,format:Jt,colorSpace:Nt,depthBuffer:!1},i=Cf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z0(r)),this._blurMaterial=V0(r,e,t)}return i}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,yh)}_sceneToCubeUV(e,t,n,i,r){let c=new Ct(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Ef),u.toneMapping=gi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let A=new $t({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),m=new et(new Ks,A),p=!1,E=e.background;E?E.isColor&&(A.color.copy(E),e.background=null,p=!0):(A.color.copy(Ef),p=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let C=this._cubeSize;Uc(i,x*C,y>2?C:0,C,C),u.setRenderTarget(i),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===fs||e.mapping===ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Uc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,yh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Sf[(i-r-1)%Sf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new et(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*_s-1),A=r/g,m=isFinite(r)?1+Math.floor(h*A):_s;m>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_s}`);let p=[],E=0;for(let D=0;D<_s;++D){let L=D/A,v=Math.exp(-L*L/2);p.push(v),D===0?E+=v:D<m&&(E+=2*v)}for(let D=0;D<p.length;D++)p[D]=p[D]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let x=this._sizeLods[i],C=3*x*(i>y-hr?i-y+hr:0),b=4*(this._cubeSize-x);Uc(t,C,b,3*x,2*x),c.setRenderTarget(t),c.render(u,yh)}};function z0(s){let e=[],t=[],n=[],i=s,r=s-hr+1+vf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-hr?c=vf[o-s+hr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,A=3,m=2,p=1,E=new Float32Array(A*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let b=0;b<f;b++){let D=b%3*2/3-1,L=b>2?0:-1,v=[D,L,0,D+2/3,L,0,D+2/3,L+1,0,D,L,0,D+2/3,L+1,0,D,L+1,0];E.set(v,A*g*b),y.set(d,m*g*b);let M=[b,b,b,b,b,b];x.set(M,p*g*b)}let C=new ft;C.setAttribute("position",new ht(E,A)),C.setAttribute("uv",new ht(y,m)),C.setAttribute("faceIndex",new ht(x,p)),e.push(C),i>hr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cf(s,e,t){let n=new Vn(s,e,t);return n.texture.mapping=go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Uc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function V0(s,e,t){let n=new Float32Array(_s),i=new B(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function bf(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Tf(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Lh(){return`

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
	`}function W0(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===nr||c===Ja,h=c===fs||c===ps;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Lc(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Lc(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Y0(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Xs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function X0(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,A=0;if(f!==null){let E=f.array;A=f.version;for(let y=0,x=E.length;y<x;y+=3){let C=E[y+0],b=E[y+1],D=E[y+2];d.push(C,b,b,D,D,C)}}else if(g!==void 0){let E=g.array;A=g.version;for(let y=0,x=E.length/3-1;y<x;y+=3){let C=y+0,b=y+1,D=y+2;d.push(C,b,b,D,D,C)}}else return;let m=new(ph(d)?Wr:Vr)(d,1);m.version=A;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function J0(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,A){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],A[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,A,0,g);let p=0;for(let E=0;E<g;E++)p+=f[E]*A[E];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function K0(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function q0(s,e,t){let n=new WeakMap,i=new qe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let v=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,A=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),A===!0&&(y=3);let x=a.attributes.position.count*y,C=1;x>e.maxTextureSize&&(C=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let b=new Float32Array(x*C*4*u),D=new Gr(b,x,C,u);D.type=nn,D.needsUpdate=!0;let L=y*4;for(let M=0;M<u;M++){let R=m[M],N=p[M],G=E[M],W=x*C*4*M;for(let J=0;J<R.count;J++){let V=J*L;f===!0&&(i.fromBufferAttribute(R,J),b[W+V+0]=i.x,b[W+V+1]=i.y,b[W+V+2]=i.z,b[W+V+3]=0),g===!0&&(i.fromBufferAttribute(N,J),b[W+V+4]=i.x,b[W+V+5]=i.y,b[W+V+6]=i.z,b[W+V+7]=0),A===!0&&(i.fromBufferAttribute(G,J),b[W+V+8]=i.x,b[W+V+9]=i.y,b[W+V+10]=i.z,b[W+V+11]=G.itemSize===4?i.w:1)}}d={count:u,texture:D,size:new fe(x,C)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let A=0;A<l.length;A++)f+=l[A];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Z0(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Xf=new Bt,Bf=new to(1,1),Jf=new Gr,Kf=new wa,qf=new Xr,Rf=[],Df=[],If=new Float32Array(16),Uf=new Float32Array(9),Pf=new Float32Array(4);function dr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Rf[i];if(r===void 0&&(r=new Float32Array(i),Rf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Rt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Dt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Nc(s,e){let t=Df[e];t===void 0&&(t=new Int32Array(e),Df[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function j0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function $0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2fv(this.addr,e),Dt(t,e)}}function ew(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;s.uniform3fv(this.addr,e),Dt(t,e)}}function tw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4fv(this.addr,e),Dt(t,e)}}function nw(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Rt(t,n))return;Pf.set(n),s.uniformMatrix2fv(this.addr,!1,Pf),Dt(t,n)}}function iw(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Rt(t,n))return;Uf.set(n),s.uniformMatrix3fv(this.addr,!1,Uf),Dt(t,n)}}function sw(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Rt(t,n))return;If.set(n),s.uniformMatrix4fv(this.addr,!1,If),Dt(t,n)}}function rw(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function ow(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2iv(this.addr,e),Dt(t,e)}}function aw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3iv(this.addr,e),Dt(t,e)}}function cw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4iv(this.addr,e),Dt(t,e)}}function lw(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function hw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2uiv(this.addr,e),Dt(t,e)}}function uw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3uiv(this.addr,e),Dt(t,e)}}function dw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4uiv(this.addr,e),Dt(t,e)}}function fw(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Bf.compareFunction=hh,r=Bf):r=Xf,t.setTexture2D(e||r,i)}function pw(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Kf,i)}function mw(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||qf,i)}function gw(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Jf,i)}function Aw(s){switch(s){case 5126:return j0;case 35664:return $0;case 35665:return ew;case 35666:return tw;case 35674:return nw;case 35675:return iw;case 35676:return sw;case 5124:case 35670:return rw;case 35667:case 35671:return ow;case 35668:case 35672:return aw;case 35669:case 35673:return cw;case 5125:return lw;case 36294:return hw;case 36295:return uw;case 36296:return dw;case 35678:case 36198:case 36298:case 36306:case 35682:return fw;case 35679:case 36299:case 36307:return pw;case 35680:case 36300:case 36308:case 36293:return mw;case 36289:case 36303:case 36311:case 36292:return gw}}function ww(s,e){s.uniform1fv(this.addr,e)}function xw(s,e){let t=dr(e,this.size,2);s.uniform2fv(this.addr,t)}function _w(s,e){let t=dr(e,this.size,3);s.uniform3fv(this.addr,t)}function yw(s,e){let t=dr(e,this.size,4);s.uniform4fv(this.addr,t)}function Mw(s,e){let t=dr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function vw(s,e){let t=dr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Ew(s,e){let t=dr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Sw(s,e){s.uniform1iv(this.addr,e)}function Cw(s,e){s.uniform2iv(this.addr,e)}function bw(s,e){s.uniform3iv(this.addr,e)}function Tw(s,e){s.uniform4iv(this.addr,e)}function Bw(s,e){s.uniform1uiv(this.addr,e)}function Rw(s,e){s.uniform2uiv(this.addr,e)}function Dw(s,e){s.uniform3uiv(this.addr,e)}function Iw(s,e){s.uniform4uiv(this.addr,e)}function Uw(s,e,t){let n=this.cache,i=e.length,r=Nc(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Xf,r[o])}function Pw(s,e,t){let n=this.cache,i=e.length,r=Nc(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Kf,r[o])}function Lw(s,e,t){let n=this.cache,i=e.length,r=Nc(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||qf,r[o])}function Fw(s,e,t){let n=this.cache,i=e.length,r=Nc(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Jf,r[o])}function Nw(s){switch(s){case 5126:return ww;case 35664:return xw;case 35665:return _w;case 35666:return yw;case 35674:return Mw;case 35675:return vw;case 35676:return Ew;case 5124:case 35670:return Sw;case 35667:case 35671:return Cw;case 35668:case 35672:return bw;case 35669:case 35673:return Tw;case 5125:return Bw;case 36294:return Rw;case 36295:return Dw;case 36296:return Iw;case 35678:case 36198:case 36298:case 36306:case 35682:return Uw;case 35679:case 36299:case 36307:return Pw;case 35680:case 36300:case 36308:case 36293:return Lw;case 36289:case 36303:case 36311:case 36292:return Fw}}var bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Aw(t.type)}},Th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nw(t.type)}},Bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function Lf(s,e){s.seq.push(e),s.map[e.id]=e}function Ow(s,e,t){let n=s.name,i=n.length;for(Ch.lastIndex=0;;){let r=Ch.exec(n),o=Ch.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Lf(t,l===void 0?new bh(a,s,e):new Th(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Bh(a),Lf(t,u)),t=u}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Ow(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Ff(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Qw=37297,kw=0;function Hw(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Nf=new Oe;function Gw(s){Xe._getMatrix(Nf,Xe.workingColorSpace,s);let e=`mat3( ${Nf.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(s)){case kr:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Of(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Hw(s.getShaderSource(e),a)}else return r}function zw(s,e){let t=Gw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Vw(s,e){let t;switch(e){case Xd:t="Linear";break;case Jd:t="Reinhard";break;case Kd:t="Cineon";break;case qd:t="ACESFilmic";break;case jd:t="AgX";break;case $d:t="Neutral";break;case Zd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pc=new B;function Ww(){Xe.getLuminanceCoefficients(Pc);let s=Pc.x.toFixed(4),e=Pc.y.toFixed(4),t=Pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function Xw(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Jw(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Mo(s){return s!==""}function Qf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(s){return s.replace(Kw,Zw)}var qw=new Map;function Zw(s,e){let t=He[e];if(t===void 0){let n=qw.get(e);if(n!==void 0)t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Rh(t)}var jw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(s){return s.replace(jw,$w)}function $w(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Gf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function ex(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ka?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function tx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case fs:case ps:e="ENVMAP_TYPE_CUBE";break;case go:e="ENVMAP_TYPE_CUBE_UV";break}return e}function nx(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ps:e="ENVMAP_MODE_REFRACTION";break}return e}function ix(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case jl:e="ENVMAP_BLENDING_MULTIPLY";break;case Wd:e="ENVMAP_BLENDING_MIX";break;case Yd:e="ENVMAP_BLENDING_ADD";break}return e}function sx(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function rx(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ex(t),l=tx(t),h=nx(t),u=ix(t),d=sx(t),f=Yw(t),g=Xw(r),A=i.createProgram(),m,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mo).join(`
`),p.length>0&&(p+=`
`)):(m=[Gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),p=[Gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?He.tonemapping_pars_fragment:"",t.toneMapping!==gi?Vw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,zw("linearToOutputTexel",t.outputColorSpace),Ww(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mo).join(`
`)),o=Rh(o),o=Qf(o,t),o=kf(o,t),a=Rh(a),a=Qf(a,t),a=kf(a,t),o=Hf(o),a=Hf(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=E+m+o,x=E+p+a,C=Ff(i,i.VERTEX_SHADER,y),b=Ff(i,i.FRAGMENT_SHADER,x);i.attachShader(A,C),i.attachShader(A,b),t.index0AttributeName!==void 0?i.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(A,0,"position"),i.linkProgram(A);function D(R){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(A)||"",G=i.getShaderInfoLog(C)||"",W=i.getShaderInfoLog(b)||"",J=N.trim(),V=G.trim(),te=W.trim(),k=!0,oe=!0;if(i.getProgramParameter(A,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,A,C,b);else{let he=Of(i,C,"vertex"),Se=Of(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(A,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+J+`
`+he+`
`+Se)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(V===""||te==="")&&(oe=!1);oe&&(R.diagnostics={runnable:k,programLog:J,vertexShader:{log:V,prefix:m},fragmentShader:{log:te,prefix:p}})}i.deleteShader(C),i.deleteShader(b),L=new ur(i,A),v=Jw(i,A)}let L;this.getUniforms=function(){return L===void 0&&D(this),L};let v;this.getAttributes=function(){return v===void 0&&D(this),v};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(A,Qw)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kw++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=C,this.fragmentShader=b,this}var ox=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ih(e),t.set(e,n)),n}},Ih=class{constructor(e){this.id=ox++,this.code=e,this.usedTimes=0}};function ax(s,e,t,n,i,r,o){let a=new zr,c=new Dh,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,M,R,N,G){let W=N.fog,J=G.geometry,V=v.isMeshStandardMaterial?N.environment:null,te=(v.isMeshStandardMaterial?t:e).get(v.envMap||V),k=te&&te.mapping===go?te.image.height:null,oe=g[v.type];v.precision!==null&&(f=i.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let he=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Se=he!==void 0?he.length:0,ze=0;J.morphAttributes.position!==void 0&&(ze=1),J.morphAttributes.normal!==void 0&&(ze=2),J.morphAttributes.color!==void 0&&(ze=3);let at,mt,je,Y;if(oe){let $e=qn[oe];at=$e.vertexShader,mt=$e.fragmentShader}else at=v.vertexShader,mt=v.fragmentShader,c.update(v),je=c.getVertexShaderID(v),Y=c.getFragmentShaderID(v);let q=s.getRenderTarget(),pe=s.state.buffers.depth.getReversed(),Pe=G.isInstancedMesh===!0,Ee=G.isBatchedMesh===!0,Je=!!v.map,kt=!!v.matcap,T=!!te,gt=!!v.aoMap,Ne=!!v.lightMap,De=!!v.bumpMap,we=!!v.normalMap,At=!!v.displacementMap,xe=!!v.emissiveMap,ke=!!v.metalnessMap,It=!!v.roughnessMap,Et=v.anisotropy>0,S=v.clearcoat>0,w=v.dispersion>0,F=v.iridescence>0,z=v.sheen>0,K=v.transmission>0,H=Et&&!!v.anisotropyMap,ve=S&&!!v.clearcoatMap,ne=S&&!!v.clearcoatNormalMap,_e=S&&!!v.clearcoatRoughnessMap,ye=F&&!!v.iridescenceMap,$=F&&!!v.iridescenceThicknessMap,le=z&&!!v.sheenColorMap,Re=z&&!!v.sheenRoughnessMap,Me=!!v.specularMap,ae=!!v.specularColorMap,Qe=!!v.specularIntensityMap,I=K&&!!v.transmissionMap,ee=K&&!!v.thicknessMap,ie=!!v.gradientMap,de=!!v.alphaMap,Z=v.alphaTest>0,X=!!v.alphaHash,ge=!!v.extensions,Le=gi;v.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Le=s.toneMapping);let ct={shaderID:oe,shaderType:v.type,shaderName:v.name,vertexShader:at,fragmentShader:mt,defines:v.defines,customVertexShaderID:je,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Ee,batchingColor:Ee&&G._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&G.instanceColor!==null,instancingMorph:Pe&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?s.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Nt,alphaToCoverage:!!v.alphaToCoverage,map:Je,matcap:kt,envMap:T,envMapMode:T&&te.mapping,envMapCubeUVHeight:k,aoMap:gt,lightMap:Ne,bumpMap:De,normalMap:we,displacementMap:d&&At,emissiveMap:xe,normalMapObjectSpace:we&&v.normalMapType===af,normalMapTangentSpace:we&&v.normalMapType===lh,metalnessMap:ke,roughnessMap:It,anisotropy:Et,anisotropyMap:H,clearcoat:S,clearcoatMap:ve,clearcoatNormalMap:ne,clearcoatRoughnessMap:_e,dispersion:w,iridescence:F,iridescenceMap:ye,iridescenceThicknessMap:$,sheen:z,sheenColorMap:le,sheenRoughnessMap:Re,specularMap:Me,specularColorMap:ae,specularIntensityMap:Qe,transmission:K,transmissionMap:I,thicknessMap:ee,gradientMap:ie,opaque:v.transparent===!1&&v.blending===Zi&&v.alphaToCoverage===!1,alphaMap:de,alphaTest:Z,alphaHash:X,combine:v.combine,mapUv:Je&&A(v.map.channel),aoMapUv:gt&&A(v.aoMap.channel),lightMapUv:Ne&&A(v.lightMap.channel),bumpMapUv:De&&A(v.bumpMap.channel),normalMapUv:we&&A(v.normalMap.channel),displacementMapUv:At&&A(v.displacementMap.channel),emissiveMapUv:xe&&A(v.emissiveMap.channel),metalnessMapUv:ke&&A(v.metalnessMap.channel),roughnessMapUv:It&&A(v.roughnessMap.channel),anisotropyMapUv:H&&A(v.anisotropyMap.channel),clearcoatMapUv:ve&&A(v.clearcoatMap.channel),clearcoatNormalMapUv:ne&&A(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&A(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&A(v.iridescenceMap.channel),iridescenceThicknessMapUv:$&&A(v.iridescenceThicknessMap.channel),sheenColorMapUv:le&&A(v.sheenColorMap.channel),sheenRoughnessMapUv:Re&&A(v.sheenRoughnessMap.channel),specularMapUv:Me&&A(v.specularMap.channel),specularColorMapUv:ae&&A(v.specularColorMap.channel),specularIntensityMapUv:Qe&&A(v.specularIntensityMap.channel),transmissionMapUv:I&&A(v.transmissionMap.channel),thicknessMapUv:ee&&A(v.thicknessMap.channel),alphaMapUv:de&&A(v.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(we||Et),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!J.attributes.uv&&(Je||de),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:G.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:ze,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Le,decodeVideoTexture:Je&&v.map.isVideoTexture===!0&&Xe.getTransfer(v.map.colorSpace)===nt,decodeVideoTextureEmissive:xe&&v.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(v.emissiveMap.colorSpace)===nt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Qt,flipSided:v.side===Ot,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ge&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&v.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function p(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)M.push(R),M.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(E(M,v),y(M,v),M.push(s.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function E(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function y(v,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),v.push(a.mask)}function x(v){let M=g[v.type],R;if(M){let N=qn[M];R=wf.clone(N.uniforms)}else R=v.uniforms;return R}function C(v,M){let R;for(let N=0,G=h.length;N<G;N++){let W=h[N];if(W.cacheKey===M){R=W,++R.usedTimes;break}}return R===void 0&&(R=new rx(s,M,v,r),h.push(R)),R}function b(v){if(--v.usedTimes===0){let M=h.indexOf(v);h[M]=h[h.length-1],h.pop(),v.destroy()}}function D(v){c.remove(v)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:b,releaseShaderCache:D,programs:h,dispose:L}}function cx(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function lx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function zf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,g,A,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:A,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=A,p.group=m),e++,p}function a(u,d,f,g,A,m){let p=o(u,d,f,g,A,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,g,A,m){let p=o(u,d,f,g,A,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||lx),n.length>1&&n.sort(d||zf),i.length>1&&i.sort(d||zf)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function hx(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Vf,s.set(n,[o])):i>=r.length?(o=new Vf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function ux(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new be};break;case"SpotLight":t={position:new B,direction:new B,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new B,halfWidth:new B,halfHeight:new B};break}return s[e.id]=t,t}}}function dx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var fx=0;function px(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function mx(s){let e=new ux,t=dx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let i=new B,r=new Fe,o=new Fe;function a(l){let h=0,u=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,g=0,A=0,m=0,p=0,E=0,y=0,x=0,C=0,b=0,D=0;l.sort(px);for(let v=0,M=l.length;v<M;v++){let R=l[v],N=R.color,G=R.intensity,W=R.distance,J=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*G,u+=N.g*G,d+=N.b*G;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],G);D++}else if(R.isDirectionalLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let te=R.shadow,k=t.get(R);k.shadowIntensity=te.intensity,k.shadowBias=te.bias,k.shadowNormalBias=te.normalBias,k.shadowRadius=te.radius,k.shadowMapSize=te.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=R.shadow.matrix,E++}n.directional[f]=V,f++}else if(R.isSpotLight){let V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(N).multiplyScalar(G),V.distance=W,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[A]=V;let te=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,te.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[A]=te.matrix,R.castShadow){let k=t.get(R);k.shadowIntensity=te.intensity,k.shadowBias=te.bias,k.shadowNormalBias=te.normalBias,k.shadowRadius=te.radius,k.shadowMapSize=te.mapSize,n.spotShadow[A]=k,n.spotShadowMap[A]=J,x++}A++}else if(R.isRectAreaLight){let V=e.get(R);V.color.copy(N).multiplyScalar(G),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=V,m++}else if(R.isPointLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let te=R.shadow,k=t.get(R);k.shadowIntensity=te.intensity,k.shadowBias=te.bias,k.shadowNormalBias=te.normalBias,k.shadowRadius=te.radius,k.shadowMapSize=te.mapSize,k.shadowCameraNear=te.camera.near,k.shadowCameraFar=te.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=V,g++}else if(R.isHemisphereLight){let V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(G),V.groundColor.copy(R.groundColor).multiplyScalar(G),n.hemi[p]=V,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==A||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==E||L.numPointShadows!==y||L.numSpotShadows!==x||L.numSpotMaps!==C||L.numLightProbes!==D)&&(n.directional.length=f,n.spot.length=A,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+C-b,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=D,L.directionalLength=f,L.pointLength=g,L.spotLength=A,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=E,L.numPointShadows=y,L.numSpotShadows=x,L.numSpotMaps=C,L.numLightProbes=D,n.version=fx++)}function c(l,h){let u=0,d=0,f=0,g=0,A=0,m=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let y=l[p];if(y.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(y.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let x=n.hemi[A];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),A++}}}return{setup:a,setupView:c,state:n}}function Wf(s){let e=new mx(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function gx(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Wf(s),e.set(i,[a])):r>=o.length?(a=new Wf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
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
}`;function xx(s,e,t){let n=new js,i=new fe,r=new fe,o=new qe,a=new Ra({depthPacking:of}),c=new Da,l={},h=t.maxTextureSize,u={[Dn]:Ot,[Ot]:Dn,[Qt]:Qt},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:Ax,fragmentShader:wx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ft;g.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new et(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kl;let p=this.type;this.render=function(b,D,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let v=s.getRenderTarget(),M=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),N=s.state;N.setBlending(mi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=p!==Kn&&this.type===Kn,W=p===Kn&&this.type!==Kn;for(let J=0,V=b.length;J<V;J++){let te=b[J],k=te.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let oe=k.getFrameExtents();if(i.multiply(oe),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/oe.x),i.x=r.x*oe.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/oe.y),i.y=r.y*oe.y,k.mapSize.y=r.y)),k.map===null||G===!0||W===!0){let Se=this.type!==Kn?{minFilter:Ft,magFilter:Ft}:{};k.map!==null&&k.map.dispose(),k.map=new Vn(i.x,i.y,Se),k.map.texture.name=te.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();let he=k.getViewportCount();for(let Se=0;Se<he;Se++){let ze=k.getViewport(Se);o.set(r.x*ze.x,r.y*ze.y,r.x*ze.z,r.y*ze.w),N.viewport(o),k.updateMatrices(te,Se),n=k.getFrustum(),x(D,L,k.camera,te,this.type)}k.isPointLightShadow!==!0&&this.type===Kn&&E(k,L),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(v,M,R)};function E(b,D){let L=e.update(A);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Vn(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(D,null,L,d,A,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(D,null,L,f,A,null)}function y(b,D,L,v){let M=null,R=L.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)M=R;else if(M=L.isPointLight===!0?c:a,s.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let N=M.uuid,G=D.uuid,W=l[N];W===void 0&&(W={},l[N]=W);let J=W[G];J===void 0&&(J=M.clone(),W[G]=J,D.addEventListener("dispose",C)),M=J}if(M.visible=D.visible,M.wireframe=D.wireframe,v===Kn?M.side=D.shadowSide!==null?D.shadowSide:D.side:M.side=D.shadowSide!==null?D.shadowSide:u[D.side],M.alphaMap=D.alphaMap,M.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,M.map=D.map,M.clipShadows=D.clipShadows,M.clippingPlanes=D.clippingPlanes,M.clipIntersection=D.clipIntersection,M.displacementMap=D.displacementMap,M.displacementScale=D.displacementScale,M.displacementBias=D.displacementBias,M.wireframeLinewidth=D.wireframeLinewidth,M.linewidth=D.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=s.properties.get(M);N.light=L}return M}function x(b,D,L,v,M){if(b.visible===!1)return;if(b.layers.test(D.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Kn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld);let G=e.update(b),W=b.material;if(Array.isArray(W)){let J=G.groups;for(let V=0,te=J.length;V<te;V++){let k=J[V],oe=W[k.materialIndex];if(oe&&oe.visible){let he=y(b,oe,v,M);b.onBeforeShadow(s,b,D,L,G,he,k),s.renderBufferDirect(L,null,G,he,b,k),b.onAfterShadow(s,b,D,L,G,he,k)}}}else if(W.visible){let J=y(b,W,v,M);b.onBeforeShadow(s,b,D,L,G,J,null),s.renderBufferDirect(L,null,G,J,b,null),b.onAfterShadow(s,b,D,L,G,J,null)}}let N=b.children;for(let G=0,W=N.length;G<W;G++)x(N[G],D,L,v,M)}function C(b){b.target.removeEventListener("dispose",C);for(let L in l){let v=l[L],M=b.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}var _x={[Ha]:Ga,[za]:Ya,[Va]:Xa,[ji]:Wa,[Ga]:Ha,[Ya]:za,[Xa]:Va,[Wa]:ji};function yx(s,e){function t(){let I=!1,ee=new qe,ie=null,de=new qe(0,0,0,0);return{setMask:function(Z){ie!==Z&&!I&&(s.colorMask(Z,Z,Z,Z),ie=Z)},setLocked:function(Z){I=Z},setClear:function(Z,X,ge,Le,ct){ct===!0&&(Z*=Le,X*=Le,ge*=Le),ee.set(Z,X,ge,Le),de.equals(ee)===!1&&(s.clearColor(Z,X,ge,Le),de.copy(ee))},reset:function(){I=!1,ie=null,de.set(-1,0,0,0)}}}function n(){let I=!1,ee=!1,ie=null,de=null,Z=null;return{setReversed:function(X){if(ee!==X){let ge=e.get("EXT_clip_control");X?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),ee=X;let Le=Z;Z=null,this.setClear(Le)}},getReversed:function(){return ee},setTest:function(X){X?q(s.DEPTH_TEST):pe(s.DEPTH_TEST)},setMask:function(X){ie!==X&&!I&&(s.depthMask(X),ie=X)},setFunc:function(X){if(ee&&(X=_x[X]),de!==X){switch(X){case Ha:s.depthFunc(s.NEVER);break;case Ga:s.depthFunc(s.ALWAYS);break;case za:s.depthFunc(s.LESS);break;case ji:s.depthFunc(s.LEQUAL);break;case Va:s.depthFunc(s.EQUAL);break;case Wa:s.depthFunc(s.GEQUAL);break;case Ya:s.depthFunc(s.GREATER);break;case Xa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}de=X}},setLocked:function(X){I=X},setClear:function(X){Z!==X&&(ee&&(X=1-X),s.clearDepth(X),Z=X)},reset:function(){I=!1,ie=null,de=null,Z=null,ee=!1}}}function i(){let I=!1,ee=null,ie=null,de=null,Z=null,X=null,ge=null,Le=null,ct=null;return{setTest:function($e){I||($e?q(s.STENCIL_TEST):pe(s.STENCIL_TEST))},setMask:function($e){ee!==$e&&!I&&(s.stencilMask($e),ee=$e)},setFunc:function($e,$n,Qn){(ie!==$e||de!==$n||Z!==Qn)&&(s.stencilFunc($e,$n,Qn),ie=$e,de=$n,Z=Qn)},setOp:function($e,$n,Qn){(X!==$e||ge!==$n||Le!==Qn)&&(s.stencilOp($e,$n,Qn),X=$e,ge=$n,Le=Qn)},setLocked:function($e){I=$e},setClear:function($e){ct!==$e&&(s.clearStencil($e),ct=$e)},reset:function(){I=!1,ee=null,ie=null,de=null,Z=null,X=null,ge=null,Le=null,ct=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,A=!1,m=null,p=null,E=null,y=null,x=null,C=null,b=null,D=new be(0,0,0),L=0,v=!1,M=null,R=null,N=null,G=null,W=null,J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,te=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(k)[1]),V=te>=1):k.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),V=te>=2);let oe=null,he={},Se=s.getParameter(s.SCISSOR_BOX),ze=s.getParameter(s.VIEWPORT),at=new qe().fromArray(Se),mt=new qe().fromArray(ze);function je(I,ee,ie,de){let Z=new Uint8Array(4),X=s.createTexture();s.bindTexture(I,X),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ge=0;ge<ie;ge++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(ee,0,s.RGBA,1,1,de,0,s.RGBA,s.UNSIGNED_BYTE,Z):s.texImage2D(ee+ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Z);return X}let Y={};Y[s.TEXTURE_2D]=je(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=je(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=je(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=je(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(s.DEPTH_TEST),o.setFunc(ji),De(!1),we(Jl),q(s.CULL_FACE),gt(mi);function q(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function pe(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Pe(I,ee){return u[I]!==ee?(s.bindFramebuffer(I,ee),u[I]=ee,I===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ee),I===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ee),!0):!1}function Ee(I,ee){let ie=f,de=!1;if(I){ie=d.get(ee),ie===void 0&&(ie=[],d.set(ee,ie));let Z=I.textures;if(ie.length!==Z.length||ie[0]!==s.COLOR_ATTACHMENT0){for(let X=0,ge=Z.length;X<ge;X++)ie[X]=s.COLOR_ATTACHMENT0+X;ie.length=Z.length,de=!0}}else ie[0]!==s.BACK&&(ie[0]=s.BACK,de=!0);de&&s.drawBuffers(ie)}function Je(I){return g!==I?(s.useProgram(I),g=I,!0):!1}let kt={[bi]:s.FUNC_ADD,[Td]:s.FUNC_SUBTRACT,[Bd]:s.FUNC_REVERSE_SUBTRACT};kt[Rd]=s.MIN,kt[Dd]=s.MAX;let T={[Id]:s.ZERO,[Ud]:s.ONE,[Pd]:s.SRC_COLOR,[fa]:s.SRC_ALPHA,[kd]:s.SRC_ALPHA_SATURATE,[Od]:s.DST_COLOR,[Fd]:s.DST_ALPHA,[Ld]:s.ONE_MINUS_SRC_COLOR,[pa]:s.ONE_MINUS_SRC_ALPHA,[Qd]:s.ONE_MINUS_DST_COLOR,[Nd]:s.ONE_MINUS_DST_ALPHA,[Hd]:s.CONSTANT_COLOR,[Gd]:s.ONE_MINUS_CONSTANT_COLOR,[zd]:s.CONSTANT_ALPHA,[Vd]:s.ONE_MINUS_CONSTANT_ALPHA};function gt(I,ee,ie,de,Z,X,ge,Le,ct,$e){if(I===mi){A===!0&&(pe(s.BLEND),A=!1);return}if(A===!1&&(q(s.BLEND),A=!0),I!==bd){if(I!==m||$e!==v){if((p!==bi||x!==bi)&&(s.blendEquation(s.FUNC_ADD),p=bi,x=bi),$e)switch(I){case Zi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ds:s.blendFunc(s.ONE,s.ONE);break;case ql:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Zi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ds:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ql:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}E=null,y=null,C=null,b=null,D.set(0,0,0),L=0,m=I,v=$e}return}Z=Z||ee,X=X||ie,ge=ge||de,(ee!==p||Z!==x)&&(s.blendEquationSeparate(kt[ee],kt[Z]),p=ee,x=Z),(ie!==E||de!==y||X!==C||ge!==b)&&(s.blendFuncSeparate(T[ie],T[de],T[X],T[ge]),E=ie,y=de,C=X,b=ge),(Le.equals(D)===!1||ct!==L)&&(s.blendColor(Le.r,Le.g,Le.b,ct),D.copy(Le),L=ct),m=I,v=!1}function Ne(I,ee){I.side===Qt?pe(s.CULL_FACE):q(s.CULL_FACE);let ie=I.side===Ot;ee&&(ie=!ie),De(ie),I.blending===Zi&&I.transparent===!1?gt(mi):gt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let de=I.stencilWrite;a.setTest(de),de&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),xe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?q(s.SAMPLE_ALPHA_TO_COVERAGE):pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function De(I){M!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),M=I)}function we(I){I!==Sd?(q(s.CULL_FACE),I!==R&&(I===Jl?s.cullFace(s.BACK):I===Cd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):pe(s.CULL_FACE),R=I}function At(I){I!==N&&(V&&s.lineWidth(I),N=I)}function xe(I,ee,ie){I?(q(s.POLYGON_OFFSET_FILL),(G!==ee||W!==ie)&&(s.polygonOffset(ee,ie),G=ee,W=ie)):pe(s.POLYGON_OFFSET_FILL)}function ke(I){I?q(s.SCISSOR_TEST):pe(s.SCISSOR_TEST)}function It(I){I===void 0&&(I=s.TEXTURE0+J-1),oe!==I&&(s.activeTexture(I),oe=I)}function Et(I,ee,ie){ie===void 0&&(oe===null?ie=s.TEXTURE0+J-1:ie=oe);let de=he[ie];de===void 0&&(de={type:void 0,texture:void 0},he[ie]=de),(de.type!==I||de.texture!==ee)&&(oe!==ie&&(s.activeTexture(ie),oe=ie),s.bindTexture(I,ee||Y[I]),de.type=I,de.texture=ee)}function S(){let I=he[oe];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function F(){try{s.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function z(){try{s.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{s.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function H(){try{s.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ve(){try{s.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{s.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function _e(){try{s.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ye(){try{s.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{s.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function le(I){at.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),at.copy(I))}function Re(I){mt.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),mt.copy(I))}function Me(I,ee){let ie=l.get(ee);ie===void 0&&(ie=new WeakMap,l.set(ee,ie));let de=ie.get(I);de===void 0&&(de=s.getUniformBlockIndex(ee,I.name),ie.set(I,de))}function ae(I,ee){let de=l.get(ee).get(I);c.get(ee)!==de&&(s.uniformBlockBinding(ee,de,I.__bindingPointIndex),c.set(ee,de))}function Qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},oe=null,he={},u={},d=new WeakMap,f=[],g=null,A=!1,m=null,p=null,E=null,y=null,x=null,C=null,b=null,D=new be(0,0,0),L=0,v=!1,M=null,R=null,N=null,G=null,W=null,at.set(0,0,s.canvas.width,s.canvas.height),mt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:pe,bindFramebuffer:Pe,drawBuffers:Ee,useProgram:Je,setBlending:gt,setMaterial:Ne,setFlipSided:De,setCullFace:we,setLineWidth:At,setPolygonOffset:xe,setScissorTest:ke,activeTexture:It,bindTexture:Et,unbindTexture:S,compressedTexImage2D:w,compressedTexImage3D:F,texImage2D:ye,texImage3D:$,updateUBOMapping:Me,uniformBlockBinding:ae,texStorage2D:ne,texStorage3D:_e,texSubImage2D:z,texSubImage3D:K,compressedTexSubImage2D:H,compressedTexSubImage3D:ve,scissor:le,viewport:Re,reset:Qe}}function Mx(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new fe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,w){return f?new OffscreenCanvas(S,w):Ys("canvas")}function A(S,w,F){let z=1,K=Et(S);if((K.width>F||K.height>F)&&(z=F/Math.max(K.width,K.height)),z<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let H=Math.floor(z*K.width),ve=Math.floor(z*K.height);u===void 0&&(u=g(H,ve));let ne=w?g(H,ve):u;return ne.width=H,ne.height=ve,ne.getContext("2d").drawImage(S,0,0,H,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+H+"x"+ve+")."),ne}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),S;return S}function m(S){return S.generateMipmaps}function p(S){s.generateMipmap(S)}function E(S){return S.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?s.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(S,w,F,z,K=!1){if(S!==null){if(s[S]!==void 0)return s[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let H=w;if(w===s.RED&&(F===s.FLOAT&&(H=s.R32F),F===s.HALF_FLOAT&&(H=s.R16F),F===s.UNSIGNED_BYTE&&(H=s.R8)),w===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(H=s.R8UI),F===s.UNSIGNED_SHORT&&(H=s.R16UI),F===s.UNSIGNED_INT&&(H=s.R32UI),F===s.BYTE&&(H=s.R8I),F===s.SHORT&&(H=s.R16I),F===s.INT&&(H=s.R32I)),w===s.RG&&(F===s.FLOAT&&(H=s.RG32F),F===s.HALF_FLOAT&&(H=s.RG16F),F===s.UNSIGNED_BYTE&&(H=s.RG8)),w===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(H=s.RG8UI),F===s.UNSIGNED_SHORT&&(H=s.RG16UI),F===s.UNSIGNED_INT&&(H=s.RG32UI),F===s.BYTE&&(H=s.RG8I),F===s.SHORT&&(H=s.RG16I),F===s.INT&&(H=s.RG32I)),w===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(H=s.RGB8UI),F===s.UNSIGNED_SHORT&&(H=s.RGB16UI),F===s.UNSIGNED_INT&&(H=s.RGB32UI),F===s.BYTE&&(H=s.RGB8I),F===s.SHORT&&(H=s.RGB16I),F===s.INT&&(H=s.RGB32I)),w===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(H=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(H=s.RGBA16UI),F===s.UNSIGNED_INT&&(H=s.RGBA32UI),F===s.BYTE&&(H=s.RGBA8I),F===s.SHORT&&(H=s.RGBA16I),F===s.INT&&(H=s.RGBA32I)),w===s.RGB&&(F===s.UNSIGNED_INT_5_9_9_9_REV&&(H=s.RGB9_E5),F===s.UNSIGNED_INT_10F_11F_11F_REV&&(H=s.R11F_G11F_B10F)),w===s.RGBA){let ve=K?kr:Xe.getTransfer(z);F===s.FLOAT&&(H=s.RGBA32F),F===s.HALF_FLOAT&&(H=s.RGBA16F),F===s.UNSIGNED_BYTE&&(H=ve===nt?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(H=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(H=s.RGB5_A1)}return(H===s.R16F||H===s.R32F||H===s.RG16F||H===s.RG32F||H===s.RGBA16F||H===s.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function x(S,w){let F;return S?w===null||w===Pi||w===or?F=s.DEPTH24_STENCIL8:w===nn?F=s.DEPTH32F_STENCIL8:w===sr&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Pi||w===or?F=s.DEPTH_COMPONENT24:w===nn?F=s.DEPTH_COMPONENT32F:w===sr&&(F=s.DEPTH_COMPONENT16),F}function C(S,w){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==Ft&&S.minFilter!==Yt?Math.log2(Math.max(w.width,w.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?w.mipmaps.length:1}function b(S){let w=S.target;w.removeEventListener("dispose",b),L(w),w.isVideoTexture&&h.delete(w)}function D(S){let w=S.target;w.removeEventListener("dispose",D),M(w)}function L(S){let w=n.get(S);if(w.__webglInit===void 0)return;let F=S.source,z=d.get(F);if(z){let K=z[w.__cacheKey];K.usedTimes--,K.usedTimes===0&&v(S),Object.keys(z).length===0&&d.delete(F)}n.remove(S)}function v(S){let w=n.get(S);s.deleteTexture(w.__webglTexture);let F=S.source,z=d.get(F);delete z[w.__cacheKey],o.memory.textures--}function M(S){let w=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(w.__webglFramebuffer[z]))for(let K=0;K<w.__webglFramebuffer[z].length;K++)s.deleteFramebuffer(w.__webglFramebuffer[z][K]);else s.deleteFramebuffer(w.__webglFramebuffer[z]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[z])}else{if(Array.isArray(w.__webglFramebuffer))for(let z=0;z<w.__webglFramebuffer.length;z++)s.deleteFramebuffer(w.__webglFramebuffer[z]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let z=0;z<w.__webglColorRenderbuffer.length;z++)w.__webglColorRenderbuffer[z]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[z]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let F=S.textures;for(let z=0,K=F.length;z<K;z++){let H=n.get(F[z]);H.__webglTexture&&(s.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(F[z])}n.remove(S)}let R=0;function N(){R=0}function G(){let S=R;return S>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+i.maxTextures),R+=1,S}function W(S){let w=[];return w.push(S.wrapS),w.push(S.wrapT),w.push(S.wrapR||0),w.push(S.magFilter),w.push(S.minFilter),w.push(S.anisotropy),w.push(S.internalFormat),w.push(S.format),w.push(S.type),w.push(S.generateMipmaps),w.push(S.premultiplyAlpha),w.push(S.flipY),w.push(S.unpackAlignment),w.push(S.colorSpace),w.join()}function J(S,w){let F=n.get(S);if(S.isVideoTexture&&ke(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&F.__version!==S.version){let z=S.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(F,S,w);return}}else S.isExternalTexture&&(F.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+w)}function V(S,w){let F=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&F.__version!==S.version){Y(F,S,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+w)}function te(S,w){let F=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&F.__version!==S.version){Y(F,S,w);return}t.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+w)}function k(S,w){let F=n.get(S);if(S.version>0&&F.__version!==S.version){q(F,S,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+w)}let oe={[xn]:s.REPEAT,[Hn]:s.CLAMP_TO_EDGE,[Vs]:s.MIRRORED_REPEAT},he={[Ft]:s.NEAREST,[Ka]:s.NEAREST_MIPMAP_NEAREST,[ms]:s.NEAREST_MIPMAP_LINEAR,[Yt]:s.LINEAR,[ir]:s.LINEAR_MIPMAP_NEAREST,[Un]:s.LINEAR_MIPMAP_LINEAR},Se={[cf]:s.NEVER,[pf]:s.ALWAYS,[lf]:s.LESS,[hh]:s.LEQUAL,[hf]:s.EQUAL,[ff]:s.GEQUAL,[uf]:s.GREATER,[df]:s.NOTEQUAL};function ze(S,w){if(w.type===nn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Yt||w.magFilter===ir||w.magFilter===ms||w.magFilter===Un||w.minFilter===Yt||w.minFilter===ir||w.minFilter===ms||w.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(S,s.TEXTURE_WRAP_S,oe[w.wrapS]),s.texParameteri(S,s.TEXTURE_WRAP_T,oe[w.wrapT]),(S===s.TEXTURE_3D||S===s.TEXTURE_2D_ARRAY)&&s.texParameteri(S,s.TEXTURE_WRAP_R,oe[w.wrapR]),s.texParameteri(S,s.TEXTURE_MAG_FILTER,he[w.magFilter]),s.texParameteri(S,s.TEXTURE_MIN_FILTER,he[w.minFilter]),w.compareFunction&&(s.texParameteri(S,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(S,s.TEXTURE_COMPARE_FUNC,Se[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ft||w.minFilter!==ms&&w.minFilter!==Un||w.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");s.texParameterf(S,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function at(S,w){let F=!1;S.__webglInit===void 0&&(S.__webglInit=!0,w.addEventListener("dispose",b));let z=w.source,K=d.get(z);K===void 0&&(K={},d.set(z,K));let H=W(w);if(H!==S.__cacheKey){K[H]===void 0&&(K[H]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,F=!0),K[H].usedTimes++;let ve=K[S.__cacheKey];ve!==void 0&&(K[S.__cacheKey].usedTimes--,ve.usedTimes===0&&v(w)),S.__cacheKey=H,S.__webglTexture=K[H].texture}return F}function mt(S,w,F){return Math.floor(Math.floor(S/F)/w)}function je(S,w,F,z){let H=S.updateRanges;if(H.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,F,z,w.data);else{H.sort(($,le)=>$.start-le.start);let ve=0;for(let $=1;$<H.length;$++){let le=H[ve],Re=H[$],Me=le.start+le.count,ae=mt(Re.start,w.width,4),Qe=mt(le.start,w.width,4);Re.start<=Me+1&&ae===Qe&&mt(Re.start+Re.count-1,w.width,4)===ae?le.count=Math.max(le.count,Re.start+Re.count-le.start):(++ve,H[ve]=Re)}H.length=ve+1;let ne=s.getParameter(s.UNPACK_ROW_LENGTH),_e=s.getParameter(s.UNPACK_SKIP_PIXELS),ye=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let $=0,le=H.length;$<le;$++){let Re=H[$],Me=Math.floor(Re.start/4),ae=Math.ceil(Re.count/4),Qe=Me%w.width,I=Math.floor(Me/w.width),ee=ae,ie=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Qe),s.pixelStorei(s.UNPACK_SKIP_ROWS,I),t.texSubImage2D(s.TEXTURE_2D,0,Qe,I,ee,ie,F,z,w.data)}S.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ne),s.pixelStorei(s.UNPACK_SKIP_PIXELS,_e),s.pixelStorei(s.UNPACK_SKIP_ROWS,ye)}}function Y(S,w,F){let z=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(z=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(z=s.TEXTURE_3D);let K=at(S,w),H=w.source;t.bindTexture(z,S.__webglTexture,s.TEXTURE0+F);let ve=n.get(H);if(H.version!==ve.__version||K===!0){t.activeTexture(s.TEXTURE0+F);let ne=Xe.getPrimaries(Xe.workingColorSpace),_e=w.colorSpace===Ai?null:Xe.getPrimaries(w.colorSpace),ye=w.colorSpace===Ai||ne===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let $=A(w.image,!1,i.maxTextureSize);$=It(w,$);let le=r.convert(w.format,w.colorSpace),Re=r.convert(w.type),Me=y(w.internalFormat,le,Re,w.colorSpace,w.isVideoTexture);ze(z,w);let ae,Qe=w.mipmaps,I=w.isVideoTexture!==!0,ee=ve.__version===void 0||K===!0,ie=H.dataReady,de=C(w,$);if(w.isDepthTexture)Me=x(w.format===ar,w.type),ee&&(I?t.texStorage2D(s.TEXTURE_2D,1,Me,$.width,$.height):t.texImage2D(s.TEXTURE_2D,0,Me,$.width,$.height,0,le,Re,null));else if(w.isDataTexture)if(Qe.length>0){I&&ee&&t.texStorage2D(s.TEXTURE_2D,de,Me,Qe[0].width,Qe[0].height);for(let Z=0,X=Qe.length;Z<X;Z++)ae=Qe[Z],I?ie&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,ae.width,ae.height,le,Re,ae.data):t.texImage2D(s.TEXTURE_2D,Z,Me,ae.width,ae.height,0,le,Re,ae.data);w.generateMipmaps=!1}else I?(ee&&t.texStorage2D(s.TEXTURE_2D,de,Me,$.width,$.height),ie&&je(w,$,le,Re)):t.texImage2D(s.TEXTURE_2D,0,Me,$.width,$.height,0,le,Re,$.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){I&&ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,de,Me,Qe[0].width,Qe[0].height,$.depth);for(let Z=0,X=Qe.length;Z<X;Z++)if(ae=Qe[Z],w.format!==Jt)if(le!==null)if(I){if(ie)if(w.layerUpdates.size>0){let ge=_h(ae.width,ae.height,w.format,w.type);for(let Le of w.layerUpdates){let ct=ae.data.subarray(Le*ge/ae.data.BYTES_PER_ELEMENT,(Le+1)*ge/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,Le,ae.width,ae.height,1,le,ct)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,ae.width,ae.height,$.depth,le,ae.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,Me,ae.width,ae.height,$.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ie&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,ae.width,ae.height,$.depth,le,Re,ae.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Z,Me,ae.width,ae.height,$.depth,0,le,Re,ae.data)}else{I&&ee&&t.texStorage2D(s.TEXTURE_2D,de,Me,Qe[0].width,Qe[0].height);for(let Z=0,X=Qe.length;Z<X;Z++)ae=Qe[Z],w.format!==Jt?le!==null?I?ie&&t.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,ae.width,ae.height,le,ae.data):t.compressedTexImage2D(s.TEXTURE_2D,Z,Me,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ie&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,ae.width,ae.height,le,Re,ae.data):t.texImage2D(s.TEXTURE_2D,Z,Me,ae.width,ae.height,0,le,Re,ae.data)}else if(w.isDataArrayTexture)if(I){if(ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,de,Me,$.width,$.height,$.depth),ie)if(w.layerUpdates.size>0){let Z=_h($.width,$.height,w.format,w.type);for(let X of w.layerUpdates){let ge=$.data.subarray(X*Z/$.data.BYTES_PER_ELEMENT,(X+1)*Z/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,X,$.width,$.height,1,le,Re,ge)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,le,Re,$.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Me,$.width,$.height,$.depth,0,le,Re,$.data);else if(w.isData3DTexture)I?(ee&&t.texStorage3D(s.TEXTURE_3D,de,Me,$.width,$.height,$.depth),ie&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,le,Re,$.data)):t.texImage3D(s.TEXTURE_3D,0,Me,$.width,$.height,$.depth,0,le,Re,$.data);else if(w.isFramebufferTexture){if(ee)if(I)t.texStorage2D(s.TEXTURE_2D,de,Me,$.width,$.height);else{let Z=$.width,X=$.height;for(let ge=0;ge<de;ge++)t.texImage2D(s.TEXTURE_2D,ge,Me,Z,X,0,le,Re,null),Z>>=1,X>>=1}}else if(Qe.length>0){if(I&&ee){let Z=Et(Qe[0]);t.texStorage2D(s.TEXTURE_2D,de,Me,Z.width,Z.height)}for(let Z=0,X=Qe.length;Z<X;Z++)ae=Qe[Z],I?ie&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,le,Re,ae):t.texImage2D(s.TEXTURE_2D,Z,Me,le,Re,ae);w.generateMipmaps=!1}else if(I){if(ee){let Z=Et($);t.texStorage2D(s.TEXTURE_2D,de,Me,Z.width,Z.height)}ie&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le,Re,$)}else t.texImage2D(s.TEXTURE_2D,0,Me,le,Re,$);m(w)&&p(z),ve.__version=H.version,w.onUpdate&&w.onUpdate(w)}S.__version=w.version}function q(S,w,F){if(w.image.length!==6)return;let z=at(S,w),K=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,S.__webglTexture,s.TEXTURE0+F);let H=n.get(K);if(K.version!==H.__version||z===!0){t.activeTexture(s.TEXTURE0+F);let ve=Xe.getPrimaries(Xe.workingColorSpace),ne=w.colorSpace===Ai?null:Xe.getPrimaries(w.colorSpace),_e=w.colorSpace===Ai||ve===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let ye=w.isCompressedTexture||w.image[0].isCompressedTexture,$=w.image[0]&&w.image[0].isDataTexture,le=[];for(let X=0;X<6;X++)!ye&&!$?le[X]=A(w.image[X],!0,i.maxCubemapSize):le[X]=$?w.image[X].image:w.image[X],le[X]=It(w,le[X]);let Re=le[0],Me=r.convert(w.format,w.colorSpace),ae=r.convert(w.type),Qe=y(w.internalFormat,Me,ae,w.colorSpace),I=w.isVideoTexture!==!0,ee=H.__version===void 0||z===!0,ie=K.dataReady,de=C(w,Re);ze(s.TEXTURE_CUBE_MAP,w);let Z;if(ye){I&&ee&&t.texStorage2D(s.TEXTURE_CUBE_MAP,de,Qe,Re.width,Re.height);for(let X=0;X<6;X++){Z=le[X].mipmaps;for(let ge=0;ge<Z.length;ge++){let Le=Z[ge];w.format!==Jt?Me!==null?I?ie&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ge,0,0,Le.width,Le.height,Me,Le.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ge,Qe,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ge,0,0,Le.width,Le.height,Me,ae,Le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ge,Qe,Le.width,Le.height,0,Me,ae,Le.data)}}}else{if(Z=w.mipmaps,I&&ee){Z.length>0&&de++;let X=Et(le[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,de,Qe,X.width,X.height)}for(let X=0;X<6;X++)if($){I?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,le[X].width,le[X].height,Me,ae,le[X].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Qe,le[X].width,le[X].height,0,Me,ae,le[X].data);for(let ge=0;ge<Z.length;ge++){let ct=Z[ge].image[X].image;I?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ge+1,0,0,ct.width,ct.height,Me,ae,ct.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ge+1,Qe,ct.width,ct.height,0,Me,ae,ct.data)}}else{I?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Me,ae,le[X]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Qe,Me,ae,le[X]);for(let ge=0;ge<Z.length;ge++){let Le=Z[ge];I?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ge+1,0,0,Me,ae,Le.image[X]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ge+1,Qe,Me,ae,Le.image[X])}}}m(w)&&p(s.TEXTURE_CUBE_MAP),H.__version=K.version,w.onUpdate&&w.onUpdate(w)}S.__version=w.version}function pe(S,w,F,z,K,H){let ve=r.convert(F.format,F.colorSpace),ne=r.convert(F.type),_e=y(F.internalFormat,ve,ne,F.colorSpace),ye=n.get(w),$=n.get(F);if($.__renderTarget=w,!ye.__hasExternalTextures){let le=Math.max(1,w.width>>H),Re=Math.max(1,w.height>>H);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?t.texImage3D(K,H,_e,le,Re,w.depth,0,ve,ne,null):t.texImage2D(K,H,_e,le,Re,0,ve,ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,S),xe(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,z,K,$.__webglTexture,0,At(w)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,z,K,$.__webglTexture,H),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Pe(S,w,F){if(s.bindRenderbuffer(s.RENDERBUFFER,S),w.depthBuffer){let z=w.depthTexture,K=z&&z.isDepthTexture?z.type:null,H=x(w.stencilBuffer,K),ve=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=At(w);xe(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,H,w.width,w.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,H,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,H,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,S)}else{let z=w.textures;for(let K=0;K<z.length;K++){let H=z[K],ve=r.convert(H.format,H.colorSpace),ne=r.convert(H.type),_e=y(H.internalFormat,ve,ne,H.colorSpace),ye=At(w);F&&xe(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,_e,w.width,w.height):xe(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,_e,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,_e,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ee(S,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,S),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=n.get(w.depthTexture);z.__renderTarget=w,(!z.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),J(w.depthTexture,0);let K=z.__webglTexture,H=At(w);if(w.depthTexture.format===Ws)xe(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,H):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(w.depthTexture.format===ar)xe(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,H):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Je(S){let w=n.get(S),F=S.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==S.depthTexture){let z=S.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),z){let K=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,z.removeEventListener("dispose",K)};z.addEventListener("dispose",K),w.__depthDisposeCallback=K}w.__boundDepthTexture=z}if(S.depthTexture&&!w.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let z=S.texture.mipmaps;z&&z.length>0?Ee(w.__webglFramebuffer[0],S):Ee(w.__webglFramebuffer,S)}else if(F){w.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[z]),w.__webglDepthbuffer[z]===void 0)w.__webglDepthbuffer[z]=s.createRenderbuffer(),Pe(w.__webglDepthbuffer[z],S,!1);else{let K=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,H=w.__webglDepthbuffer[z];s.bindRenderbuffer(s.RENDERBUFFER,H),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,H)}}else{let z=S.texture.mipmaps;if(z&&z.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Pe(w.__webglDepthbuffer,S,!1);else{let K=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,H=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,H),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,H)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function kt(S,w,F){let z=n.get(S);w!==void 0&&pe(z.__webglFramebuffer,S,S.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Je(S)}function T(S){let w=S.texture,F=n.get(S),z=n.get(w);S.addEventListener("dispose",D);let K=S.textures,H=S.isWebGLCubeRenderTarget===!0,ve=K.length>1;if(ve||(z.__webglTexture===void 0&&(z.__webglTexture=s.createTexture()),z.__version=w.version,o.memory.textures++),H){F.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(w.mipmaps&&w.mipmaps.length>0){F.__webglFramebuffer[ne]=[];for(let _e=0;_e<w.mipmaps.length;_e++)F.__webglFramebuffer[ne][_e]=s.createFramebuffer()}else F.__webglFramebuffer[ne]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){F.__webglFramebuffer=[];for(let ne=0;ne<w.mipmaps.length;ne++)F.__webglFramebuffer[ne]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(ve)for(let ne=0,_e=K.length;ne<_e;ne++){let ye=n.get(K[ne]);ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture(),o.memory.textures++)}if(S.samples>0&&xe(S)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ne=0;ne<K.length;ne++){let _e=K[ne];F.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ne]);let ye=r.convert(_e.format,_e.colorSpace),$=r.convert(_e.type),le=y(_e.internalFormat,ye,$,_e.colorSpace,S.isXRRenderTarget===!0),Re=At(S);s.renderbufferStorageMultisample(s.RENDERBUFFER,Re,le,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,F.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),S.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),Pe(F.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(H){t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture),ze(s.TEXTURE_CUBE_MAP,w);for(let ne=0;ne<6;ne++)if(w.mipmaps&&w.mipmaps.length>0)for(let _e=0;_e<w.mipmaps.length;_e++)pe(F.__webglFramebuffer[ne][_e],S,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e);else pe(F.__webglFramebuffer[ne],S,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);m(w)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let ne=0,_e=K.length;ne<_e;ne++){let ye=K[ne],$=n.get(ye),le=s.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(le=S.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(le,$.__webglTexture),ze(le,ye),pe(F.__webglFramebuffer,S,ye,s.COLOR_ATTACHMENT0+ne,le,0),m(ye)&&p(le)}t.unbindTexture()}else{let ne=s.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ne=S.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,z.__webglTexture),ze(ne,w),w.mipmaps&&w.mipmaps.length>0)for(let _e=0;_e<w.mipmaps.length;_e++)pe(F.__webglFramebuffer[_e],S,w,s.COLOR_ATTACHMENT0,ne,_e);else pe(F.__webglFramebuffer,S,w,s.COLOR_ATTACHMENT0,ne,0);m(w)&&p(ne),t.unbindTexture()}S.depthBuffer&&Je(S)}function gt(S){let w=S.textures;for(let F=0,z=w.length;F<z;F++){let K=w[F];if(m(K)){let H=E(S),ve=n.get(K).__webglTexture;t.bindTexture(H,ve),p(H),t.unbindTexture()}}}let Ne=[],De=[];function we(S){if(S.samples>0){if(xe(S)===!1){let w=S.textures,F=S.width,z=S.height,K=s.COLOR_BUFFER_BIT,H=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(S),ne=w.length>1;if(ne)for(let ye=0;ye<w.length;ye++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let _e=S.texture.mipmaps;_e&&_e.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ye=0;ye<w.length;ye++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[ye]);let $=n.get(w[ye]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,$,0)}s.blitFramebuffer(0,0,F,z,0,0,F,z,K,s.NEAREST),c===!0&&(Ne.length=0,De.length=0,Ne.push(s.COLOR_ATTACHMENT0+ye),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Ne.push(H),De.push(H),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,De)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let ye=0;ye<w.length;ye++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,ve.__webglColorRenderbuffer[ye]);let $=n.get(w[ye]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,$,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let w=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function At(S){return Math.min(i.maxSamples,S.samples)}function xe(S){let w=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ke(S){let w=o.render.frame;h.get(S)!==w&&(h.set(S,w),S.update())}function It(S,w){let F=S.colorSpace,z=S.format,K=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||F!==Nt&&F!==Ai&&(Xe.getTransfer(F)===nt?(z!==Jt||K!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),w}function Et(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=N,this.setTexture2D=J,this.setTexture2DArray=V,this.setTexture3D=te,this.setTextureCube=k,this.rebindTextures=kt,this.setupRenderTarget=T,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=xe}function vx(s,e){function t(n,i=Ai){let r,o=Xe.getTransfer(i);if(n===Pn)return s.UNSIGNED_BYTE;if(n===Za)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return s.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===eh)return s.BYTE;if(n===th)return s.SHORT;if(n===sr)return s.UNSIGNED_SHORT;if(n===qa)return s.INT;if(n===Pi)return s.UNSIGNED_INT;if(n===nn)return s.FLOAT;if(n===rr)return s.HALF_FLOAT;if(n===sh)return s.ALPHA;if(n===rh)return s.RGB;if(n===Jt)return s.RGBA;if(n===Ws)return s.DEPTH_COMPONENT;if(n===ar)return s.DEPTH_STENCIL;if(n===$a)return s.RED;if(n===ec)return s.RED_INTEGER;if(n===oh)return s.RG;if(n===tc)return s.RG_INTEGER;if(n===nc)return s.RGBA_INTEGER;if(n===Ao||n===wo||n===xo||n===_o)if(o===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===cc||n===lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===cc)return o===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lc)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===Ac||n===wc||n===xc||n===_c||n===yc||n===Mc||n===vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ac)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vc)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Sc||n===Cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return o===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bc||n===Tc||n===Bc||n===Rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sx=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new no(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ln({vertexShader:Ex,fragmentShader:Sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends zn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,A=typeof XRWebGLBinding<"u",m=new Uh,p={},E=t.getContextAttributes(),y=null,x=null,C=[],b=[],D=new fe,L=null,v=new Ct;v.viewport=new qe;let M=new Ct;M.viewport=new qe;let R=[v,M],N=new Na,G=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let q=C[Y];return q===void 0&&(q=new qs,C[Y]=q),q.getTargetRaySpace()},this.getControllerGrip=function(Y){let q=C[Y];return q===void 0&&(q=new qs,C[Y]=q),q.getGripSpace()},this.getHand=function(Y){let q=C[Y];return q===void 0&&(q=new qs,C[Y]=q),q.getHandSpace()};function J(Y){let q=b.indexOf(Y.inputSource);if(q===-1)return;let pe=C[q];pe!==void 0&&(pe.update(Y.inputSource,Y.frame,l||o),pe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){i.removeEventListener("select",J),i.removeEventListener("selectstart",J),i.removeEventListener("selectend",J),i.removeEventListener("squeeze",J),i.removeEventListener("squeezestart",J),i.removeEventListener("squeezeend",J),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",te);for(let Y=0;Y<C.length;Y++){let q=b[Y];q!==null&&(b[Y]=null,C[Y].disconnect(q))}G=null,W=null,m.reset();for(let Y in p)delete p[Y];e.setRenderTarget(y),f=null,d=null,u=null,i=null,x=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&A&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",J),i.addEventListener("selectstart",J),i.addEventListener("selectend",J),i.addEventListener("squeeze",J),i.addEventListener("squeezestart",J),i.addEventListener("squeezeend",J),i.addEventListener("end",V),i.addEventListener("inputsourceschange",te),E.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(D),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Pe=null,Ee=null;E.depth&&(Ee=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=E.stencil?ar:Ws,Pe=E.stencil?or:Pi);let Je={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Je),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Vn(d.textureWidth,d.textureHeight,{format:Jt,type:Pn,depthTexture:new to(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pe={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,pe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Vn(f.framebufferWidth,f.framebufferHeight,{format:Jt,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),je.setContext(i),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(Y){for(let q=0;q<Y.removed.length;q++){let pe=Y.removed[q],Pe=b.indexOf(pe);Pe>=0&&(b[Pe]=null,C[Pe].disconnect(pe))}for(let q=0;q<Y.added.length;q++){let pe=Y.added[q],Pe=b.indexOf(pe);if(Pe===-1){for(let Je=0;Je<C.length;Je++)if(Je>=b.length){b.push(pe),Pe=Je;break}else if(b[Je]===null){b[Je]=pe,Pe=Je;break}if(Pe===-1)break}let Ee=C[Pe];Ee&&Ee.connect(pe)}}let k=new B,oe=new B;function he(Y,q,pe){k.setFromMatrixPosition(q.matrixWorld),oe.setFromMatrixPosition(pe.matrixWorld);let Pe=k.distanceTo(oe),Ee=q.projectionMatrix.elements,Je=pe.projectionMatrix.elements,kt=Ee[14]/(Ee[10]-1),T=Ee[14]/(Ee[10]+1),gt=(Ee[9]+1)/Ee[5],Ne=(Ee[9]-1)/Ee[5],De=(Ee[8]-1)/Ee[0],we=(Je[8]+1)/Je[0],At=kt*De,xe=kt*we,ke=Pe/(-De+we),It=ke*-De;if(q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(It),Y.translateZ(ke),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ee[10]===-1)Y.projectionMatrix.copy(q.projectionMatrix),Y.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Et=kt+ke,S=T+ke,w=At-It,F=xe+(Pe-It),z=gt*T/S*Et,K=Ne*T/S*Et;Y.projectionMatrix.makePerspective(w,F,z,K,Et,S),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Se(Y,q){q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let q=Y.near,pe=Y.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),N.near=M.near=v.near=q,N.far=M.far=v.far=pe,(G!==N.near||W!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,W=N.far),N.layers.mask=Y.layers.mask|6,v.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let Pe=Y.parent,Ee=N.cameras;Se(N,Pe);for(let Je=0;Je<Ee.length;Je++)Se(Ee[Je],Pe);Ee.length===2?he(N,v,M):N.projectionMatrix.copy(v.projectionMatrix),ze(Y,N,Pe)};function ze(Y,q,pe){pe===null?Y.matrix.copy(q.matrixWorld):(Y.matrix.copy(pe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(q.projectionMatrix),Y.projectionMatrixInverse.copy(q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ts*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Y){return p[Y]};let at=null;function mt(Y,q){if(h=q.getViewerPose(l||o),g=q,h!==null){let pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Pe=!1;pe.length!==N.cameras.length&&(N.cameras.length=0,Pe=!0);for(let T=0;T<pe.length;T++){let gt=pe[T],Ne=null;if(f!==null)Ne=f.getViewport(gt);else{let we=u.getViewSubImage(d,gt);Ne=we.viewport,T===0&&(e.setRenderTargetTextures(x,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(x))}let De=R[T];De===void 0&&(De=new Ct,De.layers.enable(T),De.viewport=new qe,R[T]=De),De.matrix.fromArray(gt.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(gt.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),T===0&&(N.matrix.copy(De.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Pe===!0&&N.cameras.push(De)}let Ee=i.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&A){u=n.getBinding();let T=u.getDepthInformation(pe[0]);T&&T.isValid&&T.texture&&m.init(T,i.renderState)}if(Ee&&Ee.includes("camera-access")&&A){e.state.unbindTexture(),u=n.getBinding();for(let T=0;T<pe.length;T++){let gt=pe[T].camera;if(gt){let Ne=p[gt];Ne||(Ne=new no,p[gt]=Ne);let De=u.getCameraImage(gt);Ne.sourceTexture=De}}}}for(let pe=0;pe<C.length;pe++){let Pe=b[pe],Ee=C[pe];Pe!==null&&Ee!==void 0&&Ee.update(Pe,q,l||o)}at&&at(Y,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let je=new Yf;je.setAnimationLoop(mt),this.setAnimationLoop=function(Y){at=Y},this.dispose=function(){}}},ws=new In,Cx=new Fe;function bx(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,mh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,E,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),A(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,E,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ot&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ot&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=e.get(p),y=E.envMap,x=E.envMapRotation;y&&(m.envMap.value=y,ws.copy(x),ws.x*=-1,ws.y*=-1,ws.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),m.envMapRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(ws)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ot&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function A(m,p){let E=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Tx(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,y){let x=y.program;n.uniformBlockBinding(E,x)}function l(E,y){let x=i[E.id];x===void 0&&(g(E),x=h(E),i[E.id]=x,E.addEventListener("dispose",m));let C=y.program;n.updateUBOMapping(E,C);let b=e.render.frame;r[E.id]!==b&&(d(E),r[E.id]=b)}function h(E){let y=u();E.__bindingPointIndex=y;let x=s.createBuffer(),C=E.__size,b=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,C,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let y=i[E.id],x=E.uniforms,C=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let b=0,D=x.length;b<D;b++){let L=Array.isArray(x[b])?x[b]:[x[b]];for(let v=0,M=L.length;v<M;v++){let R=L[v];if(f(R,b,v,C)===!0){let N=R.__offset,G=Array.isArray(R.value)?R.value:[R.value],W=0;for(let J=0;J<G.length;J++){let V=G[J],te=A(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,N+W,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,W),W+=te.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(E,y,x,C){let b=E.value,D=y+"_"+x;if(C[D]===void 0)return typeof b=="number"||typeof b=="boolean"?C[D]=b:C[D]=b.clone(),!0;{let L=C[D];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return C[D]=b,!0}else if(L.equals(b)===!1)return L.copy(b),!0}return!1}function g(E){let y=E.uniforms,x=0,C=16;for(let D=0,L=y.length;D<L;D++){let v=Array.isArray(y[D])?y[D]:[y[D]];for(let M=0,R=v.length;M<R;M++){let N=v[M],G=Array.isArray(N.value)?N.value:[N.value];for(let W=0,J=G.length;W<J;W++){let V=G[W],te=A(V),k=x%C,oe=k%te.boundary,he=k+oe;x+=oe,he!==0&&C-he<te.storage&&(x+=C-he),N.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=te.storage}}}let b=x%C;return b>0&&(x+=C-b),E.__size=x,E.__cache={},this}function A(E){let y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),y}function m(E){let y=E.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let E in i)s.deleteBuffer(i[E]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Fc=class{constructor(e={}){let{canvas:t=mf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),A=new Int32Array(4),m=null,p=null,E=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,C=!1;this._outputColorSpace=wt;let b=0,D=0,L=null,v=-1,M=null,R=new qe,N=new qe,G=null,W=new be(0),J=0,V=t.width,te=t.height,k=1,oe=null,he=null,Se=new qe(0,0,V,te),ze=new qe(0,0,V,te),at=!1,mt=new js,je=!1,Y=!1,q=new Fe,pe=new B,Pe=new qe,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function kt(){return L===null?k:1}let T=n;function gt(_,U){return t.getContext(_,U)}try{let _={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",Z,!1),T===null){let U="webgl2";if(T=gt(U,_),T===null)throw gt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Ne,De,we,At,xe,ke,It,Et,S,w,F,z,K,H,ve,ne,_e,ye,$,le,Re,Me,ae,Qe;function I(){Ne=new Y0(T),Ne.init(),Me=new vx(T,Ne),De=new Q0(T,Ne,e,Me),we=new yx(T,Ne),De.reversedDepthBuffer&&d&&we.buffers.depth.setReversed(!0),At=new K0(T),xe=new cx,ke=new Mx(T,Ne,we,xe,De,Me,At),It=new H0(x),Et=new W0(x),S=new eg(T),ae=new N0(T,S),w=new X0(T,S,At,ae),F=new Z0(T,w,S,At),$=new q0(T,De,ke),ne=new k0(xe),z=new ax(x,It,Et,Ne,De,ae,ne),K=new bx(x,xe),H=new hx,ve=new gx(Ne),ye=new F0(x,It,Et,we,F,f,c),_e=new xx(x,F,De),Qe=new Tx(T,At,De,we),le=new O0(T,Ne,At),Re=new J0(T,Ne,At),At.programs=z.programs,x.capabilities=De,x.extensions=Ne,x.properties=xe,x.renderLists=H,x.shadowMap=_e,x.state=we,x.info=At}I();let ee=new Ph(x,T);this.xr=ee,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let _=Ne.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Ne.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(_){_!==void 0&&(k=_,this.setSize(V,te,!1))},this.getSize=function(_){return _.set(V,te)},this.setSize=function(_,U,O=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=_,te=U,t.width=Math.floor(_*k),t.height=Math.floor(U*k),O===!0&&(t.style.width=_+"px",t.style.height=U+"px"),this.setViewport(0,0,_,U)},this.getDrawingBufferSize=function(_){return _.set(V*k,te*k).floor()},this.setDrawingBufferSize=function(_,U,O){V=_,te=U,k=O,t.width=Math.floor(_*O),t.height=Math.floor(U*O),this.setViewport(0,0,_,U)},this.getCurrentViewport=function(_){return _.copy(R)},this.getViewport=function(_){return _.copy(Se)},this.setViewport=function(_,U,O,Q){_.isVector4?Se.set(_.x,_.y,_.z,_.w):Se.set(_,U,O,Q),we.viewport(R.copy(Se).multiplyScalar(k).round())},this.getScissor=function(_){return _.copy(ze)},this.setScissor=function(_,U,O,Q){_.isVector4?ze.set(_.x,_.y,_.z,_.w):ze.set(_,U,O,Q),we.scissor(N.copy(ze).multiplyScalar(k).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(_){we.setScissorTest(at=_)},this.setOpaqueSort=function(_){oe=_},this.setTransparentSort=function(_){he=_},this.getClearColor=function(_){return _.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(_=!0,U=!0,O=!0){let Q=0;if(_){let P=!1;if(L!==null){let j=L.texture.format;P=j===nc||j===tc||j===ec}if(P){let j=L.texture.type,ce=j===Pn||j===Pi||j===sr||j===or||j===Za||j===ja,me=ye.getClearColor(),ue=ye.getClearAlpha(),Be=me.r,Ie=me.g,Ce=me.b;ce?(g[0]=Be,g[1]=Ie,g[2]=Ce,g[3]=ue,T.clearBufferuiv(T.COLOR,0,g)):(A[0]=Be,A[1]=Ie,A[2]=Ce,A[3]=ue,T.clearBufferiv(T.COLOR,0,A))}else Q|=T.COLOR_BUFFER_BIT}U&&(Q|=T.DEPTH_BUFFER_BIT),O&&(Q|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),ye.dispose(),H.dispose(),ve.dispose(),xe.dispose(),It.dispose(),Et.dispose(),F.dispose(),ae.dispose(),Qe.dispose(),z.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Qn),ee.removeEventListener("sessionend",Du),Hi.stop()};function ie(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let _=At.autoReset,U=_e.enabled,O=_e.autoUpdate,Q=_e.needsUpdate,P=_e.type;I(),At.autoReset=_,_e.enabled=U,_e.autoUpdate=O,_e.needsUpdate=Q,_e.type=P}function Z(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function X(_){let U=_.target;U.removeEventListener("dispose",X),ge(U)}function ge(_){Le(_),xe.remove(_)}function Le(_){let U=xe.get(_).programs;U!==void 0&&(U.forEach(function(O){z.releaseProgram(O)}),_.isShaderMaterial&&z.releaseShaderCache(_))}this.renderBufferDirect=function(_,U,O,Q,P,j){U===null&&(U=Ee);let ce=P.isMesh&&P.matrixWorld.determinant()<0,me=Ep(_,U,O,Q,P);we.setMaterial(Q,ce);let ue=O.index,Be=1;if(Q.wireframe===!0){if(ue=w.getWireframeAttribute(O),ue===void 0)return;Be=2}let Ie=O.drawRange,Ce=O.attributes.position,Ye=Ie.start*Be,it=(Ie.start+Ie.count)*Be;j!==null&&(Ye=Math.max(Ye,j.start*Be),it=Math.min(it,(j.start+j.count)*Be)),ue!==null?(Ye=Math.max(Ye,0),it=Math.min(it,ue.count)):Ce!=null&&(Ye=Math.max(Ye,0),it=Math.min(it,Ce.count));let yt=it-Ye;if(yt<0||yt===1/0)return;ae.setup(P,Q,me,O,ue);let ut,rt=le;if(ue!==null&&(ut=S.get(ue),rt=Re,rt.setIndex(ut)),P.isMesh)Q.wireframe===!0?(we.setLineWidth(Q.wireframeLinewidth*kt()),rt.setMode(T.LINES)):rt.setMode(T.TRIANGLES);else if(P.isLine){let Te=Q.linewidth;Te===void 0&&(Te=1),we.setLineWidth(Te*kt()),P.isLineSegments?rt.setMode(T.LINES):P.isLineLoop?rt.setMode(T.LINE_LOOP):rt.setMode(T.LINE_STRIP)}else P.isPoints?rt.setMode(T.POINTS):P.isSprite&&rt.setMode(T.TRIANGLES);if(P.isBatchedMesh)if(P._multiDrawInstances!==null)Xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount,P._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))rt.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let Te=P._multiDrawStarts,xt=P._multiDrawCounts,Ke=P._multiDrawCount,sn=ue?S.get(ue).bytesPerElement:1,Es=xe.get(Q).currentProgram.getUniforms();for(let rn=0;rn<Ke;rn++)Es.setValue(T,"_gl_DrawID",rn),rt.render(Te[rn]/sn,xt[rn])}else if(P.isInstancedMesh)rt.renderInstances(Ye,yt,P.count);else if(O.isInstancedBufferGeometry){let Te=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,xt=Math.min(O.instanceCount,Te);rt.renderInstances(Ye,yt,xt)}else rt.render(Ye,yt)};function ct(_,U,O){_.transparent===!0&&_.side===Qt&&_.forceSinglePass===!1?(_.side=Ot,_.needsUpdate=!0,Po(_,U,O),_.side=Dn,_.needsUpdate=!0,Po(_,U,O),_.side=Qt):Po(_,U,O)}this.compile=function(_,U,O=null){O===null&&(O=_),p=ve.get(O),p.init(U),y.push(p),O.traverseVisible(function(P){P.isLight&&P.layers.test(U.layers)&&(p.pushLight(P),P.castShadow&&p.pushShadow(P))}),_!==O&&_.traverseVisible(function(P){P.isLight&&P.layers.test(U.layers)&&(p.pushLight(P),P.castShadow&&p.pushShadow(P))}),p.setupLights();let Q=new Set;return _.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let j=P.material;if(j)if(Array.isArray(j))for(let ce=0;ce<j.length;ce++){let me=j[ce];ct(me,O,P),Q.add(me)}else ct(j,O,P),Q.add(j)}),p=y.pop(),Q},this.compileAsync=function(_,U,O=null){let Q=this.compile(_,U,O);return new Promise(P=>{function j(){if(Q.forEach(function(ce){xe.get(ce).currentProgram.isReady()&&Q.delete(ce)}),Q.size===0){P(_);return}setTimeout(j,10)}Ne.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let $e=null;function $n(_){$e&&$e(_)}function Qn(){Hi.stop()}function Du(){Hi.start()}let Hi=new Yf;Hi.setAnimationLoop($n),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(_){$e=_,ee.setAnimationLoop(_),_===null?Hi.stop():Hi.start()},ee.addEventListener("sessionstart",Qn),ee.addEventListener("sessionend",Du),this.render=function(_,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(U),U=ee.getCamera()),_.isScene===!0&&_.onBeforeRender(x,_,U,L),p=ve.get(_,y.length),p.init(U),y.push(p),q.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),mt.setFromProjectionMatrix(q,Bn,U.reversedDepth),Y=this.localClippingEnabled,je=ne.init(this.clippingPlanes,Y),m=H.get(_,E.length),m.init(),E.push(m),ee.enabled===!0&&ee.isPresenting===!0){let j=x.xr.getDepthSensingMesh();j!==null&&tl(j,U,-1/0,x.sortObjects)}tl(_,U,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(oe,he),Je=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Je&&ye.addToRenderList(m,_),this.info.render.frame++,je===!0&&ne.beginShadows();let O=p.state.shadowsArray;_e.render(O,_,U),je===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,P=m.transmissive;if(p.setupLights(),U.isArrayCamera){let j=U.cameras;if(P.length>0)for(let ce=0,me=j.length;ce<me;ce++){let ue=j[ce];Uu(Q,P,_,ue)}Je&&ye.render(_);for(let ce=0,me=j.length;ce<me;ce++){let ue=j[ce];Iu(m,_,ue,ue.viewport)}}else P.length>0&&Uu(Q,P,_,U),Je&&ye.render(_),Iu(m,_,U);L!==null&&D===0&&(ke.updateMultisampleRenderTarget(L),ke.updateRenderTargetMipmap(L)),_.isScene===!0&&_.onAfterRender(x,_,U),ae.resetDefaultState(),v=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],je===!0&&ne.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function tl(_,U,O,Q){if(_.visible===!1)return;if(_.layers.test(U.layers)){if(_.isGroup)O=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(U);else if(_.isLight)p.pushLight(_),_.castShadow&&p.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||mt.intersectsSprite(_)){Q&&Pe.setFromMatrixPosition(_.matrixWorld).applyMatrix4(q);let ce=F.update(_),me=_.material;me.visible&&m.push(_,ce,me,O,Pe.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||mt.intersectsObject(_))){let ce=F.update(_),me=_.material;if(Q&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Pe.copy(_.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Pe.copy(ce.boundingSphere.center)),Pe.applyMatrix4(_.matrixWorld).applyMatrix4(q)),Array.isArray(me)){let ue=ce.groups;for(let Be=0,Ie=ue.length;Be<Ie;Be++){let Ce=ue[Be],Ye=me[Ce.materialIndex];Ye&&Ye.visible&&m.push(_,ce,Ye,O,Pe.z,Ce)}}else me.visible&&m.push(_,ce,me,O,Pe.z,null)}}let j=_.children;for(let ce=0,me=j.length;ce<me;ce++)tl(j[ce],U,O,Q)}function Iu(_,U,O,Q){let P=_.opaque,j=_.transmissive,ce=_.transparent;p.setupLightsView(O),je===!0&&ne.setGlobalState(x.clippingPlanes,O),Q&&we.viewport(R.copy(Q)),P.length>0&&Uo(P,U,O),j.length>0&&Uo(j,U,O),ce.length>0&&Uo(ce,U,O),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Uu(_,U,O,Q){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new Vn(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?rr:Pn,minFilter:Un,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let j=p.state.transmissionRenderTarget[Q.id],ce=Q.viewport||R;j.setSize(ce.z*x.transmissionResolutionScale,ce.w*x.transmissionResolutionScale);let me=x.getRenderTarget(),ue=x.getActiveCubeFace(),Be=x.getActiveMipmapLevel();x.setRenderTarget(j),x.getClearColor(W),J=x.getClearAlpha(),J<1&&x.setClearColor(16777215,.5),x.clear(),Je&&ye.render(O);let Ie=x.toneMapping;x.toneMapping=gi;let Ce=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),je===!0&&ne.setGlobalState(x.clippingPlanes,Q),Uo(_,O,Q),ke.updateMultisampleRenderTarget(j),ke.updateRenderTargetMipmap(j),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let it=0,yt=U.length;it<yt;it++){let ut=U[it],rt=ut.object,Te=ut.geometry,xt=ut.material,Ke=ut.group;if(xt.side===Qt&&rt.layers.test(Q.layers)){let sn=xt.side;xt.side=Ot,xt.needsUpdate=!0,Pu(rt,O,Q,Te,xt,Ke),xt.side=sn,xt.needsUpdate=!0,Ye=!0}}Ye===!0&&(ke.updateMultisampleRenderTarget(j),ke.updateRenderTargetMipmap(j))}x.setRenderTarget(me,ue,Be),x.setClearColor(W,J),Ce!==void 0&&(Q.viewport=Ce),x.toneMapping=Ie}function Uo(_,U,O){let Q=U.isScene===!0?U.overrideMaterial:null;for(let P=0,j=_.length;P<j;P++){let ce=_[P],me=ce.object,ue=ce.geometry,Be=ce.group,Ie=ce.material;Ie.allowOverride===!0&&Q!==null&&(Ie=Q),me.layers.test(O.layers)&&Pu(me,U,O,ue,Ie,Be)}}function Pu(_,U,O,Q,P,j){_.onBeforeRender(x,U,O,Q,P,j),_.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),P.onBeforeRender(x,U,O,Q,_,j),P.transparent===!0&&P.side===Qt&&P.forceSinglePass===!1?(P.side=Ot,P.needsUpdate=!0,x.renderBufferDirect(O,U,Q,P,_,j),P.side=Dn,P.needsUpdate=!0,x.renderBufferDirect(O,U,Q,P,_,j),P.side=Qt):x.renderBufferDirect(O,U,Q,P,_,j),_.onAfterRender(x,U,O,Q,P,j)}function Po(_,U,O){U.isScene!==!0&&(U=Ee);let Q=xe.get(_),P=p.state.lights,j=p.state.shadowsArray,ce=P.state.version,me=z.getParameters(_,P.state,j,U,O),ue=z.getProgramCacheKey(me),Be=Q.programs;Q.environment=_.isMeshStandardMaterial?U.environment:null,Q.fog=U.fog,Q.envMap=(_.isMeshStandardMaterial?Et:It).get(_.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&_.envMap===null?U.environmentRotation:_.envMapRotation,Be===void 0&&(_.addEventListener("dispose",X),Be=new Map,Q.programs=Be);let Ie=Be.get(ue);if(Ie!==void 0){if(Q.currentProgram===Ie&&Q.lightsStateVersion===ce)return Fu(_,me),Ie}else me.uniforms=z.getUniforms(_),_.onBeforeCompile(me,x),Ie=z.acquireProgram(me,ue),Be.set(ue,Ie),Q.uniforms=me.uniforms;let Ce=Q.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ce.clippingPlanes=ne.uniform),Fu(_,me),Q.needsLights=Cp(_),Q.lightsStateVersion=ce,Q.needsLights&&(Ce.ambientLightColor.value=P.state.ambient,Ce.lightProbe.value=P.state.probe,Ce.directionalLights.value=P.state.directional,Ce.directionalLightShadows.value=P.state.directionalShadow,Ce.spotLights.value=P.state.spot,Ce.spotLightShadows.value=P.state.spotShadow,Ce.rectAreaLights.value=P.state.rectArea,Ce.ltc_1.value=P.state.rectAreaLTC1,Ce.ltc_2.value=P.state.rectAreaLTC2,Ce.pointLights.value=P.state.point,Ce.pointLightShadows.value=P.state.pointShadow,Ce.hemisphereLights.value=P.state.hemi,Ce.directionalShadowMap.value=P.state.directionalShadowMap,Ce.directionalShadowMatrix.value=P.state.directionalShadowMatrix,Ce.spotShadowMap.value=P.state.spotShadowMap,Ce.spotLightMatrix.value=P.state.spotLightMatrix,Ce.spotLightMap.value=P.state.spotLightMap,Ce.pointShadowMap.value=P.state.pointShadowMap,Ce.pointShadowMatrix.value=P.state.pointShadowMatrix),Q.currentProgram=Ie,Q.uniformsList=null,Ie}function Lu(_){if(_.uniformsList===null){let U=_.currentProgram.getUniforms();_.uniformsList=ur.seqWithValue(U.seq,_.uniforms)}return _.uniformsList}function Fu(_,U){let O=xe.get(_);O.outputColorSpace=U.outputColorSpace,O.batching=U.batching,O.batchingColor=U.batchingColor,O.instancing=U.instancing,O.instancingColor=U.instancingColor,O.instancingMorph=U.instancingMorph,O.skinning=U.skinning,O.morphTargets=U.morphTargets,O.morphNormals=U.morphNormals,O.morphColors=U.morphColors,O.morphTargetsCount=U.morphTargetsCount,O.numClippingPlanes=U.numClippingPlanes,O.numIntersection=U.numClipIntersection,O.vertexAlphas=U.vertexAlphas,O.vertexTangents=U.vertexTangents,O.toneMapping=U.toneMapping}function Ep(_,U,O,Q,P){U.isScene!==!0&&(U=Ee),ke.resetTextureUnits();let j=U.fog,ce=Q.isMeshStandardMaterial?U.environment:null,me=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Nt,ue=(Q.isMeshStandardMaterial?Et:It).get(Q.envMap||ce),Be=Q.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ie=!!O.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ce=!!O.morphAttributes.position,Ye=!!O.morphAttributes.normal,it=!!O.morphAttributes.color,yt=gi;Q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(yt=x.toneMapping);let ut=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,rt=ut!==void 0?ut.length:0,Te=xe.get(Q),xt=p.state.lights;if(je===!0&&(Y===!0||_!==M)){let Vt=_===M&&Q.id===v;ne.setState(Q,_,Vt)}let Ke=!1;Q.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==xt.state.version||Te.outputColorSpace!==me||P.isBatchedMesh&&Te.batching===!1||!P.isBatchedMesh&&Te.batching===!0||P.isBatchedMesh&&Te.batchingColor===!0&&P.colorTexture===null||P.isBatchedMesh&&Te.batchingColor===!1&&P.colorTexture!==null||P.isInstancedMesh&&Te.instancing===!1||!P.isInstancedMesh&&Te.instancing===!0||P.isSkinnedMesh&&Te.skinning===!1||!P.isSkinnedMesh&&Te.skinning===!0||P.isInstancedMesh&&Te.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&Te.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&Te.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&Te.instancingMorph===!1&&P.morphTexture!==null||Te.envMap!==ue||Q.fog===!0&&Te.fog!==j||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ne.numPlanes||Te.numIntersection!==ne.numIntersection)||Te.vertexAlphas!==Be||Te.vertexTangents!==Ie||Te.morphTargets!==Ce||Te.morphNormals!==Ye||Te.morphColors!==it||Te.toneMapping!==yt||Te.morphTargetsCount!==rt)&&(Ke=!0):(Ke=!0,Te.__version=Q.version);let sn=Te.currentProgram;Ke===!0&&(sn=Po(Q,U,P));let Es=!1,rn=!1,Mr=!1,_t=sn.getUniforms(),mn=Te.uniforms;if(we.useProgram(sn.program)&&(Es=!0,rn=!0,Mr=!0),Q.id!==v&&(v=Q.id,rn=!0),Es||M!==_){we.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),_t.setValue(T,"projectionMatrix",_.projectionMatrix),_t.setValue(T,"viewMatrix",_.matrixWorldInverse);let qt=_t.map.cameraPosition;qt!==void 0&&qt.setValue(T,pe.setFromMatrixPosition(_.matrixWorld)),De.logarithmicDepthBuffer&&_t.setValue(T,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&_t.setValue(T,"isOrthographic",_.isOrthographicCamera===!0),M!==_&&(M=_,rn=!0,Mr=!0)}if(P.isSkinnedMesh){_t.setOptional(T,P,"bindMatrix"),_t.setOptional(T,P,"bindMatrixInverse");let Vt=P.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),_t.setValue(T,"boneTexture",Vt.boneTexture,ke))}P.isBatchedMesh&&(_t.setOptional(T,P,"batchingTexture"),_t.setValue(T,"batchingTexture",P._matricesTexture,ke),_t.setOptional(T,P,"batchingIdTexture"),_t.setValue(T,"batchingIdTexture",P._indirectTexture,ke),_t.setOptional(T,P,"batchingColorTexture"),P._colorsTexture!==null&&_t.setValue(T,"batchingColorTexture",P._colorsTexture,ke));let gn=O.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&$.update(P,O,sn),(rn||Te.receiveShadow!==P.receiveShadow)&&(Te.receiveShadow=P.receiveShadow,_t.setValue(T,"receiveShadow",P.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(mn.envMap.value=ue,mn.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&U.environment!==null&&(mn.envMapIntensity.value=U.environmentIntensity),rn&&(_t.setValue(T,"toneMappingExposure",x.toneMappingExposure),Te.needsLights&&Sp(mn,Mr),j&&Q.fog===!0&&K.refreshFogUniforms(mn,j),K.refreshMaterialUniforms(mn,Q,k,te,p.state.transmissionRenderTarget[_.id]),ur.upload(T,Lu(Te),mn,ke)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ur.upload(T,Lu(Te),mn,ke),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&_t.setValue(T,"center",P.center),_t.setValue(T,"modelViewMatrix",P.modelViewMatrix),_t.setValue(T,"normalMatrix",P.normalMatrix),_t.setValue(T,"modelMatrix",P.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Vt=Q.uniformsGroups;for(let qt=0,nl=Vt.length;qt<nl;qt++){let Gi=Vt[qt];Qe.update(Gi,sn),Qe.bind(Gi,sn)}}return sn}function Sp(_,U){_.ambientLightColor.needsUpdate=U,_.lightProbe.needsUpdate=U,_.directionalLights.needsUpdate=U,_.directionalLightShadows.needsUpdate=U,_.pointLights.needsUpdate=U,_.pointLightShadows.needsUpdate=U,_.spotLights.needsUpdate=U,_.spotLightShadows.needsUpdate=U,_.rectAreaLights.needsUpdate=U,_.hemisphereLights.needsUpdate=U}function Cp(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(_,U,O){let Q=xe.get(_);Q.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),xe.get(_.texture).__webglTexture=U,xe.get(_.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:O,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,U){let O=xe.get(_);O.__webglFramebuffer=U,O.__useDefaultFramebuffer=U===void 0};let bp=T.createFramebuffer();this.setRenderTarget=function(_,U=0,O=0){L=_,b=U,D=O;let Q=!0,P=null,j=!1,ce=!1;if(_){let ue=xe.get(_);if(ue.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(T.FRAMEBUFFER,null),Q=!1;else if(ue.__webglFramebuffer===void 0)ke.setupRenderTarget(_);else if(ue.__hasExternalTextures)ke.rebindTextures(_,xe.get(_.texture).__webglTexture,xe.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ce=_.depthTexture;if(ue.__boundDepthTexture!==Ce){if(Ce!==null&&xe.has(Ce)&&(_.width!==Ce.image.width||_.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(_)}}let Be=_.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ce=!0);let Ie=xe.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ie[U])?P=Ie[U][O]:P=Ie[U],j=!0):_.samples>0&&ke.useMultisampledRTT(_)===!1?P=xe.get(_).__webglMultisampledFramebuffer:Array.isArray(Ie)?P=Ie[O]:P=Ie,R.copy(_.viewport),N.copy(_.scissor),G=_.scissorTest}else R.copy(Se).multiplyScalar(k).floor(),N.copy(ze).multiplyScalar(k).floor(),G=at;if(O!==0&&(P=bp),we.bindFramebuffer(T.FRAMEBUFFER,P)&&Q&&we.drawBuffers(_,P),we.viewport(R),we.scissor(N),we.setScissorTest(G),j){let ue=xe.get(_.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+U,ue.__webglTexture,O)}else if(ce){let ue=U;for(let Be=0;Be<_.textures.length;Be++){let Ie=xe.get(_.textures[Be]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Be,Ie.__webglTexture,O,ue)}}else if(_!==null&&O!==0){let ue=xe.get(_.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,ue.__webglTexture,O)}v=-1},this.readRenderTargetPixels=function(_,U,O,Q,P,j,ce,me=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=xe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ce!==void 0&&(ue=ue[ce]),ue){we.bindFramebuffer(T.FRAMEBUFFER,ue);try{let Be=_.textures[me],Ie=Be.format,Ce=Be.type;if(!De.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=_.width-Q&&O>=0&&O<=_.height-P&&(_.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+me),T.readPixels(U,O,Q,P,Me.convert(Ie),Me.convert(Ce),j))}finally{let Be=L!==null?xe.get(L).__webglFramebuffer:null;we.bindFramebuffer(T.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(_,U,O,Q,P,j,ce,me=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=xe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ce!==void 0&&(ue=ue[ce]),ue)if(U>=0&&U<=_.width-Q&&O>=0&&O<=_.height-P){we.bindFramebuffer(T.FRAMEBUFFER,ue);let Be=_.textures[me],Ie=Be.format,Ce=Be.type;if(!De.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ye),T.bufferData(T.PIXEL_PACK_BUFFER,j.byteLength,T.STREAM_READ),_.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+me),T.readPixels(U,O,Q,P,Me.convert(Ie),Me.convert(Ce),0);let it=L!==null?xe.get(L).__webglFramebuffer:null;we.bindFramebuffer(T.FRAMEBUFFER,it);let yt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await gf(T,yt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ye),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,j),T.deleteBuffer(Ye),T.deleteSync(yt),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,U=null,O=0){let Q=Math.pow(2,-O),P=Math.floor(_.image.width*Q),j=Math.floor(_.image.height*Q),ce=U!==null?U.x:0,me=U!==null?U.y:0;ke.setTexture2D(_,0),T.copyTexSubImage2D(T.TEXTURE_2D,O,0,0,ce,me,P,j),we.unbindTexture()};let Tp=T.createFramebuffer(),Bp=T.createFramebuffer();this.copyTextureToTexture=function(_,U,O=null,Q=null,P=0,j=null){j===null&&(P!==0?(Xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=P,P=0):j=0);let ce,me,ue,Be,Ie,Ce,Ye,it,yt,ut=_.isCompressedTexture?_.mipmaps[j]:_.image;if(O!==null)ce=O.max.x-O.min.x,me=O.max.y-O.min.y,ue=O.isBox3?O.max.z-O.min.z:1,Be=O.min.x,Ie=O.min.y,Ce=O.isBox3?O.min.z:0;else{let gn=Math.pow(2,-P);ce=Math.floor(ut.width*gn),me=Math.floor(ut.height*gn),_.isDataArrayTexture?ue=ut.depth:_.isData3DTexture?ue=Math.floor(ut.depth*gn):ue=1,Be=0,Ie=0,Ce=0}Q!==null?(Ye=Q.x,it=Q.y,yt=Q.z):(Ye=0,it=0,yt=0);let rt=Me.convert(U.format),Te=Me.convert(U.type),xt;U.isData3DTexture?(ke.setTexture3D(U,0),xt=T.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ke.setTexture2DArray(U,0),xt=T.TEXTURE_2D_ARRAY):(ke.setTexture2D(U,0),xt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,U.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,U.unpackAlignment);let Ke=T.getParameter(T.UNPACK_ROW_LENGTH),sn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Es=T.getParameter(T.UNPACK_SKIP_PIXELS),rn=T.getParameter(T.UNPACK_SKIP_ROWS),Mr=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,ut.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ut.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Be),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ie),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ce);let _t=_.isDataArrayTexture||_.isData3DTexture,mn=U.isDataArrayTexture||U.isData3DTexture;if(_.isDepthTexture){let gn=xe.get(_),Vt=xe.get(U),qt=xe.get(gn.__renderTarget),nl=xe.get(Vt.__renderTarget);we.bindFramebuffer(T.READ_FRAMEBUFFER,qt.__webglFramebuffer),we.bindFramebuffer(T.DRAW_FRAMEBUFFER,nl.__webglFramebuffer);for(let Gi=0;Gi<ue;Gi++)_t&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,xe.get(_).__webglTexture,P,Ce+Gi),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,xe.get(U).__webglTexture,j,yt+Gi)),T.blitFramebuffer(Be,Ie,ce,me,Ye,it,ce,me,T.DEPTH_BUFFER_BIT,T.NEAREST);we.bindFramebuffer(T.READ_FRAMEBUFFER,null),we.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(P!==0||_.isRenderTargetTexture||xe.has(_)){let gn=xe.get(_),Vt=xe.get(U);we.bindFramebuffer(T.READ_FRAMEBUFFER,Tp),we.bindFramebuffer(T.DRAW_FRAMEBUFFER,Bp);for(let qt=0;qt<ue;qt++)_t?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,gn.__webglTexture,P,Ce+qt):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,gn.__webglTexture,P),mn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Vt.__webglTexture,j,yt+qt):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Vt.__webglTexture,j),P!==0?T.blitFramebuffer(Be,Ie,ce,me,Ye,it,ce,me,T.COLOR_BUFFER_BIT,T.NEAREST):mn?T.copyTexSubImage3D(xt,j,Ye,it,yt+qt,Be,Ie,ce,me):T.copyTexSubImage2D(xt,j,Ye,it,Be,Ie,ce,me);we.bindFramebuffer(T.READ_FRAMEBUFFER,null),we.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else mn?_.isDataTexture||_.isData3DTexture?T.texSubImage3D(xt,j,Ye,it,yt,ce,me,ue,rt,Te,ut.data):U.isCompressedArrayTexture?T.compressedTexSubImage3D(xt,j,Ye,it,yt,ce,me,ue,rt,ut.data):T.texSubImage3D(xt,j,Ye,it,yt,ce,me,ue,rt,Te,ut):_.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,j,Ye,it,ce,me,rt,Te,ut.data):_.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,j,Ye,it,ut.width,ut.height,rt,ut.data):T.texSubImage2D(T.TEXTURE_2D,j,Ye,it,ce,me,rt,Te,ut);T.pixelStorei(T.UNPACK_ROW_LENGTH,Ke),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,sn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Es),T.pixelStorei(T.UNPACK_SKIP_ROWS,rn),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Mr),j===0&&U.generateMipmaps&&T.generateMipmap(xt),we.unbindTexture()},this.initRenderTarget=function(_){xe.get(_).__webglFramebuffer===void 0&&ke.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?ke.setTextureCube(_,0):_.isData3DTexture?ke.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?ke.setTexture2DArray(_,0):ke.setTexture2D(_,0),we.unbindTexture()},this.resetState=function(){b=0,D=0,L=null,we.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};function jf(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new ft,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Zf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let A=0;A<o[h].length;++A)f.push(o[h][A][d]);let g=Zf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Zf(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new ht(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let A=h.getComponent(d,g);a.setComponent(d+u,g,A)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Nh(s,e){if(e===ch)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===cr||e===yo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===cr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Oc=class extends Jn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new su(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=pi.extractUrlBase(e);o=pi.resolveURL(l,this.path)}else o=pi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new tr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ip){try{o[Ve.KHR_BINARY_GLTF]=new ru(e)}catch(u){i&&i(u);return}r=JSON.parse(o[Ve.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new du(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ve.KHR_MATERIALS_UNLIT:o[u]=new Gh;break;case Ve.KHR_DRACO_MESH_COMPRESSION:o[u]=new ou(r,this.dracoLoader);break;case Ve.KHR_TEXTURE_TRANSFORM:o[u]=new au;break;case Ve.KHR_MESH_QUANTIZATION:o[u]=new cu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Bx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Ve={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Hh=class{constructor(e){this.parser=e,this.name=Ve.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new be(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Nt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ui(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ii(h),l.distance=u;break;case"spot":l=new fo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Zn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Gh=class{constructor(){this.name=Ve.KHR_MATERIALS_UNLIT}getMaterialType(){return $t}extendParams(e,t,n){let i=[];e.color=new be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Nt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,wt))}return Promise.all(i)}},zh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Vh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new fe(a,a)}return Promise.all(r)}},Wh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Yh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Xh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Nt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,wt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Jh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Kh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(a[0],a[1],a[2],Nt),Promise.all(r)}},qh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Zh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(a[0],a[1],a[2],Nt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,wt)),Promise.all(r)}},jh=class{constructor(e){this.parser=e,this.name=Ve.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},$h=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},eu=class{constructor(e){this.parser=e,this.name=Ve.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},tu=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},nu=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},iu=class{constructor(e){this.name=Ve.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},su=class{constructor(e){this.name=Ve.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Mn.TRIANGLES&&l.mode!==Mn.TRIANGLE_STRIP&&l.mode!==Mn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let A=new Fe,m=new B,p=new Tt,E=new B(1,1,1),y=new jr(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&E.fromBufferAttribute(c.SCALE,x),y.setMatrixAt(x,A.compose(m,p,E));for(let x in c)if(x==="_COLOR_0"){let C=c[x];y.instanceColor=new Ri(C.array,C.itemSize,C.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);dt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},ip="glTF",vo=12,$f={JSON:1313821514,BIN:5130562},ru=class{constructor(e){this.name=Ve.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ip)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-vo,r=new DataView(e,vo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===$f.JSON){let l=new Uint8Array(e,vo+o,a);this.content=n.decode(l)}else if(c===$f.BIN){let l=vo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ou=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ve.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=hu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=hu[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=fr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let A=f.attributes[g],m=c[g];m!==void 0&&(A.normalized=m)}u(f)},a,l,Nt,d)})})}},au=class{constructor(){this.name=Ve.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},cu=class{constructor(){this.name=Ve.KHR_MESH_QUANTIZATION}},Qc=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,A=g-l,m=-2*f+3*d,p=f-d,E=1-m,y=p-d+u;for(let x=0;x!==a;x++){let C=o[A+x+a],b=o[A+x+c]*h,D=o[g+x+a],L=o[g+x]*h;r[x]=E*C+y*b+m*D+p*L}return r}},Rx=new Tt,lu=class extends Qc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Rx.fromArray(r).normalize().toArray(r),r}},Mn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ep={9728:Ft,9729:Yt,9984:Ka,9985:ir,9986:ms,9987:Un},tp={33071:Hn,33648:Vs,10497:xn},Oh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Li={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Dx={CUBICSPLINE:void 0,LINEAR:es,STEP:$i},Qh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ix(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new yn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Dn})),s.DefaultMaterial}function ys(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Zn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ux(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Px(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Lx(s){let e,t=s.extensions&&s.extensions[Ve.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+kh(t.attributes):e=s.indices+":"+kh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+kh(s.targets[n]);return e}function kh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function uu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Fx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Nx=new Fe,du=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Bx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new ls(this.options.manager):this.textureLoader=new po(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new tr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ys(r,a,i),Zn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ve.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(pi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Oh[i.type],a=fr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new ht(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Oh[i.type],l=fr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,A,m;if(f&&f!==u){let p=Math.floor(d/f),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(E);y||(A=new l(a,p*f,i.count*f/h),y=new is(A,f/h),t.cache.add(E,y)),m=new Ti(y,c,d%f/h,g)}else a===null?A=new l(i.count*c):A=new l(a,d,i.count*c),m=new ht(A,c,g);if(i.sparse!==void 0){let p=Oh.SCALAR,E=fr[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,C=new E(o[1],y,i.sparse.count*p),b=new l(o[2],x,i.sparse.count*c);a!==null&&(m=new ht(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let D=0,L=C.length;D<L;D++){let v=C[D];if(m.setX(v,b[D*c]),c>=2&&m.setY(v,b[D*c+1]),c>=3&&m.setZ(v,b[D*c+2]),c>=4&&m.setW(v,b[D*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=ep[d.magFilter]||Yt,h.minFilter=ep[d.minFilter]||Un,h.wrapS=tp[d.wrapS]||xn,h.wrapT=tp[d.wrapT]||xn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ft&&h.minFilter!==Yt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(A){let m=new Bt(A);m.needsUpdate=!0,d(m)}),t.load(pi.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Zn(u,o),u.userData.mimeType=o.mimeType||Fx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ve.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ve.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Ve.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new li,Xt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new $s,Xt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return yn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Ve.KHR_MATERIALS_UNLIT]){let u=i[Ve.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new be(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Nt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,wt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Qt);let h=r.alphaMode||Qh.OPAQUE;if(h===Qh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Qh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==$t&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new fe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==$t&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==$t){let u=r.emissiveFactor;a.emissive=new be().setRGB(u[0],u[1],u[2],Nt)}return r.emissiveTexture!==void 0&&o!==$t&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,wt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Zn(u,r),t.associations.set(u,{materials:e}),r.extensions&&ys(i,u,r),u})}createUniqueName(e){let t=st.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ve.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return np(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Lx(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[Ve.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=np(new ft,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Ix(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let A=h[f],m=o[f],p,E=l[f];if(m.mode===Mn.TRIANGLES||m.mode===Mn.TRIANGLE_STRIP||m.mode===Mn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new qr(A,E):new et(A,E),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Mn.TRIANGLE_STRIP?p.geometry=Nh(p.geometry,yo):m.mode===Mn.TRIANGLE_FAN&&(p.geometry=Nh(p.geometry,cr));else if(m.mode===Mn.LINES)p=new $r(A,E);else if(m.mode===Mn.LINE_STRIP)p=new rs(A,E);else if(m.mode===Mn.LINE_LOOP)p=new eo(A,E);else if(m.mode===Mn.POINTS)p=new Di(A,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Px(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Zn(p,r),m.extensions&&ys(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ys(i,u[0],r),u[0];let d=new Lt;r.extensions&&ys(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ct(fh.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new us(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Zn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Fe;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Zr(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],A=f.target,m=A.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,E=i.parameters!==void 0?i.parameters[g.output]:g.output;A.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",E)),l.push(g),h.push(A))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],A=u[3],m=u[4],p=[];for(let y=0,x=d.length;y<x;y++){let C=d[y],b=f[y],D=g[y],L=A[y],v=m[y];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let M=n._createAnimationTracks(C,b,D,L,v);if(M)for(let R=0;R<M.length;R++)p.push(M[R])}let E=new cs(r,void 0,p);return Zn(E,i),E})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Nx)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Zs:l.length>1?h=new Lt:l.length===1?h=l[0]:h=new dt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Zn(h,r),r.extensions&&ys(n,h,r),r.matrix!==void 0){let u=new Fe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Lt;n.name&&(r.name=i.createUniqueName(n.name)),Zn(r,n),n.extensions&&ys(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Xt||d instanceof Bt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Li[r.path]===Li.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Li[r.path]){case Li.weights:l=Wn;break;case Li.rotation:l=Yn;break;case Li.translation:case Li.scale:l=Xn;break;default:switch(n.itemSize){case 1:l=Wn;break;case 2:case 3:default:l=Xn;break}break}let h=i.interpolation!==void 0?Dx[i.interpolation]:es,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+Li[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=uu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Yn?lu:Qc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ox(s,e,t){let n=e.attributes,i=new cn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new B(c[0],c[1],c[2]),new B(l[0],l[1],l[2])),a.normalized){let h=uu(fr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new B,c=new B;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let A=uu(fr[d.componentType]);c.multiplyScalar(A)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new jt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function np(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=hu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Xe.workingColorSpace!==Nt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),Zn(s,e),Ox(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Ux(s,e.targets,t):s})}function sp(s){let e=new Map,t=new Map,n=s.clone();return rp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function rp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)rp(s.children[n],e.children[n],t)}async function ap(){let s=new ls;return Object.fromEntries(await Promise.all(["rock_face_03","snow_02","dark_wood","caban"].map(async e=>{let[t,n,i]=await Promise.all(["diff","nor_gl","rough"].map(async r=>{let o=e==="rock_face_03"&&r==="diff"?"rock":e+"_"+r+"_1k",a=await s.loadAsync("pbr/"+o+".jpg");return a.wrapS=a.wrapT=xn,a.anisotropy=4,r==="diff"&&(a.colorSpace=wt),a}));return[e,{map:t,normalMap:n,roughnessMap:i}]})))}function Ln(s,e,t,n,i="xy",r=.68){let o=s.geometry,a=s.material,c=o.attributes.position,l=[];for(let h=0;h<c.count;h++){let u=c.getX(h),d=c.getY(h),f=c.getZ(h);l.push((u+(i==="rock"?.49*f:0))*t,i==="wood"?f*n:(d+(i==="rock"?.37*f:i==="snow"?f:0))*n)}o.setAttribute("uv",new Ze(l,2)),Object.assign(a,e),a.normalScale.setScalar(r),a.roughness=1,a.side=Qt}function jn(s){let e=new Lt;return s.add(e),e}function op(s,e,t,n,i,r,o=16749357){let a=new Bi(new ci({map:e,color:o,depthWrite:!1,transparent:!0,blending:ds}));return a.position.set(t,n,i),a.scale.setScalar(r),a.renderOrder=3,s.add(a),a}var kc=class{constructor(e,t,n,i){this.root=jn(e);let r=this.tent=jn(this.root),o=this.book=jn(this.root),a=this.lamp=jn(this.root),c=this.pencil=jn(this.root),l=this.wood=jn(this.root),h=this.coil=jn(this.root);this.clips=[jn(r),jn(r),jn(r)];let u=new Map;t.scene.updateMatrixWorld(),t.scene.traverse(d=>{if(!d.isMesh)return;let f=d.name,g=f.match(/^(Snap|Gate|Lock|Grip)([012])/),A=g?this.clips[+g[2]]:/^(Cover|StitchBook|Page|Binder|Edge)/.test(f)?o:/^(Pencil|Rubber|Graphite|Tip|Cap)/.test(f)?c:/^(Fuel|Foot|Shade|Hood|Wick|Base|Guard|Bail)/.test(f)?a:/^Coil/.test(f)?h:/^Plank/.test(f)?l:r,m=A.id+"-"+d.material.name;u.has(m)||u.set(m,{target:A,material:d.material.clone(),geo:[]});let p=d.geometry.clone().applyMatrix4(d.matrixWorld);u.get(m).geo.push(p)});for(let{target:d,material:f,geo:g}of u.values()){let A=new et(jf(g),f);d.add(A),A.receiveShadow=A.castShadow=!0,f.name==="Caban"&&(Ln(A,n.caban,1.3,1.3,"xy",1.33),f.color.setHex(16764308),f.emissive.setHex(4727051)),f.name==="Table"&&Ln(A,n.dark_wood,.65,.66,"wood"),f.name==="Glow"&&(A.castShadow=!1),f.name==="Rope"&&Ln(A,{normalMap:n.caban.normalMap},5,4,"xy",1.7)}for(let[d,f]of this.clips.entries())f.position.set(1.11+.183*d,.46+.08*Math.cos(d*4),.488);for(let d of[-14,-10,-6,5,9,13])op(r,i,d*.062,.754,.358,.29);this.flame=op(a,i,0,.24,.135,.99),this.light=new Ii(16752457,1.28,3.8,1.74),a.add(this.light),this.light.position.set(.13,.25,.145),this.bounce=new Ii(16759141,.82,4,1.7),this.root.add(this.bounce),this.bounce.position.set(.84,.72,.95)}layout(e){let t=e<1,n=e/1.7778;this.tent.scale.set(n,1,1),this.clips.forEach((o,a)=>{o.scale.set(t?.465/n:1,t?.55:1,t?.55:1),o.visible=!t||a<2}),this.tent.children.forEach(o=>{o.isSprite&&o.scale.set(.29/Math.sqrt(n),.29*Math.min(1,Math.sqrt(n)),.29)}),this.wood.position.set(0,t?-.193:-.226,.1),this.wood.scale.set(Math.max(1,n),1,1.32),this.wood.rotation.x=.685,this.lamp.position.set(-e*.588,t?-.233:-.408,.642),this.lamp.scale.setScalar(t?Math.min(.87,e*.87):1.15),this.coil.position.set(-e*.66,-.566,.744),this.coil.rotation.set(-.62,.12,-.38),this.coil.scale.setScalar(Math.min(e*.57,1.2));let i=Math.min(e*.96,1.17),r=t?.55:.47;this.book.scale.set(i*.716,r*1.48,.63),this.book.position.set(0,(t?-.415:-.493)*.735,.826),this.book.rotation.set(-.044,0,-.021),this.pencil.position.set(i*.77,-.395,.91),this.pencil.rotation.set(-.1,0,-.156),this.pencil.scale.setScalar(.68)}update(e){this.clips.forEach((t,n)=>{t.rotation.y=-.43+.4*Math.sin(e*1.94+n*4),t.rotation.z=.057*Math.sin(e*2.7+n)-.19+n*.142}),this.flame.material.opacity=.74+.07*Math.sin(e*12),this.light.intensity=.595+.044*Math.sin(e*18)+.035*Math.sin(e*8)}};function cp(){let e=document.querySelector("#map").getContext("2d");e.strokeStyle="#61513524",e.lineWidth=1.3;for(let i=0;i<700;i+=44)e.beginPath(),e.moveTo(i,0),e.lineTo(i,660),e.stroke();for(let i=0;i<660;i+=44)e.beginPath(),e.moveTo(0,i),e.lineTo(700,i),e.stroke();for(let[i,r]of[[720,460],[-25,585],[88,70]])for(let o=1;o<23;o++){e.beginPath();for(let a=0;a<=180;a++){let c=a*Math.PI/90,l=o*(16+2*Math.cos(c*4+o*.29)+2*Math.sin(6*c))+.8*Math.cos(21*c);e.lineTo(i+Math.cos(c)*l,r+Math.sin(c)*l*.77)}e.strokeStyle=o%4?"#92642738":"#a97c424c",e.lineWidth=o%4?1.8:3.2,e.stroke()}let t="#133436",n=(i,r,o=1,a="")=>{e.beginPath();let c=new Path2D(i);e.strokeStyle=r,e.lineWidth=o,a&&(e.fillStyle=a,e.fill(c)),e.stroke(c)};n("M60 525L140 433 177 411 220 363 273 405 364 289 388 326 404 322 476 428 521 387 618 502 530 511 338 554 238 528Z",t,5,"#fbedd1"),n("M364 289L351 378 369 357 392 396 383 366 474 428 403 322 389 327ZM92 490L136 474 170 453 177 411 142 433ZM220 364L232 422 262 429 273 405ZM521 387L518 451 537 441 589 479Z",t,2,t),n("M166 456L214 405 193 468 240 443 207 511 280 449 326 358 312 419 346 399 317 457 374 422 414 397 395 448 449 419 467 462 516 433M64 525L286 573 602 516M93 545L261 586",t,2.4);for(let i=0;i<43;i++){let r=133+i*8.6,o=484+61*Math.sin(i*.084);n("M"+r+" "+o+"l"+(12+14*Math.cos(i*.13))+" -"+(12+20*(1+Math.sin(i*.83))),t,2)}e.setLineDash([12,10]),n("M130 578Q344 576 314 521C276 469 466 506 417 451S357 403 364 289","#ce3722",7),e.setLineDash([]);for(let[i,r]of[[130,578],[319,503],[417,451],[362,350]])e.beginPath(),e.arc(i,r,10,0,Math.PI*2),e.fillStyle="#ffeab8",e.fill(),e.strokeStyle="#c6381b",e.lineWidth=6,e.stroke();n("M364 289V226L430 239 364 258","#c12f18",6,"#e1431a")}var{cos:Fn,sin:vn,PI:lp}=Math;function hp(s,e){return .19*Math.abs(vn(s*5+.71*e))+.31*vn(s*2.9-e*.67)+.15*Fn(e*3+s*2)+.32*vn(e*.96-s*1.6)+.06*Fn(s*8+e*11.4)+.036*Fn(s*17+e*9)+.014*Fn(s*32-e*15)}function up(s){let e=new Lt;for(let t=0;t<3;t++){let n=[],i=[],r=[];for(let u=0;u<=201;u++)for(let d=0;d<=80;d++){let f=d*2/80-1,g=f*lp,A=u/201,m=A*(t===1?45.18:39.2)-13,p=t-1,E=1-Math.pow(Math.max(0,A-.6)/.4,6),y=g*2.2+p*2,x=hp(y,m),C=t===1?1:.76,D=(2.94+.23*Fn(m*.72)+.32*vn(m*1.4)+x*.79+.24*vn(m*1.6+g*3))*C,L=(p*2.17+.54*vn(m*.6+p)+vn(g)*D)*Math.pow(E,.41),v=-5.36+(Fn(g)*(D+x*.52)+.25*vn(m+y)-.34*p*p)*Math.pow(E,.32);n.push(L,m+.13*Fn(y*2+m)+.23*x,v);let M=(.85+.22*x)*(1+.09*vn(m*10+y*3)),R=Math.max(0,1-Math.abs(16-m)*.17);i.push(.71*M,(.72+.35*R)*M,(.89+.83*R)*M);let N=u*81+d;u&&d&&r.push(N-80-2,N-80-1,N,N-80-2,N,N-1)}let c=new ft;c.setIndex(r),c.setAttribute("position",new Ze(n,3)),c.setAttribute("color",new Ze(i,3)),c.computeVertexNormals();let l=new yn({vertexColors:!0,roughness:.92});l.color.setRGB(.82,1.52,2.77);let h=new et(c,l);h.receiveShadow=!0,Ln(h,s.rock_face_03,.275,.246,"rock",.91),e.add(h)}return e}function dp(s,e){let t=[],n=[],i=[];for(let h=0;h<=29;h++)for(let u=0;u<=60;u++){let d=h/29,f=u*lp*2/60,g=vn(f),A=hp(u*4/60,e.i*2+d*3),m=-.13-d*(e.camp?4.7:2.96),p=Math.min(1,Math.max(0,(-m-.18)*.895)),E=-.21-d*1.32+Math.min(1,d*4)*A*.15-d*d*.89-p*p*(3-2*p)*1.48,y=(e.w*.444+.029*vn(e.i+f*8)+.054*A+.094*Fn(14*d+.4*Fn(f*3)))*(1-.27*d);t.push(Math.sin(f)*y-e.x*d*d*.21+.21*d*Fn(e.i*43),m-.07*Fn(f*5),E+Math.min(.84,y*.845)*Math.cos(f)-.08);let x=.51+.15*vn(d*24+f*1.8)+.23*A;i.push(.87*x,x,1.16*x);let C=h*61+u;h&&u&&n.push(C-60-2,C,C-60-1,C-60-2,C-1,C)}let a=new ft;a.setIndex(n),a.setAttribute("position",new Ze(t,3)),a.setAttribute("color",new Ze(i,3)),a.computeVertexNormals();let c=new yn({vertexColors:!0});c.color.setRGB(1.05,1.32,2.29);let l=new et(a,c);return l.receiveShadow=!0,Ln(l,s.rock_face_03,.54,.43,"rock",.94),l}var fu={Fir0:"AAACAAkAAgAEAAsABAAGAA0ABgAAAA8ADwAAABUAAAAJABUACQACABUAAgALABUACwAEABUABAANABUADQAGABUABgAPABUAGwAgACcAGwAhACAAGwAkACMAGwAlACQAGwAnACUAJwAgACgAJwAoAC8AIAAhACgAGwAjADMAIwAkACwAIwAsADMAJAAlAC0AJAAtACwAJQAnAC0AJwAvAC0ALwAoADcAKAAhADkAKAA5ADcAIQAbADkAGwAzADkALAAtAD0ALAA9ADMALQAvADcALQA3AD0ANwA4AD8ANwA5ADgAOQAzADsAOQA7ADoAMwA8ADsAMwA9ADwAPQA3AD8APQA/AD4AQwBIAE8AQwBJAEgAQwBMAEsAQwBNAEwAQwBPAE0ATwBIAFAATwBQAFcASABJAFAASQBDAGIAQwBLAGIASwBMAFQASwBUAGIATABNAFUATABVAFQATQBPAFUATwBXAFUAVwBQAGIAUABJAGIAVABVAF0AVABdAGIAVQBXAGIAVQBiAF0AYgBgAGcAYgBhAGAAYgBkAGMAYgBdAGUAYgBlAGQAXQBmAGUAXQBiAGcAXQBnAGYAawBwAHcAawBxAHAAawB0AHMAawB1AHQAawB2AHUAawB3AHYAdwBwAHgAdwB4AH8AcABxAHgAcQBrAIMAawBzAIMAcwB0AHwAcwB8AIMAdAB1AH0AdAB9AHwAdQB2AH4AdQB+AH0AdgB3AH8AdgB/AH4AfwB4AIAAeABxAIAAcQCDAIAAfAB9AIUAfACFAIMAfQB+AIUAfgB/AIAAfgCAAIUAgACIAI8AgACJAIgAgACDAIoAgACKAIkAgwCLAIoAgwCMAIsAgwCFAI0AgwCNAIwAhQCOAI0AhQCAAI8AhQCPAI4AkwCYAJ8AkwCZAJgAkwCcAJsAkwCdAJwAkwCeAJ0AkwCfAJ4AnwCYAKAAnwCgAKcAmACZAKAAmQCTAKsAkwCbAKsAmwCcAKQAmwCkAKsAnACdAKUAnAClAKQAnQCeAKYAnQCmAKUAngCfAKcAngCnAKYApwCgAKgAoACZAKgAmQCrAKgApAClAK0ApACtAKsApQCmAK0ApgCnAKgApgCoAK0AqACwALcAqACxALAAqACrALIAqACyALEAqwCzALIAqwC0ALMAqwCtALUAqwC1ALQArQC2ALUArQCoALcArQC3ALYAuwDAAMcAuwDBAMAAuwDEAMMAuwDFAMQAuwDGAMUAuwDHAMYAxwDAAMgAxwDIAM8AwADBAMgAwQC7ANMAuwDDANMAwwDEAMwAwwDMANMAxADFAM0AxADNAMwAxQDGAM4AxQDOAM0AxgDHAM8AxgDPAM4AzwDIANAAyADBANAAwQDTANAAzADNANUAzADVANMAzQDOANUAzgDPANAAzgDQANUA0ADYAN8A0ADZANgA0ADTANoA0ADaANkA0wDbANoA0wDcANsA0wDVAN0A0wDdANwA1QDeAN0A1QDQAN8A1QDfAN4A4wDoAO8A4wDpAOgA4wDsAOsA4wDtAOwA4wDvAO0A7wDoAPAA7wDwAPcA6ADpAPAA6QDjAPsA4wDrAPsA6wDsAPQA6wD0APsA7ADtAPUA7AD1APQA7QDvAPYA7QD2APUA7wD3APYA9wDwAPgA8ADpAPgA6QD7APgA9AD1AP0A9AD9APsA9QD2AP0A9gD3APgA9gD4AP0A+AAAAQcB+AABAQAB+AD7AAIB+AACAQEB+wADAQIB+wAEAQMB+wD9AAUB+wAFAQQB/QAGAQUB/QD4AAcB/QAHAQYBCwEQARcBCwERARABCwEUARMBCwEVARQBCwEXARUBFwEQARgBFwEYAR8BEAERARgBEQELASMBCwETASMBEwEUARwBEwEcASMBFAEVAR0BFAEdARwBFQEXAR4BFQEeAR0BFwEfAR4BHwEYASABGAERASABEQEjASABHAEdASUBHAElASMBHQEeASUBHgEfASABHgEgASUBIAEoAS8BIAEpASgBIAEjASoBIAEqASkBIwErASoBIwEsASsBIwElAS0BIwEtASwBJQEuAS0BJQEgAS8BJQEvAS4BMwE4AT8BMwE5ATgBMwE8ATsBMwE9ATwBMwE/AT0BPwE4AUABPwFAAUcBOAE5AUABOQEzAUsBMwE7AUsBOwE8AUQBOwFEAUsBPAE9AUUBPAFFAUQBPQE/AUYBPQFGAUUBPwFHAUYBRwFAAUgBQAE5AUgBOQFLAUgBRAFFAU0BRAFNAUsBRQFGAU0BRgFHAUgBRgFIAU0BSAFQAVcBSAFRAVABSAFLAVIBSAFSAVEBSwFTAVIBSwFUAVMBSwFNAVUBSwFVAVQBTQFWAVUBTQFIAVcBTQFXAVYBWwFgAWcBWwFhAWABWwFkAWMBWwFlAWQBWwFnAWUBZwFgAWgBZwFoAW8BYAFhAWgBYQFbAXMBWwFjAXMBYwFkAWwBYwFsAXMBZAFlAW0BZAFtAWwBZQFnAW4BZQFuAW0BZwFvAW4BbwFoAXABaAFhAXABYQFzAXABbAFtAXUBbAF1AXMBbQFuAXUBbgFvAXABbgFwAXUBcAF4AX8BcAF5AXgBcAFzAXoBcAF6AXkBcwF7AXoBcwF8AXsBcwF1AX0BcwF9AXwBdQF+AX0BdQFwAX8BdQF/AX4BgwGIAY8BgwGJAYgBgwGMAYsBgwGNAYwBgwGPAY0BjwGIAZABjwGQAZcBiAGJAZABiQGDAZsBgwGLAZsBiwGMAZQBiwGUAZsBjAGNAZUBjAGVAZQBjQGPAZYBjQGWAZUBjwGXAZYBlwGQAZgBkAGJAZgBiQGbAZgBlAGVAZ0BlAGdAZsBlQGWAZ0BlgGXAZgBlgGYAZ0BmAGgAacBmAGhAaABmAGbAaIBmAGiAaEBmwGjAaIBmwGkAaMBmwGdAaUBmwGlAaQBnQGmAaUBnQGYAacBnQGnAaYBqwGwAbcBqwGxAbABqwG0AbMBqwG1AbQBqwG3AbUBtwGwAbgBtwG4Ab8BsAGxAbgBsQGrAcMBqwGzAcMBswG0AbwBswG8AcMBtAG1Ab0BtAG9AbwBtQG3Ab4BtQG+Ab0BtwG/Ab4BvwG4AcABuAGxAcABsQHDAcABvAG9AcUBvAHFAcMBvQG+AcUBvgG/AcABvgHAAcUBwAHIAc8BwAHJAcgBwAHDAcoBwAHKAckBwwHLAcoBwwHMAcsBwwHFAc0BwwHNAcwBxQHOAc0BxQHAAc8BxQHPAc4B0wHYAd8B0wHZAdgB0wHaAdkB0wHbAdoB0wHcAdsB0wHdAdwB0wHfAd0B3wHYAeAB3wHgAecB2AHZAeAB2gHbAesB2wHcAeQB2wHkAesB3AHdAeUB3AHlAeQB3QHfAeYB3QHmAeUB3wHnAeYB5wHgAe8B4AHZAfEB4AHxAe8B2QHaAfEB2gHrAfEB5AHlAe0B5AHtAesB5QHmAe0B5gHnAe8B5gHvAe0B7wHwAfcB7wHxAfAB8QHrAfMB8QHzAfIB6wH0AfMB6wHtAfUB6wH1AfQB7QH2AfUB7QHvAfcB7QH3AfYB+wEAAgcC+wEBAgAC+wECAgEC+wEDAgIC+wEEAgMC+wEFAgQC+wEGAgUC+wEHAgYCBwIAAggCBwIIAg8CAAIBAggCAQICAhMCAgIDAhMCAwIEAgwCAwIMAhMCBAIFAg0CBAINAgwCBQIGAg4CBQIOAg0CBgIHAg8CBgIPAg4CDwIIAhACCAIBAhACAQITAhACDAINAhUCDAIVAhMCDQIOAhUCDgIPAhACDgIQAhUCEAIYAh8CEAIZAhgCEAITAhoCEAIaAhkCEwIbAhoCEwIcAhsCEwIVAh0CEwIdAhwCFQIeAh0CFQIQAh8CFQIfAh4CIwIoAi8CIwIpAigCIwIqAikCIwIrAioCIwIsAisCIwItAiwCIwIuAi0CIwIvAi4CLwIoAjACLwIwAjcCKAIpAjACKgIrAjsCKwIsAjQCKwI0AjsCLAItAjUCLAI1AjQCLQIuAjYCLQI2AjUCLgIvAjcCLgI3AjYCNwIwAj8CMAIpAjkCMAI5Aj8CKQIqAjkCKgI7AjkCNAI1Aj0CNAI9AjsCNQI2Aj0CNgI3Aj8CNgI/Aj0CPwJAAkcCPwI5AkECPwJBAkACOQJCAkECOQI7AkMCOQJDAkICOwJEAkMCOwI9AkUCOwJFAkQCPQJGAkUCPQI/AkcCPQJHAkYCSwJQAlcCSwJRAlACSwJSAlECSwJTAlICSwJUAlMCSwJVAlQCSwJWAlUCSwJXAlYCVwJQAlgCVwJYAl8CUAJRAlgCUgJTAmMCUwJUAlwCUwJcAmMCVAJVAl0CVAJdAlwCVQJWAl4CVQJeAl0CVgJXAl8CVgJfAl4CXwJYAmcCWAJRAmkCWAJpAmcCUQJSAmkCUgJjAmkCXAJdAmUCXAJlAmMCXQJeAmUCXgJfAmcCXgJnAmUCZwJoAm8CZwJpAmgCaQJjAmsCaQJrAmoCYwJsAmsCYwJlAm0CYwJtAmwCZQJuAm0CZQJnAm8CZQJvAm4CcwJ4An8CcwJ5AngCcwJ8AnsCcwJ9AnwCcwJ+An0CcwJ/An4CfwJ4AoACfwKAAocCeAJ5AoACeQJzAosCcwJ7AosCewJ8AoQCewKEAosCfAJ9AoUCfAKFAoQCfQJ+AoYCfQKGAoUCfgJ/AocCfgKHAoYChwKAAogCgAJ5AogCeQKLAogChAKFAo0ChAKNAosChQKGAo0ChgKHAogChgKIAo0CiAKQApcCiAKRApACiAKLApICiAKSApECiwKTApICiwKUApMCiwKNApUCiwKVApQCjQKWApUCjQKIApcCjQKXApYCmwKgAqcCmwKhAqACmwKkAqMCmwKlAqQCmwKmAqUCmwKnAqYCpwKgAqgCpwKoAq8CoAKhAqgCoQKbArMCmwKjArMCowKkAqwCowKsArMCpAKlAq0CpAKtAqwCpQKmAq4CpQKuAq0CpgKnAq8CpgKvAq4CrwKoArACqAKhArACoQKzArACrAKtArUCrAK1ArMCrQKuArUCrgKvArACrgKwArUCsAK4Ar8CsAK5ArgCsAKzAroCsAK6ArkCswK7AroCswK8ArsCswK1Ar0CswK9ArwCtQK+Ar0CtQKwAr8CtQK/Ar4CwwLIAs8CwwLJAsgCwwLMAssCwwLNAswCwwLOAs0CwwLPAs4CzwLIAtACzwLQAtcCyALJAtACyQLDAtsCwwLLAtsCywLMAtQCywLUAtsCzALNAtUCzALVAtQCzQLOAtYCzQLWAtUCzgLPAtcCzgLXAtYC1wLQAtgC0ALJAtgCyQLbAtgC1ALVAt0C1ALdAtsC1QLWAt0C1gLXAtgC1gLYAt0C2ALgAucC2ALhAuAC2ALbAuIC2ALiAuEC2wLjAuIC2wLkAuMC2wLdAuUC2wLlAuQC3QLmAuUC3QLYAucC3QLnAuYC6wLwAvcC6wLxAvAC6wL0AvMC6wL1AvQC6wL3AvUC9wLwAvgC9wL4Av8C8ALxAvgC8QLrAgMD6wLzAgMD8wL0AvwC8wL8AgMD9AL1Av0C9AL9AvwC9QL3Av4C9QL+Av0C9wL/Av4C/wL4AgAD+ALxAgAD8QIDAwAD/AL9AgUD/AIFAwMD/QL+AgUD/gL/AgAD/gIAAwUDAAMIAw8DAAMJAwgDAAMDAwoDAAMKAwkDAwMLAwoDAwMMAwsDAwMFAw0DAwMNAwwDBQMOAw0DBQMAAw8DBQMPAw4DEwMYAx8DEwMZAxgDEwMcAxsDEwMdAxwDEwMfAx0DHwMYAyADHwMgAycDGAMZAyADGQMTAysDEwMbAysDGwMcAyQDGwMkAysDHAMdAyUDHAMlAyQDHQMfAyYDHQMmAyUDHwMnAyYDJwMgAygDIAMZAygDGQMrAygDJAMlAy0DJAMtAysDJQMmAy0DJgMnAygDJgMoAy0DKAMwAzcDKAMxAzADKAMrAzIDKAMyAzEDKwMzAzIDKwM0AzMDKwMtAzUDKwM1AzQDLQM2AzUDLQMoAzcDLQM3AzYDOwNAA0cDOwNBA0ADOwNEA0MDOwNFA0QDOwNHA0UDRwNAA0gDRwNIA08DQANBA0gDQQM7A1oDOwNDA1oDQwNEA0wDQwNMA1oDRANFA00DRANNA0wDRQNHA00DRwNPA00DTwNIA1oDSANBA1oDTANNA1UDTANVA1oDTQNPA1oDTQNaA1UDWgNYA18DWgNZA1gDWgNcA1sDWgNVA10DWgNdA1wDVQNeA10DVQNaA18DVQNfA14DYwNoA28DYwNpA2gDYwNsA2sDYwNtA2wDYwNvA20DbwNoA3ADbwNwA3cDaANpA3ADaQNjA4IDYwNrA4IDawNsA3QDawN0A4IDbANtA3UDbAN1A3QDbQNvA3UDbwN3A3UDdwNwA4IDcANpA4IDdAN1A30DdAN9A4IDdQN3A4IDdQOCA30DggOAA4cDggOBA4ADggOEA4MDggN9A4UDggOFA4QDfQOGA4UDfQOCA4cDfQOHA4YDiwOQA5cDiwORA5ADiwOUA5MDiwOVA5QDiwOWA5UDiwOXA5YDlwOQA5gDlwOYA58DkAORA5gDkQOLA6MDiwOTA6MDkwOUA5wDkwOcA6MDlAOVA50DlAOdA5wDlQOWA54DlQOeA50DlgOXA58DlgOfA54DnwOYA6ADmAORA6ADkQOjA6ADnAOdA6UDnAOlA6MDnQOeA6UDngOfA6ADngOgA6UDoAOoA68DoAOpA6gDoAOjA6oDoAOqA6kDowOrA6oDowOsA6sDowOlA60DowOtA6wDpQOuA60DpQOgA68DpQOvA64DswO4A78DswO5A7gDswO6A7kDswO7A7oDswO8A7sDswO9A7wDswO+A70DswO/A74DvwO4A8ADvwPAA8cDuAO5A8ADugO7A8sDuwO8A8QDuwPEA8sDvAO9A8UDvAPFA8QDvQO+A8YDvQPGA8UDvgO/A8cDvgPHA8YDxwPAA88DwAO5A9EDwAPRA88DuQO6A9EDugPLA9EDxAPFA80DxAPNA8sDxQPGA80DxgPHA88DxgPPA80DzwPQA9cDzwPRA9AD0QPLA9MD0QPTA9IDywPUA9MDywPNA9UDywPVA9QDzQPWA9UDzQPPA9cDzQPXA9YD2wPgA+cD2wPhA+AD2wPkA+MD2wPlA+QD2wPnA+UD5wPgA+gD5wPoA+8D4APhA+gD2wPjA/MD4wPkA+wD4wPsA/MD5APlA+0D5APtA+wD5QPnA+0D5wPvA+0D7wPoA/cD6APhA/kD6AP5A/cD4QPbA/kD2wPzA/kD7APtA/UD7AP1A/MD7QPvA/cD7QP3A/UD9wP4A/8D9wP5A/gD+QPzA/sD+QP7A/oD8wP8A/sD8wP1A/0D8wP9A/wD9QP+A/0D9QP3A/8D9QP/A/4DAwQIBA8EAwQJBAgEAwQMBAsEAwQNBAwEAwQPBA0EDwQIBBAEDwQQBBcECAQJBBAEAwQLBBsECwQMBBQECwQUBBsEDAQNBBUEDAQVBBQEDQQPBBUEDwQXBBUEFwQQBCEEEAQJBCEECQQDBCEEAwQbBCEEFAQVBCUEFAQlBBsEFQQXBCEEFQQhBCUEIQQgBCcEIQQbBCMEIQQjBCIEGwQkBCMEGwQlBCQEJQQhBCcEJQQnBCYEKwQwBDcEKwQxBDAEKwQ0BDMEKwQ1BDQEKwQ3BDUENwQwBDgENwQ4BD8EMAQxBDgEMQQrBEoEKwQzBEoEMwQ0BDwEMwQ8BEoENAQ1BD0ENAQ9BDwENQQ3BD0ENwQ/BD0EPwQ4BEoEOAQxBEoEPAQ9BEoEPQQ/BEoESgRIBE8ESgRJBEgESgRMBEsESgRNBEwESgROBE0ESgRPBE4EUwRYBF8EUwRZBFgEUwRcBFsEUwRdBFwEUwReBF0EUwRfBF4EXwRYBGAEXwRgBGcEWARZBGAEWQRTBGsEUwRbBGsEWwRcBGQEWwRkBGsEXARdBGUEXARlBGQEXQReBGYEXQRmBGUEXgRfBGcEXgRnBGYEZwRgBGgEYARZBGgEWQRrBGgEZARlBG0EZARtBGsEZQRmBG0EZgRnBGgEZgRoBG0EaARwBHcEaARxBHAEaARrBHIEaARyBHEEawRzBHIEawR0BHMEawRtBHUEawR1BHQEbQR2BHUEbQRoBHcEbQR3BHYEewSABIcEewSBBIAEewSCBIEEewSDBIIEewSEBIMEewSFBIQEewSGBIUEewSHBIYEhwSABIgEhwSIBI8EgASBBIgEggSDBJMEgwSEBIwEgwSMBJMEhASFBI0EhASNBIwEhQSGBI4EhQSOBI0EhgSHBI8EhgSPBI4EjwSIBJcEiASBBJkEiASZBJcEgQSCBJkEggSTBJkEjASNBJUEjASVBJMEjQSOBJUEjgSPBJcEjgSXBJUElwSYBJ8ElwSZBJgEmQSTBJsEmQSbBJoEkwScBJsEkwSVBJ0EkwSdBJwElQSeBJ0ElQSXBJ8ElQSfBJ4EowSoBK8EowSpBKgEowSqBKkEowSrBKoEowSsBKsEowStBKwEowSuBK0EowSvBK4ErwSoBLAErwSwBLcEqASpBLAEqgSrBLsEqwSsBLQEqwS0BLsErAStBLUErAS1BLQErQSuBLYErQS2BLUErgSvBLcErgS3BLYEtwSwBL8EsASpBMEEsATBBL8EqQSqBMEEqgS7BMEEtAS1BL0EtAS9BLsEtQS2BL0EtgS3BL8EtgS/BL0EvwTABMcEvwTBBMAEwQS7BMMEwQTDBMIEuwTEBMMEuwS9BMUEuwTFBMQEvQTGBMUEvQS/BMcEvQTHBMYEywTQBNcEywTRBNAEywTSBNEEywTTBNIEywTUBNMEywTVBNQEywTWBNUEywTXBNYE1wTQBNgE1wTYBN8E0ATRBNgE0gTTBOME0wTUBNwE0wTcBOME1ATVBN0E1ATdBNwE1QTWBN4E1QTeBN0E1gTXBN8E1gTfBN4E3wTYBOcE2ATRBOkE2ATpBOcE0QTSBOkE0gTjBOkE3ATdBOUE3ATlBOME3QTeBOUE3gTfBOcE3gTnBOUE5wToBO8E5wTpBOgE6QTjBOsE6QTrBOoE4wTsBOsE4wTlBO0E4wTtBOwE5QTuBO0E5QTnBO8E5QTvBO4E8wT4BP8E8wT5BPgE8wT8BPsE8wT9BPwE8wT/BP0E/wT4BAAF+AT5BAAF8wT7BAsF+wT8BAQF+wQEBQsF/AT9BAUF/AQFBQQF/QT/BAUF/wQABQUFAAX5BBEF+QTzBBEF8wQLBREFBAUFBRUFBAUVBQsFBQUABREFBQURBRUFEQUQBRcFEQULBRMFEQUTBRIFCwUUBRMFCwUVBRQFFQURBRcFFQUXBRYFGwUgBScFGwUhBSAFGwUkBSMFGwUlBSQFGwUnBSUFJwUgBSgFIAUhBSgFIQUbBToFGwUjBToFIwUkBSwFIwUsBToFJAUlBS0FJAUtBSwFJQUnBS0FJwUoBS0FKAUhBToFLAUtBToFLQUoBToFOgU4BT8FOgU5BTgFOgU8BTsFOgU9BTwFOgU+BT0FOgU/BT4FQwVIBU8FQwVJBUgFQwVMBUsFQwVNBUwFQwVPBU0FTwVIBVAFTwVQBVcFSAVJBVAFQwVLBVsFSwVMBVQFSwVUBVsFTAVNBVUFTAVVBVQFTQVPBVYFTQVWBVUFTwVXBVYFVwVQBV8FUAVJBWEFUAVhBV8FSQVDBWEFQwVbBWEFVAVVBV0FVAVdBVsFVQVWBV0FVgVXBV8FVgVfBV0FXwVgBWcFXwVhBWAFYQVbBWMFYQVjBWIFWwVkBWMFWwVdBWUFWwVlBWQFXQVmBWUFXQVfBWcFXQVnBWYFawVwBXcFawVxBXAFawV0BXMFawV1BXQFawV3BXUFdwVwBXgFdwV4BX8FcAVxBXgFcQVrBYoFawVzBYoFcwV0BXwFcwV8BYoFdAV1BX0FdAV9BXwFdQV3BX4FdQV+BX0FdwV/BX4FfwV4BYAFeAVxBYAFcQWKBYAFfAV9BYUFfAWFBYoFfQV+BYUFfgV/BYAFfgWABYUFgAWIBY8FgAWJBYgFgAWKBYkFigWMBYsFigWFBY0FigWNBYwFhQWOBY0FhQWABY8FhQWPBY4FkwWYBZ8FkwWZBZgFkwWcBZsFkwWfBZwFnwWYBaAFmAWZBaAFmQWTBbIFkwWbBbIFmwWcBaQFmwWkBbIFnAWlBaQFnAWfBaUFnwWgBaUFoAWZBbIFpAWlBbIFpQWgBbIFsgWwBbcFsgWxBbAFsgW0BbMFsgW1BbQFsgW2BbUFsgW3BbYFuwXABccFuwXBBcAFuwXEBcMFuwXHBcQFxwXABcgFwAXBBcgFuwXDBd0FwwXEBcwFwwXMBd0FxAXNBcwFxAXHBc0FxwXIBc0FyAXBBdkFwQW7BdkFuwXdBdkFzAXNBd0FzQXIBdkFzQXZBd0F2QXYBd8F2QXdBdsF2QXbBdoF3QXcBdsF3QXZBd8F3QXfBd4F4wXoBe8F4wXpBegF4wXsBesF4wXtBewF4wXvBe0F7wXoBfAF7wXwBfcF6AXpBfAF4wXrBfsF6wXsBfQF6wX0BfsF7AXtBfUF7AX1BfQF7QXvBfUF7wX3BfUF9wXwBQEG8AXpBQEG6QXjBQEG4wX7BQEG9AX1BQUG9AUFBvsF9QX3BQEG9QUBBgUGAQYABgcGAQb7BQMGAQYDBgIG+wUEBgMG+wUFBgQGBQYBBgcGBQYHBgYGCwYQBhcGCwYRBhAGCwYUBhMGCwYVBhQGCwYXBhUGFwYQBhgGFwYYBh8GEAYRBhgGCwYTBiMGEwYUBhwGEwYcBiMGFAYVBh0GFAYdBhwGFQYXBh0GFwYfBh0GHwYYBikGGAYRBikGEQYLBikGCwYjBikGHAYdBi0GHAYtBiMGHQYfBikGHQYpBi0GKQYoBi8GKQYjBisGKQYrBioGIwYsBisGIwYtBiwGLQYpBi8GLQYvBi4GMwY4Bj8GMwY5BjgGMwY8BjsGMwY9BjwGMwY/Bj0GPwY4BkAGPwZABkcGOAY5BkAGOQYzBlIGMwY7BlIGOwY8BkQGOwZEBlIGPAY9BkUGPAZFBkQGPQY/BkUGPwZHBkUGRwZABlIGQAY5BlIGRAZFBlIGRQZHBlIGUgZQBlcGUgZRBlAGUgZUBlMGUgZVBlQGUgZWBlUGUgZXBlYGWwZgBmcGWwZhBmAGWwZkBmMGWwZlBmQGWwZnBmUGZwZgBmgGZwZoBm8GYAZhBmgGYQZbBnoGWwZjBnoGYwZkBmwGYwZsBnoGZAZlBm0GZAZtBmwGZQZnBm0GZwZvBm0GbwZoBnoGaAZhBnoGbAZtBnoGbQZvBnoGegZ4Bn8GegZ5BngGegZ8BnsGegZ9BnwGegZ+Bn0GegZ/Bn4GgwaIBo8GgwaJBogGgwaMBosGgwaNBowGgwaPBo0GjwaIBpAGjwaQBpcGiAaJBpAGgwaLBpsGiwaMBpQGiwaUBpsGjAaNBpUGjAaVBpQGjQaPBpYGjQaWBpUGjwaXBpYGlwaQBp8GkAaJBqEGkAahBp8GiQaDBqEGgwabBqEGlAaVBp0GlAadBpsGlQaWBp0GlgaXBp8GlgafBp0GnwagBqcGnwahBqAGoQabBqMGoQajBqIGmwakBqMGmwadBqUGmwalBqQGnQamBqUGnQafBqcGnQanBqYGqwawBrcGqwaxBrAGqwa0BrMGqwa1BrQGqwa3BrUGtwawBrgGtwa4Br8GsAaxBrgGqwazBsMGswa0BrwGswa8BsMGtAa1Br0GtAa9BrwGtQa3Br4GtQa+Br0Gtwa/Br4Gvwa4BscGuAaxBskGuAbJBscGsQarBskGqwbDBskGvAa9BsUGvAbFBsMGvQa+BsUGvga/BscGvgbHBsUGxwbIBs8GxwbJBsgGyQbDBssGyQbLBsoGwwbMBssGwwbFBs0GwwbNBswGxQbOBs0GxQbHBs8GxQbPBs4G0wbYBt8G0wbZBtgG0wbcBtsG0wbdBtwG0wbfBt0G3wbYBuAG3wbgBucG2AbZBuAG2QbTBvIG0wbbBvIG2wbcBuQG2wbkBvIG3AbdBuUG3AblBuQG3QbfBuUG3wbnBuUG5wbgBvIG4AbZBvIG5AblBvIG5QbnBvIG8gbwBvcG8gbxBvAG8gb0BvMG8gb1BvQG8gb2BvUG8gb3BvYG+wYABwcH+wYBBwAH+wYEBwMH+wYFBwQH+wYHBwUHBwcABwgHBwcIBw8HAAcBBwgH+wYDBxMHAwcEBwwHAwcMBxMHBAcFBw0HBAcNBwwHBQcHBw0HBwcPBw0HDwcIBxcHCAcBBxkHCAcZBxcHAQf7BhkH+wYTBxkHDAcNBx0HDAcdBxMHDQcPBxcHDQcXBx0HFwcYBx8HFwcZBxgHGQcTBxsHGQcbBxoHEwccBxsHEwcdBxwHHQcXBx8HHQcfBx4HIwcoBy8HIwcvBywHLwcoBzAHKAcjB0IHIwcsB0IHLAc0B0IHLAc1BzQHLAcvBzUHLwcwBzUHMAcoB0IHNAc1B0IHNQcwB0IHQgdAB0cHQgdBB0AHQgdEB0MHQgdFB0QHQgdGB0UHQgdHB0YHSwdQB1cHSwdjB1AHSwdUB2MHSwdXB1QHVwdQB1gHVAdcB2MHVAddB1wHVAdXB10HVwdYB10HWAdQB2kHUAdjB2kHXAddB20HXAdtB2MHXQdYB2kHXQdpB20HaQdoB28HaQdjB2sHaQdrB2oHYwdsB2sHYwdtB2wHbQdpB28HbQdvB24Hcwd4B38Hcwd5B3gHcwd8B3sHcwd9B3wHcwd/B30Hfwd4B4AHfweAB4cHeAd5B4AHeQdzB5IHcwd7B5IHewd8B4QHeweEB5IHfAd9B4UHfAeFB4QHfQd/B4UHfweHB4UHhweAB5IHgAd5B5IHhAeFB40HhAeNB5IHhQeHB5IHhQeSB40HkgeQB5cHkgeRB5AHkgeUB5MHkgeNB5UHkgeVB5QHjQeWB5UHjQeSB5cHjQeXB5YHmwegB6cHmwehB6AHmwekB6MHmwelB6QHmwenB6UHpwegB6gHpweoB68HoAehB6gHmwejB7MHowekB6wHowesB7MHpAelB60HpAetB6wHpQenB60HpwevB60HrweoB7cHqAehB7kHqAe5B7cHoQebB7kHmwezB7kHrAetB70HrAe9B7MHrQevB7cHrQe3B70Htwe4B78Htwe5B7gHuQezB7sHuQe7B7oHswe8B7sHswe9B7wHvQe3B78HvQe/B74HwwfIB88HwwfJB8gHwwfMB8sHwwfNB8wHwwfPB80HzwfIB9AHzwfQB9cHyAfJB9AHwwfLB9sHywfMB9QHywfUB9sHzAfNB9UHzAfVB9QHzQfPB9UHzwfXB9UH1wfQB98H0AfJB+EH0AfhB98HyQfDB+EHwwfbB+EH1AfVB+UH1AflB9sH1QfXB98H1QffB+UH3wfgB+cH3wfhB+AH4QfbB+MH4QfjB+IH2wfkB+MH2wflB+QH5QffB+cH5QfnB+YH6wfwB/cH6wcNCPAH6wf0Bw0I6wf3B/QH9wfwB/gH9Af8Bw0I9Af9B/wH9Af3B/0H9wf4B/0H+AfwBwkI8AcNCAkI/Af9Bw0I/Qf4BwkI/QcJCA0ICQgICA8ICQgNCAsICQgLCAoIDQgMCAsIDQgJCA8IDQgPCA4IEwgYCB8IEwgbCBgIEwgcCBsIEwgfCBwIHwgYCCAIGAgbCDIIGwgcCCQIGwgkCDIIHAglCCQIHAgfCCUIHwggCCUIIAgYCDIIJAglCDIIJQggCDIIMggwCDcIMggxCDAIMgg0CDMIMgg1CDQIMgg2CDUIMgg3CDYIOwhACEcIOwhdCEAIOwhECF0IOwhHCEQIRwhACEgIRAhMCF0IRAhNCEwIRAhHCE0IRwhICE0ISAhACFkIQAhdCFkITAhNCF0ITQhICFkITQhZCF0IWQhYCF8IWQhdCFsIWQhbCFoIXQhcCFsIXQhZCF8IXQhfCF4IYwhoCG8IYwhpCGgIYwhsCGsIYwhvCGwIbwhoCHAIaAhpCHAIYwhrCIUIawhsCHQIawh0CIUIbAh1CHQIbAhvCHUIbwhwCHUIcAhpCIEIaQhjCIEIYwiFCIEIdAh1CIUIdQhwCIEIdQiBCIUIgQiACIcIgQiFCIMIgQiDCIIIhQiECIMIhQiBCIcIhQiHCIYIiwiQCJcIiwiRCJAIiwiUCJMIiwiXCJQIlwiQCJgIkAiRCJgIiwiTCK0IkwiUCJwIkwicCK0IlAidCJwIlAiXCJ0IlwiYCJ0ImAiRCKkIkQiLCKkIiwitCKkInAidCK0InQiYCKkInQipCK0IqQioCK8IqQitCKsIqQirCKoIrQisCKsIrQipCK8IrQivCK4Iswi4CL8Iswi5CLgIswi8CLsIswi/CLwIvwi4CMAIuAi5CMAIuQizCNIIswi7CNIIuwi8CMQIuwjECNIIvAjFCMQIvAi/CMUIvwjACMUIwAi5CNIIxAjFCNIIxQjACNII0gjQCNcI0gjRCNAI0gjUCNMI0gjVCNQI0gjWCNUI0gjXCNYI2wjgCOcI2wjhCOAI2wjkCOMI2wjnCOQI5wjgCOgI4AjhCOgI2wjjCPMI4wjkCOwI4wjsCPMI5AjtCOwI5AjnCO0I5wjoCO0I6AjhCPkI4QjbCPkI2wjzCPkI7AjtCP0I7Aj9CPMI7QjoCPkI7Qj5CP0I+Qj4CP8I+QjzCPsI+Qj7CPoI8wj8CPsI8wj9CPwI/Qj5CP8I/Qj/CP4IAwkICQ8JAwklCQgJAwkMCSUJAwkPCQwJDwkICRAJDAkUCSUJDAkVCRQJDAkPCRUJDwkQCRUJEAkICSEJCAklCSEJFAkVCSUJFQkQCSEJFQkhCSUJIQkgCScJIQklCSMJIQkjCSIJJQkkCSMJJQkhCScJJQknCSYJKwkwCTcJKwkzCTAJKwk0CTMJKwk3CTQJNwkwCTgJMAkzCUoJMwk0CTwJMwk8CUoJNAk9CTwJNAk3CT0JNwk4CT0JOAkwCUoJPAk9CUoJPQk4CUoJSglICU8JSglJCUgJSglMCUsJSglNCUwJSglOCU0JSglPCU4JUwlYCV8JUwlZCVgJUwlcCVsJUwlfCVwJXwlYCWAJWAlZCWAJWQlTCXIJUwlbCXIJWwlcCWQJWwlkCXIJXAllCWQJXAlfCWUJXwlgCWUJYAlZCXIJZAllCXIJZQlgCXIJcglwCXcJcglxCXAJcgl0CXMJcgl1CXQJcgl2CXUJcgl3CXYJewmACYcJewmBCYAJewmECYMJewmHCYQJhwmACYgJgAmBCYgJewmDCZMJgwmECYwJgwmMCZMJhAmNCYwJhAmHCY0JhwmICY0JiAmBCZkJgQl7CZkJewmTCZkJjAmNCZ0JjAmdCZMJjQmICZkJjQmZCZ0JmQmYCZ8JmQmTCZsJmQmbCZoJkwmcCZsJkwmdCZwJnQmZCZ8JnQmfCZ4JowmoCa8JowmpCagJowmsCasJowmtCawJowmvCa0JrwmoCbAJrwmwCbcJqAmpCbAJowmrCbsJqwmsCbQJqwm0CbsJrAmtCbUJrAm1CbQJrQmvCbUJrwm3CbUJtwmwCb8JsAmpCcEJsAnBCb8JqQmjCcEJowm7CcEJtAm1CcUJtAnFCbsJtQm3Cb8JtQm/CcUJvwnACccJvwnBCcAJwQm7CcMJwQnDCcIJuwnECcMJuwnFCcQJxQm/CccJxQnHCcYJywnQCdcJywnRCdAJywnUCdMJywnVCdQJywnXCdUJ1wnQCdgJ1wnYCd8J0AnRCdgJ0QnLCeoJywnTCeoJ0wnUCdwJ0wncCeoJ1AnVCd0J1AndCdwJ1QnXCd0J1wnfCd0J3wnYCeoJ2AnRCeoJ3AndCeUJ3AnlCeoJ3QnfCeoJ3QnqCeUJ6gnoCe8J6gnpCegJ6gnsCesJ6gnlCe0J6gntCewJ5QnuCe0J5QnqCe8J5QnvCe4J8wn4Cf8J8wn5CfgJ8wn8CfsJ8wn9CfwJ8wn/Cf0J/wn4CQAK/wkACgcK+An5CQAK+QnzCRIK8wn7CRIK+wn8CQQK+wkEChIK/An9CQUK/AkFCgQK/Qn/CQUK/wkHCgUKBwoAChIKAAr5CRIKBAoFCg0KBAoNChIKBQoHChIKBQoSCg0KEgoQChcKEgoRChAKEgoUChMKEgoNChUKEgoVChQKDQoWChUKDQoSChcKDQoXChYKGwogCicKGwohCiAKGwokCiMKGwolCiQKGwonCiUKJwogCigKJwooCi8KIAohCigKIQobCjoKGwojCjoKIwokCiwKIwosCjoKJAolCi0KJAotCiwKJQonCi0KJwovCi0KLwooCjoKKAohCjoKLAotCjUKLAo1CjoKLQovCjoKLQo6CjUKOgo4Cj8KOgo5CjgKOgo8CjsKOgo1Cj0KOgo9CjwKNQo+Cj0KNQo6Cj8KNQo/Cj4KQwpICk8KQwpJCkgKQwpMCksKQwpNCkwKQwpPCk0KTwpIClAKTwpQClcKSApJClAKSQpDCmIKQwpLCmIKSwpMClQKSwpUCmIKTApNClUKTApVClQKTQpPClUKTwpXClUKVwpQCmIKUApJCmIKVApVCmIKVQpXCmIKYgpgCmcKYgphCmAKYgpkCmMKYgplCmQKYgpmCmUKYgpnCmYKawpwCncKawpxCnAKawp0CnMKawp1CnQKawp3CnUKdwpwCngKdwp4Cn8KcApxCngKcQprCooKawpzCooKcwp0CnwKcwp8CooKdAp1Cn0KdAp9CnwKdQp3Cn0Kdwp/Cn0Kfwp4CooKeApxCooKfAp9CooKfQp/CooKigqICo8KigqJCogKigqMCosKigqNCowKigqOCo0KigqPCo4KkwqYCp8KkwqfCpwKnwqYCqAKmAqTCrIKkwqcCrIKnAqfCq0KnwqgCq0KoAqYCrIKsgqcCq0KrQqgCrIKsgqwCrcKsgqxCrAKsgqtCrQKsgq0CrMKrQq1CrQKrQq2CrUKrQqyCrcKrQq3CrYKuwrACscKuwrHCsQKxwrACsgKwAq7CtoKuwrECtoKxArHCtUKxwrICtUKyArACtoK2grECtUK1QrICtoK2grYCt8K2grZCtgK2grVCtwK2grcCtsK1QrdCtwK1QreCt0K1QraCt8K1QrfCt4K4wroCu8K4wrrCugK4wrsCusK4wrvCuwK7wroCvAK6ArrCgIL6wrsCvQK6wr0CgIL7Ar1CvQK7ArvCvUK7wrwCvUK8AroCgIL9Ar1CgIL9QrwCgILAgsACwcLAgsBCwALAgsECwMLAgsFCwQLAgsGCwULAgsHCwYLCwsQCxcLCwsTCxALCwsUCxMLCwsXCxQLFwsQCxgLEAsTCyoLEwsUCxwLEwscCyoLFAsdCxwLFAsXCx0LFwsYCx0LGAsQCyoLHAsdCyoLHQsYCyoLKgsoCy8LKgspCygLKgssCysLKgstCywLKgsuCy0LKgsvCy4LMws4Cz8LMws7CzgLMws8CzsLMws/CzwLPws4C0ALOAs7C1ILOws8C0QLOwtEC1ILPAtFC0QLPAs/C0ULPwtAC0ULQAs4C1ILRAtFC1ILRQtAC1ILUgtQC1cLUgtRC1ALUgtUC1MLUgtVC1QLUgtWC1ULUgtXC1YLWwtgC2cLWwtnC2QLZwtgC2gLYAtbC3oLWwtkC3oLZAtnC3ULZwtoC3ULaAtgC3oLegtkC3ULdQtoC3oLegt4C38Legt5C3gLegt1C3wLegt8C3sLdQt9C3wLdQt+C30LdQt6C38LdQt/C34LgwuIC48LgwuPC4wLjwuIC5ALiAuDC6ILgwuMC5QLgwuUC6ILjAuVC5QLjAuPC5ULjwuQC5ULkAuIC6ILlAuVC6ILlQuQC6ILogugC6cLoguhC6ALogukC6MLogulC6QLogumC6ULogunC6YLqwuwC7cLqwuxC7ALqwu3C7QLtwuwC7gLsAuxC7gLsQurC8oLqwu0C8oLtAu8C8oLtAu9C7wLtAu3C70Ltwu4C70LuAuxC8oLvAu9C8oLvQu4C8oLygvIC88LygvJC8gLygvMC8sLygvNC8wLygvOC80LygvPC84L0wvYC98L0wvZC9gL0wvfC9wL3wvYC+AL2AvZC+AL0wvcC/UL3AvkC/UL3AvlC+QL3AvfC+UL3wvgC+UL4AvZC/EL2QvTC/EL0wv1C/EL5AvlC/UL5QvgC/EL5QvxC/UL8QvwC/cL8Qv1C/ML8QvzC/IL9Qv0C/ML9QvxC/cL9Qv3C/YL+wsADAcM+wsHDAQMBwwADAgMAAz7CxoM+wsEDBoMBAwMDBoMBAwNDAwMBAwHDA0MBwwIDA0MCAwADBoMDAwNDBoMDQwIDBoMGgwYDB8MGgwZDBgMGgwcDBsMGgwdDBwMGgweDB0MGgwfDB4MIwwoDC8MIwwvDCwMLwwoDDAMKAwjDEIMIwwsDEIMLAwvDDUMLwwwDDUMMAwoDEIMLAw1DEIMNQwwDEIMQgxADEcMQgxBDEAMQgxEDEMMQgxFDEQMQgxGDEUMQgxHDEYMSwxQDFcMSwxXDFQMVwxQDFgMUAxLDGoMSwxUDGoMVAxXDF0MVwxYDF0MWAxQDGoMVAxdDGoMXQxYDGoMagxoDG8MagxpDGgMagxsDGsMagxtDGwMagxuDG0MagxvDG4Mcwx4DH8Mcwx7DHgMcwx8DHsMcwx/DHwMfwx4DIAMeAx7DJIMewx8DIQMewyEDJIMfAyFDIQMfAx/DIUMfwyADIUMgAx4DJIMhAyFDJIMhQyADJIMkgyQDJcMkgyRDJAMkgyUDJMMkgyVDJQMkgyWDJUMkgyXDJYMmwygDKcMmwyjDKAMmwykDKMMmwynDKQMpwygDKgMoAyjDLoMowykDKwMowysDLoMpAytDKwMpAynDK0MpwyoDK0MqAygDLoMrAytDLoMrQyoDLoMugy4DL8Mugy5DLgMugy8DLsMugy9DLwMugy+DL0Mugy/DL4MwwzJDM8MwwzMDMkMwwzPDMwMzwzJDN8MyQzMDOUMzAzVDOUMzAzPDNUMzwzfDNUM3wzJDOEMyQzlDOEM1QzfDOUM3wzgDOcM3wzhDOAM4QzlDOMM4QzjDOIM5QzkDOMM5QzfDOcM5QznDOYM6wz4DPcM6wz3DPQM+AzrDAoN6wz0DAoN9Az3DAUN9wz4DAUNCg30DAUNBQ34DAoNCg0IDQ8NCg0JDQgNCg0FDQwNCg0MDQsNBQ0NDQwNBQ0ODQ0NBQ0KDQ8NBQ0PDQ4NEw0YDR8NEw01DRgNEw0cDTUNEw0fDRwNHw0YDSANHA0kDTUNHA0lDSQNHA0fDSUNHw0gDSUNIA0YDTENGA01DTENJA0lDTUNJQ0gDTENJQ0xDTUNMQ0wDTcNMQ01DTMNMQ0zDTINNQ00DTMNNQ0xDTcNNQ03DTYNOw1ADUcNOw1dDUANOw1EDV0NOw1HDUQNRw1ADUgNRA1MDV0NRA1NDUwNRA1HDU0NRw1IDU0NSA1ADVkNQA1dDVkNTA1NDV0NTQ1IDVkNTQ1ZDV0NWQ1YDV8NWQ1dDVsNWQ1bDVoNXQ1cDVsNXQ1ZDV8NXQ1fDV4NYw1oDW8NYw1vDWwNbw1oDXANYw1sDYUNbA11DYUNbA1vDXUNbw1wDXUNcA1oDYENaA1jDYENYw2FDYENdQ1wDYENdQ2BDYUNgQ2ADYcNgQ2FDYMNgQ2DDYINhQ2EDYMNhQ2BDYcNhQ2HDYYNiw2QDZcNiw2XDZQNlw2QDZgNkA2LDaoNiw2UDaoNlA2XDaUNlw2YDaUNmA2QDaoNqg2UDaUNpQ2YDaoNqg2oDa8Nqg2pDagNqg2lDawNqg2sDasNpQ2tDawNpQ2uDa0NpQ2qDa8NpQ2vDa4Nsw25Db8Nsw28DbkNsw2/DbwNvw25Dc8NuQ28DdUNvA2/DcUNvw3PDcUNzw25DdENuQ3VDdENvA3FDdUNxQ3PDdUNzw3QDdcNzw3RDdAN0Q3VDdMN0Q3TDdIN1Q3UDdMN1Q3PDdcN1Q3XDdYN2w3hDecN2w3kDeEN2w3nDeQN5w3hDfcN4Q3kDf0N5A3nDe0N5w33De0N9w3hDfkN4Q39DfkN5A3tDf0N7Q33Df0N9w34Df8N9w35DfgN+Q39DfsN+Q37DfoN/Q38DfsN/Q33Df8N/Q3/Df4NAw4IDg8OAw4lDggOAw4MDiUOAw4PDgwODw4IDhAODA4VDiUODA4PDhUODw4QDhUOEA4IDiEOCA4lDiEOFQ4QDiEOFQ4hDiUOIQ4gDicOIQ4lDiMOIQ4jDiIOJQ4kDiMOJQ4hDicOJQ4nDiYOKw4wDjcOKw5NDjAOKw40Dk0OKw43DjQONw4wDjgONA49Dk0ONA43Dj0ONw44Dj0OOA4wDkkOMA5NDkkOPQ44DkkOPQ5JDk0OSQ5IDk8OSQ5NDksOSQ5LDkoOTQ5MDksOTQ5JDk8OTQ5PDk4OUw5YDl8OUw5fDlwOXw5YDmAOWA5TDnIOUw5cDnIOXA5fDm0OXw5gDm0OYA5YDnIOcg5cDm0ObQ5gDnIOcg5wDncOcg5xDnAOcg5tDnQOcg50DnMObQ51DnQObQ52DnUObQ5yDncObQ53DnYOew6BDocOew6EDoEOew6HDoQOhw6BDogOgQ6EDp0OhA6NDp0OhA6HDo0Ohw6IDo0OiA6BDpkOgQ6dDpkOjQ6IDpkOjQ6ZDp0OmQ6YDp8OmQ6dDpsOmQ6bDpoOnQ6cDpsOnQ6ZDp8OnQ6fDp4Oow6oDq8Oow6vDqwOrw6oDrAOqA6jDsIOow6sDrQOow60DsIOrA61DrQOrA6vDrUOrw6wDrUOsA6oDsIOtA61DsIOtQ6wDsIOwg7ADscOwg7BDsAOwg7EDsMOwg7FDsQOwg7GDsUOwg7HDsYOyw7QDtcOyw7tDtAOyw7UDu0Oyw7XDtQO1w7QDtgO1A7cDu0O1A7dDtwO1A7XDt0O1w7YDt0O2A7QDukO0A7tDukO3A7dDu0O3Q7YDukO3Q7pDu0O6Q7oDu8O6Q7tDusO6Q7rDuoO7Q7sDusO7Q7pDu8O7Q7vDu4O8w74Dv8O8w7/DvwO/w74DgAP+A7zDhIP8w78DhIP/A7/Dg0P/w4ADw0PAA/4DhIPEg/8Dg0PDQ8ADxIPEg8QDxcPEg8RDxAPEg8NDxQPEg8UDxMPDQ8VDxQPDQ8WDxUPDQ8SDxcPDQ8XDxYPGw8gDycPGw8nDyQPJw8gDygPIA8bDzoPGw8kDzoPJA8nDzUPJw8oDzUPKA8gDzoPOg8kDzUPNQ8oDzoPOg84Dz8POg85DzgPOg81DzwPOg88DzsPNQ89DzwPNQ8+Dz0PNQ86Dz8PNQ8/Dz4PQw9ID08PQw9PD0wPTw9ID1APSA9DD2IPQw9MD1QPQw9UD2IPTA9VD1QPTA9PD1UPTw9QD1UPUA9ID2IPVA9VD2IPVQ9QD2IPYg9gD2cPYg9hD2APYg9kD2MPYg9lD2QPYg9mD2UPYg9nD2YPaw9wD3cPaw93D3QPdw9wD3gPcA9rD4oPaw90D4oPdA93D4UPdw94D4UPeA9wD4oPig90D4UPhQ94D4oPig+ID48Pig+JD4gPig+FD4wPig+MD4sPhQ+ND4wPhQ+OD40PhQ+KD48PhQ+PD44Pkw+YD58Pkw+fD5wPnw+YD6APmA+TD7IPkw+cD7IPnA+fD60Pnw+gD60PoA+YD7IPsg+cD60PrQ+gD7IPsg+wD7cPsg+xD7APsg+tD7QPsg+0D7MPrQ+1D7QPrQ+2D7UPrQ+yD7cPrQ+3D7YPuw/ID8cPuw/HD8QPyA+7D9oPuw/ED9oPxA/HD9UPxw/ID9UP2g/ED9UP1Q/ID9oP2g/YD98P2g/ZD9gP2g/VD9wP2g/cD9sP1Q/dD9wP1Q/eD90P1Q/aD98P1Q/fD94P4w/pD+8P4w/sD+kP4w/vD+wP7w/pD/8P6Q/sDwUQ7A/1DwUQ7A/vD/UP7w//D/UP/w/pDwEQ6Q8FEAEQ9Q//DwUQ/w8AEAcQ/w8BEAAQARAFEAMQARADEAIQBRAEEAMQBRD/DwcQBRAHEAYQCxAQEBQQEBALECoQCxAUECoQFBAQECUQEBAYECUQGBAQECoQKhAUECUQJRAYECoQKhAoEC8QKhApECgQKhAlECwQKhAsECsQJRAtECwQJRAuEC0QJRAqEC8QJRAvEC4QMxA4EDwQOBAzEFIQMxA8EFIQPBA4EE0QOBBAEE0QQBA4EFIQUhA8EE0QTRBAEFIQUhBQEFcQUhBREFAQUhBNEFQQUhBUEFMQTRBVEFQQTRBWEFUQTRBSEFcQTRBXEFYQWxBhEGcQWxBkEGEQWxBnEGQQZxBhEHcQYRBkEH0QZBBtEH0QZBBnEG0QZxB3EG0QdxBhEHkQYRB9EHkQbRB3EH0QdxB4EH8QdxB5EHgQeRB9EHsQeRB7EHoQfRB8EHsQfRB3EH8QfRB/EH4QgxCJEI8QgxCMEIkQgxCPEIwQjxCJEJ8QiRCMEKUQjBCVEKUQjBCPEJUQjxCfEJUQnxCJEKEQiRClEKEQlRCfEKUQnxCgEKcQnxChEKAQoRClEKMQoRCjEKIQpRCkEKMQpRCfEKcQpRCnEKYQqxCwELQQsBCrEMoQqxC0EMoQtBCwEMUQyhC0EMUQxRCwEMoQyhDIEM8QyhDJEMgQyhDFEMwQyhDMEMsQxRDNEMwQxRDOEM0QxRDKEM8QxRDPEM4Q0xDgEN8Q0xDfENwQ4BDTEPAQ0xDcEPAQ3BDfEPAQ3xDgEPAQ8BDyEPEQ8BDzEPIQ8BD0EPMQ8BD1EPQQ8BD2EPUQ8BD3EPYQ+xAIEQcR+xAHEQQRCBH7EBgR+xAEERgRBBEHERgRBxEIERgRGBEaERkRGBEbERoRGBEcERsRGBEdERwRGBEeER0RGBEfER4RIxEpES8RIxEsESkRIxEvESwRLxEpET8RKREsEUURLBE1EUURLBEvETURLxE/ETURPxEpEUERKRFFEUERNRE/EUURPxFAEUcRPxFBEUARQRFFEUMRQRFDEUIRRRFEEUMRRRE/EUcRRRFHEUYRSxFREVcRSxFUEVERSxFXEVQRVxFREWcRURFUEW0RVBFdEW0RVBFXEV0RVxFnEV0RZxFREWkRURFtEWkRXRFnEW0RZxFoEW8RZxFpEWgRaRFtEWsRaRFrEWoRbRFsEWsRbRFnEW8RbRFvEW4RchF4EXwRchF8EZURfBGFEZURfBF4EYUReBGPEYURjxF4EZEReBFyEZERchGVEZERhRGPEZURjxGQEZcRjxGREZARkRGVEZMRkRGTEZIRlRGUEZMRlRGPEZcRlRGXEZYRmxGhEacRmxGkEaERmxGnEaQRoRGkEbkRpBGtEbkRpBGnEa0RpxGhEbkRrRGnEbkRuRG4Eb8RuRG7EboRuRG8EbsRuRGtEb0RuRG9EbwRrRG+Eb0RrRG5Eb8RrRG/Eb4RwxHJEc8RwxHMEckRwxHPEcwRyRHMEeERzBHVEeERzBHPEdURzxHJEeER1RHPEeER4RHgEecR4RHjEeIR4RHkEeMR4RHVEeUR4RHlEeQR1RHmEeUR1RHhEecR1RHnEeYR6xH0EfcR6xH3EfQR9xH0EQgS9BH3EQgSCBIKEgkSCBILEgoSCBIMEgsSCBINEgwSCBIOEg0SCBIPEg4SEhIfEhwSHxISEjASEhIcEjASHBIfEjASMBIyEjESMBIzEjISMBI0EjMSMBI1EjQSMBI2EjUSMBI3EjYSOhJHEkQSRxI6ElgSOhJEElgSRBJHElgSWBJaElkSWBJbEloSWBJcElsSWBJdElwSWBJeEl0SWBJfEl4SYxJsEm8SYxJvEmwSbxJsEoASbBJvEoASgBKCEoESgBKDEoISgBKEEoMSgBKFEoQSgBKGEoUSgBKHEoYSixKUEpASixKQEpQSkBKUEqkSlBKQEqkSqRKoEq8SqRKrEqoSqRKsEqsSqRKtEqwSqRKuEq0SqRKvEq4SshK/ErwSshK8EtESvBK/EtESvxKyEtES0RLQEtcS0RLTEtIS0RLUEtMS0RLVEtQS0RLWEtUS0RLXEtYS2xLkEucS2xLnEuQS5xLkEvgS5BLnEvgS+BL6EvkS+BL7EvoS+BL8EvsS+BL9EvwS+BL+Ev0S+BL/Ev4SAxMMEw8TAxMPEwwTDxMMEyATDBMPEyATIBMiEyETIBMjEyITIBMkEyMTIBMlEyQTIBMmEyUTIBMnEyYTKxM0EzATKxMwEzQTMBM0E0kTNBMwE0kTSRNIE08TSRNLE0oTSRNME0sTSRNNE0wTSRNOE00TSRNPE04TUxNYE1wTWBNTE3ATUxNcE3ATXBNYE3ATcBNyE3ETcBNzE3ITcBN0E3MTcBN1E3QTcBN2E3UTcBN3E3YTehOAE4QTgBN6E5gTehOEE5gThBOAE5gTmBOaE5kTmBObE5oTmBOcE5sTmBOdE5wTmBOeE50TmBOfE54ToxOvE6wToxOsE8ETrBOvE8ETrxOjE8ETwRPAE8cTwRPDE8ITwRPEE8MTwRPFE8QTwRPGE8UTwRPHE8YTyxPUE9cTyxPXE9QT1xPUE+gT1BPXE+gT6BPqE+kT6BPrE+oT6BPsE+sT6BPtE+wT6BPuE+0T6BPvE+4T8xP4E/wT+BPzExAU8xP8ExAU/BP4ExAUEBQSFBEUEBQTFBIUEBQUFBMUEBQVFBQUEBQWFBUUEBQXFBYUGxQgFCQUIBQbFDgUGxQkFDgUJBQgFDgUOBQ6FDkUOBQ7FDoUOBQ8FDsUOBQ9FDwUOBQ+FD0UOBQ/FD4UQxRPFEwUQxRMFGEUTBRPFGEUTxRDFGEUYRRgFGcUYRRjFGIUYRRkFGMUYRRlFGQUYRRmFGUUYRRnFGYUaxR3FHQUaxR0FIkUdBR3FIkUdxRrFIkUiRSIFI8UiRSLFIoUiRSMFIsUiRSNFIwUiRSOFI0UiRSPFI4U",Fir1:"AAACAAkAAgAEAAsABAAGAA0ABgAAAA8ADwAAABUAAAAJABUACQACABUAAgALABUACwAEABUABAANABUADQAGABUABgAPABUAGwAgACcAGwAhACAAGwAkACMAGwAlACQAGwAnACUAJwAgACgAJwAoAC8AIAAhACgAIQAbADoAGwAjADoAIwAkACwAIwAsADoAJAAlAC0AJAAtACwAJQAnAC0AJwAvAC0ALwAoADAAKAAhADAAIQA6ADAALAAtADUALAA1ADoALQAvADAALQAwADUAMAA4AD8AMAA5ADgAMAA6ADkAOgA8ADsAOgA1AD0AOgA9ADwANQA+AD0ANQAwAD8ANQA/AD4AQwBIAE8AQwBJAEgAQwBMAEsAQwBNAEwAQwBPAE0ATwBIAFAATwBQAFcASABJAFAASQBDAGIAQwBLAGIASwBMAFQASwBUAGIATABNAFUATABVAFQATQBPAFUATwBXAFUAVwBQAFgAUABJAFgASQBiAFgAVABVAF0AVABdAGIAVQBXAFgAVQBYAF0AWABgAGcAWABhAGAAWABiAGEAYgBkAGMAYgBdAGUAYgBlAGQAXQBmAGUAXQBYAGcAXQBnAGYAawBwAHcAawBxAHAAawB0AHMAawB1AHQAawB3AHUAdwBwAHgAdwB4AH8AcABxAHgAawBzAIMAcwB0AHwAcwB8AIMAdAB1AH0AdAB9AHwAdQB3AH4AdQB+AH0AdwB/AH4AfwB4AIcAeABxAIkAeACJAIcAcQBrAIkAawCDAIkAfAB9AIUAfACFAIMAfQB+AIUAfgB/AIcAfgCHAIUAhwCIAI8AhwCJAIgAiQCDAIsAiQCLAIoAgwCMAIsAgwCFAI0AgwCNAIwAhQCOAI0AhQCHAI8AhQCPAI4AkwCYAJ8AkwCZAJgAkwCcAJsAkwCdAJwAkwCfAJ0AnwCYAKAAnwCgAKcAmACZAKAAmQCTALIAkwCbALIAmwCcAKQAmwCkALIAnACdAKUAnAClAKQAnQCfAKYAnQCmAKUAnwCnAKYApwCgAKgAoACZAKgAmQCyAKgApAClAK0ApACtALIApQCmAK0ApgCnAKgApgCoAK0AqACwALcAqACxALAAqACyALEAsgC0ALMAsgCtALUAsgC1ALQArQC2ALUArQCoALcArQC3ALYAuwDAAMcAuwDBAMAAuwDCAMEAuwDDAMIAuwDEAMMAuwDFAMQAuwDGAMUAuwDHAMYAxwDAAMgAxwDIAM8AwADBAMgAwgDDANMAwwDEAMwAwwDMANMAxADFAM0AxADNAMwAxQDGAM4AxQDOAM0AxgDHAM8AxgDPAM4AzwDIANcAyADBANkAyADZANcAwQDCANkAwgDTANkAzADNANUAzADVANMAzQDOANUAzgDPANcAzgDXANUA1wDYAN8A1wDZANgA2QDTANsA2QDbANoA0wDcANsA0wDVAN0A0wDdANwA1QDeAN0A1QDXAN8A1QDfAN4A4wDoAO8A4wDpAOgA4wDsAOsA4wDtAOwA4wDuAO0A4wDvAO4A7wDoAPAA7wDwAPcA6ADpAPAA6QDjAPsA4wDrAPsA6wDsAPQA6wD0APsA7ADtAPUA7AD1APQA7QDuAPYA7QD2APUA7gDvAPcA7gD3APYA9wDwAPgA8ADpAPgA6QD7APgA9AD1AP0A9AD9APsA9QD2AP0A9gD3APgA9gD4AP0A+AAAAQcB+AABAQAB+AD7AAIB+AACAQEB+wADAQIB+wAEAQMB+wD9AAUB+wAFAQQB/QAGAQUB/QD4AAcB/QAHAQYBCwEQARcBCwERARABCwESAREBCwETARIBCwEUARMBCwEVARQBCwEWARUBCwEXARYBFwEQARgBFwEYAR8BEAERARgBEgETASMBEwEUARwBEwEcASMBFAEVAR0BFAEdARwBFQEWAR4BFQEeAR0BFgEXAR8BFgEfAR4BHwEYAScBGAERASkBGAEpAScBEQESASkBEgEjASkBHAEdASUBHAElASMBHQEeASUBHgEfAScBHgEnASUBJwEoAS8BJwEpASgBKQEjASsBKQErASoBIwEsASsBIwElAS0BIwEtASwBJQEuAS0BJQEnAS8BJQEvAS4BMwE4AT8BMwE5ATgBMwE6ATkBMwE7AToBMwE8ATsBMwE9ATwBMwE+AT0BMwE/AT4BPwE4AUABPwFAAUcBOAE5AUABOgE7AUsBOwE8AUQBOwFEAUsBPAE9AUUBPAFFAUQBPQE+AUYBPQFGAUUBPgE/AUcBPgFHAUYBRwFAAU8BQAE5AVEBQAFRAU8BOQE6AVEBOgFLAVEBRAFFAU0BRAFNAUsBRQFGAU0BRgFHAU8BRgFPAU0BTwFQAVcBTwFRAVABUQFLAVMBUQFTAVIBSwFUAVMBSwFNAVUBSwFVAVQBTQFWAVUBTQFPAVcBTQFXAVYBWwFgAWcBWwFhAWABWwFkAWMBWwFlAWQBWwFmAWUBWwFnAWYBZwFgAWgBZwFoAW8BYAFhAWgBYQFbAXMBWwFjAXMBYwFkAWwBYwFsAXMBZAFlAW0BZAFtAWwBZQFmAW4BZQFuAW0BZgFnAW8BZgFvAW4BbwFoAXABaAFhAXABYQFzAXABbAFtAXUBbAF1AXMBbQFuAXUBbgFvAXABbgFwAXUBcAF4AX8BcAF5AXgBcAFzAXoBcAF6AXkBcwF7AXoBcwF8AXsBcwF1AX0BcwF9AXwBdQF+AX0BdQFwAX8BdQF/AX4BgwGIAY8BgwGJAYgBgwGKAYkBgwGLAYoBgwGMAYsBgwGNAYwBgwGOAY0BgwGPAY4BjwGIAZABjwGQAZcBiAGJAZABigGLAZsBiwGMAZQBiwGUAZsBjAGNAZUBjAGVAZQBjQGOAZYBjQGWAZUBjgGPAZcBjgGXAZYBlwGQAZ8BkAGJAaEBkAGhAZ8BiQGKAaEBigGbAaEBlAGVAZ0BlAGdAZsBlQGWAZ0BlgGXAZ8BlgGfAZ0BnwGgAacBnwGhAaABoQGbAaMBoQGjAaIBmwGkAaMBmwGdAaUBmwGlAaQBnQGmAaUBnQGfAacBnQGnAaYBqwGwAbcBqwGxAbABqwG0AbMBqwG1AbQBqwG2AbUBqwG3AbYBtwGwAbgBtwG4Ab8BsAGxAbgBsQGrAcMBqwGzAcMBswG0AbwBswG8AcMBtAG1Ab0BtAG9AbwBtQG2Ab4BtQG+Ab0BtgG3Ab8BtgG/Ab4BvwG4AcABuAGxAcABsQHDAcABvAG9AcUBvAHFAcMBvQG+AcUBvgG/AcABvgHAAcUBwAHIAc8BwAHJAcgBwAHDAcoBwAHKAckBwwHLAcoBwwHMAcsBwwHFAc0BwwHNAcwBxQHOAc0BxQHAAc8BxQHPAc4B0wHYAd8B0wHZAdgB0wHcAdsB0wHdAdwB0wHfAd0B3wHYAeAB3wHgAecB2AHZAeAB2QHTAesB0wHbAesB2wHcAeQB2wHkAesB3AHdAeUB3AHlAeQB3QHfAeYB3QHmAeUB3wHnAeYB5wHgAegB4AHZAegB2QHrAegB5AHlAe0B5AHtAesB5QHmAe0B5gHnAegB5gHoAe0B6AHwAfcB6AHxAfAB6AHrAfIB6AHyAfEB6wHzAfIB6wH0AfMB6wHtAfUB6wH1AfQB7QH2AfUB7QHoAfcB7QH3AfYB+wEAAgcC+wEBAgAC+wEEAgMC+wEFAgQC+wEHAgUCBwIAAggCBwIIAg8CAAIBAggCAQL7ARMC+wEDAhMCAwIEAgwCAwIMAhMCBAIFAg0CBAINAgwCBQIHAg4CBQIOAg0CBwIPAg4CDwIIAhACCAIBAhACAQITAhACDAINAhUCDAIVAhMCDQIOAhUCDgIPAhACDgIQAhUCEAIYAh8CEAIZAhgCEAITAhoCEAIaAhkCEwIbAhoCEwIcAhsCEwIVAh0CEwIdAhwCFQIeAh0CFQIQAh8CFQIfAh4CIwIoAi8CIwIpAigCIwIsAisCIwItAiwCIwIvAi0CLwIoAjACLwIwAjcCKAIpAjACKQIjAjsCIwIrAjsCKwIsAjQCKwI0AjsCLAItAjUCLAI1AjQCLQIvAjYCLQI2AjUCLwI3AjYCNwIwAjgCMAIpAjgCKQI7AjgCNAI1Aj0CNAI9AjsCNQI2Aj0CNgI3AjgCNgI4Aj0COAJAAkcCOAJBAkACOAI7AkICOAJCAkECOwJDAkICOwJEAkMCOwI9AkUCOwJFAkQCPQJGAkUCPQI4AkcCPQJHAkYCSwJQAlcCSwJRAlACSwJUAlMCSwJVAlQCSwJXAlUCVwJQAlgCVwJYAl8CUAJRAlgCUQJLAmMCSwJTAmMCUwJUAlwCUwJcAmMCVAJVAl0CVAJdAlwCVQJXAl4CVQJeAl0CVwJfAl4CXwJYAmACWAJRAmACUQJjAmACXAJdAmUCXAJlAmMCXQJeAmUCXgJfAmACXgJgAmUCYAJoAm8CYAJpAmgCYAJjAmoCYAJqAmkCYwJrAmoCYwJsAmsCYwJlAm0CYwJtAmwCZQJuAm0CZQJgAm8CZQJvAm4CcwJ4An8CcwJ5AngCcwJ8AnsCcwJ9AnwCcwJ/An0CfwJ4AoACfwKAAocCeAJ5AoACcwJ7AosCewJ8AoQCewKEAosCfAJ9AoUCfAKFAoQCfQJ/AoYCfQKGAoUCfwKHAoYChwKAAo8CgAJ5ApECgAKRAo8CeQJzApECcwKLApEChAKFAo0ChAKNAosChQKGAo0ChgKHAo8ChgKPAo0CjwKQApcCjwKRApACkQKLApMCkQKTApICiwKUApMCiwKNApUCiwKVApQCjQKWApUCjQKPApcCjQKXApYCmwKgAqcCmwKhAqACmwKkAqMCmwKlAqQCmwKnAqUCpwKgAqgCpwKoAq8CoAKhAqgCoQKbAroCmwKjAroCowKkAqwCowKsAroCpAKlAq0CpAKtAqwCpQKnAq4CpQKuAq0CpwKvAq4CrwKoArACqAKhArACoQK6ArACrAKtArUCrAK1AroCrQKuArUCrgKvArACrgKwArUCsAK4Ar8CsAK5ArgCsAK6ArkCugK8ArsCugK1Ar0CugK9ArwCtQK+Ar0CtQKwAr8CtQK/Ar4CwwLIAs8CwwLJAsgCwwLMAssCwwLNAswCwwLPAs0CzwLIAtACzwLQAtcCyALJAtACyQLDAuICwwLLAuICywLMAtQCywLUAuICzALNAtUCzALVAtQCzQLPAtUCzwLXAtUC1wLQAtgC0ALJAtgCyQLiAtgC1ALVAt0C1ALdAuIC1QLXAtgC1QLYAt0C2ALgAucC2ALhAuAC2ALiAuEC4gLkAuMC4gLdAuUC4gLlAuQC3QLmAuUC3QLYAucC3QLnAuYC6wLwAvcC6wLxAvAC6wL0AvMC6wL1AvQC6wL3AvUC9wLwAvgC9wL4Av8C8ALxAvgC8QLrAgoD6wLzAgoD8wL0AvwC8wL8AgoD9AL1Av0C9AL9AvwC9QL3Av0C9wL/Av0C/wL4AgAD+ALxAgAD8QIKAwAD/AL9AgUD/AIFAwoD/QL/AgAD/QIAAwUDAAMIAw8DAAMJAwgDAAMKAwkDCgMMAwsDCgMFAw0DCgMNAwwDBQMOAw0DBQMAAw8DBQMPAw4DEwMYAx8DEwMZAxgDEwMcAxsDEwMdAxwDEwMfAx0DHwMYAyADHwMgAycDGAMZAyADEwMbAysDGwMcAyQDGwMkAysDHAMdAyUDHAMlAyQDHQMfAyUDHwMnAyUDJwMgAy8DIAMZAzEDIAMxAy8DGQMTAzEDEwMrAzEDJAMlAzUDJAM1AysDJQMnAy8DJQMvAzUDLwMwAzcDLwMxAzADMQMrAzMDMQMzAzIDKwM0AzMDKwM1AzQDNQMvAzcDNQM3AzYDOwNAA0cDOwNBA0ADOwNEA0MDOwNFA0QDOwNHA0UDRwNAA0gDRwNIA08DQANBA0gDOwNDA1MDQwNEA0wDQwNMA1MDRANFA00DRANNA0wDRQNHA00DRwNPA00DTwNIA1cDSANBA1kDSANZA1cDQQM7A1kDOwNTA1kDTANNA1UDTANVA1MDTQNPA1cDTQNXA1UDVwNYA18DVwNZA1gDWQNTA1sDWQNbA1oDUwNcA1sDUwNVA10DUwNdA1wDVQNeA10DVQNXA18DVQNfA14DYwNoA28DYwNpA2gDYwNsA2sDYwNtA2wDYwNvA20DbwNoA3ADbwNwA3cDaANpA3ADYwNrA3sDawNsA3QDawN0A3sDbANtA3UDbAN1A3QDbQNvA3YDbQN2A3UDbwN3A3YDdwNwA38DcANpA4EDcAOBA38DaQNjA4EDYwN7A4EDdAN1A30DdAN9A3sDdQN2A30DdgN3A38DdgN/A30DfwOAA4cDfwOBA4ADgQN7A4MDgQODA4IDewOEA4MDewN9A4UDewOFA4QDfQOGA4UDfQN/A4cDfQOHA4YDiwOQA5cDiwORA5ADiwOUA5MDiwOVA5QDiwOXA5UDlwOQA5gDlwOYA58DkAORA5gDiwOTA6MDkwOUA5wDkwOcA6MDlAOVA50DlAOdA5wDlQOXA50DlwOfA50DnwOYA6cDmAORA6kDmAOpA6cDkQOLA6kDiwOjA6kDnAOdA60DnAOtA6MDnQOfA6cDnQOnA60DpwOoA68DpwOpA6gDqQOjA6sDqQOrA6oDowOsA6sDowOtA6wDrQOnA68DrQOvA64DswO4A78DswO5A7gDswO8A7sDswO9A7wDswO/A70DvwO4A8ADvwPAA8cDuAO5A8ADuQOzA9IDswO7A9IDuwO8A8QDuwPEA9IDvAO9A8UDvAPFA8QDvQO/A8UDvwPHA8UDxwPAA8gDwAO5A8gDuQPSA8gDxAPFA9IDxQPHA8gDxQPIA9IDyAPQA9cDyAPRA9ADyAPSA9ED0gPUA9MD0gPVA9QD0gPWA9UD0gPIA9cD0gPXA9YD2wPgA+cD2wPhA+AD2wPkA+MD2wPlA+QD2wPnA+UD5wPgA+gD5wPoA+8D4APhA+gD2wPjA/MD4wPkA+wD4wPsA/MD5APlA+0D5APtA+wD5QPnA+0D5wPvA+0D7wPoA/cD6APhA/kD6AP5A/cD4QPbA/kD2wPzA/kD7APtA/0D7AP9A/MD7QPvA/cD7QP3A/0D9wP4A/8D9wP5A/gD+QPzA/sD+QP7A/oD8wP8A/sD8wP9A/wD/QP3A/8D/QP/A/4DAwQIBA8EAwQJBAgEAwQMBAsEAwQNBAwEAwQPBA0EDwQIBBAEDwQQBBcECAQJBBAECQQDBCIEAwQLBCIECwQMBBQECwQUBCIEDAQNBBUEDAQVBBQEDQQPBBUEDwQXBBUEFwQQBCIEEAQJBCIEFAQVBCIEFQQXBCIEIgQgBCcEIgQhBCAEIgQkBCMEIgQlBCQEIgQmBCUEIgQnBCYEKwQwBDcEKwQxBDAEKwQ0BDMEKwQ1BDQEKwQ3BDUENwQwBDgENwQ4BD8EMAQxBDgEKwQzBEMEMwQ0BDwEMwQ8BEMENAQ1BD0ENAQ9BDwENQQ3BD0ENwQ/BD0EPwQ4BEkEOAQxBEkEMQQrBEkEKwRDBEkEPAQ9BE0EPARNBEMEPQQ/BEkEPQRJBE0ESQRIBE8ESQRDBEsESQRLBEoEQwRMBEsEQwRNBEwETQRJBE8ETQRPBE4EUwRYBF8EUwRZBFgEUwRcBFsEUwRdBFwEUwRfBF0EXwRYBGAEWARZBGAEWQRTBHIEUwRbBHIEWwRcBGQEWwRkBHIEXARdBGUEXARlBGQEXQRfBGUEXwRgBGUEYARZBHIEZARlBHIEZQRgBHIEcgRwBHcEcgRxBHAEcgR0BHMEcgR1BHQEcgR2BHUEcgR3BHYEewSABIcEewSBBIAEewSEBIMEewSFBIQEewSHBIUEhwSABIgEhwSIBI8EgASBBIgEgQR7BJoEewSDBJoEgwSEBIwEgwSMBJoEhASFBI0EhASNBIwEhQSHBI0EhwSPBI0EjwSIBJAEiASBBJAEgQSaBJAEjASNBJoEjQSPBJAEjQSQBJoEkASYBJ8EkASZBJgEkASaBJkEmgScBJsEmgSdBJwEmgSeBJ0EmgSQBJ8EmgSfBJ4EowSoBK8EowSpBKgEowSsBKsEowStBKwEowSvBK0ErwSoBLAErwSwBLcEqASpBLAEqQSjBMIEowSrBMIEqwSsBLQEqwS0BMIErAStBLUErAS1BLQErQSvBLUErwS3BLUEtwSwBLgEsASpBLgEqQTCBLgEtAS1BMIEtQS3BLgEtQS4BMIEuATABMcEuATBBMAEuATCBMEEwgTEBMMEwgTFBMQEwgTGBMUEwgS4BMcEwgTHBMYEywTQBNcEywTRBNAEywTUBNMEywTVBNQEywTXBNUE1wTQBNgE1wTYBN8E0ATRBNgE0QTLBOoEywTTBOoE0wTUBNwE0wTcBOoE1ATVBN0E1ATdBNwE1QTXBN0E1wTfBN0E3wTYBOAE2ATRBOAE0QTqBOAE3ATdBOUE3ATlBOoE3QTfBOAE3QTgBOUE4AToBO8E4ATpBOgE4ATqBOkE6gTsBOsE6gTlBO0E6gTtBOwE5QTuBO0E5QTgBO8E5QTvBO4E8wT4BP8E8wT5BPgE8wT8BPsE8wT9BPwE8wT/BP0E/wT4BAAF/wQABQcF+AT5BAAF8wT7BAsF+wT8BAQF+wQEBQsF/AT9BAUF/AQFBQQF/QT/BAUF/wQHBQUFBwUABQ8FAAX5BBEFAAURBQ8F+QTzBBEF8wQLBREFBAUFBQ0FBAUNBQsFBQUHBQ8FBQUPBQ0FDwUQBRcFDwURBRAFEQULBRMFEQUTBRIFCwUUBRMFCwUNBRUFCwUVBRQFDQUWBRUFDQUPBRcFDQUXBRYFGwUgBScFGwUhBSAFGwUkBSMFGwUlBSQFGwUnBSUFJwUgBSgFJwUoBS8FIAUhBSgFGwUjBTMFIwUkBSwFIwUsBTMFJAUlBS0FJAUtBSwFJQUnBS4FJQUuBS0FJwUvBS4FLwUoBTcFKAUhBTkFKAU5BTcFIQUbBTkFGwUzBTkFLAUtBTUFLAU1BTMFLQUuBTUFLgUvBTcFLgU3BTUFNwU4BT8FNwU5BTgFOQUzBTsFOQU7BToFMwU8BTsFMwU1BT0FMwU9BTwFNQU+BT0FNQU3BT8FNQU/BT4FQwVIBU8FQwVJBUgFQwVMBUsFQwVNBUwFQwVPBU0FTwVIBVAFTwVQBVcFSAVJBVAFSQVDBWIFQwVLBWIFSwVMBVQFSwVUBWIFTAVNBVUFTAVVBVQFTQVPBVYFTQVWBVUFTwVXBVYFVwVQBVgFUAVJBVgFSQViBVgFVAVVBV0FVAVdBWIFVQVWBV0FVgVXBVgFVgVYBV0FWAVgBWcFWAVhBWAFWAViBWEFYgVkBWMFYgVdBWUFYgVlBWQFXQVmBWUFXQVYBWcFXQVnBWYFawVwBXcFawVxBXAFawV0BXMFawV1BXQFawV3BXUFdwVwBXgFdwV4BX8FcAVxBXgFcQVrBYoFawVzBYoFcwV0BXwFcwV8BYoFdAV1BX0FdAV9BXwFdQV3BX0FdwV/BX0FfwV4BYAFeAVxBYAFcQWKBYAFfAV9BYUFfAWFBYoFfQV/BYAFfQWABYUFgAWIBY8FgAWJBYgFgAWKBYkFigWMBYsFigWFBY0FigWNBYwFhQWOBY0FhQWABY8FhQWPBY4FkwWYBZ8FkwWZBZgFkwWcBZsFkwWdBZwFkwWfBZ0FnwWYBaAFnwWgBacFmAWZBaAFmQWTBbIFkwWbBbIFmwWcBaQFmwWkBbIFnAWdBaUFnAWlBaQFnQWfBaUFnwWnBaUFpwWgBagFoAWZBagFmQWyBagFpAWlBa0FpAWtBbIFpQWnBagFpQWoBa0FqAWwBbcFqAWxBbAFqAWyBbEFsgW0BbMFsgWtBbUFsgW1BbQFrQW2BbUFrQWoBbcFrQW3BbYFuwXABccFuwXBBcAFuwXEBcMFuwXFBcQFuwXHBcUFxwXABcgFxwXIBc8FwAXBBcgFuwXDBdMFwwXEBcwFwwXMBdMFxAXFBc0FxAXNBcwFxQXHBc0FxwXPBc0FzwXIBdcFyAXBBdkFyAXZBdcFwQW7BdkFuwXTBdkFzAXNBdUFzAXVBdMFzQXPBdcFzQXXBdUF1wXYBd8F1wXZBdgF2QXTBdsF2QXbBdoF0wXcBdsF0wXVBd0F0wXdBdwF1QXeBd0F1QXXBd8F1QXfBd4F4wXoBe8F4wXpBegF4wXsBesF4wXtBewF4wXvBe0F7wXoBfAF7wXwBfcF6AXpBfAF4wXrBfsF6wXsBfQF6wX0BfsF7AXtBfUF7AX1BfQF7QXvBfUF7wX3BfUF9wXwBf8F8AXpBQEG8AUBBv8F6QXjBQEG4wX7BQEG9AX1Bf0F9AX9BfsF9QX3Bf8F9QX/Bf0F/wUABgcG/wUBBgAGAQb7BQMGAQYDBgIG+wUEBgMG+wX9BQUG+wUFBgQG/QUGBgUG/QX/BQcG/QUHBgYGCwYQBhcGCwYRBhAGCwYSBhEGCwYTBhIGCwYUBhMGCwYVBhQGCwYXBhUGFwYQBhgGFwYYBh8GEAYRBhgGEgYTBiMGEwYUBhwGEwYcBiMGFAYVBh0GFAYdBhwGFQYXBh4GFQYeBh0GFwYfBh4GHwYYBicGGAYRBikGGAYpBicGEQYSBikGEgYjBikGHAYdBiUGHAYlBiMGHQYeBiUGHgYfBicGHgYnBiUGJwYoBi8GJwYpBigGKQYjBisGKQYrBioGIwYsBisGIwYlBi0GIwYtBiwGJQYuBi0GJQYnBi8GJQYvBi4GMwY4Bj8GMwY5BjgGMwY6BjkGMwY7BjoGMwY8BjsGMwY9BjwGMwY/Bj0GPwY4BkAGPwZABkcGOAY5BkAGOgY7BksGOwY8BkQGOwZEBksGPAY9BkUGPAZFBkQGPQY/BkYGPQZGBkUGPwZHBkYGRwZABk8GQAY5BlEGQAZRBk8GOQY6BlEGOgZLBlEGRAZFBk0GRAZNBksGRQZGBk0GRgZHBk8GRgZPBk0GTwZQBlcGTwZRBlAGUQZLBlMGUQZTBlIGSwZUBlMGSwZNBlUGSwZVBlQGTQZWBlUGTQZPBlcGTQZXBlYGWwZgBmcGWwZhBmAGWwZkBmMGWwZlBmQGWwZnBmUGZwZgBmgGZwZoBm8GYAZhBmgGWwZjBnMGYwZkBmwGYwZsBnMGZAZlBm0GZAZtBmwGZQZnBm4GZQZuBm0GZwZvBm4GbwZoBncGaAZhBnkGaAZ5BncGYQZbBnkGWwZzBnkGbAZtBnUGbAZ1BnMGbQZuBnUGbgZvBncGbgZ3BnUGdwZ4Bn8GdwZ5BngGeQZzBnsGeQZ7BnoGcwZ8BnsGcwZ1Bn0GcwZ9BnwGdQZ+Bn0GdQZ3Bn8GdQZ/Bn4GgwaIBo8GgwaJBogGgwaMBosGgwaNBowGgwaPBo0GjwaIBpAGjwaQBpcGiAaJBpAGgwaLBpsGiwaMBpQGiwaUBpsGjAaNBpUGjAaVBpQGjQaPBpYGjQaWBpUGjwaXBpYGlwaQBp8GkAaJBqEGkAahBp8GiQaDBqEGgwabBqEGlAaVBp0GlAadBpsGlQaWBp0GlgaXBp8GlgafBp0GnwagBqcGnwahBqAGoQabBqMGoQajBqIGmwakBqMGmwadBqUGmwalBqQGnQamBqUGnQafBqcGnQanBqYGqwawBrcGqwaxBrAGqwa0BrMGqwa1BrQGqwa3BrUGtwawBrgGtwa4Br8GsAaxBrgGsQarBsoGqwazBsoGswa0BrwGswa8BsoGtAa1Br0GtAa9BrwGtQa3Br0Gtwa/Br0Gvwa4BsAGuAaxBsAGsQbKBsAGvAa9BsoGvQa/BsAGvQbABsoGwAbIBs8GwAbJBsgGwAbKBskGygbMBssGygbNBswGygbOBs0GygbABs8GygbPBs4G0wbYBt8G0wbZBtgG0wbcBtsG0wbdBtwG0wbfBt0G3wbYBuAG3wbgBucG2AbZBuAG2QbTBvIG0wbbBvIG2wbcBuQG2wbkBvIG3AbdBuUG3AblBuQG3QbfBuUG3wbnBuUG5wbgBugG4AbZBugG2QbyBugG5AblBvIG5QbnBugG5QboBvIG6AbwBvcG6AbxBvAG6AbyBvEG8gb0BvMG8gb1BvQG8gb2BvUG8gboBvcG8gb3BvYG+wYABwcH+wYBBwAH+wYEBwMH+wYFBwQH+wYHBwUHBwcABwgHBwcIBw8HAAcBBwgHAQf7BhoH+wYDBxoHAwcEBwwHAwcMBxoHBAcFBw0HBAcNBwwHBQcHBw0HBwcPBw0HDwcIBxAHCAcBBxAHAQcaBxAHDAcNBxUHDAcVBxoHDQcPBxAHDQcQBxUHEAcYBx8HEAcZBxgHEAcaBxkHGgccBxsHGgcVBx0HGgcdBxwHFQceBx0HFQcQBx8HFQcfBx4HIwcoBy8HIwcpBygHIwcsBysHIwctBywHIwcvBy0HLwcoBzAHLwcwBzcHKAcpBzAHKQcjB0IHIwcrB0IHKwcsBzQHKwc0B0IHLActBzUHLAc1BzQHLQcvBzUHLwc3BzUHNwcwBzgHMAcpBzgHKQdCBzgHNAc1Bz0HNAc9B0IHNQc3BzgHNQc4Bz0HOAdAB0cHOAdBB0AHOAdCB0EHQgdEB0MHQgc9B0UHQgdFB0QHPQdGB0UHPQc4B0cHPQdHB0YHSwdQB1cHSwdRB1AHSwdUB1MHSwdVB1QHSwdXB1UHVwdQB1gHVwdYB18HUAdRB1gHUQdLB2oHSwdTB2oHUwdUB1wHUwdcB2oHVAdVB10HVAddB1wHVQdXB10HVwdfB10HXwdYB2AHWAdRB2AHUQdqB2AHXAddB2oHXQdfB2AHXQdgB2oHYAdoB28HYAdpB2gHYAdqB2kHagdsB2sHagdtB2wHagduB20HagdgB28HagdvB24Hcwd4B38Hcwd5B3gHcwd8B3sHcwd9B3wHcwd/B30Hfwd4B4AHfweAB4cHeAd5B4AHeQdzB5IHcwd7B5IHewd8B4QHeweEB5IHfAd9B4UHfAeFB4QHfQd/B4UHfweHB4UHhweAB4gHgAd5B4gHeQeSB4gHhAeFB5IHhQeHB4gHhQeIB5IHiAeQB5cHiAeRB5AHiAeSB5EHkgeUB5MHkgeVB5QHkgeWB5UHkgeIB5cHkgeXB5YHmwegB6cHmwejB6AHmwekB6MHmwenB6QHpwegB6gHoAejB7oHowekB6wHowesB7oHpAetB6wHpAenB60HpweoB60HqAegB7oHrAetB7oHrQeoB7oHuge4B78Huge5B7gHuge8B7sHuge9B7wHuge+B70Huge/B74HwwfIB88HwwflB8gHwwfMB+UHwwfPB8wHzwfIB9AHzAfUB+UHzAfVB9QHzAfPB9UHzwfQB9UH0AfIB+EHyAflB+EH1AfVB+UH1QfQB+EH1QfhB+UH4QfgB+cH4QflB+MH4QfjB+IH5QfkB+MH5QfhB+cH5QfnB+YH6wfwB/cH6wfzB/AH6wf0B/MH6wf3B/QH9wfwB/gH8AfzBwoI8wf0B/wH8wf8BwoI9Af9B/wH9Af3B/0H9wf4B/0H+AfwBwoI/Af9BwoI/Qf4BwoICggICA8ICggJCAgICggMCAsICggNCAwICggOCA0ICggPCA4IEwgYCB8IEwg1CBgIEwgcCDUIEwgfCBwIHwgYCCAIHAgkCDUIHAglCCQIHAgfCCUIHwggCCUIIAgYCDEIGAg1CDEIJAglCDUIJQggCDEIJQgxCDUIMQgwCDcIMQg1CDMIMQgzCDIINQg0CDMINQgxCDcINQg3CDYIOwhACEcIOwhHCEQIRwhACEgIQAg7CFoIOwhECFoIRAhMCFoIRAhNCEwIRAhHCE0IRwhICE0ISAhACFoITAhNCFoITQhICFoIWghYCF8IWghZCFgIWghcCFsIWghdCFwIWgheCF0IWghfCF4IYwhoCG8IYwiFCGgIYwhsCIUIYwhvCGwIbwhoCHAIbAh0CIUIbAh1CHQIbAhvCHUIbwhwCHUIcAhoCIEIaAiFCIEIdAh1CIUIdQhwCIEIdQiBCIUIgQiACIcIgQiFCIMIgQiDCIIIhQiECIMIhQiBCIcIhQiHCIYIiwiQCJcIiwiRCJAIiwiUCJMIiwiVCJQIiwiXCJUIlwiQCJgIkAiRCJgIkQiLCKoIiwiTCKoIkwiUCJwIkwicCKoIlAiVCJ0IlAidCJwIlQiXCJ0IlwiYCJ0ImAiRCKoInAidCKoInQiYCKoIqgioCK8IqgipCKgIqgisCKsIqgitCKwIqgiuCK0IqgivCK4Iswi4CL8Iswi5CLgIswi8CLsIswi9CLwIswi/CL0Ivwi4CMAIuAi5CMAIuQizCNIIswi7CNIIuwi8CMQIuwjECNIIvAi9CMUIvAjFCMQIvQi/CMUIvwjACMUIwAi5CNIIxAjFCNIIxQjACNII0gjQCNcI0gjRCNAI0gjUCNMI0gjVCNQI0gjWCNUI0gjXCNYI2wjgCOcI2wjjCOAI2wjkCOMI2wjnCOQI5wjgCOgI4AjjCPoI4wjkCOwI4wjsCPoI5AjtCOwI5AjnCO0I5wjoCO0I6AjgCPoI7AjtCPoI7QjoCPoI+gj4CP8I+gj5CPgI+gj8CPsI+gj9CPwI+gj+CP0I+gj/CP4IAwkICQ8JAwkLCQgJAwkMCQsJAwkPCQwJDwkICRAJCAkLCSIJCwkMCRQJCwkUCSIJDAkVCRQJDAkPCRUJDwkQCRUJEAkICSIJFAkVCSIJFQkQCSIJIgkgCScJIgkhCSAJIgkkCSMJIgklCSQJIgkmCSUJIgknCSYJKwkwCTcJKwkxCTAJKwk0CTMJKwk1CTQJKwk3CTUJNwkwCTgJMAkxCTgJMQkrCUoJKwkzCUoJMwk0CTwJMwk8CUoJNAk1CT0JNAk9CTwJNQk3CT0JNwk4CT0JOAkxCUoJPAk9CUoJPQk4CUoJSglICU8JSglJCUgJSglMCUsJSglNCUwJSglOCU0JSglPCU4JUwlYCV8JUwlZCVgJUwlcCVsJUwldCVwJUwlfCV0JXwlYCWAJWAlZCWAJWQlTCXIJUwlbCXIJWwlcCWQJWwlkCXIJXAldCWUJXAllCWQJXQlfCWUJXwlgCWUJYAlZCXIJZAllCXIJZQlgCXIJcglwCXcJcglxCXAJcgl0CXMJcgl1CXQJcgl2CXUJcgl3CXYJewmACYcJewmdCYAJewmECZ0JewmHCYQJhwmACYgJhAmMCZ0JhAmNCYwJhAmHCY0JhwmICY0JiAmACZkJgAmdCZkJjAmNCZ0JjQmICZkJjQmZCZ0JmQmYCZ8JmQmdCZsJmQmbCZoJnQmcCZsJnQmZCZ8JnQmfCZ4JowmoCa8JowmvCawJrwmoCbAJqAmjCcIJowmsCcIJrAm0CcIJrAm1CbQJrAmvCbUJrwmwCbUJsAmoCcIJtAm1CcIJtQmwCcIJwgnACccJwgnBCcAJwgnECcMJwgnFCcQJwgnGCcUJwgnHCcYJywnQCdcJywnRCdAJywnUCdMJywnXCdQJ1wnQCdgJ0AnRCdgJywnTCeMJ0wnUCdwJ0wncCeMJ1AndCdwJ1AnXCd0J1wnYCd0J2AnRCekJ0QnLCekJywnjCekJ3AndCe0J3AntCeMJ3QnYCekJ3QnpCe0J6QnoCe8J6QnjCesJ6QnrCeoJ4wnsCesJ4wntCewJ7QnpCe8J7QnvCe4J8wn4Cf8J8wn5CfgJ8wn8CfsJ8wn/CfwJ/wn4CQAK+An5CQAK+QnzCRIK8wn7CRIK+wn8CQQK+wkEChIK/AkFCgQK/An/CQUK/wkACgUKAAr5CRIKBAoFChIKBQoAChIKEgoQChcKEgoRChAKEgoUChMKEgoVChQKEgoWChUKEgoXChYKGwogCicKGwonCiQKJwogCigKIAobCjoKGwokCjoKJAosCjoKJAotCiwKJAonCi0KJwooCi0KKAogCjoKLAotCjoKLQooCjoKOgo4Cj8KOgo5CjgKOgo8CjsKOgo9CjwKOgo+Cj0KOgo/Cj4KQwpICk8KQwplCkgKQwpMCmUKQwpPCkwKTwpIClAKTApUCmUKTApVClQKTApPClUKTwpQClUKUApICmEKSAplCmEKVApVCmUKVQpQCmEKVQphCmUKYQpgCmcKYQplCmMKYQpjCmIKZQpkCmMKZQphCmcKZQpnCmYKawpwCncKawp3CnQKdwpwCngKcAprCooKawp0CnwKawp8CooKdAp9CnwKdAp3Cn0Kdwp4Cn0KeApwCooKfAp9CooKfQp4CooKigqICo8KigqJCogKigqMCosKigqNCowKigqOCo0KigqPCo4KkwqYCp8KkwqrCpgKkwqcCqsKkwqfCpwKnwqYCqAKnAqkCqsKnAqlCqQKnAqfCqUKnwqgCqUKoAqYCrEKmAqrCrEKpAqlCrUKpAq1CqsKpQqgCrEKpQqxCrUKsQqwCrcKsQqrCrMKsQqzCrIKqwq0CrMKqwq1CrQKtQqxCrcKtQq3CrYKuwrACscKuwrTCsAKuwrECtMKuwrHCsQKxwrACsgKxArMCtMKxArNCswKxArHCs0KxwrICs0KyArACtkKwArTCtkKzArNCt0KzArdCtMKzQrICtkKzQrZCt0K2QrYCt8K2QrTCtsK2QrbCtoK0wrcCtsK0wrdCtwK3QrZCt8K3QrfCt4K4wroCu8K4woFC+gK4wrsCgUL4wrvCuwK7wroCvAK7Ar0CgUL7Ar1CvQK7ArvCvUK7wrwCvUK8AroCgEL6AoFCwEL9Ar1CgUL9QrwCgEL9QoBCwULAQsACwcLAQsFCwMLAQsDCwILBQsECwMLBQsBCwcLBQsHCwYLCwsQCxcLCwstCxALCwsUCy0LCwsXCxQLFwsQCxgLFAscCy0LFAsdCxwLFAsXCx0LFwsYCx0LGAsQCykLEAstCykLHAsdCy0LHQsYCykLHQspCy0LKQsoCy8LKQstCysLKQsrCyoLLQssCysLLQspCy8LLQsvCy4LMws4Cz8LMws/CzwLPws4C0ALOAszC1ILMws8C0QLMwtEC1ILPAtFC0QLPAs/C0ULPwtAC0ULQAs4C1ILRAtFC1ILRQtAC1ILUgtQC1cLUgtRC1ALUgtUC1MLUgtVC1QLUgtWC1ULUgtXC1YLWwtgC2cLWwtnC2QLZwtgC2gLYAtbC3oLWwtkC2wLWwtsC3oLZAttC2wLZAtnC20LZwtoC20LaAtgC3oLbAttC3oLbQtoC3oLegt4C38Legt5C3gLegt8C3sLegt9C3wLegt+C30Legt/C34LgwuIC48LgwuLC4gLgwuMC4sLgwuPC4wLjwuIC5ALiAuLC6ILiwuMC5QLiwuUC6ILjAuVC5QLjAuPC5ULjwuQC5ULkAuIC6ILlAuVC6ILlQuQC6ILogugC6cLoguhC6ALogukC6MLogulC6QLogumC6ULogunC6YLqwuwC7cLqwvNC7ALqwu0C80Lqwu3C7QLtwuwC7gLtAu8C80LtAu9C7wLtAu3C70Ltwu4C70LuAuwC8kLsAvNC8kLvAu9C80LvQu4C8kLvQvJC80LyQvIC88LyQvNC8sLyQvLC8oLzQvMC8sLzQvJC88LzQvPC84L0wvYC98L0wvfC9wL3wvYC+AL2AvTC/IL0wvcC/IL3AvfC+0L3wvgC+0L4AvYC/IL8gvcC+0L7QvgC/IL8gvwC/cL8gvxC/AL8gvtC/QL8gv0C/ML7Qv1C/QL7Qv2C/UL7QvyC/cL7Qv3C/YL+wsADAcM+wsHDAQMBwwADAgMAAz7CxoM+wsEDBoMBAwHDBUMBwwIDBUMCAwADBoMGgwEDBUMFQwIDBoMGgwYDB8MGgwZDBgMGgwVDBwMGgwcDBsMFQwdDBwMFQweDB0MFQwaDB8MFQwfDB4MIwwoDC8MIwwrDCgMIwwsDCsMIwwvDCwMLwwoDDAMKAwrDEIMKwwsDDQMKww0DEIMLAw1DDQMLAwvDDUMLwwwDDUMMAwoDEIMNAw1DEIMNQwwDEIMQgxADEcMQgxBDEAMQgxEDEMMQgxFDEQMQgxGDEUMQgxHDEYMSwxQDFcMSwxtDFAMSwxUDG0MSwxXDFQMVwxQDFgMVAxcDG0MVAxdDFwMVAxXDF0MVwxYDF0MWAxQDGkMUAxtDGkMXAxdDG0MXQxYDGkMXQxpDG0MaQxoDG8MaQxtDGsMaQxrDGoMbQxsDGsMbQxpDG8MbQxvDG4Mcwx4DH8Mcwx/DHwMfwx4DIAMeAxzDJIMcwx8DJIMfAx/DI0MfwyADI0MgAx4DJIMkgx8DI0MjQyADJIMkgyQDJcMkgyRDJAMkgyNDJQMkgyUDJMMjQyVDJQMjQyWDJUMjQySDJcMjQyXDJYMmwygDKcMmwynDKQMpwygDKgMoAybDLoMmwykDLoMpAynDLUMpwyoDLUMqAygDLoMugykDLUMtQyoDLoMugy4DL8Mugy5DLgMugy1DLwMugy8DLsMtQy9DLwMtQy+DL0MtQy6DL8MtQy/DL4MwwzIDM8MwwzPDMwMzwzIDNAMyAzDDOIMwwzMDNQMwwzUDOIMzAzVDNQMzAzPDNUMzwzQDNUM0AzIDOIM1AzVDOIM1QzQDOIM4gzgDOcM4gzhDOAM4gzkDOMM4gzlDOQM4gzmDOUM4gznDOYM6wzwDPcM6wz3DPQM9wzwDPgM8AzrDAoN6wz0DPwM6wz8DAoN9Az9DPwM9Az3DP0M9wz4DP0M+AzwDAoN/Az9DAoN/Qz4DAoNCg0IDQ8NCg0JDQgNCg0MDQsNCg0NDQwNCg0ODQ0NCg0PDQ4NEw0YDR8NEw0fDRwNHw0YDSANGA0TDTINEw0cDTINHA0fDSUNHw0gDSUNIA0YDTINHA0lDTINJQ0gDTINMg0wDTcNMg0xDTANMg00DTMNMg01DTQNMg02DTUNMg03DTYNOw1ADUcNOw1HDUQNRw1ADUgNQA07DVoNOw1EDVoNRA1HDU0NRw1IDU0NSA1ADVoNRA1NDVoNTQ1IDVoNWg1YDV8NWg1ZDVgNWg1cDVsNWg1dDVwNWg1eDV0NWg1fDV4NYw1pDW8NYw1sDWkNYw1vDWwNbw1pDXANaQ1sDYUNbA11DYUNbA1vDXUNbw1wDXUNcA1pDYENaQ2FDYENdQ1wDYENdQ2BDYUNgQ2ADYcNgQ2FDYMNgQ2DDYINhQ2EDYMNhQ2BDYcNhQ2HDYYNiw2QDZcNiw2XDZQNlw2QDZgNkA2LDaoNiw2UDaoNlA2XDaUNlw2YDaUNmA2QDaoNqg2UDaUNpQ2YDaoNqg2oDa8Nqg2pDagNqg2lDawNqg2sDasNpQ2tDawNpQ2uDa0NpQ2qDa8NpQ2vDa4Nsw24Db8Nsw2/DbwNvw24DcANuA2zDdINsw28DdINvA2/Dc0Nvw3ADc0NwA24DdIN0g28Dc0NzQ3ADdIN0g3QDdcN0g3RDdAN0g3NDdQN0g3UDdMNzQ3VDdQNzQ3WDdUNzQ3SDdcNzQ3XDdYN2w3gDecN2w3nDeQN5w3gDegN4A3bDfoN2w3kDfoN5A3nDfUN5w3oDfUN6A3gDfoN+g3kDfUN9Q3oDfoN+g34Df8N+g35DfgN+g31DfwN+g38DfsN9Q39DfwN9Q3+Df0N9Q36Df8N9Q3/Df4NAw4JDg8OAw4MDgkOAw4PDgwODw4JDh8OCQ4MDiUODA4VDiUODA4PDhUODw4fDhUOHw4JDiEOCQ4lDiEOFQ4fDiUOHw4gDicOHw4hDiAOIQ4lDiMOIQ4jDiIOJQ4kDiMOJQ4fDicOJQ4nDiYOKw4wDjcOKw43DjQONw4wDjgOMA4rDkoOKw40DjwOKw48DkoONA49DjwONA43Dj0ONw44Dj0OOA4wDkoOPA49DkoOPQ44DkoOSg5IDk8OSg5JDkgOSg5MDksOSg5NDkwOSg5ODk0OSg5PDk4OUw5YDl8OUw5fDlwOXw5YDmAOWA5TDnIOUw5cDmQOUw5kDnIOXA5lDmQOXA5fDmUOXw5gDmUOYA5YDnIOZA5lDnIOZQ5gDnIOcg5wDncOcg5xDnAOcg50DnMOcg51DnQOcg52DnUOcg53DnYOew6BDocOew6EDoEOew6HDoQOhw6BDogOgQ6EDp0OhA6NDp0OhA6HDo0Ohw6IDo0OiA6BDpkOgQ6dDpkOjQ6IDpkOjQ6ZDp0OmQ6YDp8OmQ6dDpsOmQ6bDpoOnQ6cDpsOnQ6ZDp8OnQ6fDp4Oow6pDq8Oow6sDqkOow6vDqwOrw6pDrAOqQ6sDsUOrA61DsUOrA6vDrUOrw6wDrUOsA6pDsEOqQ7FDsEOtQ6wDsEOtQ7BDsUOwQ7ADscOwQ7FDsMOwQ7DDsIOxQ7EDsMOxQ7BDscOxQ7HDsYOyw7RDtcOyw7UDtEOyw7XDtQO1w7RDtgO0Q7UDu0O1A7dDu0O1A7XDt0O1w7YDt0O2A7RDukO0Q7tDukO3Q7YDukO3Q7pDu0O6Q7oDu8O6Q7tDusO6Q7rDuoO7Q7sDusO7Q7pDu8O7Q7vDu4O8w74Dv8O8w4VD/gO8w78DhUP8w7/DvwO/w74DgAP/A4EDxUP/A4FDwQP/A7/DgUP/w4ADwUPAA/4DhEP+A4VDxEPBA8FDxUPBQ8ADxEPBQ8RDxUPEQ8QDxcPEQ8VDxMPEQ8TDxIPFQ8UDxMPFQ8RDxcPFQ8XDxYPGw8gDycPGw89DyAPGw8kDz0PGw8nDyQPJw8gDygPJA8sDz0PJA8tDywPJA8nDy0PJw8oDy0PKA8gDzkPIA89DzkPLA8tDz0PLQ8oDzkPLQ85Dz0POQ84Dz8POQ89DzsPOQ87DzoPPQ88DzsPPQ85Dz8PPQ8/Dz4PQw9ID08PQw9lD0gPQw9MD2UPQw9PD0wPTw9ID1APTA9UD2UPTA9VD1QPTA9PD1UPTw9QD1UPUA9ID2EPSA9lD2EPVA9VD2UPVQ9QD2EPVQ9hD2UPYQ9gD2cPYQ9lD2MPYQ9jD2IPZQ9kD2MPZQ9hD2cPZQ9nD2YPaw9wD3cPaw+ND3APaw90D40Paw93D3QPdw9wD3gPdA98D40PdA99D3wPdA93D30Pdw94D30PeA9wD4kPcA+ND4kPfA99D40PfQ94D4kPfQ+JD40PiQ+ID48PiQ+ND4sPiQ+LD4oPjQ+MD4sPjQ+JD48PjQ+PD44Pkw+YD5wPmA+TD7IPkw+cD7IPnA+YD60PmA+gD60PoA+YD7IPsg+cD60PrQ+gD7IPsg+wD7cPsg+xD7APsg+tD7QPsg+0D7MPrQ+1D7QPrQ+2D7UPrQ+yD7cPrQ+3D7YPuw/AD8QPwA+7D9oPuw/ED9oPxA/AD9UPwA/ID9UPyA/AD9oP2g/ED9UP1Q/ID9oP2g/YD98P2g/ZD9gP2g/VD9wP2g/cD9sP1Q/dD9wP1Q/eD90P1Q/aD98P1Q/fD94P4w/oD+wP6A/jDwIQ4w/sDwIQ7A/oD/0PAhDsD/0P/Q/oDwIQAhAAEAcQAhABEAAQAhD9DwQQAhAEEAMQ/Q8FEAQQ/Q8GEAUQ/Q8CEAcQ/Q8HEAYQCxAREBcQCxAUEBEQCxAXEBQQFxARECcQERAUEC0QFBAdEC0QFBAXEB0QFxAnEB0QJxARECkQERAtECkQHRAnEC0QJxAoEC8QJxApECgQKRAtECsQKRArECoQLRAsECsQLRAnEC8QLRAvEC4QMxA4EDwQOBAzEFIQMxA8EFIQPBA4EE0QOBBAEE0QQBA4EFIQUhA8EE0QTRBAEFIQUhBQEFcQUhBREFAQUhBNEFQQUhBUEFMQTRBVEFQQTRBWEFUQTRBSEFcQTRBXEFYQWxBgEGQQYBBbEHoQWxBkEHoQZBBgEHUQYBBoEHUQaBBgEHoQehBkEHUQdRBoEHoQehB4EH8QehB5EHgQehB1EHwQehB8EHsQdRB9EHwQdRB+EH0QdRB6EH8QdRB/EH4QghCQEI8QghCPEIwQghCMEKEQjBCVEKEQjBCPEJUQjxCQEJUQkBCCEKEQlRCQEKEQoRCgEKcQoRCjEKIQoRCkEKMQoRClEKQQoRCmEKUQoRCnEKYQqxCxELcQqxC0ELEQqxC3ELQQsRC0EMkQtBC9EMkQtBC3EL0QtxCxEMkQvRC3EMkQyRDIEM8QyRDLEMoQyRDMEMsQyRC9EM0QyRDNEMwQvRDOEM0QvRDJEM8QvRDPEM4Q0xDZEN8Q0xDcENkQ0xDfENwQ3xDZEOAQ2RDcEPUQ3BDlEPUQ3BDfEOUQ3xDgEOUQ4BDZEPEQ2RD1EPEQ5RDgEPEQ5RDxEPUQ8RDwEPcQ8RD1EPMQ8RDzEPIQ9RD0EPMQ9RDxEPcQ9RD3EPYQ+xAAEQcR+xAHEQQRBxEAEQgRABH7EBoR+xAEERoRBBEHERURBxEIERURCBEAERoRGhEEERURFREIERoRGhEYER8RGhEZERgRGhEVERwRGhEcERsRFREdERwRFREeER0RFREaER8RFREfER4RIxEoES8RIxEvESwRLxEoETARKBEjEUIRIxEsEUIRLBEvET0RLxEwET0RMBEoEUIRQhEsET0RPREwEUIRQhFAEUcRQhFBEUARQhE9EUQRQhFEEUMRPRFFEUQRPRFGEUURPRFCEUcRPRFHEUYRSxFREVcRSxFUEVERSxFXEVQRVxFREVgRURFUEW0RVBFdEW0RVBFXEV0RVxFYEV0RWBFREWkRURFtEWkRXRFYEWkRXRFpEW0RaRFoEW8RaRFtEWsRaRFrEWoRbRFsEWsRbRFpEW8RbRFvEW4RcxF4EXwRcxF8EZERfBGFEZERfBF4EYUReBFzEZERhRF4EZERkRGQEZcRkRGTEZIRkRGUEZMRkRGVEZQRkRGWEZURkRGXEZYRmxGgEaQRoBGbEbgRmxGkEbgRpBGgEbgRuBG6EbkRuBG7EboRuBG8EbsRuBG9EbwRuBG+Eb0RuBG/Eb4RwxHJEc8RwxHMEckRwxHPEcwRzxHJEd8RyRHMEeURzBHVEeURzBHPEdURzxHfEdUR3xHJEeERyRHlEeER1RHfEeUR3xHgEecR3xHhEeAR4RHlEeMR4RHjEeIR5RHkEeMR5RHfEecR5RHnEeYR6xHwEfQR8BHrEQoS6xH0EQoS9BHwEQUS8BH4EQUS+BHwEQoSChL0EQUSBRL4EQoSChIIEg8SChIJEggSChIFEgwSChIMEgsSBRINEgwSBRIOEg0SBRIKEg8SBRIPEg4SExIZEh8SExIcEhkSExIfEhwSHxIZEiASGRIcEjUSHBIlEjUSHBIfEiUSHxIgEiUSIBIZEjESGRI1EjESJRIgEjESJRIxEjUSMRIwEjcSMRI1EjMSMRIzEjISNRI0EjMSNRIxEjcSNRI3EjYSOxJBEkcSOxJEEkESOxJHEkQSRxJBEkgSQRJEEl0SRBJNEl0SRBJHEk0SRxJIEk0SSBJBElkSQRJdElkSTRJIElkSTRJZEl0SWRJYEl8SWRJdElsSWRJbEloSXRJcElsSXRJZEl8SXRJfEl4SYxJoEmwSYxJsEoESbBJoEoESaBJjEoESgRKAEocSgRKDEoISgRKEEoMSgRKFEoQSgRKGEoUSgRKHEoYSixKXEpQSixKUEqkSlBKXEqkSlxKLEqkSqRKoEq8SqRKrEqoSqRKsEqsSqRKtEqwSqRKuEq0SqRKvEq4SsxK8Er8SsxK/ErwSvxK8EtASvBK/EtAS0BLSEtES0BLTEtIS0BLUEtMS0BLVEtQS0BLWEtUS0BLXEtYS2xLkEucS2xLnEuQS5xLkEvgS5BLnEvgS+BL6EvkS+BL7EvoS+BL8EvsS+BL9EvwS+BL+Ev0S+BL/Ev4SAxMPEwwTAxMMEyETDBMPEyETDxMDEyETIRMgEycTIRMjEyITIRMkEyMTIRMlEyQTIRMmEyUTIRMnEyYTKhM3EzQTKhM0E0kTNBM3E0kTNxMqE0kTSRNIE08TSRNLE0oTSRNME0sTSRNNE0wTSRNOE00TSRNPE04TUhNfE1wTUhNcE3ETXBNfE3ETXxNSE3ETcRNwE3cTcRNzE3ITcRN0E3MTcRN1E3QTcRN2E3UTcRN3E3YTehOIE4cTehOHE4QTehOEE5kThBONE5kThBOHE40ThxOIE40TiBN6E5kTjROIE5kTmROYE58TmRObE5oTmROcE5sTmRONE50TmROdE5wTjROeE50TjROZE58TjROfE54TohOwE68TohOvE6wTohOsE8ETrBO1E8ETrBOvE7UTrxOwE7UTsBOiE8ETtROwE8ETwRPAE8cTwRPDE8ITwRPEE8MTwRO1E8UTwRPFE8QTtRPGE8UTtRPBE8cTtRPHE8YTyxPRE9cTyxPUE9ETyxPXE9QT0RPUE+kT1BPdE+kT1BPXE90T1xPRE+kT3RPXE+kT6RPoE+8T6RPrE+oT6RPsE+sT6RPdE+0T6RPtE+wT3RPuE+0T3RPpE+8T3RPvE+4T8xMAFP8T8xP/E/wTABTzExAU8xP8ExAU/BP/ExAU/xMAFBAUEBQSFBEUEBQTFBIUEBQUFBMUEBQVFBQUEBQWFBUUEBQXFBYUGhQoFCcUGhQnFCQUGhQkFDkUJBQnFDkUJxQoFDkUKBQaFDkUORQ4FD8UORQ7FDoUORQ8FDsUORQ9FDwUORQ+FD0UORQ/FD4UQxRJFE8UQxRMFEkUQxRPFEwUSRRMFGEUTBRPFGEUTxRJFGEUYRRgFGcUYRRjFGIUYRRkFGMUYRRlFGQUYRRmFGUUYRRnFGYUaxRxFHcUaxR0FHEUaxR3FHQUcRR0FIkUdBR3FIkUdxRxFIkUiRSIFI8UiRSLFIoUiRSMFIsUiRSNFIwUiRSOFI0UiRSPFI4UkxSgFJ8UkxSfFJwUoBSTFLAUkxScFLAUnBSfFLAUnxSgFLAUsBSyFLEUsBSzFLIUsBS0FLMUsBS1FLQUsBS2FLUUsBS3FLYUuxTIFMcUuxTEFMgUuxTHFMQUyBTEFNgUxBTHFNgUxxTIFNgU2BTaFNkU2BTbFNoU2BTcFNsU2BTdFNwU2BTeFN0U2BTfFN4U"};var fp={idle:[0,96],base:[98,218],traverse:[220,248],run:[250,274],rise:[276,286],fall:[288,306],hang:[308,338],grip:[340,360],up:[362,378],brace:[380,404],land:[406,414],win:[416,440],balance:[442,466]};var vt=(...s)=>new B(...s),So=s=>new be(s),Hx=2*Math.PI,Gx=[16727832,237282,15546525,7452695],pr=()=>new Lt;function zx(s,e){if(!fu[e])return;let t=atob(fu[e]),n=new Uint8Array(t.length);for(let o=0;o<n.length;o++)n[o]=t.charCodeAt(o);let i=s.geometry,r=new ft;for(let o in i.attributes)r.setAttribute(o,i.attributes[o]);r.setIndex(new ht(new Uint16Array(n.buffer),1)),s.geometry=r}function Pt(s,e,t=0,n=0,i=0,r=1){return e.position.set(t,n,i),e.scale.setScalar(r),s.add(e),e}var Hc=(s,e=.7,t=0)=>new yn({color:s,roughness:e,metalness:t});function Vx(){let s=new Float32Array(131072);for(let t=0;t<128;t++)for(let n=0;n<256;n++){let i=t/128,r=i<.42?[.27,.32,.46]:i<.53?[.96,.79,.69]:[.42,.72,1.1],o=(n%70<19&&i>.49&&i<.75?2.7:0)+(n>65&&n<81&&i>.53&&i<.7?3:0);s.set([...r.map(a=>a+o),1],(n+t*256)*4)}let e=new ss(s,256,128,Jt,nn);return e.mapping=nr,e.needsUpdate=!0,e}function Wx(){return new et(new ro(130,42,18),new ln({depthWrite:!1,side:Ot,uniforms:{clock:{value:0}},vertexShader:`
  varying vec3 ray;
  void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
   varying vec3 ray;uniform float clock;
   float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
   float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
   void main(){
    vec3 n=normalize(ray);
    float h=clamp((n.y+.065)*2.68,0.,1.);
    vec3 col=mix(vec3(1.,.51,.22),vec3(.14,.47,.79),smoothstep(.0,.69,h));
    col=mix(col,vec3(.027,.152,.39),smoothstep(.41,1.,h));
    float d=distance(n,normalize(vec3(.145,.116,-1)));
    vec2 p=vec2(n.x*5.+.008*clock,n.y*20.);
    float cloud=noise(p)*.52+noise(p*2.7)*.29+noise(p*5.6)*.14+noise(p*12.)*.05;
    col=mix(col,vec3(1.16,.85,.67),smoothstep(.47,.77,cloud)*.76);
    col=mix(col,vec3(.82,.6,.51),smoothstep(.0,.32,-n.y));
    col+=vec3(1.,.48,.16)*(.13/(d+.06)+2.5*smoothstep(.037,.031,d));
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }`}))}function Yx(){let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"#fff"),t.addColorStop(.38,"#ffffff90"),t.addColorStop(.72,"#ffffff28"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.fillRect(0,0,128,128),new os(s)}function Xx(s){return s.onBeforeCompile=e=>{e.vertexShader=`varying vec3 localPos;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPos=position;`),e.fragmentShader=`varying vec3 localPos;
`+e.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec3 q=localPos;
   float grain=fract(52.982*fract(dot(floor(q*256.),vec3(.0671,.0058,.0162))));
   float bands=sin(q.y*52.+sin(q.x*13.)*.64+q.z*9.+grain*.51)*.035+grain*.115;
   diffuseColor.rgb*=.944+bands;`)},s}var wi;function pp(){if(wi)return wi;let s=document.createElement("canvas");s.width=512,s.height=64;let e=s.getContext("2d");e.fillStyle="#ffedd3",e.fillRect(0,0,512,64);for(let t=0;t<8;t++){let n=t*8;for(let i=-1;i<34;i++){let r=i*16;for(let o=0;o<4;o++)e.strokeStyle=o===0?"#874d2b":o===1?"#e59e71":"#fff9dc",e.lineWidth=2.1,e.beginPath(),e.moveTo(r+o*2,n),e.lineTo(r+o*2+(t%2?-8:8),n+8),e.stroke()}}return wi=new os(s),wi.wrapS=wi.wrapT=xn,wi.anisotropy=4,wi.repeat.set(3.2,1),wi.colorSpace=wt,wi}var Gc=class{constructor(e){this.path=new as(Array.from({length:10},(i,r)=>vt(r,0,0))),this.mesh=new et(new er(this.path,30,.028,7,!1),Hc(16751890,.45,.17)),this.mesh.material.map=pp(),this.mesh.material.bumpMap=pp(),this.mesh.material.bumpScale=.2,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,e.add(this.mesh);let t=this.mesh.geometry.attributes.position,n=[];for(let i=0;i<t.count;i++){let r=Math.floor(i/8),o=i%8;n.push(...(r+Math.round(o/2))%6===0?[.32,.19,.14]:[1,1,1])}this.mesh.geometry.setAttribute("color",new Ze(n,3)),this.mesh.material.vertexColors=!0}set(e,t,n,i){let r=this.path;for(let u=0;u<10;u++){let d=u/9,f=Math.sin(d*Math.PI);r.points[u].lerpVectors(e,t,d);let g=Math.min(.27,Math.abs(e.x-t.x)*.22)*(1-lt(n,0,1));r.points[u].y-=f*g;let A=Math.abs(e.y-t.y)>.58,m=Math.max(e.z,t.z,.93)+.049;r.points[u].z+=f*(.08+.032*Math.sin(d*5+i*3))*(1-lt(n,0,1)),A&&(r.points[u].z=ot(r.points[u].z,m,Math.min(1,Math.min(d,1-d)*9)))}r.updateArcLengths();let{position:o,normal:a}=this.mesh.geometry.attributes,c=r.computeFrenetFrames(30,!1),l=vt(),h=vt();for(let u=0;u<=30;u++){r.getPointAt(u/30,l);for(let d=0;d<=7;d++){let f=Hx*d/7,g=u*8+d;h.copy(c.normals[u]).multiplyScalar(-Math.cos(f)).addScaledVector(c.binormals[u],Math.sin(f)),a.setXYZ(g,h.x,h.y,h.z),h.multiplyScalar(.026).add(l),o.setXYZ(g,h.x,h.y,h.z)}}a.needsUpdate=o.needsUpdate=!0,this.mesh.material.color.setHex(n>.94?16729120:16756758)}},Eo;function Jx(){if(Eo)return Eo;let s=document.createElement("canvas");s.width=256,s.height=144;let e=s.getContext("2d");return e.fillStyle="#ff4026",e.fillRect(0,0,256,144),e.fillStyle="#fff9dc",e.beginPath(),e.moveTo(48,108),e.lineTo(98,43),e.lineTo(114,66),e.lineTo(141,24),e.lineTo(210,108),e.lineTo(178,108),e.lineTo(141,62),e.lineTo(116,101),e.lineTo(98,80),e.lineTo(78,108),e.fill(),Eo=new os(s),Eo.colorSpace=wt,Eo}function Kx(){let s=new hi(.76,.448,24,10);s.translate(.38,-.224,0),s.userData.rest=s.attributes.position.array.slice();let e=Hc(16777215);e.side=Qt,e.map=Jx();let t=new et(s,e);return t.castShadow=!0,t}var mr=s=>.166*Math.sin(s*1.16)+.073*Math.sin(s*.62),pu=class{constructor(e,t,n,i,r){this.group=Pt(e,pr()),this.body=Pt(this.group,sp(t.scene),0,0,0,1.15),this.body.traverse(o=>{if(!o.isMesh)return;o.castShadow=!0,o.frustumCulled=!1;let a=o.material=o.material.clone();(a.name==="Team"||a.name==="Weft")&&(a.color.setHex(Gx[i]),a.name==="Weft"&&a.color.lerp(So(16773324),.28)),(a.name==="edek_szybka"||a.name==="edek_helm"||a.name==="edek_czarny")&&(a.envMapIntensity=.49,a.roughness=.17),a.name==="edek_srebrny"&&(a.envMapIntensity=.89),(a.name==="Team"||a.name==="Weft"||a.name==="Harness")&&Xx(a)}),this.harness=this.body.getObjectByName("e_biodra"),this.shadow=Pt(e,new et(new hi(1.13,.74),new $t({color:2568804,map:r,transparent:!0,opacity:.76,depthWrite:!1}))),this.shadow.rotation.x=-Math.PI*.5,this.mixer=new mo(this.body),this.actions={};for(let[o,a]of Object.entries(n)){let c=this.mixer.clipAction(a);c.play(),c.setEffectiveWeight(0),this.actions[o]=c}this.yaw=0,this.clip="",this.initial=!0,this.arms=["L","P"].map(o=>["ramie","lokiec","nadg"].map(a=>this.body.getObjectByName("e_"+a+"_"+o))),this.feet=["L","P"].map(o=>this.body.getObjectByName("e_stopa_"+o)),this.tails=[0,1].map(o=>this.body.getObjectByName("e_tassel"+o)),this.shades=this.feet.map(()=>{let o=this.shadow.clone();return o.geometry=this.shadow.geometry,o.material=this.shadow.material,o.scale.set(.46,.51,1),e.add(o),o})}attach(e=0){return this.group.updateMatrixWorld(!0),(this.harness?this.harness.getWorldPosition(vt()):this.group.position.clone().add(vt(0,.5,0))).add(vt((e||0)*.155,.034,.155))}pose(e,t,n,i,r){for(let[o,a]of Object.entries(this.actions))a.setEffectiveWeight(ot(a.getEffectiveWeight(),o===e?1:0,this.initial?1:1-Math.exp(-t*20)));if(this.actions.run.timeScale=Math.max(.56,Math.abs(n?.v||0)*.62),this.mixer.update(t),this.yaw=ot(this.yaw,i,this.initial?1:1-Math.exp(-t*16)),this.body.rotation.y=this.yaw,n?.wind)for(let o of this.tails)o&&o.rotateZ(-n.wind*1.08);this.group.rotation.z=ot(this.group.rotation.z,r,1-Math.exp(-t*14)),this.initial=!1}reach(e,t,n){if(e.some(c=>!c))return;let i=()=>e[2].localToWorld(vt(0,-.076,0)),r=vt(),o=new Tt,a=o.clone();for(let c=0;c<4;c++)for(let l of[e[1],e[0]]){l.getWorldPosition(r);let h=i().sub(r).normalize(),u=t.clone().sub(r).normalize();l.parent.getWorldQuaternion(o),a.setFromUnitVectors(h,u);let d=o.clone().invert().multiply(a).multiply(o).multiply(l.quaternion);l.quaternion.slerp(d,.41*n)}}update(e,t,n,i,r,o,a,c){let l=t[e.l],h=e.m,u=h==="stand",d=e.d*(Math.abs(e.v)>.2?1.36:.73),f=u?Math.abs(e.v)>.45?"run":"idle":e.vy>1?"rise":"fall",g=0;u?(g=Math.atan(l.a)+e.wind*.123,l.tilt&&Math.abs(l.a)>.095&&(f="balance"),e.brace&&(f="brace",d=e.d*1.24),e.land>.33&&(f="land"),(l.i===Mt||c)&&(f="win",d=0)):h==="grip"||h==="up"?(f=h==="up"&&e.duration>.28&&e.t<.15?"traverse":h,d=e.d*1.53,g=e.d*(h==="grip"?-.08:-.15*Math.sin(Math.PI*e.t/e.duration))):(h==="hang"||h==="rescue")&&(f="hang",g=lt(-e.v*.11,-.66,.66),d=.6*Math.sin(n*3),h==="rescue"&&(f="traverse"));let A=this.initial||!r?1:1-Math.exp(-i*19),m=h==="grip"?.78:h==="air"?.89*Math.min(e.t*7,1):h==="hang"?.89:h==="rescue"?.82:h==="up"?.73*Math.max(0,1-e.t*2.36):0;if(this.group.position.x=ot(this.group.position.x,e.x,A),this.group.position.y=ot(this.group.position.y,e.y,A),this.group.position.z=ot(this.group.position.z,a+m,this.initial?1:1-Math.exp(-i*20)),u&&!e.brace&&!c&&l.i<Mt&&Math.abs(e.v)<.05&&e.t>.81&&(d=ot(d,Math.sign(t[e.l+1].x-e.x)*1.44,lt((e.t-.81)*2,0,1))),f==="land"&&(this.actions.land.time=lt(e.t*.86,0,.24)),this.pose(f,i,e,d,g),(h==="grip"||h==="up"&&e.duration!==.255)&&t[e.target]){let p=t[e.target],E=p.x-e.d*p.w/2;this.group.updateMatrixWorld(!0);for(let y=0;y<2;y++){let x=h==="grip"?lt(e.t*6,0,1):lt(1-e.t*3.69-.09*y,0,1);this.reach(this.arms[y],vt(E+.025*e.d,Zt(p,E)+.036,mr(e.target)+.476+(.5-y)*.266*e.d),x)}}this.shadow.visible=u||h==="air"&&Math.abs(e.x-l.x)<l.w/2&&e.y>l.y,this.shadow.position.set(this.group.position.x,Zt(l,this.group.position.x)+.022,a),this.shadow.rotation.order="ZXY",this.shadow.rotation.z=Math.atan(l.a),this.shadow.material.opacity=u?.74:.24,u&&this.group.updateMatrixWorld(!0),this.shades.forEach((p,E)=>{let y=this.feet[E];p.visible=u&&!!y,p.visible&&(y.getWorldPosition(p.position),p.rotation.copy(this.shadow.rotation),p.position.y=Zt(l,p.position.x)+.026)})}},zc=class{async init(e){let t=this.r=new Fc({canvas:e,alpha:!1,antialias:!0,powerPreference:"high-performance"});this.small=matchMedia("(pointer:coarse)").matches,t.shadowMap.enabled=!0,t.shadowMap.type=ka;let n=new Oc,[i,r,o,a]=await Promise.all([...["edek","alpine","camp"].map(h=>n.loadAsync(h+".glb")),ap()]);this.maps=a,this.massif=up(a),cp(),this.robot=i,this.clips={},i.scene.traverse(h=>{!h.isMesh||!["Team","Harness","Weft"].includes(h.material.name)||Ln(h,{normalMap:a.caban.normalMap,roughnessMap:a.caban.roughnessMap},6.62,6.31,"rock",2.4)});for(let[h,[u,d]]of Object.entries(fp))this.clips[h]=ao.subclip(i.animations[0],h,u,d+1,30);let c=this.sc=new Kr;this.cam=new Ct(36,1,.08,180),this.meshes={},r.scene.traverse(h=>{if(!h.isMesh)return;let u=h.name;this.meshes[u]=h,zx(h,u),h.material=h.material.clone(),h.material.vertexColors=!0,u.startsWith("Stone")&&(Ln(h,a.rock_face_03,.57,.53,"rock",.85),h.material.color.setRGB(4.5,5.25,7.13)),u.startsWith("Snow")&&Ln(h,a.snow_02,.52,.45,"snow",.36),u.startsWith("Peak")&&Ln(h,a.rock_face_03,3.8,4.2,"rock",.93),u.startsWith("Star")&&(h.material.emissive.set(16749824),h.material.emissiveIntensity=.33),h.material.side=Qt,u.startsWith("Snow")&&h.material.color.setRGB(1.95,2.25,2.57),u.startsWith("Peak")&&h.material.color.setRGB(3.21,4.8,7.38)}),this.spot=Yx(),this.sky=Pt(c,Wx()),this.camp=new kc(c,o,a,this.spot),c.fog=new Jr(12376033,7,66),c.environment=Vx(),c.environmentIntensity=.29,c.add(new ho(12839935,7635647,.94));let l=this.sun=new Ui(16764567,2.28);l.castShadow=!0,l.shadow.mapSize.setScalar(this.small?768:1536),l.shadow.bias=-32e-5,l.shadow.normalBias=.019,Object.assign(l.shadow.camera,{left:-7,right:7,bottom:-7,top:7,near:1,far:38}),l.shadow.camera.updateProjectionMatrix(),c.add(l,l.target),this.rim=Pt(c,new Ui(16758117,2.6),6,4,-7),this.back=Pt(c,pr()),this.world=Pt(c,pr()),this.background(),this.roster=[],this.cords=[],this.levels=[],this.resize(),window.addEventListener("resize",()=>this.resize()),this.particles=[],this.particleGeo=new ft,this.particleGeo.setAttribute("position",new ht(new Float32Array(324),3)),this.particleGeo.setAttribute("color",new ht(new Float32Array(324),3)),this.powder=Pt(c,new Di(this.particleGeo,new li({vertexColors:!0,size:.123,transparent:!0,map:this.spot,depthWrite:!1,opacity:1}))),this.powder.frustumCulled=!1,this.prints=[];for(let h=0;h<32;h++){let u=new et(new hi(.179,.304),new $t({map:this.spot,color:6124438,transparent:!0,opacity:.43,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-.3}));u.rotation.order="ZXY",u.rotation.x=-Math.PI*.5,u.visible=!1,c.add(u),this.prints.push(u)}this.printId=0,this.time=0,this.ticks=0,this.menu()}resize(){let e=innerWidth,t=innerHeight;this.r.setPixelRatio(Math.min(window.devicePixelRatio,this.small?1.45:1.75,Math.sqrt((this.small?11e5:25e5)/(e*t)))),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.camp.layout(e/t),this.cam.updateProjectionMatrix(),this.span=0}model(e,t,n,i,r,o=1){let a=Pt(t,this.meshes[e].clone(),n,i,r,o);return a.receiveShadow=!e.startsWith("Peak"),a}background(){let e=this.back;for(let r=0;r<13;r++){let o=(r-6)*11.61,a=-16+Math.sin(r*1.5)*2,c=-38-4*Math.cos(r),l=this.model("Peak"+(this.small?2:r%3),e,o,a,c);l.scale.set(27,20.5+3.68*Math.cos(r*1.95),14),l.rotation.y=r*1.77}for(let r of[-1,1])for(let o=0;o<3;o++){let a=this.model("Peak"+o,e,r*(14+o*4),-12.5,-11-o*4);a.scale.set(14,13+o,10),a.rotation.y=r*o*1.7}this.banks=[];for(let r=0;r<26;r++){let o=new Bi(new ci({map:this.spot,color:r%2?16768701:12770559,opacity:.46,depthWrite:!1,transparent:!0,fog:!1}));Pt(e,o,(r%9-4)*6,-1.45-Math.cos(r)*2,-11-r%5*3),o.scale.set(18,3+Math.sin(r)*1.25,1),this.banks.push(o)}this.gondola=this.model("Gondola",e,0,0,0,1.35);let t=new as([vt(-90,19,-18),vt(-30,3,-18),vt(0,-2.7,-18),vt(30,1,-18),vt(90,16,-18)]);this.cable=t,this.wire=Pt(e,new et(new er(t,60,.031,5,!1),Hc(2376298)));let n=new Float32Array(3*(this.small?245:520));for(let r=0;r<n.length;r++)n[r]=Math.random()*22-11;let i=new ft;i.setAttribute("position",new ht(n,3)),this.snow=Pt(e,new Di(i,new li({color:16776159,size:.067,map:this.spot,transparent:!0,opacity:.8,depthWrite:!1})),0,0,-6)}populate(e){this.world.clear(),this.prints.forEach(t=>t.visible=!1),this.particles=[],this.stamp=-1,this.particleGeo.setDrawRange(0,0),this.roster.forEach(t=>{t.mixer.stopAllAction(),t.mixer.uncacheRoot(t.body),t.body.traverse(n=>{n.isMesh&&n.material.dispose()}),t.shadow.material.dispose(),t.shadow.geometry.dispose()});for(let t of this.cords)t.mesh.geometry.dispose(),t.mesh.material.dispose();for(let t of this.levels)t.flag&&(t.flag.geometry.dispose(),t.flag.material.dispose()),t.halo&&t.halo.material.dispose(),t.dispose&&t.dispose.forEach(n=>n.dispose());this.levels=[],this.cords=[],this.roster=[];for(let t=0;t<e;t++)this.roster.push(new pu(this.world,this.robot,this.clips,t,this.spot))}platform(e,t=!1){let n=Pt(this.world,pr(),e.x,e.y,mr(e.i)),i=e.i%3,r=this.model("Stone"+i,n,0,0,0),o=this.model("Snow"+i,n,0,0,0);o.scale.set(e.w/2,t?1:.81+.21*Math.cos(e.i*5.64),t?.233:.856),r.scale.set(e.w/2,e.camp?1.16:.91,t?.233:.83);let a={root:n,dispose:[]};if(this.levels.push(a),!t){if(!e.tilt){let l=dp(this.maps,e);l.name="outcrop"+e.i,n.add(l),a.dispose.push(l.material,l.geometry)}for(let l=0;l<3;l++){let h=this.model("Stone"+(i+l+1)%3,n,Math.cos(i+l)*.11,-.09-l*.24,-1.099-l*.8);h.scale.set(e.w*(.51+.05*l),1.42+l*1.22,1.32),h.rotation.y=.27*Math.sin(l+2*e.i)}let c=Pt(this.world,pr(),e.x,e.y-.32,-2.61);if(a.ridge=c,!e.tilt&&!e.ice&&e.i>0&&e.i<6){let l=this.model("Fir"+i%2,c,(e.x<0?-1:1)*.612,-.424,-.27,e.i%2?1.87:2.27);this.model("Stone1",c,l.position.x,-.54,-.54,.99).scale.y=1.54,l.rotation.y=i*1.76,l.scale.x*=.8+.21*Math.sin(e.i*4),l.rotation.z=-e.x*.041}}if(e.ice&&(o.material=o.material.clone(),o.material.color.setHex(5429247),o.material.metalness=.53,o.material.roughness=.092,o.material.envMapIntensity=2.27,o.material.normalScale.setScalar(.23),a.dispose.push(o.material)),e.camp){let c=e.i===6||e.i===Mt?-1:1,l=Pt(n,pr(),c*(t?.934:e.w*.36),0,-.55,t?1.49:1.63);this.model("Pole",l,0,0,0),a.flag=Pt(l,Kx(),0,.969,0),t?(l.position.x=.739,l.scale.setScalar(1.13),a.flag.scale.x=.51,a.flag.scale.y=.54):a.flag.scale.x=.94,e.i===Mt&&a.flag.material.emissive.setHex(16747520),t||this.model("Cairn",n,-c*e.w*.255,0,-.22,.74),e.i<6&&!t&&(this.model("Fir1",n,-c*e.w*.377,-.115,-.492,1.58).castShadow=!0)}else e.i<7&&this.model("Grass",n,.72,-.02,-.41,.84),a.star=this.model("Star",n,0,.68,-.06,.23),a.halo=Pt(n,new Bi(new ci({map:this.spot,depthWrite:!1,blending:ds,color:16759852,opacity:.8})),0,.68,-.1,1.04);if(e.tilt){let c=Pt(n,new et(new oo(.137,.038,9,24),Hc(16745745,.32,.29)),0,-.41,.824);a.dispose.push(c.geometry,c.material)}return a}menu(){this.camp.root.visible=!0,this.isMenu=!0,this.populate(1),this.platform({x:0,y:-.39,w:4.15,camp:!0,i:0},!0);let e=this.world;for(let t=0;t<8;t++){let n=(t%2?1:-1)*(1.22+t*.332),i=this.model("Fir"+t%2,e,n,-.89,-1.58-t*.65,1.34+Math.sin(t)*.57);i.castShadow=!0}this.cords.push(new Gc(e)),this.focus=vt(),this.span=0}start(e,t){this.wonTime=0,this.camp.root.visible=!1,this.isMenu=!1,this.populate(t);for(let n of e)this.platform(n);this.pin=this.model("Pole",this.world,0,0,0,.36),this.world.add(this.massif);for(let n=0;n<Math.max(1,t-1);n++)this.cords.push(new Gc(this.world));this.span=0,this.startTime=0}camera(e,t){let n=this.cam,i=n.aspect<=1,r=0,o=0,a=0,c=2,l=0,h=0;if(t){let g=t.ps,A=Math.min(...g.map(R=>R.y)),m=Math.max(...g.map(R=>R.y)),p=t.status==="won",E=g.reduce((R,N)=>R.l<=N.l?R:N),y=t.levels[E.l],x=t.levels[Math.min(E.l+1,Mt)],C=g.some(R=>["hang","rescue"].includes(R.m)||R.y<t.levels[R.l].y-.5),b=g.map(R=>R.x+lt(R.v*.134,-.46,.46));C?b.push(y.x-y.w*.28):b.push(x.x);let D=Math.min(...b),L=Math.max(...b);c=Math.max(p?3.3:C?4.8:i?6.75:4.99,m-A+(p?3.26:4.21),(L-D+(i?1.95:2.52))/n.aspect),r=(D+L)*.5,o=C?(A+Math.max(m,y.y))*.5+.8:(A+m)*.5+(p?.72:i?1.15:1.28),C&&(c=Math.max(c,Math.max(m,y.y)-A+(i?5.39:3.96))),i&&g.length>1&&!C&&!p&&(r-=c*n.aspect*.077);let v=Math.sign(x.x-y.x),M=E.m==="up"||E.m==="grip";if(l=C||p?.103:i?-.27*v:-v*(M?.37:.62),h=C?.128:p?.065:M?-.19:E.m==="air"?.175:.086,!C&&!p&&!i&&(r-=v*.53),matchMedia("(prefers-reduced-motion: reduce)").matches&&(l=.055,h=.083),!matchMedia("(prefers-reduced-motion: reduce)").matches&&!C&&!p&&g.length===1){this.startTime+=e;let R=lt(1-this.startTime/.76,0,1)**2;h-=.42*R,l-=.28*v*R,r=ot(r,E.x,R*.83),o=ot(o,E.y+.73,R),c=ot(c,i?5:3.34,R)}if(!i&&!C&&!p&&g.length===1&&E.m==="stand"&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let R=lt((E.t-(E.l===0?.4:1.04))/.83,0,1)*lt(1-Math.abs(E.v),0,1);l=ot(l,-v*1.32,R),h=ot(h,.164,R),r=ot(r,E.x+.5*v,R)}if(a=mr(y.i)+.16,this.wonTime=p?(this.wonTime||0)+e:0,p){let R=Math.min(1,this.wonTime/3);c+=R*(i?1.31:1.04),h=.32,l=.34,i?o-=R*c*.196:r+=R*c*n.aspect*.19}}let u=this.span?1-Math.exp(-e*7.9):1;this.focus.lerp(vt(r,o,a),u);let d=this.span?1-Math.exp(-e*1.58):1;this.side=ot(this.side||0,l,d),this.pitch=ot(this.pitch||0,h,d),this.span=ot(this.span,c,u);let f=this.span/(2*Math.tan(n.fov*Math.PI/360));n.position.copy(this.focus).add(vt(this.side,this.pitch,1).normalize().multiplyScalar(f)),n.lookAt(this.focus),n.updateMatrixWorld(),this.sky.position.copy(n.position),this.back.position.set(this.focus.x*.44,this.focus.y*.81,n.position.z*.67-3.1),this.sun.target.position.copy(this.focus),this.sun.position.copy(this.focus).add(vt(-6,10,5)),this.sun.intensity=t?2.36:1.84,this.rim.intensity=t?2.65:2.07,this.gondola.visible=this.wire.visible=!!t}spray(e,t){if(this.stamp!==e.stamp){this.stamp=e.stamp;let o=e.status==="won",a=e.event==="star";if(o||a||e.event==="land"){let c=e.ps.reduce((l,h)=>l.t<h.t?l:h);for(let l=0;l<(o?96:a?26:14);l++){let h=l*2.4;this.particles.push({x:c.x,y:c.y+(o?1:a?.59:.065),z:.4+mr(c.l),dx:Math.cos(h)*(o?3.1:a?1.46:1.04)*Math.random(),dy:(.25+Math.random())*(o?3.8:a?1.99:1.37),life:o?1.8:a?.56:.31,c:So(o?[16736322,16777095,3402751][l%3]:a?16768055:16777215)})}}}let{color:n,position:i}=this.particleGeo.attributes,r=0;for(let o of this.particles)if(o.life-=t,!(o.life<=0)&&(o.x+=t*o.dx,o.y+=t*o.dy,o.dy-=t*6.7,i.setXYZ(r,o.x,o.y,o.z),n.setXYZ(r,o.c.r,o.c.g,o.c.b),r++,r===108))break;this.particles=this.particles.filter(o=>o.life>0),n.needsUpdate=i.needsUpdate=!0,this.particleGeo.setDrawRange(0,r)}render(e,t,n=!1){let i=this.time+=e;this.camera(e,t),this.sky.material.uniforms.clock.value=i,this.sun.color.lerp(So(t?.stage===2?16759431:t?.stage===1?16773324:16764058),1-Math.exp(-e)),this.sc.fog.color.lerp(So(t?.stage===2?13937870:t?.stage===1?8901359:15977389),1-Math.exp(-e)),this.banks.forEach((o,a)=>{o.position.x=(a%9-4)*6+3*Math.sin(i*.15+a),o.material.opacity=.52+.2*Math.sin(a+i*.42)}),this.sc.fog.near=Math.max(6,this.span*1.52);let r=this.snow.geometry.attributes.position;for(let o=0;o<r.count;o++){let a=r.getY(o)-e*(.24+o%11*.042);r.setY(o,a<-10?10:a);let c=r.getX(o)+e*(.17+.18*Math.cos(i+o)+(t?.stage===2?t.wind*1.8:0));r.setX(o,c>11?-11:c<-11?11:c)}if(r.needsUpdate=!0,this.cable.getPoint((.562+i*.0072)%1,this.gondola.position),this.gondola.position.y-=1.35,this.gondola.rotation.z=.057*Math.cos(i*2),t){let o=Math.min(...t.ps.map(c=>c.l));this.spray(t,e);for(let c of this.prints)if(c.visible){let l=t.levels[c.userData.ledge];c.rotation.z=Math.atan(l.a),c.position.y=Zt(l,c.position.x)+.022,c.material.opacity=Math.min(.57,Math.max(0,c.userData.fade-i)*.67),c.material.opacity<=0&&(c.visible=!1)}this.pin.visible=t.ps.length===1&&t.status!=="won";for(let c=0;c<this.levels.length;c++){let l=this.levels[c],h=t.levels[c];l.root.visible=Math.abs(h.y-this.focus.y)<this.span*.77+4.2,l.ridge&&(l.ridge.visible=h.y>this.focus.y-this.span*.68-1&&h.y<this.focus.y+this.span*.68+8),l.root.visible&&(l.root.rotation.z=Math.atan(h.a),l.flag&&(al(l.flag,e,t.stage===2?t.wind:.57+.16*Math.cos(i*1.25)),c===Mt&&(l.flag.parent.scale.y=.25+1.49*lt((this.wonTime||0)*.91,0,1))),l.star&&(l.star.visible=l.halo.visible=!(t.picked&1<<c),l.star.rotation.y=Math.atan(this.side)+.41*Math.sin(i*3+c),l.halo.position.y=l.star.position.y=.62+.064*Math.sin(i*3+c),l.halo.material.opacity=c===o+1?.92:.52))}let a=[];if(t.ps.forEach((c,l)=>{let h=this.roster[l],u=(l-(t.ps.length-1)*.5)*.175+mr(c.l),d=t.status==="won",f=d?{...c,x:(l-(t.ps.length-1)/2)*.73}:c;h.update(f,t.levels,i,e,n||d,l,u,d);let g=c.m==="hang"||c.m==="rescue",A=g?c.x>t.levels[c.l].x?-1:1:0;if(c.m==="stand"&&!d&&(!h.trace||h.trace.i!==c.l||Math.abs(h.trace.x-c.x)>.27)){h.trace={x:c.x,i:c.l};let m=t.levels[c.l];for(let p of[-1,1]){let E=this.prints[this.printId++%this.prints.length];E.visible=!0,E.userData={ledge:c.l,fade:i+(m.ice?.6:4.7)},E.rotation.z=Math.atan(m.a),E.position.set(c.x+.066*p,Zt(m,c.x)+.022,u+.085*p),E.scale.set(m.ice?2.45:1.04,m.ice?.65:1,1),E.material.color.setHex(m.ice?15073023:4348039)}if(Math.abs(c.v)>1.1||c.land>0)for(let p=0;p<8;p++)this.particles.push({x:c.x+.134*Math.cos(p),y:c.y+.042,z:u+.14,dx:-c.v*.25+Math.cos(p),dy:.69+Math.random()*.91,life:.27,c:So(16777215)})}if(a.push(h.attach(A)),g){let m=(Math.sin(i*7)+1)/2;for(let p=0;p<2;p++)h.reach(h.arms[p],a[l].clone().add(vt(A*.067,.28+(p?m:1-m)*.21,.094)),.73)}}),t.status==="won")this.cords.forEach(c=>c.mesh.visible=!1);else if(a.length===1){let c=t.levels[o],l=c.x-c.w*.28;this.pin.position.set(l,Zt(c,l),mr(o)-.06),this.cords[0].set(this.pin.position.clone().add(vt(0,.27,0)),a[0],t.ps[0].m==="rescue"?1:t.ps[0].tension,i)}else this.cords.forEach((c,l)=>{let h=t.ps.slice(l,l+2).some(u=>u.m==="rescue");c.set(a[l],a[l+1],h?1:a[l].distanceTo(a[l+1])/4.55,i);for(let u of[l,l+1])if(t.ps[u].brace){let d=this.roster[u],f=u===l?l+1:l,g=a[f].clone().sub(a[u]).normalize();d.arms.forEach((A,m)=>d.reach(A,a[u].clone().addScaledVector(g,.26+.11*Math.sin(7*i+Math.PI*m)),.71))}})}else{let o=this.roster[0];this.camp.update(i);let a=Math.min(1,this.cam.aspect/1.26);o.group.scale.setScalar(.916+a*.119);let c=-.521*a;o.group.position.set(c,-.291-a*.097,-.296),o.pose("base",e,null,.28+.127*Math.sin(i*1.56),0),o.shadow.position.set(c,-.374,-.296),o.shades.forEach(l=>l.visible=!1),al(this.levels[0].flag,e,-.61),this.cords[0].set(o.attach(1),vt(.739,-.115,-.51),.26,i)}this.r.render(this.sc,this.cam)}label(e){let t=this.roster[e].group.position.clone().add(vt(0,1.4,0)).project(this.cam);return[lt((t.x+1)*50,6,94),lt((1-t.y)*50,6,98)]}};var hn=window.EdekParty,qx=["play","won","lost","fall"],Zx=["stand","air","up","grip","rescue","hang"],Nn=(s,e)=>Number.isFinite(s)&&Math.abs(s)<=e,Kt=(s,e)=>Number.isInteger(s)&&s>=0&&s<=e,jx=(s,e)=>typeof e=="number"?Math.round(e*1e3)/1e3:e,$x=(s,e)=>s&&Kt(s.seed,999999)&&qx.includes(s.status)&&Kt(s.points,1e5)&&Nn(s.time,1e6)&&Kt(s.tries,3)&&Kt(s.checkpoint,Mt)&&Kt(s.high,Mt)&&Kt(s.picked,1<<19)&&Kt(s.stage,2)&&Kt(s.saves,1e6)&&Kt(s.stamp,1e7)&&Nn(s.wind,1)&&Array.isArray(s.angles)&&s.angles.length===Mt+1&&s.angles.every(t=>Nn(t,.32))&&Array.isArray(s.ps)&&s.ps.length===e.length&&s.ps.every((t,n)=>t&&t.id===e[n]&&t.slot===n&&Kt(t.l,Mt)&&Kt(t.best,Mt)&&Nn(t.d,1)&&Nn(t.v,180)&&Nn(t.vy,180)&&Nn(t.t,1e6)&&Nn(t.x,70)&&Nn(t.y,85)&&Nn(t.tension,50)&&Nn(t.land,2)&&Zx.includes(t.m)),Vc=class{constructor(e){this.h=e,this.ready=!1,this.clear();let t=this;window.EWMatch={get ready(){return t.ready},start(){t.start()}},addEventListener("edek:party",n=>this.on(n.detail))}clear(){this.active=!1,this.host=!1,this.round=null,this.last=0,this.idx=0,this.paused=!1,this.inputs=new Map,this.seq=0,this.lastPacket=-1,this.tap=0}get state(){return hn?.state}open(){hn?.available?hn.open():this.h.disconnected()}room(){if(!this.host)return hn.open();hn.returnToRoom()||hn.open()}begin(e,t){this.clear(),this.round=e,this.ids=t,this.active=!0,this.host=this.state.me===this.state.host,this.idx=t.indexOf(this.state.me)}start(e=!1){let t=this.state;if(!this.ready||!t?.connected||t.me!==t.host||t.players.length<2||t.players.length>4)return;let n=0;if(!e)try{n=Number(sessionStorage.getItem("szczyt."+t.room)),sessionStorage.removeItem("szczyt."+t.room)}catch{}let i=[t.host,...t.players.filter(o=>o!==t.host)];this.begin(crypto.getRandomValues(new Uint32Array(1))[0],i);let r=vr(i,Math.floor(Math.random()*1e5),[6,12].includes(n)?n:0);this.broadcast(r),this.h.accept(r,!0,!1)}broadcast(e){let{levels:t,...n}=e,i=JSON.parse(JSON.stringify({...n,angles:t.map(r=>r.a)},jx));hn.send({summit:13,r:this.round,n:this.seq++,ids:this.ids,scene:i,pause:this.paused})}on(e){let t=this.state;if(!t||!e)return;if(e.type==="state"){if(!this.active)return;if(!t.connected||t.players.length!==this.ids.length||this.ids.some(r=>!t.players.includes(r))||t.host!==this.ids[0]){let r=this.h.get()?.checkpoint;if(t.me===t.host&&r&&r<Mt)try{sessionStorage.setItem("szczyt."+t.room,String(r))}catch{}this.clear(),this.h.closed(t.connected),t.connected&&t.me===t.host&&(hn.returnToRoom()||hn.open())}return}let{from:n,payload:i}=e;if(!(e.type!=="message"||!i||i.summit!==13||!t.connected||!t.players.includes(n)||!Kt(i.r,4294967295))){if(n===t.host&&t.me!==t.host){if(!this.ready||!Array.isArray(i.ids)||i.ids.length!==t.players.length||new Set(i.ids).size!==i.ids.length||!i.ids.every(l=>t.players.includes(l))||i.ids[0]!==t.host||!Kt(i.n,1e9)||!$x(i.scene,i.ids))return;let r=i.r!==this.round;if(r){if(!this.active&&!hn.justStarted&&hn.isOpen)return;this.begin(i.r,i.ids)}if(i.n<=this.lastPacket)return;this.lastPacket=i.n;let o=r?vr(this.ids,i.scene.seed):this.h.get(),{angles:a,...c}=i.scene;Object.assign(o,c),a.forEach((l,h)=>o.levels[h].a=l),this.paused=i.pause===!0,this.h.accept(o,r,this.paused)}else if(this.active&&this.host&&this.round===i.r&&n!==t.me&&this.ids.includes(n)&&(typeof i.pause=="boolean"&&this.h.pause(i.pause),Kt(i.input,15)&&Kt(i.tap,1e9))){let r=this.inputs.get(n);this.inputs.set(n,{at:performance.now(),value:i.input,tap:i.tap,trigger:!!r?.trigger||i.tap>(r?.tap||0)})}}}pause(e){this.host?this.paused=e:hn.send({summit:13,r:this.round,pause:e})}keys(e){return this.ids.map((t,n)=>{if(!n)return e;let i=this.inputs.get(t);if(!i||performance.now()-i.at>500)return 0;let r=i.value|(i.trigger?4:0);return i.trigger=!1,r})}tick(e,t,n){!this.active||n<this.last+68||(this.last=n,this.host?this.broadcast(e):hn.send({summit:13,r:this.round,input:t,tap:this.tap}))}};var Ue=s=>document.getElementById(s),wr=(s,e)=>{try{return e===void 0?localStorage.getItem(s):localStorage.setItem(s,e)}catch{}},Ms=new URLSearchParams(location.search).get("lang");["pl","en"].includes(Ms)||(Ms=wr("edek.lang")==="en"?"en":"pl");var Su=Ms==="pl",re=(s,e)=>Su?s:e;wr("edek.lang",Ms);document.documentElement.lang=Ms;document.title=re("EDEK Szczyt","Edek Summit")+" | EDEK World";var e_={play:"M6 4Q6 1 9 3L21 11Q23 12 21 13L9 21Q6 23 6 20Z",people:"M2 20V18C2 12 14 12 14 18V20H2ZM16 14Q22 14 22 19H18M12 7A4 4 0 1 1 4 7A4 4 0 1 1 12 7ZM16 4A3 3 0 0 1 16 10",net:"M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12ZM2 12H22M12 2C6 6 6 18 12 22C18 18 18 6 12 2Z",info:"M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12ZM9 9C9 4 17 6 15 10Q12 12 12 14M12 17V17.3",sound:"M3 9H7L12 4V20L7 15H3ZM16 8Q20 12 16 16M19 4Q26 12 19 20",mute:"M3 9H7L12 4V20L7 15H3ZM17 9L22 15M22 9L17 15",left:"M20 12H4M12 4L4 12L12 20",right:"M4 12H20M12 4L20 12L12 20",jump:"M12 19V3M4 11L12 3L20 11M5 22H19",rope:"M11 21C-2 17 2 2 12 2C25 2 25 20 13 20C3 20 3 6 12 6C20 6 20 16 13 16C8 16 8 10 12 10C15 10 15 13 12 13M18 19L22 22",pause:"M6 4H9V20H6ZM15 4H18V20H15Z",star:"M12 1L15.4 8L23 9.2L17.6 14.6L18.9 22L12 18.5L5.1 22L6.4 14.6L1 9.2L8.6 8Z",heart:"M12 21C-9 7 9 -3 12 7C15 -3 33 7 12 21Z",retry:"M5 5V11H11M5 10A8.5 8.5 0 1 1 6 18",house:"M2 11L12 3L22 11M5 10V21H10V15H14V21H19V10",peak:"M1 21L11 3L23 21ZM7 11L11 13L15 10"};function En(s){return'<svg viewBox="0 0 24 24" fill="'+(["star","play","pause","heart"].includes(s)?"currentColor":"none")+'" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+e_[s]+'"/></svg>'}var wp=["#ff7541","#29c7ff","#ff75cf","#adf442"],wu,Co,gr,To;function t_(){if(!pt||wu)return;let s=pt.sampleRate*4;To=pt.createBuffer(1,s,pt.sampleRate);let e=To.getChannelData(0);for(let n=0;n<s;n++)e[n]=Math.random()*2-1;let t=pt.createBufferSource();t.buffer=To,t.loop=!0,gr=pt.createBiquadFilter(),gr.type="lowpass",gr.frequency.value=300,Co=pt.createGain(),Co.gain.value=0,t.connect(gr),gr.connect(Co),Co.connect(pt.destination),t.start(),wu=t}function n_(s=0){if(!wu)return;let e=Ae&&!pn&&!On&&!fn;Co.gain.setTargetAtTime(e?.064+.114*Math.abs(s):0,pt.currentTime,.11),gr.frequency.setTargetAtTime(300+Math.abs(s)*490,pt.currentTime,.23)}function mu(s,e,t){if(!pt||!To||fn)return;let n=pt.createBufferSource(),i=pt.createBiquadFilter(),r=pt.createGain(),o=pt.currentTime;n.buffer=To,i.type="bandpass",i.frequency.value=t,i.frequency.exponentialRampToValueAtTime(t*.35,o+e),r.gain.value=s,r.gain.exponentialRampToValueAtTime(1e-4,o+e),n.connect(i),i.connect(r),r.connect(pt.destination),n.start(o,Math.random()*2),n.stop(o+e)}var pt,fn=wr("summit.mute")==="1",xu=new Map;for(let s of Object.keys(Oo))if(s.startsWith(Ms+"-")){let e="voice/"+s+".mp3";fetch(e).then(t=>t.ok?t.blob():Promise.reject()).then(t=>xu.set(s,URL.createObjectURL(t))).catch(()=>{})}var dn=new Audio;dn.preload="auto";var xr=document.createElement("div");xr.id="speech";xr.setAttribute("aria-live","polite");document.body.append(xr);var Oi=document.createElement("button");Oi.id="retryVoice";Oi.hidden=!0;Oi.textContent=re("Powt\xF3rz nagranie","Retry voice");Ue("play").append(Oi);var Wc=!1,Ar=null,bo=0,_u=-100,yu=!1;function xi(){clearTimeout(bo),dn.onended=dn.onerror=null,dn.pause(),Wc=!1,Ar=null,xr.textContent="",Oi.hidden=!0}function Qi(s){let e=Ms+"-"+s;if(!Oo[e])return;if(Wc){Ar=s;return}Wc=!0,xr.textContent=Oo[e];let t=()=>{let r=Ar;xi(),r&&Qi(r)},n=()=>{clearTimeout(bo),bo=setTimeout(t,1500)};if(fn){n();return}dn.dataset.clip=e+".mp3",dn.src=xu.get(e)||"voice/"+e+".mp3",dn.volume=.89;let i=()=>{if(dn.onerror===i&&(clearTimeout(bo),dn.onended=dn.onerror=null,Wc=!1,Oi.hidden=!1,Oi.onclick=()=>{xi(),xu.delete(e),Qi(s)},Ar)){let r=Ar;Ar=null,Qi(r)}};Oi.hidden=!0,dn.onended=t,dn.onerror=i,dn.play().catch(i),bo=setTimeout(t,4500)}function Cu(){if(!fn)try{pt??(pt=new AudioContext),t_(),pt.state==="suspended"&&pt.resume().catch(()=>{})}catch{}}function un(s,e,t,n=.047,i=s,r="sine"){if(!pt||fn||pt.state!=="running")return;let o=pt.createOscillator(),a=pt.createGain(),c=pt.currentTime+e;o.type=r,o.frequency.setValueAtTime(s,c),o.frequency.exponentialRampToValueAtTime(i,c+t),a.gain.setValueAtTime(.001,c),a.gain.exponentialRampToValueAtTime(n,c+.009),a.gain.exponentialRampToValueAtTime(1e-4,c+t),o.connect(a),a.connect(pt.destination),o.start(c),o.stop(c+t+.01)}function i_(s){if(s==="jump"&&mu(.085,.18,3500),(s==="land"||s==="star"||s==="rescue")&&mu(.18,.29,2600),(s==="hang"||s==="grip")&&(mu(.075,.35,1270),un(242,.07,.29,.037,121,"triangle")),s==="jump"&&un(276,0,.24,.046,670),s==="grip"&&(un(838,0,.1,.036,290),un(670,.08,.19)),s==="land"&&un(170,0,.14,.05,47,"triangle"),s==="star"&&(un(988,0,.24),un(1319,.079,.35)),(s==="hang"||s==="slip")&&un(400,0,.32,.034,148),s==="fall")for(let e=0;e<3;e++)un(350-e*80,e*.14,.38);["camp","won","rescue","reset"].includes(s)&&[392,494,587,784,988,1175,1568].slice(0,s==="won"?7:4).forEach((t,n)=>un(t,.112*n,.58,.049))}addEventListener("pointerdown",Cu,{passive:!0});addEventListener("keydown",Cu);var vs=(s,e,t,n,i=!1)=>{let r=Ue(s);r.innerHTML=En(e)+(i?"":t),r.setAttribute("aria-label",t),r.onclick=n};function xp(){vs("audio",fn?"mute":"sound",fn?re("W\u0142\u0105cz d\u017Awi\u0119k","Sound on"):re("Wy\u0142\u0105cz d\u017Awi\u0119k","Sound off"),()=>{fn=!fn,fn&&xi(),wr("summit.mute",fn?"1":"0"),xp(),Cu(),un(740,0,.2)},!0)}xp();Ue("lang").textContent=Su?"EN":"PL";Ue("lang").onclick=()=>{let s=new URL(location.href);s.searchParams.set("lang",Su?"en":"pl"),location.assign(s)};Ue("log").textContent=re("Dziennik wyprawy","Expedition log");Ue("title").textContent=re("SZCZYT","SUMMIT");vs("solo","play",re("Solo","Solo"),()=>Do(1));vs("local","people",re("We dwoje","Local duo"),()=>Do(2));vs("online","net",re("Zagraj online","Play online"),()=>We.open());vs("rules","info",re("Jak gra\u0107","How to play"),()=>a_());vs("pause","pause",re("Pauza","Pause"),()=>el(!0),!0);var ki=new zc,Ae=null,pn=!1,bt=1,On=!1,Mu=0,Yc=0,Fi=0,bu="",Tu=0,Xc=0,gu=0,Bu="",We=new Vc({get:()=>Ae,accept(s,e,t){e?Mp(s,0):Ae=s,t!==pn&&$c(t)},pause:s=>{Ae&&We.host&&pn!==s&&(We.pause(s),$c(s))},closed:s=>{Ru(),s||o_(re("Wznawiam po\u0142\u0105czenie z pokojem\u2026","Reconnecting to the room\u2026"))},disconnected:()=>Io(re("Pok\xF3j niedost\u0119pny","Room unavailable"),"<p>"+re("Tryb solo i gra we dwoje dzia\u0142aj\u0105 bez sieci.","Solo and local duo work offline.")+"</p>",[["back","left",re("Wr\xF3\u0107","Back"),yr,"gold"]])}),Ni=new Set,qc=new Map,Bo=[0,0],Zc=[["KeyA","KeyD","KeyW","KeyS"],["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"]],s_=["left","right","jump","rope"],Ro=matchMedia("(pointer:coarse)").matches;addEventListener("pointerdown",s=>{(s.pointerType==="touch"||s.pointerType==="pen")&&(Ro=!0)},{capture:!0,passive:!0});var Jc=s=>s===1?"\u2193":"E",vu=s=>Ro?'<span class="ropeIcon" role="img" aria-label="'+re("przycisk liny","rope button")+'">'+En("rope")+"</span>":"<kbd>"+Jc(s)+"</kbd>",jc=s=>re("Przytrzymaj ","Hold ")+vu(s),_p=()=>re(["Gra\u0144","Lodowiec","Wichura"][Ae.stage],["Ridge","Glacier","Gale"][Ae.stage]);function _r(){Ni.clear(),qc.clear(),Bo.fill(0);for(let s of document.querySelectorAll(".down"))s.classList.remove("down")}function Kc(s=0){let e=0;for(let t=0;t<4;t++)(Ni.has(Zc[s][t])||bt!==2&&Ni.has(Zc[1][t]))&&(e|=1<<t);s===0&&Ni.has("Space")&&(e|=4),s===0&&Ni.has("KeyE")&&(e|=8);for(let t of qc.values())t.i===s&&(e|=t.bit);return e}function yp(s,e){Bo[s]|=e,We.active&&e===4&&We.tap++}function r_(){let s=Ue("keys");s.replaceChildren(),s.classList.toggle("duo",bt===2);for(let e=0;e<(bt===2?2:1);e++){let t;for(let n of[0,1,3,2]){(!n||bt!==2&&n===3)&&(t=document.createElement("div"),t.className="pad",t.style.setProperty("--team",wp[e]),s.append(t));let i=document.createElement("button"),r=bt===2?[["A","D","W",Jc(0)],["\u2190","\u2192","\u2191",Jc(1)]][e][n]:["A","D",re("Spacja","Space"),Jc(0)][n];i.innerHTML=En(s_[n])+"<small>"+r+"</small>",i.setAttribute("aria-label",re(["W lewo","W prawo","Skok i chwyt","Lina"][n],["Left","Right","Jump and grab","Rope"][n])+(bt===2?" "+(e+1):"")),i.className=["move","move","gold","grasp"][n],i.dataset.pad=e+":"+n,i.onpointerdown=o=>{o.preventDefault(),i.setPointerCapture(o.pointerId),qc.set(o.pointerId,{i:e,bit:1<<n}),yp(e,1<<n),i.classList.add("down")},i.onpointerup=i.onpointercancel=i.onlostpointercapture=o=>{qc.delete(o.pointerId),i.classList.remove("down")},t.append(i)}}}addEventListener("keydown",s=>{if(s.code==="Escape"||s.code==="KeyP"){if(s.repeat||We.state?.connected&&window.EdekParty.isOpen)return;Ae&&!On?el(!pn):Bu==="rules"&&yr();return}if(!(!Ae||pn||On||!Zc.flat().concat("Space","KeyE").includes(s.code))&&(s.preventDefault(),Ro=!1,!s.repeat&&!Ni.has(s.code))){let e=bt===2&&Zc[1].includes(s.code)?1:0;Ni.add(s.code),yp(e,Kc(e))}});addEventListener("keyup",s=>Ni.delete(s.code));addEventListener("blur",_r);document.addEventListener("visibilitychange",()=>{document.hidden&&(_r(),Ae&&!On&&!pn&&el(!0))});addEventListener("contextmenu",s=>s.preventDefault());function Io(s,e,t,n="dialog"){Ue("veil").classList.toggle("victory",n==="finish"&&Ae?.status==="won"),Ue("veil").classList.toggle("journal",n==="pause"),Ue("play").inert=!0,Bu=n,Ue("veil").hidden=!1;let i=Ue("dialog");i.setAttribute("aria-label",s),i.innerHTML="<h2>"+s+"</h2>"+e;for(let[r,o,a,c,l]of t){let h=document.createElement("button");h.id=r,l&&(h.className="cta "+l),i.append(h),vs(r,o,a,c)}}function yr(){Ue("play").inert=!1,Ue("veil").hidden=!0,Bu=""}function o_(s){Ue("notice").hidden=!1,Ue("notice").textContent=s,setTimeout(()=>Ue("notice").hidden=!0,2400)}function a_(){let s=(e,t)=>'<div class="line">'+En(e)+"<p>"+t+"</p></div>";Io(re("Jak zdoby\u0107 szczyt?","How to reach the summit"),s("jump",re("Biegnij w stron\u0119 gwiazdy. Przytrzymaj skok, \u017Ceby z\u0142apa\u0107 kraw\u0119d\u017A i wej\u015B\u0107 na p\xF3\u0142k\u0119.","Move toward the star. Hold jump to grab the edge and climb up."))+s("rope",re("Przytrzymaj <b>E</b> lub przycisk liny. W solo wr\xF3cisz na p\xF3\u0142k\u0119. W zespole lin\u0119 trzyma gracz, kt\xF3ry stoi na skale.","Hold <b>E</b> or the rope button. In solo play you climb back up. In a team, the player on the ledge pulls the rope."))+s("peak",re("Wszyscy musz\u0105 wej\u015B\u0107 na szczyt. Przy ka\u017Cdej fladze odzyskacie trzy pr\xF3by.","Reach the top together. Each flag restores all three tries."))+"<p><strong>A D \xB7 "+re("Spacja","Space")+" \xB7 E</strong><br>"+re("We dwoje","Local duo")+" <strong>A D W E &nbsp; / &nbsp; \u2190 \u2192 \u2191 \u2193</strong></p>",[["ok","play",re("Rozumiem","Got it"),yr,"gold"]],"rules")}function Mp(s,e){Ae=s,bt=e,pn=On=!1,Mu=0,Yc=0,Xc=0,bu="",Tu=0,Fi=0,_r(),yr(),Ue("notice").hidden=!0,Ue("home").hidden=!0,Ue("play").hidden=!1,ki.start(s.levels,s.ps.length),ki.render(.016,Ae,!1),Ue("keys").hidden=!1,Ue("pause").hidden=!1,r_(),Ue("labels").replaceChildren(),Ue("hint")._html=null,s.ps.length>1&&s.ps.forEach((t,n)=>{let i=document.createElement("div");i.className="tag",i.style.setProperty("--team",wp[n]);let r=document.createElement("b");r.textContent=bt===2?[re("1. gracz","Player 1"),re("2. gracz","Player 2")][n]:We.idx===n?re("Ty","You"):window.EdekParty.nameOf(t.id)||re("Gracz ","Player ")+(n+1),i.append(r),Ue("labels").append(i)}),vp(),window.EdekWorld?.start?.(),xi(),_u=-100,yu=!1,Qi("start"),un(493,0,.22),un(659,.14,.33)}function Do(s,e=0){if(!We.ready)return;let t=Math.floor(Math.random()*5e4)*2;Mp(vr(s===2?["A","B"]:["A"],t,e),s)}function Ru(){xi(),Ae=null,pn=!1,_r(),yr(),ki.menu(),Ue("play").hidden=!0,Ue("home").hidden=!1}function el(s){!Ae||On||Ae.status==="won"||We.active&&(We.pause(s),!We.host)||$c(s)}function $c(s){if(_r(),pn=s,pn&&xi(),!s){yr();return}let e=Math.min(...Ae.ps.map(h=>h.best)),t=We.active&&Ae.ps[We.idx]?.m==="hang",n=t?re("Czekaj na pomoc","Wait for help"):bt===2&&!Ro?"1 \xB7 "+vu(0)+" &nbsp; 2 \xB7 "+vu(1):jc(0),i='<div class="pageMap"><canvas width="700" height="660" aria-hidden="true"></canvas><div class="stamp">E D E K &nbsp; / &nbsp; '+Ue("title").textContent+'</div><div class="route">'+_p()+" <span>"+e+"/"+Mt+'</span></div><div class="ropeNote">'+(Ro||t?"":En("rope"))+n+"</div></div>";Io(re("Przerwa","Paused"),i,[["resume","play",re("Graj dalej","Resume"),()=>el(!1),"gold"],...We.active?[["room","people",We.host?re("Wr\xF3\u0107 z ekip\u0105 do pokoju","Return team to room"):re("Pok\xF3j","Room"),()=>We.room()]]:[["restart","retry",re("Od pocz\u0105tku","Restart"),()=>Do(bt)],["exit","house",re("Menu g\u0142\xF3wne","Main menu"),Ru]],["toggleSound",fn?"mute":"sound",fn?re("W\u0142\u0105cz d\u017Awi\u0119k","Sound on"):re("Wy\u0142\u0105cz d\u017Awi\u0119k","Sound off"),()=>{Ue("audio").click(),$c(!0)}]],"pause");let r=Ue("dialog"),o=document.createElement("div");o.className="pageActions",o.append(r.querySelector("h2"),...r.querySelectorAll("button")),r.append(o);let a=r.querySelector("canvas").getContext("2d");a.drawImage(Ue("map"),0,0);let[c,l]=[[130,578],[319,503],[417,451],[364,289]][Math.floor(Ae.checkpoint/6)];a.beginPath(),a.arc(c,l,18,0,Math.PI*2),a.fillStyle="#bd3519",a.fill(),a.strokeStyle="#fff4d0",a.lineWidth=5,a.stroke()}function mp(){if(On)return;On=!0,_r();let s=Ae.status==="won";s&&Qi("win");let e=Ae.points;window.EdekWorld?.finish?.({score:e});let t="summit.best."+Ae.ps.length;gu=Math.max(e,Number(wr(t))||0),wr(t,String(gu));let n=[];(!We.active||We.host)&&n.push(["again","retry",re("Zagraj ponownie","Play again"),()=>We.active?We.start(!0):Do(bt),"gold"]),We.active?n.push(["room","people",We.host?re("Wr\xF3\u0107 z ekip\u0105 do pokoju","Return team to room"):re("Pok\xF3j","Room"),()=>We.room()]):(!s&&Ae.checkpoint&&n.unshift(["checkpoint","peak",re("Od ostatniej flagi","Last flag"),()=>Do(bt,Ae.checkpoint),"sea"]),n.push(["exit","house",re("Menu g\u0142\xF3wne","Main menu"),Ru])),Io(s?re("Szczyt zdobyty!","Summit reached!"):re("Koniec pr\xF3b","Out of tries"),'<div class="score">'+En("star")+e+re(" pkt"," pts")+"</div><p>"+re("P\xF3\u0142ki","Ledges")+" "+Ae.high+"/18 &nbsp; \xB7 &nbsp; "+re("Gwiazdy","Stars")+" "+No(Ae)+"/15<br>"+re("Ratunki","Rescues")+" "+Ae.saves+" &nbsp; \xB7 &nbsp; "+Math.floor(Ae.time)+" s</p><p><strong>"+re("Rekord","Best")+" "+gu+"</strong></p>"+(We.active&&!We.host?"<p>"+re("Gospodarz mo\u017Ce rozpocz\u0105\u0107 rewan\u017C.","The host can start a rematch.")+"</p>":""),n,"finish")}function c_(s,e,t){let i='<span class="seconds">'+(s.m==="hang"?Math.max(1,Math.ceil(Fo-s.t)):Fo)+" s</span>";if(!e)return"<span>"+re("Czekaj na pomoc partnera","Wait for a teammate to pull you up")+"</span>"+i;let r=bt===2?re("Gracz ","Player ")+(e.slot+1)+" \xB7 ":"",o=t?re("Chwy\u0107 lin\u0119 i wr\xF3\u0107 na p\xF3\u0142k\u0119","Pull yourself back up"):re("Poci\u0105gnij za lin\u0119","Pull your teammate up");return"<div><b>"+jc(bt===2?e.slot:0)+"</b><small>"+r+o+"</small></div>"+i}var gp=(s,e)=>{bu=s,Tu=Fi+e};function vp(){let s=Ae.ps,e=s[We.idx]||s[0],t=Math.min(...s.map(f=>f.best)),n=Ae.levels[e.l];if(Ae.stamp!==Mu&&(i_(Ae.event),Mu=Ae.stamp,Ae.event==="camp"&&Qi("camp"),Ae.event==="rescue"&&(xi(),Qi("save")),Ae.event==="reel"&&xi(),Ae.event==="camp"&&gp(re("Ob\xF3z! Znowu trzy pr\xF3by.","Camp reached! Three fresh tries."),2.3),Ae.event==="rescue"&&gp(re("Lina trzyma!","Safe and sound!"),1.4)),Ae.status==="won"){Yc||(Yc=Fi+3.1,Ue("hint").textContent=re("Szczyt zdobyty!","Summit reached!"),Ue("labels").replaceChildren(),Ue("keys").hidden=!0,Ue("pause").hidden=!0,Ue("track").firstChild.style.width="100%",Ue("level").lastChild.textContent="18/18"),Fi>=Yc&&mp();return}if(Ae.status==="lost"){mp();return}let i={level:"<span>"+_p()+"</span><span>"+t+"/18</span>",stars:En("star")+No(Ae),health:En("heart")+Ae.tries,wind:e.l>=12?(e.wind>0?En("right"):En("left"))+Math.abs(Math.round(Ae.wind*36))+" km/h":""},r="",o="",a=Math.max(...s.map(f=>f.tension));Ue("strain").classList.toggle("danger",a>.9),Ue("strain").firstChild.style.height=Math.min(100,a*100)+"%";let c=s.length===1,l=Ae.status==="play"&&s.find(f=>f.m==="hang"),h=l||Ae.status==="play"&&(c||s.some(f=>f.m==="stand"))&&s.find(f=>f.m==="air"&&f.vy<0&&f.y<Ae.levels[f.l].y-.36),u=h&&(c?e:bt===2?s.find(f=>f.m==="stand"):e.m==="stand"?e:null);if(xr.classList.toggle("belay",!!h),h&&!yu&&(xi(),u&&Fi-_u>4&&(Qi("help"),_u=Fi)),yu=!!h,Ae.status==="fall")r=re("Po\u015Blizg!","You slipped!"),o="alert";else if(h){o="alert rescue-tip"+(u?"":" waiting"),r=c_(h,u,c);let f=l?Math.min(1,l.grip/sl):0;Ue("hint").style.setProperty("--pulled",Math.round(f*100)+"%")}else s.some(f=>f.m==="rescue")?r="":s.some(f=>f.m==="grip")?r=re("Trzymaj skok, \u017Ceby wej\u015B\u0107","Hold jump to climb up"):Fi<Tu?(r=bu,o="ok"):e.l===Mt?r=re("Poczekaj na reszt\u0119","Wait for the team"):s.some(f=>f.tension>.95)&&s.length>1?r=re("Lina napi\u0119ta! Zbli\u017Ccie si\u0119.","Tight rope! Move closer."):n.tilt?r=bt===2?re("Sta\u0144 na \u015Brodku lub trzymaj lin\u0119","Stay in the middle or hold the rope"):re("R\xF3wnowaga","Balance")+" \xB7 "+jc(0):n.ice?r=bt===2?re("L\xF3d! Hamuj lin\u0105","Ice! Hold the rope to brake"):re("L\xF3d! Hamuj","Ice! Brake")+" \xB7 "+jc(0):e.m==="stand"&&e.buttons&4&&e.t>.35?r=re("Pu\u015B\u0107 skok i naci\u015Bnij ponownie","Release jump, then press again"):t<2&&Ae.time<22?r=En(Ae.levels[t+1].x>Ae.levels[t].x?"right":"left")+En("jump")+re("Przytrzymaj skok","Hold jump"):t<7&&Ae.time<36&&s.length>1&&(r=re("Wspinajcie si\u0119 razem","Climb together"));i.hint=r,Ue("hint").className=o;for(let[f,g]of Object.entries(i)){let A=Ue(f);A._html!==g&&(A._html=g,A.innerHTML=g)}Ue("track").firstChild.style.width=t/Mt*100+"%";for(let f of document.querySelectorAll(".grasp"))f.classList.toggle("help",!!u&&(bt!==2||Number(f.dataset.pad[0])===u.slot));let d=Ue("labels").children;for(let f=0;f<d.length;f++){let[g,A]=ki.label(f),m=innerWidth<620||d.length>2;m&&(d[f].classList.add("compact"),d[f].firstChild.textContent=bt===0&&We.idx===f?re("Ty","You"):f+1);for(let p=0;p<f;p++)Math.abs(g-d[p]._x)*innerWidth<(m?3450:11100)&&Math.abs(A-d[p]._y)*innerHeight<3100&&(A=d[p]._y-3200/innerHeight);d[f]._x=g,d[f]._y=A,d[f].style.left=g+"%",d[f].style.top=A+"%"}}var Ap=0,Au=0;function Eu(s){if(s<Au-.8){requestAnimationFrame(Eu);return}Au=Math.max(s,Au)+1e3/(Ae&&!On?64:36);let e=Math.min(.1,(s-Ap)/1e3);if(Ap=s,Ae){if(!pn&&!On)for(Xc+=e,Fi+=e;Xc>=Lo;){if(!We.active||We.host){let t=Kc()|Bo[0];ku(Ae,We.active?We.keys(t):[t,Kc(1)|Bo[1]])}Bo.fill(0),Xc-=Lo}We.tick(Ae,Kc(),s)}n_(Ae?.stage===2?Ae.wind:.15),pn||(ki.render(e,Ae,We.active&&!We.host),Ae&&!On&&vp()),requestAnimationFrame(Eu)}ki.init(Ue("mountain")).then(()=>{ki.render(.016,null),We.ready=!0,addEventListener("resize",()=>{pn&&Ae&&ki.render(0,Ae,We.active&&!We.host)});for(let s of["local","online","solo"])Ue(s).disabled=!1;requestAnimationFrame(Eu)}).catch(s=>{console.error(s),Io(re("Nie uda\u0142o si\u0119 wczyta\u0107 g\xF3r","Could not load the mountains"),"<p>"+re("Sprawd\u017A, czy przegl\u0105darka obs\u0142uguje WebGL 2.","Check WebGL 2 support in your browser.")+"</p>",[["again","retry",re("Spr\xF3buj ponownie","Retry"),()=>location.reload(),"gold"]])});})();
