// Faces: eyes, brows, mouths. Everything sits in head space (head centre about 0,-492).
const HEADP=H('0,-581 34,-575 58,-549 67,-508 66,-476 58,-446 38,-425 14,-416 0,-415');
// boys have a squarer jaw
const HEADM=H('0,-581 34,-575 58,-549 67,-508 67,-475 60,-444 43,-423 18,-413 0,-412');
const headP=c=>c.boy?HEADM:HEADP;
const EYES={bround:{w:16,h:20,flick:1,lid:3.4,b:1},bsharp:{w:17,h:16.5,flick:3,lid:4.6,tilt:-3,b:1},bsoft:{w:15.5,h:18,flick:1,lid:3,tilt:3,b:1},bbig:{w:17,h:21.5,flick:1,lid:3.8,b:1},
 round:{w:17,h:22.5,flick:3,lid:4.6},lash:{w:17.5,h:23,flick:8,lid:5.4},sharp:{w:18,h:18.5,flick:6,lid:5.6,tilt:-5},soft:{w:16.5,h:19.5,flick:3,lid:4.4,tilt:6},big:{w:19,h:25,flick:4,lid:4.8}};
const e0=st=>EYES[st].b;
function eye(s,st,col,look=[0,0],mood=''){const e=EYES[st],x=e0(st)?29:28,y=e0(st)?-476:-479;
  g.save();g.scale(s,1);g.translate(x,y);if(e.tilt)g.rotate(e.tilt*Math.PI/180);
  const ink='#33182b',w=e.w,h=e.h*(mood=='wide'?1.1:mood=='half'?.72:1);
  if(mood=='happy'){g.lineCap='round';g.strokeStyle=ink;g.lineWidth=5.2;g.beginPath();g.moveTo(-w*.92,5);g.quadraticCurveTo(0,-h*.72,w*.95,5);g.stroke();if(e.flick>5){g.lineWidth=3;g.beginPath();g.moveTo(w*.9,3);g.lineTo(w*1.25,-1);g.stroke()}g.restore();return}
  if(mood=='shut'){g.lineCap='round';g.strokeStyle=ink;g.lineWidth=4.8;g.beginPath();g.moveTo(-w*.9,2);g.quadraticCurveTo(0,h*.45,w*.95,1);g.stroke();g.restore();return}
  if(mood=='tight'){g.lineCap=g.lineJoin='round';g.strokeStyle=ink;g.lineWidth=4.8;g.beginPath();g.moveTo(w*.8,-8);g.lineTo(-w*.6,1);g.lineTo(w*.8,9);g.stroke();g.restore();return}
  const sc=new Path2D();sc.moveTo(-w,-h*.1);sc.bezierCurveTo(-w*.95,-h*.95,w*.75,-h*1.12,w,-h*.12);sc.bezierCurveTo(w*1.02,h*.62,w*.45,h*.96,0,h*.95);sc.bezierCurveTo(-w*.62,h*.95,-w*1.05,h*.5,-w,-h*.1);sc.closePath();
  F(sc,'#fff');g.save();g.clip(sc);
  const ix=(look[0]*s)-w*.05,iy=look[1]+(mood=='half'?-1:0),rx=w*.74,ry=e.h*.84*(mood=='wide'?.86:1);
  const G=g.createLinearGradient(0,iy-ry,0,iy+ry);G.addColorStop(0,mix(col,'#1d0f24',.62));G.addColorStop(.5,col);G.addColorStop(1,mix(col,'#ffffff',.5));
  g.fillStyle=G;g.fill(ell(ix,iy,rx,ry));g.lineWidth=2;g.strokeStyle=mix(col,'#1d0f24',.7);g.stroke(ell(ix,iy,rx,ry));
  E(ix,iy+1,rx*.43,ry*.45,mix(col,'#160a1c',.86));
  g.fillStyle='rgba(255,255,255,.34)';g.fill(ell(ix,iy+ry*.62,rx*.62,ry*.26));
  g.fillStyle='rgba(40,10,60,.2)';g.fillRect(-w*1.2,-h*1.2,w*2.4,h*.62);
  g.restore();
  E(ix-rx*.32*s,iy-ry*.42,rx*.36,ry*.3,'#fff');E(ix+rx*.42*s,iy+ry*.36,rx*.17,ry*.14,'#fff');
  // upper lash: a tapered shape
  const lid=new Path2D(),f=e.flick;lid.moveTo(-w*1.06,h*.02);lid.bezierCurveTo(-w*1.0,-h*1.02,w*.72,-h*1.24,w*1.02,-h*.2);lid.lineTo(w*1.05+f,-h*.3-f*.45);lid.lineTo(w*1.12,h*.06);lid.bezierCurveTo(w*.7,-h*.72-e.lid*.2,-w*.7,-h*.62-e.lid*.1,-w*1.06,h*.02);lid.closePath();F(lid,ink);
  if(f>5){g.lineCap='round';g.strokeStyle=ink;g.lineWidth=2.6;g.beginPath();g.moveTo(w*.98,-h*.02);g.lineTo(w*1.12+f*.7,-h*.02);g.stroke()}
  if(e.b){g.restore();return}
  g.strokeStyle='rgba(90,40,50,.55)';g.lineWidth=1.8;g.lineCap='round';g.beginPath();g.moveTo(-w*.42,h*.99);g.quadraticCurveTo(w*.2,h*1.08,w*.72,h*.7);g.stroke();
  g.strokeStyle='rgba(90,40,50,.45)';g.lineWidth=1.8;g.beginPath();g.moveTo(-w*.6,-h*1.14);g.quadraticCurveTo(w*.12,-h*1.4,w*.8,-h*.98);g.stroke();
  g.restore()}
