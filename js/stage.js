// ---------- the live stage: background, characters, weather, sparkles ----------
const cv=document.getElementById('cv'),cx=cv.getContext('2d',{alpha:false});let VW=0,VH=0,DPR=1,STAGE={place:'club',wx:'none',actors:[],fx:[],t:0,shake:0,dim:0,extra:null};
// where the player's finger is, so characters can look at it
const LOOK={x:0,y:0,t:-9e9};for(const k of['pointermove','pointerdown'])addEventListener(k,e=>{LOOK.x=e.clientX;LOOK.y=e.clientY;LOOK.t=performance.now()},{passive:true});
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function resize(){VW=innerWidth;VH=innerHeight;DPR=Math.min(devicePixelRatio||1,1.6);cv.width=Math.round(VW*DPR);cv.height=Math.round(VH*DPR);cv.style.width=VW+'px';cv.style.height=VH+'px';document.dispatchEvent(new Event('stage-resize'))}
const sceneScale=()=>Math.max(VW/BW,VH/BH),groundY=(y=812)=>VH-(BH-y)*sceneScale(),sceneX=x=>VW/2+(x-BW/2)*sceneScale();
const fitS=(k=1)=>Math.min(VH*.0013,VW*.00115)*k;
const ease=t=>t<0?0:t>1?1:1-Math.pow(1-t,3),back=t=>t>=1?1:1+2.2*Math.pow(t-1,3)+1.2*Math.pow(t-1,2);
class Actor{constructor(who,o={},x=VW/2,s=1){Object.assign(this,{c:typeof who=='string'?CAST[who]:who,o,x,y:groundY(),s,pose:'stand',pt:1,mood:'happy',t:Math.random()*9,blink:2,look:[0,0],spin:0,hop:0,sq:0,tx:null,cold:0,rnd:0,hs:0,hv:0,hp:0,tk:0,gl:0});this.P=this.Q=poseFor(this.c,'stand')}
  set(pose,mood,dur=.34){if(pose&&pose!=this.pose){this.P=this.now();this.Q=poseFor(this.c,pose);this.pose=pose;this.pt=0;this.jt=0;this.wt=0;this.pd=dur}if(mood)this.mood=mood;return this}
  now(){return this.pt>=1?this.Q:mixPose(this.P,this.Q,calm?1:back(this.pt))}
  // people arrive the way paper dolls do: they spring up on the spot
  enter(x,cb){this.x=x;this.grow=0;this.cb=cb;return this}
  // hair and hems have weight: they lag behind the head, overshoot and settle
  swing(d){const p=this.now(),lean=(p.hr||0)*1.5+(p.cx||0)*.5+(this.jyy||0)*.12+Math.sin(this.hop*Math.PI)*5,v=(lean-this.hp)/Math.max(d,.008);this.hp=lean;this.hv+=(-120*this.hs-9*this.hv)*d-Math.max(-170,Math.min(170,v))*.055;this.hs=Math.max(-15,Math.min(15,this.hs+this.hv*d))}
  // eyes follow the finger; left alone they wander a little
  gaze(d){let x=0,y=0;if(this.eyes&&performance.now()-LOOK.t<3500){x=Math.max(-1,Math.min(1,(LOOK.x-this.x)/(VW*.3)))*4.6;y=Math.max(-1,Math.min(1,(LOOK.y-(this.y-400*this.s))/(VH*.5)))*3.2}else{this.gl-=d;if(this.gl<0){this.gl=1.6+Math.random()*3;this.gz=Math.random()<.55?[0,0]:[(Math.random()-.5)*6,(Math.random()-.3)*2.4]}[x,y]=this.gz||[0,0]}const k=Math.min(1,d*11);this.look=[this.look[0]+(x-this.look[0])*k,this.look[1]+(y-this.look[1])*k]}
  step(d){this.t+=d;this.gaze(d);if(!calm)this.swing(d);if(this.tk>0)this.tk-=d;this.wt=(this.wt||0)+d;if(this.gx!=null)this.x+=(this.gx-this.x)*Math.min(1,d*7);if(['cheer','star'].includes(this.pose)){const n=Math.floor(this.jt/.6);this.jt+=d;if(this.jt<1.9&&Math.floor(this.jt/.6)>n)this.sq=1;if(this.jt>3.4&&!this.stay)this.set(this.o.hand?poseOf(this.o):pick(['wave','hip','model','wave']))}if(this.ts&&Math.abs(this.ts-this.s)>.0005)this.s+=(this.ts-this.s)*Math.min(1,d*9);if(this.pt<1)this.pt=Math.min(1,this.pt+d/(this.pd||.34));
    this.blink-=d;if(this.blink<-.13)this.blink=1.6+Math.random()*3.4;
    if(this.spin>0)this.spin=Math.max(0,this.spin-d*2.6);if(this.hop>0)this.hop=Math.max(0,this.hop-d*2.4);if(this.sq>0)this.sq=Math.max(0,this.sq-d*3.6);
if(this.grow<1){if(!this.grow){SFX.pop();sparkle(this.x,this.y-280*this.s,16,190)}this.grow=Math.min(1,this.grow+d/(calm?.01:.44));if(this.grow==1&&this.cb){const f=this.cb;this.cb=null;f()}}
    if(this.party&&!this.hop&&!calm){this.pw=(this.pw||.3)-d;if(this.pw<0){this.pw=.35;this.hop=1}}
    if(this.fidget&&this.pt>=1){this.rnd-=d;if(this.rnd<0){this.rnd=3.5+Math.random()*3.5;if(this.o.hand)this.set(poseOf(this.o));else this.set(this.pose==this.home||!this.home?pick(['stand','hip','model','sassy','stand']):this.home)}}}
  // the drawing is kept as a picture and only redrawn when there is time; hops, spins and walks move the picture
  bake(){const S1=this.s*DPR,w=Math.ceil(760*S1),h=Math.ceil(1030*S1);if(!this.b||this.b.width!=w||this.b.height!=h){this.b=document.createElement('canvas');this.b.width=w;this.b.height=h;this.bx=this.b.getContext('2d')}const x=this.bx;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);
    const p={...(calm?this.now():idle(this.now(),this.t))};this.jyy=p.jy||0;p.jy=0;p.turn=(p.turn||0)+this.look[0]*.55;p.hr=(p.hr||0)+this.look[0]*.28;p.sw=this.hs*.5;if(!calm){if(this.pose=='wave'&&!(this.o.hand&&!IT[this.o.hand.id].glove)){const w=Math.min(1,this.pt)*Math.max(0,1-Math.max(0,this.wt-1.5)*1.6);p.aR=[p.aR[0]+Math.sin(this.wt*11)*3*w,p.aR[1]+Math.sin(this.wt*11)*15*w]}if(this.tk>0)p.hr+=Math.sin(this.t*11)*1.5}HSW=calm?0:this.hs+Math.sin(this.t*1.25)*1.8;
    const m=this.tk>0&&!calm?(Math.floor(this.t*9)%2?'grin':'smile'):null;
    person(x,380*S1,950*S1,S1,()=>drawPerson(this.c,toDraw(this.o),p,this.mood,{blink:this.blink<0,look:this.look,hair:this.hair,hairCol:this.hairCol,mouth:m}),slim(this.o));HSW=0;this.dirty=0;this.age=0}
  draw(){const up=['cheer','star'].includes(this.pose),jp=up&&!calm&&this.jt<1.8?4*(this.jt/.6%1)*(1-this.jt/.6%1):0,x=this.x+(this.mood=='cold'&&!calm?Math.sin(this.t*46)*1.6:0),h=Math.sin(this.hop*Math.PI)*46+(this.jyy?-this.jyy*(up?1.25*jp:1):0);
    const lift=h*this.s;g.save();if(this.alpha!=null)g.globalAlpha=this.alpha;g.translate(x,this.y);g.fillStyle='rgba(50,16,60,.22)';g.beginPath();g.ellipse(0,2,Math.max(20,(78-lift*.25))*this.s,Math.max(4,15-lift*.05)*this.s,0,0,7);g.fill();
    const gr=this.grow==null?1:Math.max(.01,back(this.grow)),sx=(this.spin>0&&!calm?Math.cos(this.spin*Math.PI*2):1)*(.55+.45*gr),up1=Math.sin(this.hop*Math.PI*2)*.035,sq=Math.sin(this.sq*Math.PI)*.06-(this.hop>0?up1:0);g.translate(0,-lift);const br=calm?0:Math.sin(this.t*1.9)*.0045;g.scale(this.s*sx*(1+sq-br*.4),this.s*(1-sq+br)*gr);g.drawImage(this.b,-380,-950,760,1030);g.restore()}}
