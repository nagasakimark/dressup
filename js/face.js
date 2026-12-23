// Faces: eyes, brows, mouths. Everything sits in head space (head centre about 0,-492).
const HEADP=H('0,-582 36,-576 61,-550 70,-508 70,-474 60,-443 37,-421 13,-411 0,-410');
// boys have a slightly squarer jaw
const HEADM=H('0,-582 36,-576 61,-550 70,-508 70,-471 62,-440 42,-419 17,-409 0,-408');
const headP=c=>c.boy?HEADM:HEADP;
// w,h = half size; flick = outer lash; lid = lash thickness; tilt = outer corner up (-) or down (+)
const EYES={bround:{w:18,h:21,flick:1.5,lid:5,b:1},bsharp:{w:19,h:18.5,flick:3.5,lid:5.8,tilt:-4,b:1},bsoft:{w:17.5,h:20,flick:1,lid:4.6,tilt:3,b:1},bbig:{w:19,h:22.5,flick:1.5,lid:5.2,b:1},
 round:{w:19.5,h:25.5,flick:5,lid:6.2},lash:{w:20,h:26,flick:9,lid:6.8},sharp:{w:20.5,h:22.5,flick:8,lid:7,tilt:-5},soft:{w:19.5,h:23.5,flick:5,lid:6,tilt:5},big:{w:21,h:27.5,flick:6,lid:6.4}};
const EX=31.5,EY=-474,INK='#3a1830';
function eye(s,st,col,look=[0,0],mood='',lash=INK){const e=EYES[st];
  g.save();g.scale(s,1);g.translate(EX,EY);if(e.tilt)g.rotate(e.tilt*Math.PI/180);
  const w=e.w,h=e.h*(mood=='wide'?1.08:mood=='half'?.74:1),dark=mix(lash,INK,.6);g.lineCap=g.lineJoin='round';
  // closed eyes are one tapered stroke, thick in the middle
  const arc=(a,W=6.4)=>{K([a.map(([x,y])=>({x,y}))],dark,W)};
  if(mood=='happy'){arc([[-w*.98,7],[-w*.62,-5],[0,-10.5],[w*.62,-5],[w*1.02,7]],8);if(e.flick>4){arc([[w*.78,-2],[w*1.22,-4],[w*1.42,-8]],3.4);arc([[w*.95,4],[w*1.3,4],[w*1.5,1.5]],3)}g.restore();return}
  if(mood=='shut'){arc([[-w*.95,3],[-w*.5,10],[0,12],[w*.55,9.5],[w*1.02,1]],7);if(e.flick>4){arc([[w*.6,9],[w*.95,11.5],[w*1.2,11]],3.2);arc([[w*.9,4],[w*1.25,5.5],[w*1.45,4]],3)}g.restore();return}
  if(mood=='tight'){g.strokeStyle=dark;g.lineWidth=5.2;g.beginPath();g.moveTo(w*.8,-9);g.lineTo(-w*.55,1);g.lineTo(w*.8,10);g.stroke();g.restore();return}
  // the white
  const sc=new Path2D();sc.moveTo(-w,h*.16);sc.bezierCurveTo(-w*1.02,-h*.72,-w*.45,-h*1.02,w*.08,-h);sc.bezierCurveTo(w*.62,-h*.98,w*1.04,-h*.62,w*1.02,-h*.02);sc.bezierCurveTo(w,h*.58,w*.6,h*.94,w*.04,h*.95);sc.bezierCurveTo(-w*.55,h*.95,-w*.95,h*.66,-w,h*.16);sc.closePath();
  F(sc,'#fffdfd');g.save();g.clip(sc);
  // the iris is tall, sits on the lower lid and tucks under the upper one: relaxed, not staring
  const ix=look[0]*s-w*.03,iy=look[1]+h*.05,rx=w*.84,ry=e.h*(mood=='wide'?.8:.92),d1=mix(col,'#1c0d2c',.72),d2=mix(col,'#1c0d2c',.3),lt=mix(col,'#ffffff',.42);
  const G=g.createLinearGradient(0,iy-ry,0,iy+ry);G.addColorStop(0,d1);G.addColorStop(.36,d2);G.addColorStop(.66,col);G.addColorStop(1,lt);
  const ir=ell(ix,iy,rx,ry);g.fillStyle=G;g.fill(ir);
  g.save();g.clip(ir);
  {const Q=g.createRadialGradient(ix,iy+ry*.78,1,ix,iy+ry*.78,rx*1.05);Q.addColorStop(0,mix(col,'#ffffff',.78));Q.addColorStop(.45,mix(col,'#ffffff',.4)+'b0');Q.addColorStop(1,mix(col,'#ffffff',.4)+'00');g.fillStyle=Q;g.fillRect(ix-rx,iy,rx*2,ry)}
  E(ix,iy-ry*.04,rx*.44,ry*.42,mix(col,'#140820',.9));
  g.strokeStyle=mix(col,'#1c0d2c',.62)+'c0';g.lineWidth=3.4;g.stroke(ir);
  // little rays of light in the lower half
  g.strokeStyle=mix(col,'#ffffff',.6)+'80';g.lineWidth=1.3;for(const a of[.5,.85,1.2,1.57,1.94,2.29,2.64]){g.beginPath();g.moveTo(ix+Math.cos(a)*rx*.56,iy+Math.sin(a)*ry*.56);g.lineTo(ix+Math.cos(a)*rx*.82,iy+Math.sin(a)*ry*.82);g.stroke()}
  g.restore();
  // the lid's shadow
  {const Q=g.createLinearGradient(0,-h,0,-h*.2);Q.addColorStop(0,'rgba(52,16,72,.5)');Q.addColorStop(1,'rgba(52,16,72,0)');g.fillStyle=Q;g.fillRect(-w*1.2,-h*1.1,w*2.4,h)}
  g.restore();
  // catchlights: always on the same side of both eyes
  g.save();g.translate(ix-rx*.36*s,iy-ry*.4);g.rotate(-.35*s);E(0,0,rx*.36,ry*.27,'#fff');g.restore();
  E(ix+rx*.44*s,iy+ry*.4,rx*.19,ry*.145,'#fff');E(ix+rx*.5*s,iy-ry*.12,rx*.09,ry*.07,'rgba(255,255,255,.9)');
  // upper lash line: thin at the nose, heavy at the outer corner, tipped with the hair colour
  const f=e.flick,L0=e.lid,lid=new Path2D();lid.moveTo(-w*1.07,h*.2);lid.bezierCurveTo(-w*1.1,-h*.76,-w*.5,-h*1.08-L0*.25,w*.08,-h*1.03-L0*.35);lid.bezierCurveTo(w*.66,-h*1.0-L0*.3,w*1.08,-h*.7,w*1.12,-h*.3);lid.quadraticCurveTo(w*1.14+f*.5,-h*.3,w*1.12+f,-h*.44-f*.3);
  lid.quadraticCurveTo(w*1.2+f*.35,-h*.06,w*1.05,h*.12);lid.bezierCurveTo(w*1.0,-h*.5,w*.6,-h*.86+L0*.22,w*.06,-h*.9+L0*.12);lid.bezierCurveTo(-w*.45,-h*.94+L0*.1,-w*.94,-h*.66,-w*1.07,h*.2);lid.closePath();
  {const Q=g.createLinearGradient(-w,0,w*1.1,0);Q.addColorStop(0,mix(lash,INK,.35));Q.addColorStop(.6,dark);Q.addColorStop(1,INK);g.fillStyle=Q;g.fill(lid)}
  if(f>4)arc([[w*1.0,-h*.02],[w*1.16+f*.15,-h*.0],[w*1.2+f*.45,-h*.1]],3);
  // a hint of the lower lid, outside corner only, and the crease above
  arc([[w*.2,h*1.0],[w*.6,h*.88],[w*.9,h*.56]],e.b?1.8:2.2);
  if(mood!='half'&&!e.b){g.globalAlpha=.28;arc([[-w*.72,-h*1.06],[-w*.05,-h*1.3-L0*.3],[w*.78,-h*1.02]],2);g.globalAlpha=1}
  g.restore()}