const BROW={calm:[0,0,0],up:[0,-5,-3],sad:[14,-2,0],mad:[-14,4,0],worry:[10,-3,2],cool:[-7,1,0]};
// a boy's brow is a straighter, heavier stroke that sits closer to the eye
function browM(s,k,c,t=1.6){const[r,dy]=BROW[k]||BROW.calm;g.save();g.scale(s,1);g.translate(30,-508+dy);g.rotate(r*Math.PI/180);const p=new Path2D(),h=2.9*t;p.moveTo(-16,1.5);p.quadraticCurveTo(-3,-6.5,12,-4.5);p.quadraticCurveTo(18,-3.5,21,1.5);p.quadraticCurveTo(10,-3+h*.8,-3,-4+h);p.quadraticCurveTo(-10,-2+h,-15,1.5+h*.8);p.quadraticCurveTo(-18,1.5+h*.4,-16,1.5);p.closePath();F(p,c);g.restore()}
function brow(s,k,c,thick=1){const[r,dy]=BROW[k]||BROW.calm;g.save();g.scale(s,1);g.translate(29,-513+dy);g.rotate(r*Math.PI/180);const p=new Path2D();p.moveTo(-15,3*thick);p.quadraticCurveTo(0,-7,17,2);p.quadraticCurveTo(1,-1.2+3*thick*.55,-14,6.5*thick);p.closePath();F(p,c);g.restore()}
const MOUTH={
  smile:()=>{L('-12,-446 0,-440 12,-446~','#7a2b35',3);},
  grin:()=>{const d=P('-17,-449! 0,-445 17,-449! 13,-434 0,-427 -13,-434');F(d,'#8d2436');g.save();g.clip(d);E(0,-427,11,7,'#ff8d8d');F('-17,-450 0,-446 17,-450 15,-442 0,-439 -15,-442','#fff');g.restore();L('-17,-449! 0,-445 17,-449! 13,-434 0,-427 -13,-434','#6a1f2c',2.6)},
  o:()=>{S(ell(0,-438,7,9),'#8d2436',{s:0,rim:0,lw:2.6,lc:'#6a1f2c'})},
  flat:()=>L('-9,-442 9,-443~','#7a2b35',3),
  sad:()=>L('-11,-437 0,-443 11,-437~','#7a2b35',3),
  cry:()=>{const d=P('-14,-434! -8,-445 8,-445 14,-434! 0,-431');F(d,'#8d2436');L('-14,-434! -8,-445 8,-445 14,-434! 0,-431','#6a1f2c',2.6)},
  chatter:()=>{const d=rr(-14,-446,28,12,5);F(d,'#fff');L([d,'-13,-440 -8,-438 -3,-441 3,-438 8,-441 13,-439~'],'#6a1f2c',2.2)},
  smirk:()=>L('-9,-441 3,-440 14,-448~','#7a2b35',3.1),
  tongue:()=>{L('-13,-447 0,-441 13,-447~','#7a2b35',3);S('1,-442 11,-444 12,-435 6,-431 1,-435','#ff8d8d',{s:0,rim:0,lw:2,lc:'#8d2436'})},
  wavy:()=>L('-13,-441 -7,-445 -1,-440 5,-444 12,-440~','#7a2b35',3)
};
const MOUTHM={smile:()=>L('-15,-443 -4,-438 7,-439 16,-446~','#6a2c2c',3.2),smirk:()=>L('-12,-440 3,-439 17,-448~','#6a2c2c',3.4),flat:()=>L('-12,-441 11,-441~','#6a2c2c',3.2)};
const MOOD={ // eye mood, brow, mouth, extras
  happy:['','calm','smile'],joy:['happy','up','grin'],excited:['wide','up','grin'],calm:['','calm','smile'],cool:['half','cool','smirk'],
  sad:['','sad','sad'],cry:['tight','sad','cry',{tear:1}],cold:['tight','worry','chatter',{cold:1}],hot:['half','worry','wavy',{sweat:1,red:1}],
  shock:['wide','up','o'],think:['','worry','flat'],wet:['shut','sad','wavy'],funny:['happy','up','tongue'],worry:['','worry','wavy'],talk:['','calm','grin'],angry:['','mad','sad'],sleepy:['half','worry','o']};
