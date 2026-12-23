// Drawing kit: smooth shapes with automatic cel shading, plus the posable body.
// Units: the ground is y=0, up is negative, a child is about 590 tall.
let g=null;                                   // current canvas context
const setCtx=c=>{g=c};
const hex=c=>{c=c.slice(1);if(c.length==3)c=[...c].map(q=>q+q).join('');return[0,2,4].map(i=>parseInt(c.substr(i,2),16))};
const mix=(a,b,t)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
// ink and shadow take their colour from the cloth: darker, richer, and leaning towards plum. Never grey.
const toHsl=c=>{let[r,k,b]=hex(c).map(v=>v/255);const M=Math.max(r,k,b),m=Math.min(r,k,b),l=(M+m)/2,d=M-m;if(!d)return[0,0,l];const s=d/(1-Math.abs(2*l-1));let h=M==r?((k-b)/d)%6:M==k?(b-r)/d+2:(r-k)/d+4;return[(h*60+360)%360,s,l]};
const fromHsl=(h,s,l)=>{s=Math.max(0,Math.min(1,s));l=Math.max(0,Math.min(1,l));const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)};
const lean=(h,to,by)=>{const d=((to-h+540)%360)-180;return(h+Math.sign(d)*Math.min(Math.abs(d),by)+360)%360};
const LN=new Map(),SD=new Map();
const lineOf=c=>{let v=LN.get(c);if(!v){const[h,s,l]=toHsl(c);v=s<.14||l>.965?mix(c,'#3b2358',.62):fromHsl(lean(h,325,h>30&&h<180?22:14),(s*.5+.12)*(l>.75?.78:1),Math.max(.15,Math.min(.33,l*.42)));LN.set(c,v)}return v};
const shadeOf=c=>{let v=SD.get(c);if(!v){const[h,s,l]=toHsl(c);v=s<.14||l>.965?mix(c,'#8f86cf',.38):fromHsl(lean(h,275,14),Math.min(1,s*(l>.78?.72:.96)),l*(l>.78?.84:.78));SD.set(c,v)}return v};
const lum=c=>{const[r,k,b]=hex(c);return(r*.3+k*.59+b*.11)/255};
const PC=new Map();
/* ---------- the flexible body: torso drawings are bent along a spine ---------- */
// B = current bend {hx,ht,cx,st,sway,spread}; W maps a flat torso point to the posed body
let B=null,MIR=1;
// Everything is drawn for a tall figure, then the body is lowered and the head enlarged: about three heads high.
const DROP=62,HEADK=1.13;
const NOB={hx:0,ht:0,cx:0,st:0,sway:0,spread:1};
function bendAt(y,b){ // centre x, tilt (radians), y shift at this height
  let u=(y+240)/(-392+240);const c=Math.max(0,Math.min(1.12,u)),e=c*c*(3-2*Math.min(1,c));
  const x=b.hx+(b.cx-b.hx)*e+Math.sin(Math.min(1,c)*Math.PI)*(b.curve||0),a=(b.ht+(b.st-b.ht)*e)*Math.PI/180;
  if(y>-240){const v=Math.min(1,(y+240)/230);return{x:b.hx+b.sway*v,a:b.ht*Math.PI/180*(1-v*.7),k:1+(b.spread-1)*v}}
  return{x,a,k:b.man?1+.05*Math.max(0,Math.min(1,(-330-y)/40))+.12*Math.exp(-(((y+310)/38)**2)):1}}
function W0(x,y,b=B){if(!b)return[x,y];const q=bendAt(y,b),X=x*q.k,D=b.drop||0;return[q.x+X*Math.cos(q.a),(y<=-240?y+D:y*(240-D)/240)+X*Math.sin(q.a)]}
const W=(x,y)=>{if(!B)return[x,y];const r=W0(MIR*x,y);return[MIR*r[0],r[1]]};
const tiltAt=y=>B?MIR*bendAt(y,B).a:0;
const flat=f=>{const b=B;B=null;f();B=b}; // draw without bending
// "x,y x,y! x,y" -> smooth curve through the points; ! marks a sharp corner. Ends with ~ = open line.
function pts(s){let q=PC.get(s);if(q)return q;const open=s.endsWith('~');q={open,p:(open?s.slice(0,-1):s).trim().split(/\s+/).map(q=>{const c=q.endsWith('!');const[x,y]=(c?q.slice(0,-1):q).split(',').map(Number);return{x,y,c}})};PC.set(s,q);return q}
const bent=p=>B?p.map(q=>{const r=W(q.x,q.y);return{x:r[0],y:r[1],c:q.c}}):p;
function box(o,p){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const q of p){if(q.x<a)a=q.x;if(q.x>c)c=q.x;if(q.y<b)b=q.y;if(q.y>d)d=q.y}o.bb=[a,b,c,d];return o}
function curve(p,open){const o=new Path2D(),n=p.length,T=.17;o.moveTo(p[0].x,p[0].y);
  const at=i=>open?p[Math.max(0,Math.min(n-1,i))]:p[(i+n)%n];
  for(let i=0;i<(open?n-1:n);i++){const a=at(i-1),b=at(i),c=at(i+1),d=at(i+2);
    const c1=b.c?[b.x+(c.x-b.x)*.3,b.y+(c.y-b.y)*.3]:[b.x+(c.x-a.x)*T,b.y+(c.y-a.y)*T];
    const c2=c.c?[c.x-(c.x-b.x)*.3,c.y-(c.y-b.y)*.3]:[c.x-(d.x-b.x)*T,c.y-(d.y-b.y)*T];
    o.bezierCurveTo(c1[0],c1[1],c2[0],c2[1],c.x,c.y)}
  if(!open)o.closePath();return box(o,p)}