// tall things (umbrellas, top hats) need the camera a step further back
const roomFor=o=>o.hand&&['umbrella','balloon'].includes(o.hand.id)?.82:o.hat&&['tophat','crown','chefhat','rabbit','partyhat','kabuto','witchhat'].includes(o.hat.id)||o.full&&o.full.id=='rabbit'?.92:1;
const pick=a=>a[Math.floor(Math.random()*a.length)];
// particles
const FXC=['#e8404a','#ffd23f','#3b78dd','#3fae5a','#ff93bb','#9560d2','#ff8a30'];
const fx=(k,x,y,o={})=>STAGE.fx.push({k,x,y,vx:0,vy:0,g:0,l:1,a:1,r:6,rot:Math.random()*6,vr:(Math.random()-.5)*6,c:pick(FXC),...o,l0:o.l||1});
const sparkle=(x,y,n=14,sp=150)=>{for(let i=0;i<n;i++){const a=Math.random()*6.3,v=sp*(.4+Math.random());fx('star',x+Math.cos(a)*20,y+Math.sin(a)*20,{vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.5+Math.random()*.4,r:5+Math.random()*7,c:pick(['#fff6c8','#ffe27a','#ffffff','#ffd0e4'])})}};
const confetti=(n=120)=>{for(let i=0;i<n;i++)fx('conf',Math.random()*VW,-20-Math.random()*VH*.5,{vx:(Math.random()-.5)*60,vy:130+Math.random()*150,l:4,r:5+Math.random()*5})};
function weather(d){const w=STAGE.wx;if(calm&&w!='rain'&&w!='snow')return;const R=r=>Math.random()<r*d;
  if(w=='petals'&&R(9))fx('petal',Math.random()*VW*1.2,-10,{vx:-30-Math.random()*40,vy:40+Math.random()*30,l:14,r:6+Math.random()*4,c:pick(['#ffc4dc','#ffa9cb','#ffe0ec'])});
  if(w=='leaves'&&R(7))fx('petal',Math.random()*VW*1.2,-10,{vx:-40-Math.random()*40,vy:50+Math.random()*40,l:13,r:9+Math.random()*4,c:pick(['#f08a3c','#e5604a','#f5b83d'])});
  if(w=='snow')for(let i=0;i<2;i++)if(R(26))fx('snow',Math.random()*VW*1.1,-10,{vx:-14-Math.random()*22,vy:50+Math.random()*60,l:14,r:2.5+Math.random()*4,c:'#fff'});
  if(w=='rain')for(let i=0;i<4;i++)if(R(50))fx('rain',Math.random()*VW*1.15,-20,{vx:-90,vy:900,l:1.2,r:16,c:'rgba(190,225,255,.75)'});
  if(w=='fireworks'&&R(.75)){const x=VW*(.12+Math.random()*.76),y=VH*(.1+Math.random()*.22),c=pick(['#ffd23f','#ff7fb0','#7fd8ff','#a0ff9a','#ffb060']);for(let i=0;i<34;i++){const a=i/34*6.283,v=110+(i%2)*46;fx('spark',x,y,{vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:60,l:1.4,r:3,c})}}
  if(w=='sun'&&R(1.4))fx('mote',Math.random()*VW,VH*(.3+Math.random()*.5),{vx:10,vy:-14,l:4,r:2+Math.random()*3,c:'#fffbe0'});
  if(w=='stars'&&R(1.6))fx('twk',Math.random()*VW,Math.random()*VH*.35,{l:1,r:5+Math.random()*6,c:'#fffbe0'})}