const BROW={calm:[0,0,0],up:[-3,-6,0],sad:[14,-2,0],mad:[-15,4,0],worry:[11,-3,0],cool:[-8,1,0]};
// brows are painted after the fringe, a little see-through, so expressions always show
function brow(s,k,c,t,boy,a){const[r,dy]=BROW[k]||BROW.calm;g.save();g.globalAlpha*=a;g.scale(s,1);g.translate(EX+1,(boy?-509:-512)+dy);g.rotate(r*Math.PI/180);
  K([(boy?[[-17,3],[-6,-2.5],[6,-4],[20,1.5]]:[[-14,2.5],[-4,-3],[6,-4],[17,1]]).map(([x,y])=>({x,y}))],c,boy?4.6+t*1.5:3.2+t*1.2);g.restore()}
function brows(c,mood,turn=0,a=1){const M=MOOD[mood]||MOOD.happy;g.save();g.translate(turn,0);for(const s of[-1,1])brow(s,M[1],mix(c.hair,'#2b1024',.4),c.brow||1,c.boy,a);g.restore()}
const ML='#7c2738',MF='#93263d';
const mouthOpen=(d,ty,teeth)=>{d=P(d);F(d,MF);g.save();g.clip(d);E(0,ty,10,7.5,'#ff8f93');E(-2,ty-3,4,2.4,'rgba(255,255,255,.28)');if(teeth)F(teeth,'#fff');g.restore();L(d,ML,2.3)};
const MOUTH={
  smile:()=>K(['-11,-442 -5,-437.500 0,-436.500 5,-437.500 11,-442'],ML,3.6),
  grin:()=>mouthOpen('-15,-445! 0,-441.500 15,-445! 12,-431 0,-424 -12,-431',-425,'-15,-446 0,-442 15,-446 14,-441 0,-437.500 -14,-441'),
  big:()=>mouthOpen('-18,-447! 0,-443 18,-447! 14,-430 0,-420.500 -14,-430',-422,'-18,-448 0,-444 18,-448 16,-442 0,-438 -16,-442'),
  o:()=>mouthOpen('0,-444 6.500,-438 5,-430 0,-428 -5,-430 -6.500,-438',-428),
  flat:()=>K(['-8,-438 0,-438.500 8,-438.500'],ML,3.2),
  sad:()=>K(['-10,-433 -4,-437.500 0,-438.500 4,-437.500 10,-433'],ML,3.4),
  cry:()=>mouthOpen('-13,-428! -8,-439 0,-441 8,-439 13,-428! 0,-425',-425),
  chatter:()=>{const d=rr(-13,-443,26,11,5);F(d,'#fff');L([d,'-12,-437 -7,-435 -2.500,-438 2.500,-435 7,-438 12,-436~'],ML,2)},
  smirk:()=>K(['-9,-437 0,-436 8,-439 13,-444'],ML,3.6),
  tongue:()=>{K(['-12,-443 -5,-437.500 0,-436.500 5,-437.500 12,-443'],ML,3.6);S('1,-437.500 9,-439 10,-431 5.500,-427 1,-431','#ff8f93',{s:0,rim:0,lw:2,lc:ML})},
  wavy:()=>K(['-12,-437 -6,-440.500 0,-436.500 6,-440 12,-436'],ML,3.4)
};
const MOOD={ // eye mood, brow, mouth, extras
  happy:['','calm','smile'],joy:['happy','up','big'],excited:['wide','up','big',{shine:1}],calm:['','calm','smile'],cool:['half','cool','smirk'],
  sad:['','sad','sad'],cry:['tight','sad','cry',{tear:1}],cold:['tight','worry','chatter',{cold:1}],hot:['half','worry','wavy',{sweat:1,red:1}],
  shock:['wide','up','o'],think:['','worry','flat'],wet:['shut','sad','wavy'],funny:['happy','up','tongue'],worry:['','worry','wavy'],talk:['','up','grin'],angry:['','mad','sad'],sleepy:['half','worry','o'],shy:['','worry','smile',{red:1}]};