function face(c,mood='happy',{blink=0,look=[0,0],turn=0}={}){const M=MOOD[mood]||MOOD.happy,x=M[3]||{},sk=c.skin,HP=headP(c);
  // ears
  g.save();g.translate(-turn*.6,0);both(()=>{S('62,-494 74,-497 80,-484 75,-467 63,-462',sk,{s:0,rim:0,lw:2.8});L('68,-488 74,-484 70,-474~',mix(sk,'#7a2b35',.45),2)});g.restore();
  S(HP,sk,{sx:-6,sy:-3,rim:0,lw:3,gl:.55});
  if(x.cold){g.save();g.clip(HP);const G=g.createLinearGradient(0,-580,0,-440);G.addColorStop(0,'rgba(90,140,255,.5)');G.addColorStop(1,'rgba(90,140,255,0)');g.fillStyle=G;g.fillRect(-90,-600,180,200);g.restore()}
  g.save();g.clip(HP);g.translate(turn,0);const bl=x.red?.62:c.boy?0:.4;if(bl)both(()=>{E(44,-454,13,8,`rgba(255,96,110,${bl*.75})`);g.strokeStyle=`rgba(224,70,90,${bl*.7})`;g.lineWidth=1.8;g.lineCap='round';for(const q of[-5,0,5]){g.beginPath();g.moveTo(44+q+1.5,-457.5);g.lineTo(44+q-1.5,-451);g.stroke()}});
  if(c.freckles)both(()=>{for(const[a,b]of[[30,-458],[36,-461],[33,-452]])E(a,b,1.6,1.6,mix(sk,'#8a4a20',.5))});
  const em=blink&&!['happy','tight','shut'].includes(M[0])?'shut':M[0];
  for(const s of[-1,1]){const far=turn*s>0?1-Math.min(.12,Math.abs(turn)*.016):1;g.save();g.translate(s*28,0);g.scale(far,1);g.translate(-s*28,0);eye(s,c.eye||'round',c.iris,look,em);(c.boy?browM:brow)(s,M[1],mix(c.hair,'#2b1420',.35),c.brow||1);g.restore()}
  K(['-1,-462 4,-456 -1,-454>'],mix(sk,'#a03c30',.55),3.4);E(-3,-463,2.6,2.2,'rgba(255,255,255,.5)');
  (c.boy&&MOUTHM[M[2]]||MOUTH[M[2]])();
  g.restore();
  if(x.sweat){for(const[a,b,r]of[[-62,-520,1],[58,-536,.8]])at(a,b,0,()=>S('0,-13! 7,1 0,8 -7,1','#a8e2ff',{lw:2.2,s:0}),r)}
  if(x.tear)both(()=>S('40,-462 47,-452 44,-440 36,-441 34,-452','#a8e2ff',{lw:2,s:0}));
}