function drawFx(p){const a=Math.min(1,p.l*2.4)*(p.a??1);g.globalAlpha=a;g.fillStyle=p.c;
  if(p.k=='star'){g.save();g.translate(p.x,p.y);g.rotate(p.rot);g.fill(starP(0,0,p.r*(.4+.6*p.l/p.l0),.42,4));g.restore()}
  else if(p.k=='conf'){g.save();g.translate(p.x,p.y);g.rotate(p.rot);g.scale(1,Math.cos(p.rot*2));g.fillRect(-p.r/2,-p.r/3,p.r,p.r*.7);g.restore()}
  else if(p.k=='petal'){g.save();g.translate(p.x+Math.sin(p.rot)*12,p.y);g.rotate(p.rot);g.beginPath();g.ellipse(0,0,p.r,p.r*.52,0,0,7);g.fill();g.restore()}
  else if(p.k=='rain'){g.strokeStyle=p.c;g.lineWidth=2;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x+1.8,p.y-p.r);g.stroke()}
  else if(p.k=='twk'){g.globalAlpha=Math.sin(p.l*Math.PI);g.fill(starP(p.x,p.y,p.r,.22,4))}
  else if(p.k=='drop'){g.save();g.translate(p.x,p.y);g.beginPath();g.moveTo(0,-p.r*1.5);g.bezierCurveTo(p.r*1.4,p.r*.4,p.r*.7,p.r*1.3,0,p.r*1.3);g.bezierCurveTo(-p.r*.7,p.r*1.3,-p.r*1.4,p.r*.4,0,-p.r*1.5);g.fill();g.lineWidth=2;g.strokeStyle='#3b78dd';g.stroke();g.restore()}
  else if(p.k=='heart'){const k=p.r*Math.min(1,(p.l0-p.l)*7+.2);g.fill(heartP(p.x+Math.sin(p.rot)*4,p.y,k));g.lineWidth=2;g.strokeStyle='rgba(120,20,60,.55)';g.stroke(heartP(p.x+Math.sin(p.rot)*4,p.y,k))}
  else if(p.k=='note'){const x=p.x+Math.sin(p.rot)*6,y=p.y,r=p.r;g.lineCap='round';for(const[w,c]of[[7,'#fff'],[2.8,p.c]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x+r*.5,y);g.lineTo(x+r*.5,y-r*1.9);g.quadraticCurveTo(x+r*1.5,y-r*1.5,x+r*1.3,y-r*.7);g.stroke();g.beginPath();g.ellipse(x,y,r*.55,r*.42,-.4,0,7);g.stroke()}g.fillStyle=p.c;g.beginPath();g.ellipse(x,y,r*.6,r*.46,-.4,0,7);g.fill()}
  else if(p.k=='ring'){const q=1-p.l/p.l0;g.globalAlpha=a*(1-q);g.strokeStyle=p.c;g.lineWidth=9*(1-q)+1;g.beginPath();g.ellipse(p.x,p.y,p.r*(.3+q),p.r*(.3+q)*(p.fl||1),0,0,7);g.stroke()}
  else if(p.k=='puff'){const q=1-p.l/p.l0;g.globalAlpha=a*.85;g.beginPath();g.arc(p.x,p.y,p.r*(.5+q*.8),0,7);g.fill()}
  else{g.beginPath();g.arc(p.x,p.y,p.r*(p.k=='spark'?Math.max(0,p.l/p.l0):1),0,7);g.fill()}g.globalAlpha=1}