const softSpot=(x,y,rx,ry,c,a)=>{g.save();g.translate(x,y);g.scale(1,ry/rx);const G=g.createRadialGradient(0,0,0,0,0,rx);G.addColorStop(0,`rgba(${c},${a})`);G.addColorStop(.5,`rgba(${c},${a*.62})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(-rx,-rx,rx*2,rx*2);g.restore()};
function face(c,mood='happy',{blink=0,look=[0,0],turn=0,mouth=null}={}){const M=MOOD[mood]||MOOD.happy,x=M[3]||{},sk=c.skin,HP=headP(c),deep=lum(sk)<.62;
  // ears
  g.save();g.translate(-turn*.6,0);both(()=>{S('62,-496 74,-501 81,-489 77,-470 64,-462',sk,{s:.4,rim:0,lw:2.8});K(['69,-492 75,-487 71,-475'],mix(sk,'#8a2b3a',.5),2.6)});g.restore();
  S(HP,sk,{sx:-5,sy:-4,s:.9,rim:0,lw:2.8,gl:.35});
  if(x.cold){g.save();g.clip(HP);const G=g.createLinearGradient(0,-580,0,-440);G.addColorStop(0,'rgba(90,140,255,.5)');G.addColorStop(1,'rgba(90,140,255,0)');g.fillStyle=G;g.fillRect(-90,-600,180,200);g.restore()}
  g.save();g.clip(HP);g.translate(turn,0);
  const bl=x.red?.62:c.boy?.2:.42,bc=c.antenna?'255,120,150':deep?'214,66,70':'255,92,112';both(()=>{softSpot(47,-447,19,12,bc,bl);E(41,-451.5,2.6,1.7,`rgba(255,255,255,${c.boy?0:.55})`,-.4)});
  if(c.freckles)both(()=>{for(const[a,b]of[[36,-452],[43,-455],[40,-446],[49,-449]])E(a,b,1.6,1.5,mix(sk,'#8a4a20',.5))});
  const em=blink&&!['happy','tight','shut'].includes(M[0])?'shut':M[0],lash=mix(c.hair,INK,.5);
  for(const s of[-1,1]){const far=turn*s>0?1-Math.min(.12,Math.abs(turn)*.016):1;g.save();g.translate(s*EX,0);g.scale(far,1);g.translate(-s*EX,0);eye(s,c.eye||'round',c.iris,look,em,lash);g.restore()}
  brows(c,mood,0,1);
  if(x.shine&&em!='shut')for(const s of[-1,1])F(starP(s*EX-5,EY-9,8,.36,4),'#fff');
  // a nose is just a small shadow and a glint
  K(['-2.500,-453 .5,-451 3,-452.500'],mix(sk,'#a8323a',.55),2.8);
  MOUTH[mouth||M[2]]();
  g.restore();
  if(x.sweat){for(const[a,b,r]of[[-64,-522,1],[60,-538,.8]])at(a,b,0,()=>S('0,-13! 7,1 0,8 -7,1','#a8e2ff',{lw:2.2,s:0}),r)}
  if(x.tear)both(()=>S('42,-458 49,-448 46,-435 38,-436 36,-448','#a8e2ff',{lw:2,s:0}));
}