const FP=new Map(); // finished flat paths
const P=s=>{if(typeof s!='string')return s;if(B){const a=pts(s);return curve(bent(a.p),a.open)}let q=FP.get(s);if(!q){const a=pts(s);q=curve(a.p,a.open);FP.set(s,q)}return q};
const half=s=>{const k='H'+s;let m=PC.get(k);if(!m){const{p}=pts(s);m=[...p];for(let i=p.length-1;i>=0;i--)if(Math.abs(p[i].x)>.01)m.push({x:-p[i].x,y:p[i].y,c:p[i].c});PC.set(k,m)}return m};
// half a shape (right side, top centre to bottom centre), mirrored
const H=s=>{if(B)return curve(bent(half(s)),false);const k='H'+s;let q=FP.get(k);if(!q){q=curve(half(s),false);FP.set(k,q)}return q};
const flip=(s,sx=-1)=>s.replace(/(-?[\d.]+),/g,(m,a)=>(-a)+',');
const BIG=()=>{const r=new Path2D();r.rect(-4000,-4000,9000,9000);return r};
const SH='rgba(70,20,130,.15)',HI='rgba(255,255,255,.30)';
// airbrushed light from the top left to the bottom right of a shape
let MEN=0; // boys get the men's cut of kimono and yukata: plain or pinstriped, a narrow low obi, no bow
let CUR=null; // the garment being drawn remembers its light, so its sleeves can carry it on
function gloss(d,k=1){const b=d.bb;if(!b)return;const w=b[2]-b[0],h=b[3]-b[1];if(w*h<260)return;if(CUR&&w>84&&b[1]>-470&&b[3]>-330&&b[1]<-330&&(!CUR.GB||w*h>CUR.GB.n))CUR.GB={x0:b[0]+w*.12,y0:b[1],x1:b[2]-w*.05,y1:b[3],k,n:w*h};const G=g.createLinearGradient(b[0]+w*.12,b[1],b[2]-w*.05,b[3]);G.addColorStop(0,`rgba(255,255,255,${.26*k})`);G.addColorStop(.42,'rgba(255,255,255,0)');G.addColorStop(.6,'rgba(70,10,100,0)');G.addColorStop(1,`rgba(70,10,100,${.2*k})`);g.fillStyle=G;g.fillRect(b[0]-4,b[1]-4,w+8,h+8)}
// inside a clip: move as one stiff piece with the chest, so stripes and prints follow the body
function stiff(f){if(!B){f();return}const y=-322,q=W(0,y),a=tiltAt(y),b=B;g.save();g.translate(q[0],q[1]);g.rotate(a);g.translate(0,-y);B=null;f();B=b;g.restore()}
// S(shape, colour, options): fill + pattern + soft shade + outline
function S(d,fill,o={}){d=P(d);g.fillStyle=fill;g.fill(d);
  // buttons and other specks are too small to show shading, so they skip it
  const tiny=d.bb&&!o.in&&!o.sh&&!o.hi&&!o.fold&&(d.bb[2]-d.bb[0])*(d.bb[3]-d.bb[1])<420;
  if(!tiny&&(o.in||o.sh||o.hi||o.s!==0||o.gl)){g.save();g.clip(d);
    if(o.in)stiff(o.in);
    if(o.gl!==0)gloss(d,o.gl||1);
    if(o.s!==0){const k=o.s||1,sx=(o.sx??-7)*k,sy=(o.sy??-5)*k,own=!o.shc&&!o.in&&typeof fill=='string'&&fill[0]=='#';g.fillStyle=o.shc||(own?shadeOf(fill):SH);
      for(const[m,a]of[[.62,own?.42:.8],[1.35,own?.3:.55]]){const r=BIG();r.addPath(d,new DOMMatrix([1,0,0,1,sx*m,sy*m]));g.globalAlpha=a;g.fill(r,'evenodd')}g.globalAlpha=1}
    if(o.sh)for(const q of[].concat(o.sh)){g.fillStyle=o.shc||SH;g.fill(P(q))}
    if(o.rim!==0){const r=BIG();r.addPath(d,new DOMMatrix([1,0,0,1,o.rx??2.4,o.ry??2.4]));g.fillStyle='rgba(255,255,255,'+(o.rim||.26)*.8+')';g.fill(r,'evenodd')}
    if(o.hi)for(const q of[].concat(o.hi)){g.fillStyle=o.hic||HI;g.fill(P(q))}
    if(o.fold){g.globalAlpha=.34;K(o.fold,o.lc||lineOf(fill),(o.fw||3.6)*1.5);g.globalAlpha=1}
    g.restore()}
  if(o.lw!==0){g.lineWidth=(o.lw||3)*.86;g.lineJoin=g.lineCap='round';g.strokeStyle=o.lc||lineOf(fill);g.stroke(d)}
  if(o.ln)L(o.ln,o.lc||lineOf(fill),o.lnw||2);return d}
