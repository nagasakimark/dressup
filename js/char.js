// Puts a person together from skin, hair and clothes, in any pose.
const INNER='#ffffff';
const BODYS='0,-432 15,-430 17,-406 34,-397 46,-385 44,-352 35,-306 38,-262 38,-234 0,-226';
const prof=(...k)=>t=>{t=Math.max(0,Math.min(1,t));for(let i=1;i<k.length;i++)if(t<=k[i][0]){const[a,b]=k[i-1],[c,d]=k[i],u=(t-a)/(c-a),e=u*u*(3-2*u);return b+(d-b)*e}return k[k.length-1][1]};
const armW=prof([0,23],[.3,20.5],[.62,18],[1,14.4]),legW=prof([0,40],[.35,33],[.62,28.5],[1,21]);
// the bit of the shoulder where sleeve and body are one piece of cloth
function shoulderZone(l,w=32,k=0){const s=l.s,b=l.B,q=(x,y)=>W0(s*x,y,b),p=new Path2D();const P_=[[8,-420],[30,-406],[44-k,-378-w/2+k],[43.5-k,-374],[42.5-k,-352],[30,-343],[8,-343]].map(([x,y])=>q(x,y));P_.forEach((z,i)=>p[i?'lineTo':'moveTo'](z[0],z[1]));p.closePath();return p}
const outside=(l,w,f)=>{g.save();const c=BIG();c.addPath(shoulderZone(l,w));g.clip(c,'evenodd');f();g.restore()};
function idle(p,t,k=1){const a=Math.sin(t*1.7)*k,b=Math.sin(t*1.7+1.1)*k,c=Math.sin(t*.85)*k;return{...p,hx:p.hx+a*1.9,cx:p.cx-a*1.3+c*.8,ht:p.ht+a*.7,st:p.st-a*.8,hr:p.hr+b*1.3+c*1.2,nx:p.nx+c*.8,turn:p.turn+c*1.1,droop:(p.droop||0)+Math.sin(t*3.4)*.7*k,aL:[p.aL[0]+b*1.6,p.aL[1]+a*2.4],aR:[p.aR[0]-b*1.6,p.aR[1]+b*2.8]}}
function drawPerson(c,out,pose='stand',mood='happy',o={}){
  let p=typeof pose=='string'?poseFor(c,pose):c.boy&&!pose.man?{...pose,man:1}:pose;
  // the arms belong to whatever is being carried
  {const h=out&&out.hand;if(h&&!h.it.glove){const q=poseFor(c,h.it.pose),two=h.it.two;p={...p,aR:q.aR,hR:q.hR,...(two?{aL:q.aL,hL:q.hL}:{})}}}
  // knees stay together in a kimono
  if(Object.values(out||{}).some(q=>q&&(q.it.id=='kimono'||q.it.id=='yukata'))){const m=(p.fL[0]+p.fR[0])/2,n=Math.min(23,(p.fR[0]-p.fL[0])/2);p={...p,fL:[m-n,Math.min(9,p.fL[1]),p.fL[2]*.3],fR:[m+n,Math.min(9,p.fR[1]),p.fR[2]*.3],kL:Math.min(2,p.kL),kR:Math.min(2,p.kR)}}
  const R=rig(p),b=R.b,its=Object.values(out||{}).filter(Boolean);
  // a plain T-shirt, shorts and socks underneath: nobody is ever without clothes
  {const at=k=>its.some(q=>q.it.slot==k),no=!at('full'),nt=no&&!at('top'),nb=no&&!at('bottom');if(nt)its.unshift({it:IT.tshirt,a:'#f3f5fb',b:'#8fa4cc'});if(nb)its.unshift({it:IT.gymshorts,a:'#5a6fa8',b:'#fdfdff'});if((nt||nb)&&!at('shoes')&&!at('socks'))its.unshift({it:IT.socks,a:'#fdfdff',b:'#5a6fa8'})}
  R.aL.B=R.aR.B=b;const cover=its.some(q=>q.it.slot=='outer'&&q.it.sleeveOver);for(const q of its){q.sk=c.skin;q.under=cover&&q.it.slot!='outer';q.hid=q.under&&!its.some(z=>z.it.id=='happi')}const tuck=its.some(q=>q.it.slot=='bottom'&&q.it.n.includes('pants'));if(tuck){const bo=its.some(q=>q.it.boot);for(const q of its)q.tuck=1,q.inboot=bo}
  const each=(k,...a)=>{for(const q of its)if(q.it[k]){CUR=q;q.it[k](...a,q)}CUR=null},has=k=>its.some(q=>q.it[k]);
  const T=f=>{B=b;f();B=null};
  const nk=W0(0,-410,b),D=f=>{g.save();g.translate(nk[0]+(p.nx||0),nk[1]+(p.droop||0)*.5);g.rotate(rad((p.hr||0)+p.st*.35));g.scale(HEADK,HEADK);g.translate(0,411);f();g.restore()};
  const tn=(p.turn||0),side=(k,f)=>{g.save();g.translate(tn*k,0);f();g.restore()};
  const hat=its.find(q=>q.it.clip),hair=o.hair||c.style,hc=o.hairCol||c.hair;
  const hairClip=f=>{if(!hat){f();return}g.save();g.clip(hat.it.clip());f();g.restore()};
  MEN=c.boy?1:0;g.save();g.translate(0,p.jy||0);
  T(()=>each('back',R));
  D(()=>{side(-.35,()=>{if(!has('hidehair')){g.save();if(hat&&hat.it.hood){each('hoodback');g.clip(H('0,-618 42,-610 80,-578 94,-520 90,-456 70,-410! 40,-396 0,-392'))}HATON=hat&&!hat.it.hood?1:0;(HATON&&['twin','pony','curly','buns','wavy'].includes(hair)?f=>{g.save();const z=new Path2D();z.addPath(hat.it.clip());const y0=hair=='curly'?-574:hair=='pony'?-540:-610;z.rect(-300,y0,214,700);z.rect(86,y0,214,700);if(hair=='pony')z.rect(20,-540,280,700);g.clip(z);f();g.restore()}:hairClip)(()=>HAIR[hair].back(hc));g.restore()}if(!(hat&&hat.it.hood))each('hoodback')})});
  T(()=>each('back2',R));
  const legs=[R.lL,R.lR];
  for(const l of legs){S(tube(l,-.02,1.05,legW,{cap:4,bow:1}),c.skin,{s:.7,rim:0,gl:0});{const k=l.at(.56,0),G=g.createRadialGradient(k[0],k[1],1,k[0],k[1],13);G.addColorStop(0,'rgba(255,90,90,.24)');G.addColorStop(1,'rgba(255,90,90,0)');g.fillStyle=G;g.fillRect(k[0]-14,k[1]-14,28,28)}if(!has('shoe')&&!has('boot'))foot(l,c.skin)}
  for(const l of legs)each('sock',l);
  for(const l of legs){g.save();const y=l.w[1]+27;g.translate(l.w[0],y);g.scale(1.16,1.16);g.translate(-l.w[0],-y);each('shoe',l);g.restore()}
  for(const l of legs)each('leg',l);
  if(!tuck)for(const l of legs)each('boot',l);
  T(()=>{S(H(c.boy?BODYS.replace('15,-430 17,-406','19,-430 21,-407'):BODYS),c.skin,{rim:0});
    S('-26,-402! -40,-392 -46,-384 -44,-350 -38,-304 -44,-262! 0,-256 44,-262! 38,-304 44,-350 46,-384 40,-392 26,-402! 14,-388 0,-384 -14,-388',INNER,{lc:'#8d86a5',fold:['-40,-318 -28,-308 -16,-310>','40,-280 30,-276 20,-280>']});
    each('hipTuck',R);each('torsoIn',R);each('hip',R);if(tuck){const b2=B;B=null;for(const l of legs)each('boot',l);B=b2}each('torso',R);each('robe',R);
    // the chin's shadow falls on whatever is at the neck
    g.save();g.clip(H('0,-432 15,-430 20,-404 34,-396 26,-380 0,-374'));E(2,-420,36,20,'rgba(70,16,60,.2)');g.restore();
    each('over',R);each('neck',R);each('strap',R)});
  D(()=>{face(c,mood,{...o,turn:tn});side(1,()=>each('paint'));
    if(!has('hidehair')){g.save();g.clip(headP(c));g.translate(2+tn*.5,8);g.globalAlpha=.15;hairShadow(hair);g.restore();side(.5,()=>hairClip(()=>HAIR[hair].front(hc)));if(!hat||!hat.it.hood)brows(c,mood,tn,.5)}
    if(c.antenna&&!(hat&&hat.it.clip)){both(()=>{L('20,-596 30,-622 40,-634~',lineOf(c.skin),8);L('20,-596 30,-622 40,-634~',c.skin,4);S(ell(42,-640,9),'#ffd23f',{lw:2.6})})}
    side(.35,()=>each('hat'));side(.95,()=>each('face'))});
  const arm=l=>{const s=l.s;
      const sk=()=>S(tube(l,0,1.02,armW,{cap:8,bow:0}),c.skin,{s:.6,rim:0,gl:0});if(has('sleeve')||has('sleeveIn')||has('sleeveOver'))outside(l,26,sk);else sk();
      each('sleeveIn',l);
      if(s>0)each('hold',l,R);
      const gl=its.find(q=>q.it.glove),kind=s<0?p.hL:has('hold')||has('holdOver')?'fist':p.hR;
      const H_=()=>hand(l,kind,c.skin,gl&&gl.a);
      // a hand in front of the chest sits on top of the cuff; otherwise the cuff covers the wrist
      const front=Math.hypot(l.w[0]-l.a[0],l.w[1]-l.a[1])<66;if(!front)H_();each('sleeve',l);each('sleeveOver',l);if(front)H_();
      if(s>0)each('holdOver',l,R);if(s<0)each('holdL',l,R)};
  arm(R.aL);arm(R.aR);
  // straps, scarves and sleeveless layers lie over the tops of the sleeves
  if(p.aR[0]<100){T(()=>{g.save();const z=new Path2D();for(const l of[R.aL,R.aR]){const s=l.s;const m=[[0,-420],[36,-412],[49,-390],[46,-356],[0,-340]].map(([x,y])=>W0(s*x,y,b));m.forEach((q,i)=>z[i?'lineTo':'moveTo'](q[0],q[1]));z.closePath()}g.clip(z);if(Math.min(p.aL[1],p.aR[1])>-115){for(const w of its)if(w.it.over&&w.it.sl)w.it.over(R,w)}if(Math.min(p.aL[1],p.aR[1])>-100){each('neck',R);each('strap',R)}g.restore()})}
  T(()=>each('front',R));
  g.restore()}