// the room goes gently out of focus so the figure in front is the star
const SOFT=new Map();
function backdrop(k,w,h,b){if(!b)return sceneCanvas(k,w,h);const key=[k,w,h,b].join('|');if(SOFT.has(key))return SOFT.get(key);const src=sceneCanvas(k,w,h),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),r=b*w/1366;
  if('filter'in x){x.filter=`blur(${r.toFixed(1)}px) saturate(1.06)`;x.drawImage(src,-r*3,-r*3,w+r*6,h+r*6);x.filter='none'}else{const z=document.createElement('canvas'),q=1+r*.7;z.width=w/q;z.height=h/q;const y=z.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(src,0,0,z.width,z.height);x.imageSmoothingQuality='high';x.drawImage(z,0,0,w,h)}
  const G=x.createRadialGradient(w*.45,h*.5,h*.35,w*.45,h*.5,w*.72);G.addColorStop(0,'rgba(60,16,84,0)');G.addColorStop(1,'rgba(60,16,84,.36)');x.fillStyle=G;x.fillRect(0,0,w,h);if(SOFT.size>5)SOFT.delete(SOFT.keys().next().value);SOFT.set(key,c);return c}
// backdrop + light + rays, painted once and reused until something in it moves
const CMP=document.createElement('canvas'),CX=CMP.getContext('2d',{alpha:false});let CK='',CT=0;
function scenery(){const H=STAGE.halo,R=STAGE.rays,fresh=STAGE.t-CT,k=[STAGE.place,STAGE.soft,cv.width,cv.height,H?Math.round(H.x/6)+'/'+Math.round((H.y-300*H.s)/8):'',R?Math.round(R.x/8)+'/'+(BMS>24||calm?Math.min(6,Math.floor((STAGE.t-R.t0)*12)):Math.floor((STAGE.t-R.t0)*14)):''].join('|');
  if(k==CK||CK&&fresh<(BMS>24?.16:.06)&&k.split('|')[0]==CK.split('|')[0]&&CMP.width==cv.width&&CMP.height==cv.height&&fresh>=0)return CMP;if(CMP.width!=cv.width||CMP.height!=cv.height){CMP.width=cv.width;CMP.height=cv.height}CK=k;CT=STAGE.t;
  const old=g;CX.setTransform(1,0,0,1,0,0);CX.drawImage(backdrop(STAGE.place,cv.width,cv.height,STAGE.soft),0,0);setCtx(CX);CX.setTransform(DPR,0,0,DPR,0,0);if(H)haloAt(H.x,H.y-300*H.s,VH*.62,H.lit??.5);if(R)rays(R);setCtx(old);return CMP}