// U: several overlapping shapes that read as one piece (outline only round the outside)
// light that falls across several pieces as if they were one
function wholeGloss(ds,k=1){const u=new Path2D(),bb=[1e9,1e9,-1e9,-1e9];for(const d of ds){u.addPath(d);const b=d.bb;if(b){bb[0]=Math.min(bb[0],b[0]);bb[1]=Math.min(bb[1],b[1]);bb[2]=Math.max(bb[2],b[2]);bb[3]=Math.max(bb[3],b[3])}}g.save();g.clip(u);gloss({bb},k);g.restore()}
function U(ds,fill,o={}){ds=ds.map(P);g.lineJoin=g.lineCap='round';g.strokeStyle=o.lc||lineOf(fill);g.lineWidth=(o.lw||3)*1.7;for(const d of ds)g.stroke(d);ds.forEach((d,i)=>S(d,fill,{...o,lw:0,ln:null,fold:null,...(o.each?o.each(i):{})}));if(o.fold)K(o.fold,lineOf(fill),o.fw||3.2);if(o.ln)L(o.ln,o.lc||lineOf(fill),o.lnw||2)}
function L(a,c,w=2){g.lineWidth=w;g.lineJoin=g.lineCap='round';g.strokeStyle=c;for(const q of[].concat(a))g.stroke(P(q))}
// K: brush strokes that swell in the middle and taper at both ends (">" at the end = thick start, thin end)
function K(a,c,w=3,thick=0){g.fillStyle=c;for(let s of[].concat(a)){if(!s)continue;let one=thick;if(typeof s=='string'&&s.endsWith('>')){one=1;s=s.slice(0,-1)}const p=typeof s=='string'?bent(pts(s.replace(/~$/,'')).p):s,n=p.length,q=[];
  const at=i=>p[Math.max(0,Math.min(n-1,i))];for(let i=0;i<n-1;i++){const A=at(i-1),b=at(i),C=at(i+1),D=at(i+2);for(let k=0;k<6;k++){const t=k/6,t2=t*t,t3=t2*t;q.push([.5*(2*b.x+(C.x-A.x)*t+(2*A.x-5*b.x+4*C.x-D.x)*t2+(3*b.x-A.x-3*C.x+D.x)*t3),.5*(2*b.y+(C.y-A.y)*t+(2*A.y-5*b.y+4*C.y-D.y)*t2+(3*b.y-A.y-3*C.y+D.y)*t3)])}}
  q.push([at(n-1).x,at(n-1).y]);const m=q.length-1,l=[],r=[];for(let i=0;i<=m;i++){const u=q[Math.max(0,i-1)],v=q[Math.min(m,i+1)],dx=v[0]-u[0],dy=v[1]-u[1],e=Math.hypot(dx,dy)||1,t=i/m,h=w/2*(one?Math.pow(1-t,.7):Math.pow(Math.sin(Math.PI*(.06+t*.9)),.8));l.push([q[i][0]-dy/e*h,q[i][1]+dx/e*h]);r.push([q[i][0]+dy/e*h,q[i][1]-dx/e*h])}
  g.beginPath();l.forEach((z,i)=>g[i?'lineTo':'moveTo'](z[0],z[1]));for(let i=m;i>=0;i--)g.lineTo(r[i][0],r[i][1]);g.closePath();g.fill()}}