// ---------- finishing: one bold contour round the whole figure, and light from lanterns behind it ----------
const GLOWS=[],HOLES=[];
const hole=p=>HOLES.push([g.getTransform(),P(p)]); // see-through parts: glass, netting
const glowAt=(x,y,r,c)=>{const m=g.getTransform();GLOWS.push([m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f,r*Math.hypot(m.a,m.b),c])};
let RAW=null;
// f draws a figure in body units; it lands on ctx with the ground point at x,y (canvas pixels) and k pixels per unit
// small = nothing sticks out sideways or upwards, so a tighter box will do
const TALL=new Set(['witchhat','chefhat','partyhat','tophat','crown','kabuto','antlers','santahat','firehat','pilothat']);
const slim=o=>!(o.hand&&o.hand.id!='gloves'||o.back||o.hat&&TALL.has(o.hat.id)||o.full&&IT[o.full.id].t.costume||o.neck&&o.neck.id=='redscarf');
function person(ctx,x,y,k,f,small){const[ox,oy,w,h]=(small?[215,690,430,722]:[380,950,760,1030]).map(v=>Math.ceil(v*k));RAW=RAW||document.createElement('canvas');if(RAW.width<w||RAW.height<h){RAW.width=Math.max(w+12,RAW.width);RAW.height=Math.max(h+12,RAW.height)}
  const r=RAW.getContext('2d'),old=g,b=B,m=MIR;r.setTransform(1,0,0,1,0,0);r.clearRect(0,0,w+12,h+12);r.setTransform(k,0,0,k,ox,oy);GLOWS.length=HOLES.length=0;setCtx(r);B=null;MIR=1;f();setCtx(old);B=b;MIR=m;
  // the contour is a dark copy of the outline, spread by a couple of pixels; it is soft-edged, so a smaller copy is enough
  const q_=.7,W=Math.ceil(w*q_),H=Math.ceil(h*q_);person.b=person.b||document.createElement('canvas');person.c=person.c||document.createElement('canvas');const e=person.b,z=person.c;for(const c of[e,z])if(c.width<W||c.height<H){c.width=Math.max(W+12,c.width);c.height=Math.max(H+12,c.height)}
  const v=z.getContext('2d'),q=e.getContext('2d'),R_=2.35*k*q_;v.clearRect(0,0,W+12,H+12);v.drawImage(RAW,0,0,w,h,0,0,w*q_,h*q_);q.globalCompositeOperation='source-over';q.clearRect(0,0,W+12,H+12);
  for(let i=0;i<8;i++)q.drawImage(z,0,0,W,H,Math.cos(i*.7854)*R_,Math.sin(i*.7854)*R_,W,H);
  q.globalCompositeOperation='source-in';q.fillStyle='#3b1a45';q.fillRect(0,0,W+12,H+12);
  if(HOLES.length){q.globalCompositeOperation='destination-out';for(const[m,p]of HOLES){q.setTransform(new DOMMatrix().scale(q_).multiply(m));q.fill(p)}q.setTransform(1,0,0,1,0,0)}
  ctx.save();ctx.setTransform(1,0,0,1,0,0);const X=Math.round(x-ox),Y=Math.round(y-oy);
  for(const[a,b2,s,c]of GLOWS){const G=ctx.createRadialGradient(X+a,Y+b2,s*.1,X+a,Y+b2,s);G.addColorStop(0,`rgba(${c},.85)`);G.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=G;ctx.fillRect(X+a-s,Y+b2-s,s*2,s*2)}
  ctx.drawImage(e,0,0,w*q_,h*q_,X,Y,w,h);ctx.drawImage(RAW,0,0,w,h,X,Y,w,h);ctx.restore()}
const SHAD=new Map();
function hairShadow(k){const gg=g,bb=B;if(!SHAD.has(k)){B=null;const c=document.createElement('canvas');c.width=400;c.height=480;const x=c.getContext('2d');x.translate(200,700);setCtx(x);HAIR[k].front('#3a1030');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#4a0f35';x.fillRect(0,0,400,480);SHAD.set(k,c)}
  setCtx(gg);B=bb;g.drawImage(SHAD.get(k),-200,-700)}