// how long one redraw of a figure takes here, so slow machines redraw less often but still move smoothly
let BMS=12;
function haloAt(x,y,r,a){const G=g.createRadialGradient(x,y,r*.1,x,y,r);G.addColorStop(0,`rgba(255,252,232,${a})`);G.addColorStop(.55,`rgba(255,248,220,${a*.5})`);G.addColorStop(1,'rgba(255,248,220,0)');g.fillStyle=G;g.fillRect(x-r,y-r,r*2,r*2)}
function rays(R){const t=STAGE.t-R.t0,k=ease(t/.5),n=14,L_=VW,a0=calm?0:t*.16;g.save();g.translate(R.x,R.y);g.globalAlpha=(R.a||.34)*k*(1-.35*Math.min(1,t/3));const G=g.createRadialGradient(0,0,20,0,0,L_*.62);G.addColorStop(0,'#fff8cf');G.addColorStop(.5,'rgba(255,236,150,.75)');G.addColorStop(1,'rgba(255,236,150,0)');g.fillStyle=G;g.beginPath();for(let i=0;i<n;i++){const u=a0+i/n*6.2832,w=.115;g.moveTo(0,0);g.lineTo(Math.cos(u-w)*L_,Math.sin(u-w)*L_);g.lineTo(Math.cos(u+w)*L_,Math.sin(u+w)*L_);g.closePath()}g.fill();g.restore()}
let last=0,skip=0,slow=0,acc=0;
function frame(now){requestAnimationFrame(frame);let d=Math.min(.05,(now-last)/1000||.016);last=now;if(document.hidden)return;
  // on slower machines draw every second frame instead of falling behind
  acc+=d;if(slow>24&&(skip^=1))return;d=Math.min(.06,acc);acc=0;const t0=performance.now();
  STAGE.t+=d;setCtx(cx);B=null;MIR=1;cx.setTransform(1,0,0,1,0,0);cx.drawImage(scenery(),0,0);cx.setTransform(DPR,0,0,DPR,0,0);
  STAGE.under&&STAGE.under(d);weather(d);
  for(const a of STAGE.actors){a.step(d);a.age=(a.age||0)+d}
  let bms=0;{const L=STAGE.actors,q=Math.max(1,L.length*.6);let best=null,bv=1;for(const a of L){if(!a.b){a.bake();continue}const busy=a.pt<1||a.blink<0||a.tk>0||a.wt<2||Math.abs(a.hv)>14,v=a.age/(busy?Math.max(.03,BMS*.0017*q):Math.max(.05,BMS*.0027*q));if(v>=bv){bv=v;best=a}}
    if(best){const T0=performance.now();best.bake();cx.drawImage(best.b,0,0,1,1,-9,-9,1,1);bms=performance.now()-T0;BMS+=(Math.min(120,bms)-BMS)*.12}}
  for(const a of[...STAGE.actors].sort((p,q)=>p.y-q.y))a.draw();
  STAGE.extra&&STAGE.extra(d);
  for(const p of STAGE.fx){p.l-=d;p.vy+=p.g*d;p.x+=p.vx*d;p.y+=p.vy*d;p.rot+=p.vr*d;if(p.l>0)drawFx(p)}STAGE.fx=STAGE.fx.filter(p=>p.l>0&&p.y<VH+30).slice(-420);
  const ms=performance.now()-t0-bms;slow=Math.max(0,Math.min(60,slow+(ms>13?1:-.25)))}