function F(d,c){g.fillStyle=c;g.fill(P(d))}
const ell=(x,y,rx,ry=rx,rot=0)=>{const p=new Path2D(),q=W(x,y);p.ellipse(q[0],q[1],rx,ry,rot+tiltAt(y),0,Math.PI*2);p.bb=[q[0]-rx,q[1]-ry,q[0]+rx,q[1]+ry];return p};
const E=(x,y,rx,ry,c,rot=0)=>{g.fillStyle=c;g.fill(ell(x,y,rx,ry,rot))};
const rr=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);p.bb=[x,y,x+w,y+h];if(!B)return p;const cx=x+w/2,cy=y+h/2,q=W(cx,cy),a=tiltAt(cy),o=new Path2D();o.addPath(p,new DOMMatrix().translate(q[0],q[1]).rotate(a*180/Math.PI).translate(-cx,-cy));o.bb=[q[0]-w/2,q[1]-h/2,q[0]+w/2,q[1]+h/2];return o};
const poly=(...a)=>{const p=new Path2D();a.forEach(([x,y],i)=>{const q=W(x,y);i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1])});p.closePath();return p};
const both=f=>{for(const s of[-1,1]){const m=MIR;g.save();g.scale(s,1);MIR*=s;f(s);MIR=m;g.restore()}};
const at=(x,y,r,f,sx=1,sy=sx)=>{const q=W(x,y),a=tiltAt(y),b=B,m=MIR;g.save();g.translate(q[0],q[1]);if(r||a)g.rotate(r*Math.PI/180+a);if(sx!=1||sy!=1)g.scale(sx,sy);B=null;f();B=b;MIR=m;g.restore()};

/* ---------- small motifs ---------- */
function starP(x,y,r,k=.5,n=5,rot=0){rot+=tiltAt(y);[x,y]=W(x,y);const p=new Path2D();for(let i=0;i<n*2;i++){const a=-Math.PI/2+rot+i*Math.PI/n,q=i%2?r*k:r;p[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}p.closePath();return p}
function heartP(x,y,r){[x,y]=W(x,y);const p=new Path2D();p.moveTo(x,y+r*.95);p.bezierCurveTo(x-r*1.5,y-r*.05,x-r*.95,y-r*1.15,x,y-r*.42);p.bezierCurveTo(x+r*.95,y-r*1.15,x+r*1.5,y-r*.05,x,y+r*.95);p.closePath();return p}
const SHAPES={star:(x,y,r)=>starP(x,y,r*1.12,.52),heart:(x,y,r)=>heartP(x,y,r),circle:(x,y,r)=>ell(x,y,r*.86),square:(x,y,r)=>rr(x-r*.8,y-r*.8,r*1.6,r*1.6,2),triangle:(x,y,r)=>poly([x,y-r],[x+r*1.02,y+r*.75],[x-r*1.02,y+r*.75]),diamond:(x,y,r)=>poly([x,y-r*1.1],[x+r*.8,y],[x,y+r*1.1],[x-r*.8,y])};
function motif(kind,x,y,r,c){if(B){at(x,y,0,()=>motif(kind,0,0,r,c));return}const d=SHAPES[kind](x,y,r);g.lineJoin='round';g.fillStyle=c;g.fill(d);g.lineWidth=Math.max(1.4,r*.12);g.strokeStyle=lineOf(c);g.stroke(d);
  g.save();g.clip(d);E(x-r*.35,y-r*.4,r*.28,r*.2,'rgba(255,255,255,.5)',-.5);g.restore()}
const PAT={ // drawn inside a clipped garment, box = [x,y,w,h]
  stripes(c,[x,y,w,h],k=15){g.fillStyle=c;for(let i=0;i*k*2<h+k;i++){g.beginPath();g.moveTo(x,y+i*k*2);g.quadraticCurveTo(x+w/2,y+i*k*2+7,x+w,y+i*k*2);g.lineTo(x+w,y+i*k*2+k);g.quadraticCurveTo(x+w/2,y+i*k*2+k+7,x,y+i*k*2+k);g.fill()}},
  dots(c,[x,y,w,h],k=19){g.fillStyle=c;let r=0;for(let j=y;j<y+h+k;j+=k*.8,r++)for(let i=x+(r%2)*k/2;i<x+w+k;i+=k){g.beginPath();g.arc(i,j,k*.23,0,7);g.fill()}},
  check(c,[x,y,w,h],k=17){g.save();g.globalAlpha=.5;g.fillStyle=c;for(let i=x;i<x+w;i+=k*2)g.fillRect(i,y,k,h);for(let j=y;j<y+h;j+=k*2)g.fillRect(x,j,w,k);g.restore()},
  stars(c,[x,y,w,h],k=30){g.fillStyle=c;let r=0;for(let j=y+6;j<y+h+k;j+=k*.75,r++)for(let i=x+(r%2)*k/2;i<x+w+k;i+=k)g.fill(starP(i,j,k*.24,.5,5,r))},
  flowers(c,[x,y,w,h],k=36){let r=0;for(let j=y+8;j<y+h+k;j+=k*.8,r++)for(let i=x+(r%2)*k/2;i<x+w+k;i+=k){for(let a=0;a<5;a++){const q=a*1.257+r;E(i+Math.cos(q)*k*.15,j+Math.sin(q)*k*.15,k*.115,k*.115,c)}E(i,j,k*.075,k*.075,'#ffe27a')}},
  camo(c,[x,y,w,h]){let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<(w*h)/520;i++){E(x+R()*w,y+R()*h,9+R()*12,6+R()*7,i%2?c:'rgba(40,40,20,.25)',R()*3)}}
};
/* ---------- limbs: a bent tube you can wrap sleeves and trousers around ---------- */
const N=22;
function limb(a,b,c,k=.42){const p1=[b[0]+(a[0]-b[0])*k,b[1]+(a[1]-b[1])*k],p2=[b[0]+(c[0]-b[0])*k,b[1]+(c[1]-b[1])*k];
  const q=t=>{if(t<.29)return[a[0]+(p1[0]-a[0])*t/.29,a[1]+(p1[1]-a[1])*t/.29];if(t>.71){t=(t-.71)/.29;return[p2[0]+(c[0]-p2[0])*t,p2[1]+(c[1]-p2[1])*t]}t=(t-.29)/.42;const m=1-t;return[m*m*p1[0]+2*m*t*b[0]+t*t*p2[0],m*m*p1[1]+2*m*t*b[1]+t*t*p2[1]]};
  const l={q,a,b,c,at(t,u=0){const e=.02,tt=Math.max(e,Math.min(1-e,t)),A=q(tt-e),Z=q(tt+e),C=q(Math.max(0,Math.min(1,t)));let dx=Z[0]-A[0],dy=Z[1]-A[1],m=Math.hypot(dx,dy)||1;dx/=m;dy/=m;const ex=t>1?(t-1)*120:t<0?t*120:0;return[C[0]+dx*ex-dy*u,C[1]+dy*ex+dx*u]},
    dir(t){t=Math.max(.03,Math.min(.97,t));const A=q(t-.03),Z=q(t+.03);return Math.atan2(Z[1]-A[1],Z[0]-A[0])*180/Math.PI-90}};
  // which side is the inside of the bend (+1 / -1) and how strongly it is bent
  const cr=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);l.in=cr>0?1:-1;const d1=Math.atan2(b[1]-a[1],b[0]-a[0]),d2=Math.atan2(c[1]-b[1],c[0]-b[0]);let d=Math.abs(d1-d2);if(d>Math.PI)d=2*Math.PI-d;l.bend=d;return l}
