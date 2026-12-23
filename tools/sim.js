const E = require('../engine.js'); const {ITEMS,BY,R,CRATES,key,PEOPLE}=require('../data.js');
const p=a=>a[Math.floor(Math.random()*a.length)];
// smart: follows family clues. blind: random untried pairs.
function play(smart){const S=E.newGame();const log={};let acts=0,stuck=0,hit=0,miss=0,rum=0,runs=[],dry=0,maxdry=0,bucket={};
 while(E.count(S)<ITEMS.length&&acts<9000){acts++;
  // sell if any visitor can be served
  let did=0;for(let i=0;i<3;i++){const v=S.vis[i];const o=v.any?v.any.filter(x=>S.got[x]):v.want?(S.got[v.want]&&Math.random()<.5?[v.want]:[]):Object.keys(S.got).filter(x=>BY[x].tags.includes(v.tag));if(o.length){o.sort((a,b)=>E.price(S,b,v.p).c-E.price(S,a,v.p).c);E.offer(S,i,o[0]);did=1;break}}
  const c=CRATES.find(c=>!S.got[c[0]]);if(c&&S.coins>=c[1]){E.buy(S,c[0]);log[c[0]]=[acts,E.count(S)]}
  const open=E.openMixes(S);if(!open.length){stuck++;if(!did){}continue}
  if(dry>=8&&S.coins>E.rumourCost(S)+0){const r=E.rumour(S);if(r){rum++;E.mix(S,r[0],r[1]);dry=0;continue}}
  const own=Object.keys(S.got).filter(x=>E.left(S,x)[1]);let a,b,n=0;
  do{ if(smart&&Object.keys(S.clue).length&&Math.random()<.85){a=p(Object.keys(S.clue));const c=Object.keys(S.got).filter(x=>BY[x].fam===S.clue[a]&&(!S.hint[a]||x[0]===S.hint[a][0])&&!S.tried[key(a,x)]&&!S.mixes[key(a,x)]);b=c.length?p(c):p(own)}else{a=p(own);b=p(own)}n++}while((S.tried[key(a,b)]||S.mixes[key(a,b)])&&n<200);
  const m=E.mix(S,a,b);const q=Math.floor(E.count(S)/32);bucket[q]=bucket[q]||[0,0];
  if(m.type==='new'){hit++;maxdry=Math.max(maxdry,dry);dry=0;bucket[q][0]++}else if(m.type==='miss'){miss++;dry++;bucket[q][1]++;m.gone.forEach(i=>E.leave(S,i))}
 }return{n:E.count(S),acts,stuck,hit,miss,rum,maxdry,coins:S.coins,sales:S.sales,lost:S.lost,rid:S.riddles,sto:Object.values(S.folk).filter(f=>f.step>=3).length,burnt:Object.values(S.folk).filter(f=>f.home).length,deeds:(require('../data.js').newDeeds(S),Object.keys(S.deeds).length),log,bucket}}
for(const s of process.argv[2]==='blind'?[1,0]:[1]){const N=12,a=[...Array(N)].map(()=>play(s));const av=f=>(a.reduce((x,y)=>x+f(y),0)/N).toFixed(1);
 console.log(s?'CLUES':'BLIND',{n:av(x=>x.n),acts:av(x=>x.acts),miss:av(x=>x.miss),hit:av(x=>x.hit),rum:av(x=>x.rum),maxdry:av(x=>x.maxdry),sales:av(x=>x.sales),lost:av(x=>x.lost),rid:av(x=>x.rid),sto:av(x=>x.sto),burnt:av(x=>x.burnt),deeds:av(x=>x.deeds),stuck:av(x=>x.stuck),coins:av(x=>x.coins)});
 for(const[c]of CRATES)console.log(' ',c,'act',av(x=>(x.log[c]||[0])[0]),'things',av(x=>(x.log[c]||[0,0])[1]));
 console.log('  hit rate by stage',[0,1,2,3,4,5,6].map(q=>{const h=a.reduce((x,y)=>x+(y.bucket[q]||[0,0])[0],0),m=a.reduce((x,y)=>x+(y.bucket[q]||[0,0])[1],0);return(h/(h+m)*100).toFixed(0)+'%'}).join(' '))}
const d=ITEMS.filter(i=>i.depth>90);console.log('items',ITEMS.length,'recipes',Object.keys(R).length,'unreachable',d.map(x=>x.id));
// free opening: everything reachable with only the four starters
let h=new Set(['Earth','Water','Fire','Air']),c=1;while(c){c=0;for(const k in R){const[a,b]=k.split('+');if(h.has(a)&&h.has(b)&&!h.has(R[k])){h.add(R[k]);c=1}}}console.log('from starters',h.size,ITEMS.slice(0,32).filter(i=>!h.has(i.id)).map(i=>i.id));
console.log('tag counts',ITEMS.reduce((o,i)=>{i.tags.forEach(t=>o[t]=(o[t]||0)+1);return o},{}));
