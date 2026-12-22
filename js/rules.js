// ---------- cast ----------
const CAST={
 haru:{en:'Haru',ja:'ハル',skin:'#ffd9bc',hair:'#4a2f33',iris:'#8a4b2a',style:'short',eye:'bround',brow:1.6,boy:1},
 mio:{en:'Mio',ja:'ミオ',skin:'#ffe3d0',hair:'#8a5236',iris:'#3f8f6a',style:'bob',eye:'lash'},
 riku:{en:'Riku',ja:'リク',skin:'#eebb90',hair:'#2f2530',iris:'#5a3a28',style:'crew',eye:'bbig',brow:2.2,boy:1},
 rin:{en:'Rin',ja:'リン',skin:'#fbd3b2',hair:'#2e2b45',iris:'#b0563a',style:'pony',eye:'sharp',brow:1.1},
 sota:{en:'Sota',ja:'ソウタ',skin:'#ffddc4',hair:'#35335a',iris:'#4f669e',style:'side',eye:'bsoft',brow:1.2,boy:1},
 hana:{en:'Hana',ja:'ハナ',skin:'#ffe6d6',hair:'#3a2433',iris:'#7a4a9a',style:'long',eye:'big'},
 kai:{en:'Kai',ja:'カイ',skin:'#e6ab7c',hair:'#33262a',iris:'#4a7a3a',style:'spiky',eye:'bround',brow:2,boy:1},
 emma:{en:'Emma',ja:'エマ',skin:'#ffe0cb',hair:'#e8b04a',iris:'#3d8fd0',style:'twin',eye:'lash',freckles:1},
 ren:{en:'Ren',ja:'レン',skin:'#ffdcc6',hair:'#26222f',iris:'#5c6478',style:'center',eye:'bsharp',brow:1.4,boy:1},
 amina:{en:'Amina',ja:'アミナ',skin:'#a86f48',hair:'#2f2028',iris:'#7a4a2a',style:'buns',eye:'big'},
 leo:{en:'Leo',ja:'レオ',skin:'#d09866',hair:'#4c2d20',iris:'#5f8a38',style:'curls',eye:'bround',brow:1.9,boy:1},
 noah:{en:'Noah',ja:'ノア',skin:'#ffd9bd',hair:'#c9692f',iris:'#3a8a8a',style:'quiff',eye:'bbig',brow:1.7,freckles:1,boy:1},
 poko:{en:'Poko',ja:'ポコ',skin:'#a9e6c4',hair:'#4a7fd8',iris:'#e0732a',style:'bowl',eye:'big',antenna:1}
};
// ---------- outfits ----------
const SLOTS=['back','socks','shoes','bottom','top','full','outer','neck','face','hat','hand'];
// the wardrobe: eight drawers, each big enough to tap and read
const TABS=[['top','トップス',['top'],['tshirt','red']],['bottom','ズボン・スカート',['bottom'],['jeans','blue']],['full','きぐるみ・ドレス',['full'],['dinosaur','green']],['outer','うわぎ',['outer'],['jacket','yellow']],['shoes','くつ・くつした',['shoes','socks'],['sneakers','red']],['hat','ぼうし・かみ',['hat'],['cap','blue']],['face','こもの',['face','neck'],['glasses','red']],['hand','もちもの',['hand','back'],['umbrella','yellow']]];
const TABOF={};for(const t of TABS)for(const s of t[2])TABOF[s]=t[0];
const defCol=it=>it.cols[0];
const wear=(o,id,col,x={})=>{const it=IT[id],n={...o};if(it.slot=='full'){delete n.top;delete n.bottom}if(it.slot=='top'||it.slot=='bottom')delete n.full;n[it.slot]={id,col:col||defCol(it),pat:x.pat||'',print:x.print||''};return n};
// turn a saved outfit into something the artist can draw
function toDraw(o){const r={};for(const s of SLOTS){const q=o[s];if(!q||!IT[q.id])continue;let it=IT[q.id];if(it.hood&&s!='hat'&&o.hat){it={...it};delete it.hat;delete it.hoodback;delete it.clip}
    const a=COL[q.col]||q.col;r[s]={it,a,b:auto(a),an:q.col,pat:q.pat||it.dp||'',pat0:q.pat,print:q.print}}return r}