// the two long edges of a tube from t0 to t1
function edges(l,t0,t1,w){const Wd=typeof w=='function'?w:t=>w[0]+(w[1]-w[0])*(t-t0)/((t1-t0)||1),A=[],Z=[];for(let i=0;i<=N;i++){const t=t0+(t1-t0)*i/N,h=Wd(t)/2;A.push(l.at(t,-h));Z.push(l.at(t,h))}return{A,Z,Wd}}
const run=(p,q)=>{for(let i=1;i<q.length-1;i++)p.quadraticCurveTo(q[i][0],q[i][1],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2);p.lineTo(...q[q.length-1])};
function tube(l,t0,t1,w,{cap=6,bow=4}={}){const{A,Z,Wd}=edges(l,t0,t1,w),p=new Path2D(),s=l.at(t0,0),d=l.dir(t0)*Math.PI/180,e=l.dir(t1)*Math.PI/180,m=l.at(t1,0);
  p.moveTo(...A[0]);run(p,A);p.quadraticCurveTo(m[0]-Math.sin(e)*bow*2,m[1]+Math.cos(e)*bow*2,...Z[N]);const R=[...Z].reverse();run(p,R);
  if(cap>=8)p.arc(s[0],s[1],Wd(t0)/2,d+Math.PI,d,false);else p.quadraticCurveTo(s[0]+Math.sin(d)*cap*2,s[1]-Math.cos(d)*cap*2,...A[0]);p.closePath();
  return box(p,[...A,...Z].map(q=>({x:q[0],y:q[1]})))}
