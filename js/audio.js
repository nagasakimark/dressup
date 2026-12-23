// ---------- sounds: everything is made in code, no files and no computer voice ----------
const AU={ctx:null,on:true,music:true};
function auInit(){if(AU.ctx)return;try{AU.ctx=new(window.AudioContext||window.webkitAudioContext)();AU.out=AU.ctx.createGain();AU.out.gain.value=.5;const c=AU.ctx.createDynamicsCompressor();AU.out.connect(c);c.connect(AU.ctx.destination);AU.mus=AU.ctx.createGain();AU.mus.gain.value=.28;AU.mus.connect(AU.out);play(AU.want||'home')}catch(e){}}
function tone(f,t=0,d=.15,type='triangle',v=.3,to=null,out=null){if(!AU.ctx||!AU.on&&!out)return;const c=AU.ctx,o=c.createOscillator(),a=c.createGain(),s=c.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);a.gain.setValueAtTime(0,s);a.gain.linearRampToValueAtTime(v,s+.008);a.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(a);a.connect(out||AU.out);o.start(s);o.stop(s+d+.03)}
function noise(t=0,d=.12,v=.2,f=3000,q=.8,type='bandpass',out=null){if(!AU.ctx||!AU.on&&!out)return;const c=AU.ctx,n=c.sampleRate*d|0,b=c.createBuffer(1,n,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n);const s=c.createBufferSource(),F=c.createBiquadFilter(),a=c.createGain();s.buffer=b;F.type=type;F.frequency.value=f;F.Q.value=q;a.gain.value=v;s.connect(F);F.connect(a);a.connect(out||AU.out);s.start(c.currentTime+t)}
const SFX={
 tap:()=>tone(620,0,.07,'triangle',.22,880),
 wear:()=>{noise(0,.13,.32,2200,.7);noise(.07,.1,.22,4200,.7);tone(660,.06,.12,'triangle',.22,990)},
 off:()=>{noise(0,.12,.26,1500,.7);tone(520,.02,.12,'triangle',.18,330)},
 dye:()=>{tone(420,0,.16,'sine',.3,1100);tone(760,.08,.14,'sine',.2,1500)},
 yes:()=>[523,659,784].forEach((f,i)=>tone(f,i*.07,.2,'triangle',.28)),
 no:()=>{tone(300,0,.16,'triangle',.25,220);tone(240,.14,.24,'triangle',.25,170)},
 win:()=>{[523,659,784,1047,988,1047].forEach((f,i)=>{tone(f,i*.11,.32,'triangle',.3);tone(f/2,i*.11,.3,'square',.06)});for(let i=0;i<8;i++)tone(1568+i*130,.7+i*.045,.16,'sine',.12)},
 star:i=>{tone(880*Math.pow(1.26,i),0,.35,'triangle',.3);tone(1760*Math.pow(1.26,i),.05,.4,'sine',.16)},
 snap:()=>{noise(0,.05,.5,5200,1.5);noise(.09,.07,.35,2600,1.2)},
 whoosh:()=>noise(0,.35,.22,900,.6),
 step:()=>noise(0,.05,.12,700,1),
 roll:()=>{for(let i=0;i<16;i++)noise(i*.07,.05,.05+i*.014,1800,.9)},
 gacha:()=>{for(let i=0;i<9;i++)noise(i*.09,.05,.25,1200+Math.random()*900,3);tone(180,.85,.2,'sine',.4,90)},
 magic:()=>{for(let i=0;i<15;i++)tone(660*Math.pow(2,[0,2,4,7,9,12,14,16,19,21,24,26,28,31,33][i]/12),i*.052,.2,'sine',.13);noise(0,.8,.1,3200,.5)},
 tada:()=>{[[523,659,784],[698,880,1047]].forEach((c,i)=>c.forEach(f=>{tone(f,i*.13,i?.6:.13,'triangle',.2);tone(f*2,i*.13,i?.4:.1,'sine',.07)}));noise(.13,.35,.16,6200,.6)},
 pop:()=>{tone(300,0,.1,'sine',.4,900);noise(.04,.08,.2,4000,.8)},
 talk:(p=1)=>tone((420+Math.random()*170)*p,0,.055,'triangle',.12),
 tick:()=>tone(1200,0,.04,'square',.06),
 clap:()=>{for(let i=0;i<26;i++)noise(Math.random()*1.5,.05,.09,1400+Math.random()*1500,1.1)}
};
// soft background loops: chords, a bass and a little marimba tune
const SONGS={home:{bpm:104,ch:[[0,4,7],[9,12,16],[5,9,12],[7,11,14]],mel:[4,-1,7,-1,9,7,4,-1,2,-1,4,-1,0,-1,-1,-1,9,-1,12,-1,11,9,7,-1,7,-1,5,-1,2,-1,-1,-1],root:60},
 dress:{bpm:118,ch:[[0,4,7],[5,9,12],[9,12,16],[7,11,14]],mel:[7,-1,-1,4,7,-1,9,-1,12,-1,9,-1,5,-1,-1,-1,12,-1,-1,9,12,-1,11,-1,7,-1,2,-1,4,-1,-1,-1],root:62},
 fest:{bpm:126,ch:[[0,3,7],[0,3,7],[5,8,12],[7,10,14]],mel:[0,-1,3,5,7,-1,7,-1,10,7,5,3,0,-1,-1,-1,5,-1,8,10,12,-1,10,8,7,-1,5,-1,7,-1,-1,-1],root:57},
 show:{bpm:124,ch:[[0,3,7],[8,12,15],[3,7,10],[10,14,17]],mel:[12,-1,12,-1,10,-1,12,15,-1,-1,12,-1,10,7,-1,-1,15,-1,15,-1,14,-1,12,10,-1,-1,7,-1,10,-1,-1,-1],root:57,beat:1}};
let mt=null,mi=0,cur=null;const mf=(r,n)=>440*Math.pow(2,(r+n-69)/12);
function play(k){AU.want=k;if(!AU.ctx||cur==k)return;cur=k;clearInterval(mt);mi=0;const s=SONGS[k];if(!s)return;const st=60/s.bpm/2;let nx=AU.ctx.currentTime+.08;
  mt=setInterval(()=>{if(!AU.music||document.hidden){nx=AU.ctx.currentTime+.05;return}while(nx<AU.ctx.currentTime+.25){const t=nx-AU.ctx.currentTime,i=mi%32,bar=(mi>>3)%4,ch=s.ch[bar],o=AU.mus;
    if(i%8==0)ch.forEach(n=>tone(mf(s.root-12,n),t,st*7,'sine',.13,null,o));if(i%4==0)tone(mf(s.root-24,ch[0]),t,st*2.6,'triangle',.34,null,o);if(i%8==6)tone(mf(s.root-24,ch[2]),t,st*1.4,'triangle',.2,null,o);
    const m=s.mel[i];if(m>=0&&(mi>>5)%4!=3){tone(mf(s.root+12,m),t,.34,'sine',.3,null,o);tone(mf(s.root+24,m),t,.12,'sine',.09,null,o)}else if((mi>>5)%4==3&&i%2==0)tone(mf(s.root+12,ch[(i/2)%3]),t,.2,'sine',.16,null,o);
    if(i%2)noise(t,.04,.05,7000,.8,'highpass',o);if(i%8==4)noise(t,.08,s.beat?.2:.1,1800,.8,'bandpass',o);if(s.beat&&i%4==0)tone(120,t,.14,'sine',.6,45,o);mi++;nx+=st}},60)}