const poseOf=(o,d='stand')=>o.hand&&IT[o.hand.id].pose||d;
const colName=q=>IT[q.id].cn||q.col;
// what the thing is called: "a red star T-shirt", "blue jeans"
const PLURAL=/s$|sheep/,NOCOL=new Set(['soccerball','map','sushi','cake']);
const PATEN={stripes:'striped',dots:'dotted',check:'checked',stars:'starry',flowers:'flowery'};
const nameOf=q=>{const it=IT[q.id];const c=NOCOL.has(q.id)||it.cols.length==1&&['funny'].includes(it.id)?'':q.col+' ';return c+(q.pat&&PATEN[q.pat]?PATEN[q.pat]+' ':'')+(q.print?q.print+' ':'')+it.en.replace(/^(yellow|red and white|red) (?=school|cap|scarf)/,'')};
const withA=s=>/s$/.test(s)&&!/dress$/.test(s)||/sushi$|face paint$/.test(s)?s:(/^[aeiou]/.test(s)?'an ':'a ')+s;
const COLJA={red:'赤',blue:'青',yellow:'黄色',green:'みどり',pink:'ピンク',purple:'むらさき',orange:'オレンジ',black:'黒',white:'白',brown:'茶色','light blue':'水色',gray:'はい色'};
const SHAPEJA={star:'星',heart:'ハート',circle:'まる',square:'四角',triangle:'三角',diamond:'ダイヤ'};
const warmth=o=>SLOTS.reduce((w,s)=>w+(o[s]?IT[o[s].id].w:0),0);
const TEMP={hot:[-9,3],warm:[-9,6],cool:[3,9],cold:[7,99],none:[-9,99]};
// ---------- reading the scenario text ----------
const cut=s=>s.split('|').map(x=>x.trim());
const BOOKS=[],JOBS=[],JOB={};
(()=>{let b,u,j;for(const raw of window.JOBS_TEXT.split(/\r?\n/)){const l=raw.trim();if(!l)continue;const k=l[0],r=l.slice(1).replace(/^\*?\s/,'');
  if(k=='@'){const[id,en,ja,icon,col]=cut(r);b={id,en,ja,icon,col,jobs:[]};BOOKS.push(b)}
  else if(k=='#'){const[id,who,place,wx,temp,en,ja]=cut(r);
    // the board text may itself contain | so rebuild from the right
    const a=r.split('|').map(x=>x.trim()),n=a.length;const q={id:a[0],who:a[1],place:a.slice(2,n-4).join('|'),wx:a[n-4],temp:a[n-3],en:a[n-2],ja:a[n-1],say:[],rules:[],ask:[],book:b};j=q;b.jobs.push(j);JOBS.push(j);JOB[j.id]=j}
  else if(k=='-'){const[en,ja]=cut(r);j.say.push({en,ja})}
  else if(k=='?'){const[rule,en,ja]=cut(r);j.rules.push({rule,en,ja})}
  else if(k=='a'){const[q,qj,en,ja]=cut(r);j.ask.push({q,qj,en,ja,use:l[1]=='*'})}
  else if(k=='o')j.start=r;
  else if(k=='p')j.cap=r;}})();
const CN=Object.keys(COL).sort((a,b)=>b.length-a.length),SN=Object.keys(SHAPES);
function parseTerm(s){const t={src:s.trim()};s=t.src;if(s[0]=='!'){t.no=1;s=s.slice(1)}const m=s.match(/\*(\d+)$/);t.n=1;if(m){t.n=+m[1];s=s.slice(0,m.index)}
  if(s[0]=='#'){t.tag=s.slice(1);return t}if(s.startsWith('abc:')){t.abc=s.slice(4);return t}if(s=='colors'){t.colors=1;return t}
  for(const c of CN)if(s==c||s.startsWith(c+' ')){t.col=c;s=s.slice(c.length).trim();break}
  for(const c of SN)if(s==c||s.startsWith(c+' ')){t.print=c;s=s.slice(c.length).trim();break}
  if(s)t.noun=s.replace(/ /g,'');return t}