// a short curved line across a limb
function ring(l,t,w,bow=4,off=0){const a=l.at(t,-w/2+off),b=l.at(t,w/2+off),m=l.at(t,off),e=l.dir(t)*Math.PI/180,p=new Path2D();p.moveTo(...a);p.quadraticCurveTo(m[0]-Math.sin(e)*bow*2,m[1]+Math.cos(e)*bow*2,...b);return p}
// brush-stroke folds where a sleeve or trouser leg bends or bunches: [t, from u, to u, slant]
// each garment gets its own version of a crease pattern, so no two look stamped
const VAR=new Map();
function vary(list,id,side,bend=0){const k=id+side+list.length;let r=VAR.get(k);if(!r){let h=7;for(const c of k)h=(h*31+c.charCodeAt(0))%2147483647;const n=()=>(h=(h*16807)%2147483647)/2147483647;n();r=list.map(()=>[n(),n(),n(),n()]);VAR.set(k,r)}
  // creases grow out of the inside of the bend and fan away from it, so they never cross; a straight limb has almost none
  if(bend>1.75)return[];const near=list.filter((f,i)=>i==0||r[i][3]>.3).slice(0,bend>.55?3:2);let up=.5,dn=.5;
  return near.map(([t,u,v,sl=0],i)=>{const[a,b,c]=r[i%r.length];if(Math.abs(t-.5)>.24)return[t+(a-.5)*.04,u,u+(v-u)*(.6+b*.5),sl*.6];
    const above=i%2==(r[0][2]>.5?0:1),T=above?(up-=.075+a*.03):(dn+=.075+a*.03);return[T,u,u+(v-u)*(.55+b*.55),(above?-1:1)*(.025+c*.05)]})}
// a crease starts at the edge of the cloth (thick) and fades out across it (thin)
function limbFold(l,a,c,w=3){g.globalAlpha*=.3;K(a.map(([t,u,v,sl=0])=>{const U0=Math.sign(u||1)*Math.max(26,Math.abs(u));return[l.at(t,U0),l.at(t+sl*.1,u),l.at(t+sl*.6,(u+v)/2),l.at(t+sl,v)].map(q=>({x:q[0],y:q[1]}))}),c,w*2.1,1);g.globalAlpha/=.3}

/* ---------- poses ---------- */
// Body stances: hips and chest shift opposite ways so the weight sits on one leg.
// hx/ht hip shift+tilt, cx/st chest shift+shoulder tilt, hr head tilt, turn = where the face points,
// fL/fR foot [x, lift, toe angle], kL/kR how far the knee pushes out
const ST_={
  a:{hx:-9,ht:-5,cx:3,st:5,curve:-3,hr:-5,nx:2,turn:3,fL:[-19,0,4],fR:[45,0,16],kL:2,kR:12},
  b:{hx:9,ht:5,cx:-3,st:-5,curve:3,hr:5,nx:-2,turn:-3,fL:[-45,0,16],fR:[19,0,4],kL:12,kR:2},
  wide:{hx:0,ht:0,cx:0,st:0,curve:0,hr:0,nx:0,turn:0,fL:[-46,0,10],fR:[46,0,10],kL:7,kR:7},
  sweet:{hx:6,ht:4,cx:-4,st:-5,curve:3,hr:9,nx:-3,turn:-4,fL:[-15,0,-14],fR:[24,0,2],kL:-9,kR:-3},
  kick:{hx:-7,ht:-5,cx:4,st:6,curve:-3,hr:-7,nx:3,turn:4,fL:[-18,0,4],fR:[46,6,14],kL:2,kR:8},
  jump:{hx:0,ht:0,cx:0,st:0,curve:0,hr:4,nx:0,turn:2,fL:[-23,0,6],fR:[23,0,6],kL:1,kR:1,jy:-34},
  close:{hx:0,ht:0,cx:0,st:0,curve:0,hr:0,nx:0,turn:0,fL:[-17,0,-8],fR:[17,0,-8],kL:-6,kR:-6}};
