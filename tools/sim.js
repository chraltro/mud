const E = require('../engine.js'); const {ITEMS:EVERY,BY,R,CRATES,key,PEOPLE}=require('../data.js');const B=require('../below.js');const ITEMS=EVERY.filter(i=>i.fam!=='lost');
// counts things that are mixed or bought; the cellar has its own numbers
const cnt=S=>ITEMS.filter(i=>S.got[i.id]).length;
const p=a=>a[Math.floor(Math.random()*a.length)];
// smart: follows family clues. blind: random untried pairs.
function play(smart){const S=E.newGame();const log={};let acts=0,stuck=0,hit=0,miss=0,rum=0,runs=[],dry=0,maxdry=0,bucket={};
 let full=0,ropes=0,rdry=0,rmax=0;const L={};
 while((cnt(S)<ITEMS.length||!S.end)&&acts<9000&&(!full||acts<full+900)){acts++;if(!full&&cnt(S)===ITEMS.length)full=acts;
  // the cellar: opened as soon as there is a key, visited now and then when the next crate can wait
  if(S.got.Key&&!S.low.open){S.low.open=1;L.open=acts}
  if(S.low.open&&!S.end&&acts%3===0&&S.coins>E.ropeCost(S)*(cnt(S)<ITEMS.length?6:1)){const a=E.asks(S);let q=E.shelf(S).map(i=>i.id).filter(x=>!S.low.tried[x]&&BY[x].fam!=='lost'&&x!=='Mud');
   const c=a.find(x=>S.low.clue[x]);if(E.ready(S)){E.lower(S,'Mud');E.ending(S);L.end=acts}else if(a.length){if(c)q=q.filter(x=>BY[x].fam===S.low.clue[c]&&(!S.low.hint[c]||x[0]===S.low.hint[c]));if(q.length){const m=E.lower(S,p(q));ropes++;if(m.type==='up'){rmax=Math.max(rmax,rdry);rdry=0}else rdry++}}}
  for(let i=0;i<3;i++){const v=S.vis[i];if(v.want==='@nothing'&&Math.random()<.3){E.nothing(S,i);L.nob=acts;break}const w=Object.keys(B.LOST).find(x=>S.got[x]&&!S.back[x]&&B.LOST[x][2]===v.p);if(w){E.offer(S,i,w);break}}
  if(S.body&&!L.body)L.body=acts;
  // sell if any visitor can be served
  let did=0;for(const i of [0,1,2].sort(()=>Math.random()-.5)){const v=S.vis[i];const o=v.any?v.any.filter(x=>S.got[x]):v.want?(S.got[v.want]&&Math.random()<.5?[v.want]:[]):Object.keys(S.got).filter(x=>BY[x].tags.includes(v.tag)&&(!v.also||BY[x].tags.includes(v.also))&&!S.back[x]);if(o.length){o.sort((a,b)=>E.price(S,b,v.p).c-E.price(S,a,v.p).c);E.offer(S,i,o[0]);did=1;break}}
  const c=CRATES.find(c=>!S.got[c[0]]);if(c&&S.coins>=c[1]){E.buy(S,c[0]);log[c[0]]=[acts,cnt(S)]}
  const open=E.openMixes(S);if(!open.length){stuck++;if(!did){}continue}
  if(dry>=8&&S.coins>E.rumourCost(S)+0){const r=E.rumour(S);if(r){rum++;E.mix(S,r[0],r[1]);dry=0;continue}}
  const own=Object.keys(S.got).filter(x=>E.left(S,x)[1]);let a,b,n=0;
  do{ if(smart&&Object.keys(S.clue).length&&Math.random()<.85){a=p(Object.keys(S.clue));const c=Object.keys(S.got).filter(x=>BY[x].fam===S.clue[a]&&(!S.hint[a]||x[0]===S.hint[a][0])&&!S.tried[key(a,x)]&&!S.mixes[key(a,x)]);b=c.length?p(c):p(own)}else{a=p(own);b=p(own)}n++}while((S.tried[key(a,b)]||S.mixes[key(a,b)])&&n<200);
  const m=E.mix(S,a,b);const q=Math.floor(cnt(S)/32);bucket[q]=bucket[q]||[0,0];
  if(m.type==='new'){hit++;maxdry=Math.max(maxdry,dry);dry=0;bucket[q][0]++}else if(m.type==='miss'){miss++;dry++;bucket[q][1]++;m.gone.forEach(i=>E.leave(S,i))}
 }return{n:cnt(S),acts:full||acts,below:{...L,ropes,rmax,found:B.found(S),given:B.given(S),total:acts},stuck,hit,miss,rum,maxdry,coins:S.coins,sales:S.sales,lost:S.lost,rid:S.riddles,sto:Object.values(S.folk).filter(f=>f.step>=3).length,burnt:Object.values(S.folk).filter(f=>f.home).length,deeds:(require('../data.js').newDeeds(S),Object.keys(S.deeds).length),log,bucket}}
for(const s of process.argv.includes('blind')?[1,0]:[1]){const N=+process.argv.find(x=>/^\d+$/.test(x))||12,a=[...Array(N)].map(()=>play(s));const av=f=>(a.reduce((x,y)=>x+f(y),0)/N).toFixed(1);
 console.log(s?'CLUES':'BLIND',{n:av(x=>x.n),acts:av(x=>x.acts),miss:av(x=>x.miss),hit:av(x=>x.hit),rum:av(x=>x.rum),maxdry:av(x=>x.maxdry),sales:av(x=>x.sales),lost:av(x=>x.lost),rid:av(x=>x.rid),sto:av(x=>x.sto),burnt:av(x=>x.burnt),deeds:av(x=>x.deeds),stuck:av(x=>x.stuck),coins:av(x=>x.coins)});
 console.log('  cellar',['open','nob','body','end','total','ropes','rmax','found','given'].map(k=>k+' '+av(x=>x.below[k]||0)).join(', '),'finished',a.filter(x=>x.below.end).length+'/'+N);
 for(const[c]of CRATES)console.log(' ',c,'act',av(x=>(x.log[c]||[0])[0]),'things',av(x=>(x.log[c]||[0,0])[1]));
 console.log('  hit rate by stage',[0,1,2,3,4,5,6].map(q=>{const h=a.reduce((x,y)=>x+(y.bucket[q]||[0,0])[0],0),m=a.reduce((x,y)=>x+(y.bucket[q]||[0,0])[1],0);return(h/(h+m)*100).toFixed(0)+'%'}).join(' '))}
const d=ITEMS.filter(i=>i.depth>90);console.log('items',ITEMS.length,'recipes',Object.keys(R).length,'unreachable',d.map(x=>x.id));
// free opening: everything reachable with only the four starters
let h=new Set(['Earth','Water','Fire','Air']),c=1;while(c){c=0;for(const k in R){const[a,b]=k.split('+');if(h.has(a)&&h.has(b)&&!h.has(R[k])){h.add(R[k]);c=1}}}console.log('from starters',h.size,ITEMS.slice(0,32).filter(i=>!h.has(i.id)).map(i=>i.id));
console.log('tag counts',ITEMS.reduce((o,i)=>{i.tags.forEach(t=>o[t]=(o[t]||0)+1);return o},{}));