// "red hat/cap" means red hat or red cap: the colour carries over
function parseRule(r){const neg=r[0]=='!';const parts=r.replace(/^!/,'').split('/').map(parseTerm);for(const p of parts.slice(1))if(p.noun&&!p.tag){p.col=p.col||(parts[0].noun?parts[0].col:undefined);p.print=p.print||(parts[0].noun?parts[0].print:undefined)}return{no:neg,any:parts}}
const matches=(q,t)=>{const it=IT[q.id];if(t.tag)return!!it.t[t.tag];if(t.abc)return it.en.toLowerCase().replace(/^(long |striped |knit |dance |gym |swim |indoor |rain |school |lunch |lab |knit )?/,'').startsWith(t.abc)||it.en.toLowerCase().startsWith(t.abc);
  if(t.col&&colName(q)!=t.col)return false;if(t.print&&q.print!=t.print&&!(t.print=='star'&&(q.pat=='stars'||['wand','sneakersx'].includes(q.id)))&&!(t.print=='heart'&&q.id=='heartglasses'))return false;if(t.noun&&!it.n.includes(t.noun))return false;return true};
function test(o,rule){const R=typeof rule=='string'?parseRule(rule):rule,its=Object.values(o);
  const ok=R.any.some(t=>{if(t.colors)return new Set(its.map(colName)).size>=t.n;return its.filter(q=>matches(q,t)).length>=t.n});return R.no?!ok:ok}
// every check for a scenario: its own rules, then the weather
const FAIL={cold:{en:"I'm cold!",ja:'さむい！',mood:'cold',pose:'cold'},hot:{en:"I'm hot!",ja:'あつい！',mood:'hot',pose:'sad'},rain:{en:"Oh no! I'm wet!",ja:'たいへん！ ぬれちゃった！',mood:'wet',pose:'sad'}};
function checks(j){const c=j.rules.map(r=>({...r,R:parseRule(r.rule),mood:'worry',pose:'think'}));
  if(j.wx=='rain')c.push({rule:'umbrella/raincoat',R:parseRule('umbrella/raincoat'),...FAIL.rain});
  if(j.temp!='none')c.push({temp:j.temp});return c}
function runCheck(c,o){if(c.temp){const w=warmth(o),[a,b]=TEMP[c.temp];return w<a?{ok:false,...FAIL.cold}:w>b?{ok:false,...FAIL.hot}:{ok:true}}return{ok:test(o,c.R),en:c.en,ja:c.ja,mood:c.mood,pose:c.pose}}
const BARE=new Set(['bedroom','onsen','pool']);
const BAREWEAR=['judo','kendo','swimsuit'];
function missing(o,j){if(!o.full&&!o.top)return{en:'Where is my shirt?',ja:'上の ふくは どこ？',tab:'top'};if(!o.full&&!o.bottom)return{en:'Where are my pants?',ja:'下の ふくは どこ？',tab:'bottom'};if(!o.shoes&&!(o.full&&BAREWEAR.includes(o.full.id))&&!(j&&BARE.has(j.place.split(':')[0])))return{en:'Where are my shoes?',ja:'くつは どこ？',tab:'shoes'};return null}
function startOutfit(j){let o={};if(j.start)for(const t of j.start.split(',')){const p=parseTerm(t);const it=ITEMS.find(i=>i.id==p.noun)||ITEMS.find(i=>i.n.includes(p.noun));if(!it){console.log('no item for',t,j.id);continue}o=wear(o,it.id,p.col&&it.cols.includes(p.col)?p.col:undefined)}return o}
// ---------- style: how well the look hangs together (never a reason to fail) ----------
const LOOKS={cool:'cool',cute:'cute',funny:'funny',neat:'neat',cozy:'cozy',strong:'strong',smart:'smart',festival:'fun'};
function style(o){const its=Object.values(o),cols=its.filter(q=>!NOCOL.has(q.id)).map(colName),cnt={};for(const c of cols)cnt[c]=(cnt[c]||0)+1;const main=Object.keys(cnt).filter(c=>!['white','black','gray','brown'].includes(c)).length,pair=Math.max(0,...Object.values(cnt));
  const tag={};for(const q of its)for(const k in LOOKS)if(IT[q.id].t[k])tag[k]=(tag[k]||0)+1;const top=Object.entries(tag).sort((a,b)=>b[1]-a[1])[0]||['cool',0];
  let h=1;if(its.length>=5)h++;if(its.length>=7)h++;if(pair>=2)h++;if(main>=1&&main<=3)h++;if(top[1]>=3)h++;if(its.some(q=>q.print||q.pat))h++;return{hearts:Math.min(5,h),look:LOOKS[top[0]]}}