// arm angles: degrees away from hanging straight down, outward positive. [upper, fore]
const pz=(b,aL,aR,hL,hR,x={})=>({...ST_[b],aL,aR,hL,hR,...x});
const POSES={
  stand:pz('a',[37,-27],[24,10],'hip','relax'),
  model:pz('a',[37,-27],[44,118],'hip','open',{hr:-7,turn:4}),
  hip:pz('b',[42,-30],[24,10],'hip','relax',{hr:4}),
  sassy:pz('a',[42,-30],[44,-33],'hip','hip',{hr:-8,turn:5}),
  wave:pz('b',[37,-27],[74,152],'hip','open',{hr:8}),
  cheer:pz('jump',[124,150],[124,150],'open','open'),
  star:pz('wide',[112,134],[112,134],'open','open',{fL:[-36,0,8],fR:[36,0,8],kL:2,kR:2,jy:-20}),
  cool:pz('b',[42,-30],[44,-33],'hip','hip',{hr:-9,turn:6}),
  shy:pz('sweet',[14,-46],[14,-46],'fist','fist'),
  hold:pz('a',[37,-27],[24,4],'hip','fist'),
  carry:pz('a',[37,-27],[30,74],'hip','fist'),
  treat:pz('a',[37,-27],[24,128],'hip','fist',{hr:-4,turn:3}),
  flute:pz('b',[-14,-150],[19,-112],'fist','fist',{hr:0,st:0,ht:0,cx:0,hx:2,turn:0,nx:0}),
  up:pz('b',[37,-27],[66,150],'hip','fist',{hr:4}),
  mic:pz('b',[37,-27],[24,-128],'hip','fist',{hr:-6}),
  front2:pz('sweet',[24,-34],[24,-34],'fist','fist',{hr:6}),
  staff:pz('a',[37,-27],[34,50],'hip','fist'),
  guitar:pz('wide',[56,-14],[38,-54],'fist','fist',{hx:-6,cx:4,st:6,hr:-9,turn:-5}),
  cold:pz('close',[20,-126],[20,-120],'fist','fist',{hr:3,st:0,cross:1}),
  sad:pz('close',[8,2],[8,2],'relax','relax',{hr:-9,nx:-2,turn:-4,droop:7}),
  think:pz('a',[37,-27],[20,8],'hip','relax',{hr:8,turn:-5}),
  shock:pz('wide',[58,142],[58,142],'open','open',{hr:0,jy:-6}),
  strong:pz('wide',[88,176],[88,176],'fist','fist')
};
// boys stand squarely: feet apart, straight hips, loose arms
const POSEB={};for(const n in POSES){const p=POSES[n],q={...p,man:1,hx:p.hx*.35,ht:p.ht*.25,cx:p.cx*.4,st:p.st*.4,curve:p.curve*.3,hr:p.hr*.7};
  if(p.hL=='hip'&&p.aL[1]==-27){q.aL=[19,7];q.hL='fist'}
  if(!p.jy&&!['sad','cold'].includes(n)){q.fL=[-31,0,13];q.fR=[31,0,13];q.kL=q.kR=5}POSEB[n]=q}
Object.assign(POSEB.stand,{aL:[20,8],aR:[20,8],hL:'relax',hR:'relax'});
Object.assign(POSEB.model,{aL:[19,7],aR:[44,118],hL:'relax',hR:'open',fL:[-40,0,14],fR:[40,0,14]});
Object.assign(POSEB.hip,{aL:[19,7],aR:[44,-33],hL:'relax',hR:'hip',hr:4});
Object.assign(POSEB.sassy,{aL:[44,-33],aR:[44,-33],hL:'hip',hR:'hip',fL:[-38,0,14],fR:[38,0,14]});
const poseFor=(c,n)=>(c&&c.boy?POSEB:POSES)[n]||(c&&c.boy?POSEB:POSES).stand;
const rad=a=>a*Math.PI/180,NUM=['hx','ht','cx','st','curve','hr','nx','turn','kL','kR','jy','droop','man'],ARR=['aL','aR','fL','fR'];
function mixPose(p,q,t){const r={hL:t<.5?p.hL:q.hL,hR:t<.5?p.hR:q.hR};for(const k of NUM)r[k]=(p[k]||0)+((q[k]||0)-(p[k]||0))*t;for(const k of ARR)r[k]=p[k].map((v,i)=>v+(q[k][i]-v)*t);return r}
function ik(a,c,l1,l2,s){let dx=c[0]-a[0],dy=c[1]-a[1],d=Math.hypot(dx,dy);const m=l1+l2-.5;if(d>m){c=[a[0]+dx/d*m,a[1]+dy/d*m];dx=c[0]-a[0];dy=c[1]-a[1];d=m}const x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x));return[a[0]+dx/d*x+dy/d*h*s,a[1]+dy/d*x-dx/d*h*s]}
function rig(p){const f=(p.fL[0]+p.fR[0])/2,b={man:p.man,drop:p.flat?0:DROP,hx:p.hx,ht:p.ht,cx:p.cx,st:p.st,curve:p.curve,sway:(f-p.hx)*.75+(p.sw||0),spread:1+Math.max(0,(p.fR[0]-p.fL[0]-66))/260};
  const arm=(s,[u,v])=>{const A=W0(s*45,-376,b),Q=[A[0]+s*Math.sin(rad(u))*61,A[1]+Math.cos(rad(u))*61],C=[Q[0]+s*Math.sin(rad(v))*56,Q[1]+Math.cos(rad(v))*56];const l=limb(A,Q,C,.36);l.w=C;l.ang=-s*v;l.s=s;return l};
  const leg=(s,[x,y,ang],k)=>{const A=W0(s*21,-250,b),C=[x,-27-y],m=[(A[0]+C[0])/2,(A[1]+C[1])/2],D=Math.hypot(C[0]-A[0],C[1]-A[1]),L0=210-b.drop,Q0=k*.5;let Q=[m[0]+s*Q0,m[1]-3];if(D<L0-6)Q=[m[0]+s*(Q0+(L0-D)*.34),m[1]-6];const l=limb(A,Q,C,.5);l.w=C;l.s=s;l.fa=ang;return l};
  return{p,b,aL:arm(-1,p.aL),aR:arm(1,p.aR),lL:leg(-1,p.fL,p.kL),lR:leg(1,p.fR,p.kR)}}

