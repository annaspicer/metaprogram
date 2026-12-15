/* node test.cjs · No npm packages needed. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const dir=fs.existsSync(path.join(__dirname,'dist','model.js'))?'./dist/':'./';const read=f=>fs.readFileSync(path.join(__dirname,dir,f),'utf8');
const bf=require(dir+'model.js'),context=vm.createContext({BF:bf});
const bank=vm.runInContext(read('catalog.js')+'\nMPBank',context),data=vm.runInContext(read('data.js')+'\nMPData',context);
function close(a,b,e=1e-8){assert(Math.abs(a-b)<e,a+' vs '+b)}
const sum=bf.sum;
const sample=(mode,n,x,id='a',ctx='Posao')=>({mode,scope:[n],answers:{[n]:{x}},personId:'p1',done:true,id,ctx,date:'2026'});
const model=(mode,n,x)=>bf.score(sample(mode,n,x),bank.hr.m[n-1]);
for(const lang of ['hr','sr']){
 const ms=bank[lang].m;
 assert.equal(ms.length,60);assert.equal(ms.filter(m=>m.type==='bi').length,41);
 assert.equal(sum(ms.map(m=>bf.size(m,'quick'))),115);
 assert.equal(sum(ms.map(m=>bf.size(m,'deep'))),345);
 assert.equal(bank[lang].rules.length,10);
 for(const m of ms.slice(0,59)){
  assert(m.poles.every(p=>p.name&&p.st&&p.mk&&p.inf));
  assert.equal(m.extra.length,bf.size(m,'quick'));
  for(const a of m.extra)assert(a.length===2&&a[0]&&a[1]&&a[0]!==a[1]);
  for(const mode of ['quick','deep','int']){
   const x=Array.from({length:bf.size(m,mode)},(_,i)=>i%5);
   const s=bf.score(sample(mode,m.n,x),m);
   assert(s.poles.length===m.poles.length);
   for(const p of s.poles){
    close(sum(p.mu),1);assert(p.mean>=p.lo&&p.mean<=p.hi);
    for(const q of [...p.mu,p.bf,p.mean,p.lo,p.hi])assert(q>=0&&q<=1);
   }
  }
 }
}
const q=model('quick',35,[0]),d=model('deep',35,[0,4,0]),op=model('deep',35,[4,0,4]);
assert(q.first===0&&d.first===0&&op.first===1);
close(d.bf,op.bf);assert(d.U<q.U);assert(d.bf>q.bf);
assert(model('deep',35,[0,0,4]).disagree);
assert(model('quick',35,[2]).tie);
assert(model('deep',1,Array(12).fill(0)).tie);
assert.equal(model('deep',35,[1,2,null]),null);
assert.equal(model('int',35,[0,0]),null);
assert.equal(model('int',35,[1,0]).eligible,false);
close(model('int',35,[3,1]).I,4/6);
close(model('int',35,[3,1]).U,Math.sqrt((1-1/9)/7));
assert(model('int',35,[30,10]).U<model('int',35,[3,1]).U);
close(bf.beta(1,1).lo,.025);close(bf.beta(1,1).hi,.975);
for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++){
 const s=model('deep',35,[a,b,c]),p=model('deep',35,[4-a,4-b,4-c]);
 close(s.bf,p.bf);close(s.poles[0].mean,p.poles[1].mean);
 close(s.poles[0].lo,1-p.poles[0].hi);close(sum(s.poles[0].mu),1);
 assert(s.eligible===p.eligible);
}
for(const [i,[ids]] of bank.hr.rules.entries()){
 const rows=ids.map(n=>({m:bank.hr.m[Math.abs(n)-1],s:model('deep',Math.abs(n),n>0?[0,4,0]:[4,0,4])}));
 const hits=bf.combinations(rows,bank.hr.rules);assert(hits.some(h=>h.title===bank.hr.rules[i][1]));
}
const a=sample('quick',35,[0]),b=sample('quick',35,[0],'b'),c=sample('quick',35,[4],'c','Sport'),m=bank.hr.m[34];
const others=[b,c,{...b,id:'d',personId:'other'},{...b,id:'e',done:false},sample('deep',35,[0,4,0],'f')];
const history=bf.history(a,m,others);close(history.C,1);assert(history.F>.5);assert.equal(history.same,1);
const joint=bf.score(a,m,others);assert.equal(joint.used,2);assert(joint.U<q.U);assert.equal(bf.score(a,m).used,1);
const old={app:'metaprofil',v:1,people:[{id:'p1',name:'A'}],runs:[{...a,mode:'self',scope:[1,35,60],answers:{1:{ratings:[0,1,2,4]},35:{v:-2},60:{vals:['test']}}}]};
const migrated=data.read(old,bank.hr.m);assert.equal(migrated.runs[0].answers[35].x[0],0);
assert.throws(()=>data.read({...old,runs:[{...a,mode:'self',answers:{35:{v:9}}}]},bank.hr.m));
const priv={...a,scope:[35,50],answers:{35:{x:[0],note:'hidden'},50:{x:[4],note:'hidden'}},note:'hidden'};
const exp=data.pack(priv,{name:'test'},bank.hr.m);assert(!JSON.stringify(exp).includes('hidden'));assert.equal(exp.scores.length,1);assert.equal(data.read(exp.prijenos,bank.hr.m).runs.length,1);
assert.equal(data.pack(priv,{name:'test'},bank.hr.m,true,true).scores.length,2);
console.log('OK · HR/SR · 60 patterns · 115/345 ratings · 125 bipolar triples · 10 rules · history · import/export');

const skipped={...a,scope:[60],answers:{60:{skip:true,vals:['private text']}}};
const filtered=data.pack(skipped,{name:'test'},bank.hr.m,false,false);
assert(!JSON.stringify(filtered).includes('private text'));
assert(data.read(filtered.prijenos,bank.hr.m).runs[0].answers[60].skip);
const older=data.read({...old,runs:[{...skipped,mode:'self',answers:{60:{skip:true}}}]},bank.hr.m);
assert(data.read(older,bank.hr.m).runs[0].answers[60].skip);
close(q.poles[0].mean,.762,.001);
close(d.bf,.76,.001);
close(d.U,.151,.001);
for(const y of [[.25,.25,.25,.25,0],[.1,.12,.19,.3,.29],[0,.66,.34,0,0]]){
 let mass=0,moment=0;
 for(let j=0;j<20000;j++){
  const x=(j+.5)/20000;
  const h=Math.max(...y.map((v,i)=>Math.min(v,Math.max(0,1-10*Math.abs(x-(.1+i*.2))))));
  mass+=h;moment+=h*x;
 }
 close(bf.centroid(y),(moment/mass-.1)/.8,1e-6);
}
console.log('OK · numerical centroid · skipped items · reference results');