// ---------- solver: builds an outfit that passes, used for tests and hints ----------
function solve(j,only){const cs=checks(j);let o=startOutfit(j);const neg=cs.filter(c=>c.R&&c.R.no),pos=cs.filter(c=>c.R&&!c.R.no);
  const okNeg=q=>neg.every(c=>!c.R.any.some(t=>t.n==1&&!t.colors&&matches(q,t)));
  for(const s of SLOTS)if(o[s]&&!okNeg(o[s]))delete o[s];
  let tries=0,best=null;const seedR=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();
  const cand=t=>{const r=[];for(const it of ITEMS){if(only&&!only(it.id))continue;if(t.noun&&!it.n.includes(t.noun))continue;if(t.tag&&!it.t[t.tag])continue;for(const c of it.cols){if(t.col&&(it.cn||c)!=t.col)continue;const q={id:it.id,col:c,pat:'',print:t.print&&it.pr?t.print:''};if(matches(q,t)&&okNeg(q))r.push(q)}}return r};
  while(tries++<900){let n=tries>250?{}:{...o};const lock=new Set();let bad=0;
    for(const c of pos){let ok=0;for(let k=0;k<14&&!test(n,c.R);k++){const t=c.R.any[Math.floor(seedR()*c.R.any.length)],L1=t.colors?cand({}):cand(t);const f=L1.filter(q=>{const s=IT[q.id].slot;return!lock.has(s)&&!(s=='full'&&(lock.has('top')||lock.has('bottom')))&&!((s=='top'||s=='bottom')&&lock.has('full'))});if(!f.length)continue;const q=f[Math.floor(seedR()*f.length)];n=wear(n,q.id,q.col,q);lock.add(IT[q.id].slot)}if(!test(n,c.R))bad=1}
    if(bad)continue;const fill=(s,ids)=>{for(const id of ids.filter(i=>!only||only(i)).sort(()=>seedR()-.5)){const it=IT[id],c=it.cols[Math.floor(seedR()*it.cols.length)],q={id,col:c};if(okNeg(q)&&!lock.has(s)){n=wear(n,id,c);return}}};
    if(!n.full&&!n.top)fill('top',['tshirt','sweater','hoodie','longtee']);if(!n.full&&!n.bottom)fill('bottom',['shorts','pants','jeans','skirt']);if(!n.shoes&&!BARE.has(j.place.split(':')[0]))fill('shoes',['sneakers','boots','sandals','loafers']);
    if(j.temp=='cold'||j.temp=='cool'){if(!n.outer&&warmth(n)<TEMP[j.temp][0])fill('outer',['coat','down','jacket'])}
    if(!missing(n,j)&&cs.every(c=>runCheck(c,n).ok))return n}
  return null}
// the clothes a scenario must offer so that it can always be solved
function lend(j){const s=new Set();for(const c of checks(j))if(c.R&&!c.R.no)for(const t of c.R.any){if(t.noun)for(const it of ITEMS)if(it.n.includes(t.noun))s.add(it.id);if(t.tag||t.abc){for(const it of ITEMS)if(matches({id:it.id,col:it.cols[0]},t)&&!it.t.costume)s.add(it.id)}}if(j.temp=='cold')['coat','down','boots','scarf','beanie','gloves','sweater'].forEach(i=>s.add(i));if(j.temp=='cool')['jacket','hoodie','cardigan','sweater'].forEach(i=>s.add(i));return s}