function setScene(place,wx='none'){STAGE.place=place;STAGE.wx=wx;STAGE.fx=[];STAGE.actors=[];STAGE.extra=STAGE.under=STAGE.halo=STAGE.rays=null;STAGE.soft=place=='club'?2.2:/stage/.test(place)?1.2:1.3}
// ---------- pictures of single items ----------
const FLAT={...ST_.close,flat:1,aL:[20,8],aR:[20,8],hL:'relax',hR:'relax'};
function drawItem(d){const it=d.it,p=it.pose&&it.slot=='hand'?{...POSES[it.pose],flat:1,hx:0,ht:0,cx:0,st:0,curve:0,jy:0}:FLAT,R=rig(p),L2=[R.lL,R.lR],A=[R.aL,R.aR];R.aL.B=R.aR.B=R.b;d.sk='#ffdcc2';NOFOOT=1;const f=(k,...a)=>it[k]&&it[k](...a,d);
  f('back',R);f('hoodback');f('back2',R);for(const k of['sock','shoe','leg','boot'])for(const l of L2)f(k,l);f('hipTuck',R);f('torsoIn',R);f('hip',R);f('torso',R);f('robe',R);f('over',R);f('neck',R);f('strap',R);if(it.paint){E(0,-480,64,70,'#ffdcc2');f('paint')}f('hat');f('face');
  for(const l of A){f('sleeveIn',l);if(l.s>0&&it.hold)it.hold(l,R,d);f('sleeve',l);f('sleeveOver',l);if(l.s<0)f('holdL',l,R);if(it.glove&&it.slot=='hand')hand({w:[l.s*25,-300],ang:l.s*8,s:l.s},'open',d.a,d.a)}f('front',R);NOFOOT=0}