/* ---------- hands & feet ---------- */
// Two shapes only: a resting/holding hand and an open, waving hand. Each starts exactly as wide as the
// wrist, so arm and hand read as one line. In the closed hand the thumb is tucked out of sight.
const MITT='M-7.2 -4L-7.2 -3C-8.6 2 -10.4 6 -10.6 11.5C-10.8 18 -7.6 24.500 -1 25C5.500 25.500 10.200 21.500 10.700 14C11 8.500 8.800 3 7.2 -3L7.2 -4Z';
// the outline starts exactly at the wrist, where the arm's own outline ends
const belowWrist=f=>{g.save();g.beginPath();g.rect(-60,-3.4,120,90);g.clip();f();g.restore()};
function mitt(c){const p=new Path2D(MITT),k=lineOf(c);g.lineJoin=g.lineCap='round';g.fillStyle=c;g.fill(p);
  g.save();g.clip(p);g.globalAlpha=.5;g.fillStyle=shadeOf(c);g.beginPath();g.ellipse(9,26,17,8,-.35,0,7);g.fill();g.restore();
  belowWrist(()=>{g.strokeStyle=k;g.lineWidth=2.6;g.stroke(p)});
  g.save();g.globalAlpha=.7;g.strokeStyle=k;g.lineWidth=1.5;for(const[x,y]of[[-5,19.6],[.3,20.200],[5.4,18.4]]){g.beginPath();g.moveTo(x,y-3.4);g.lineTo(x+.3,y+3);g.stroke()}g.restore()}
function openHand(c){const F=[[-25,26.500],[-8,29.500],[9,29],[25,25.500]],k=lineOf(c);g.lineCap=g.lineJoin='round';const palm=new Path2D('M-6 -3C-8 3 -10.500 8 -10 13.500C-9 20 9 20 10 13.500C10.500 8 8 3 6 -3Z');
  const go=(e,col)=>{g.strokeStyle=col;for(const[a,l]of F){const t=a*Math.PI/180;g.lineWidth=7.2+e;g.beginPath();g.moveTo(Math.sin(t)*12,4+Math.cos(t)*9);g.lineTo(Math.sin(t)*l,4+Math.cos(t)*l);g.stroke()}g.lineWidth=7.4+e;g.beginPath();g.moveTo(5,7);g.quadraticCurveTo(12,7.500,17.500,12.500);g.stroke()};
  belowWrist(()=>{go(5,k);g.lineWidth=5;g.strokeStyle=k;g.stroke(palm)});go(0,c);g.fillStyle=c;g.fill(palm);
  g.save();g.globalAlpha=.4;g.fillStyle=shadeOf(c);g.beginPath();g.ellipse(-3,13,6,5,.3,0,7);g.fill();g.restore()}
const HAND={relax:mitt,hip:mitt,fist:mitt,open:openHand};
function hand(l,kind,c,glove){at(l.w[0],l.w[1],l.ang,()=>{const z=glove?1.04:.98;g.scale(l.s*z,z);const q=glove||c;HAND[kind](q);if(!glove){g.fillStyle=c;g.fill(rr(-6,-8,12,10,3))}else{S('-12,-11 0,-9 12,-11 12,1 0,4 -12,1',glove,{lw:2.6,s:.6});K(['-10,-4 0,-1 10,-4~'],lineOf(glove),2)}})}
let NOFOOT=0;
function foot(l,c){if(NOFOOT)return;at(l.w[0],l.w[1],0,()=>{g.scale(l.s,1);g.rotate(-(l.fa-10)*Math.PI/240);S('-8,-8! -9,6 -13,15 -11,23! 4,25 20,24! 23,18 15,10 8,2 8,-8!',c,{s:.6,rim:0});g.fillStyle=c;g.fill(rr(-5.5,-10,10,8,2));K(['9,18 9.5,23>','14.5,17 15,23>'],lineOf(c),1.8)})}