const BND=new Map(),TH=new Map();
function bounds(id,d){if(BND.has(id))return BND.get(id);const c=document.createElement('canvas');c.width=300;c.height=420;const x=c.getContext('2d',{willReadFrequently:true}),old=g,b0=B;B=null;setCtx(x);x.translate(150,360);x.scale(.44,.44);drawItem(d);const D=x.getImageData(0,0,300,420).data;let a=300,b=420,q=0,e=0;for(let j=0;j<420;j+=2)for(let i=0;i<300;i+=2)if(D[(j*300+i)*4+3]>20){if(i<a)a=i;if(i>q)q=i;if(j<b)b=j;if(j>e)e=j}setCtx(old);B=b0;const r=[(a-150)/.44,(b-360)/.44,(q-150)/.44,(e-360)/.44];BND.set(id,r);return r}
function thumb(q,size){MEN=['kimono','yukata'].includes(q.id)&&STAGE.actors[0]&&STAGE.actors[0].c.boy?1:0;const key=[MEN,q.id,q.col,q.pat,q.print,size].join('|');if(TH.has(key))return TH.get(key);const it=IT[q.id],d=toDraw({[it.slot]:q})[it.slot],b=bounds(q.id+MEN,d),px=Math.round(size*Math.min(2,DPR*1.15)),c=document.createElement('canvas');c.width=c.height=px;const x=c.getContext('2d'),old=g,b0=B;B=null;setCtx(x);const w=b[2]-b[0],h=b[3]-b[1],s=Math.min(px*.9/w,px*.9/h,px/110*1.25);x.translate(px/2-(b[0]+w/2)*s,px/2-(b[1]+h/2)*s);x.scale(s,s);drawItem(d);setCtx(old);B=b0;if(TH.size>700)TH.clear();TH.set(key,c);return c}
const FACES=new Map();
function headPic(who,mood='happy',size=96){const k=who+mood+size;if(FACES.has(k))return FACES.get(k);const c=document.createElement('canvas');c.width=c.height=size*2;const x=c.getContext('2d'),old=g;setCtx(x);setCtx(old);const K_=size/100*.62;person(x,size,size/100*372,K_,()=>drawPerson(CAST[who],toDraw(wear({},'tshirt',{haru:'red',mio:'yellow',sota:'light blue',rin:'black',kai:'green',hana:'purple',leo:'orange',emma:'pink',amina:'yellow',noah:'blue',ren:'black',riku:'yellow',poko:'white'}[who])),{...POSES.close??POSES.sad,...ST_.close,aL:[8,2],aR:[8,2],hL:'relax',hR:'relax',turn:0},mood));const u=c.toDataURL();FACES.set(k,u);return u}
function photo(rec,w=480,h=340){const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const x=c.getContext('2d'),old=g;x.scale(2,2);const z=1.42,s=sceneCanvas(rec.place,Math.round(w*z*1.4),Math.round(h*z*1.4)),H=h*z;x.drawImage(s,(w-w*z)/2,h*.945-H*.9,w*z,H);if(h*.945+H*.1<h){}setCtx(x);
  x.save();x.translate(w/2,h*.945);const k=h/606*roomFor(rec.o)*(IT[rec.o.hat?.id]?.97:1);x.scale(k,k);B=null;x.fillStyle='rgba(50,16,60,.24)';x.beginPath();x.ellipse(0,3,84,14,0,0,7);x.fill();const p=poseFor(CAST[rec.who],POSES[rec.pose]?rec.pose:poseOf(rec.o,'cheer'));setCtx(old);person(x,w,h*.945*2,k*2,()=>drawPerson({...CAST[rec.who],...(rec.look||{})},toDraw(rec.o),{...p,jy:0},rec.mood||'joy',{hair:rec.hair,hairCol:rec.hairCol}));x.restore();setCtx(old);return c}
