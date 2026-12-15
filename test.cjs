const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const dir=fs.existsSync(__dirname+'/dist/app.js')?__dirname+'/dist/':__dirname+'/'
const read=f=>fs.readFileSync(dir+f,'utf8')
let events={},nodes={}
function node(id){return nodes[id]??={value:'',classList:{toggle(){}},close(){this.open=false},showModal(){this.open=true},focus(){},click(){}}}
const document={querySelector:node,documentElement:node('html'),addEventListener:(k,fn)=>events[k]=fn}
const box=vm.createContext({console,document,window:{addEventListener(){}},crypto,location:{protocol:'file:',hash:''},scrollTo(){},clearTimeout,setTimeout,assert,structuredClone,confirm:()=>true})
for(let f of ['catalog','model','data','bank','engine','gauss','report','app']) vm.runInContext(read(f+'.js'),box,{filename:f+'.js'})
let test=vm.runInContext(`(async()=>{
await new Promise(resolve=>setTimeout(resolve,1))
assert(root.innerHTML.includes('Metaprofil')||root.innerHTML.includes('Otkrij'))
for(let lang of ['hr','sr']){
 db.lang=lang
 assert.equal(cat().length,70)
 for(let m of cat())detail(m.n)
 for(let m of cat())for(let j=0;j<m.poles.length;j++){
  for(let t=0;t<(m.type==='bi'?2:1+m.extra[j].length);t++)assert(E.statement([m.n,j,t].join('-'),lang)?.length>7)
 }
 for(let modeTest of ['quick','standard','deep','nav','int']){
  setup(modeTest);$('#ctx').value='0';$('#person').value='Test';$('#extent').value=modeTest==='int'?'all':'';$('#sens').checked=true
  start();let r=run();let count=0
  while(!r.done&&count<240){
   let i=r.i,k=r.order[i]
   assert(!root.innerHTML.includes('undefined'),root.innerHTML.slice(0,200))
   assert(!root.innerHTML.includes('NaN'))
   let value=(count*7)%5
   if(modeTest==='nav'){
    let [n,q,t]=navigatorItems[i]
    value=({one:0,shapes:2,second:1,text:'<img onerror=x>',rank:['prvi','drugi','treći'],timeline:[-1,4],rate:[4,3],ten:[7,8,1]})[t]
   }
   if(modeTest==='int')value={note:'abc',counts:M(k).poles.map(()=>1)}
   change(value)
   if(count===1)assert.equal(validate({app:'metaprofil',v:3,runs:[r],plans:[]}).runs[0].i,i)
   advance(false);count++
  }
  assert(r.done&&count===({quick:35,standard:90,deep:222,nav:21,int:69})[modeTest],modeTest+count)
  assert(!root.innerHTML.includes('<img onerror'))
  for(let lv=0;lv<3;lv++){level=lv;let out=resultView();assert(!/NaN|undefined|Infinity/.test(out),out.match(/.{0,45}(NaN|undefined|Infinity).{0,45}/)?.[0])}
  console.log(lang,modeTest,count,rows(r).length)
 }
}
let imported=validate(JSON.parse(JSON.stringify({app:'metaprofil',v:3,...db})))
assert.equal(imported.runs.length,10)
assert.throws(()=>validate({app:'metaprofil',v:3,runs:[{mode:'junk'}],plans:[]}))
assert(profiles().length>100)
assert(compareView().length>200)
const pair=E.ordinal([4,4]),low=E.ordinal([0,0])
assert(pair.mean>.8&&low.mean<.2)
assert(Math.abs(pair.mean+low.mean-1)<1e-10)
assert(pair.variance<E.ordinal([4]).variance)
assert(E.ordinal([0,4]).conflict)
assert(E.ordinal([2]).gain>0)
const pooled=E.pooled([[4],[0]],0)
assert(pooled>.5&&pooled<1)
const old=validate({app:'metaprofil',v:2,people:[{id:'p',name:'Z'}],runs:[{id:'z',personId:'p',mode:'quick',scope:[35],ctx:'Test',date:'2025',done:true,answers:{35:{x:[0]}}}]})
assert(rows(old.runs[0])[0].I>.5)
assert.equal(validate({app:'metaprofil',v:3,...old}).runs.length,1)
for(let t=0;t<5;t++)for(let u=0;u<5;u++){
 const p=E.ordinal([t,u]);assert(Math.abs(BF.sum(p.mu)-1)<1e-8);assert(p.lo<=p.mean&&p.hi>=p.mean);assert(Math.abs(p.mean-BF.ordinal([t,u]).mean)<1e-5)
}
// Regression checks for monotonicity, normalized fuzzy sets and ranking.
const close=(a,b,tol=1e-8)=>assert(Math.abs(a-b)<tol,a+' vs '+b)
for(let width of G.widths){
 for(let q=0;q<5;q++){
  const p=G.ordinal([q],width),z=G.ordinal([4-q],width)
  assert(p.mu.length===7&&p.mu.every(v=>v>0))
  close(BF.sum(p.mu),1);close(p.mean+z.mean,1);close(p.bf+z.bf,1)
  close(p.mean,E.ordinal([q]).mean)
  assert(p.lo<=p.mean&&p.hi>=p.mean)
  if(q>0)assert(p.bf>G.ordinal([q-1],width).bf)
 }
}
const w1=G.ordinal([3],.07),w2=G.ordinal([3],.14)
assert(w1.bf!==w2.bf);close(w1.mean,w2.mean)
const middle=G.ordinal([2]).mass
for(let n=2;n<=7;n++)close(G.win(Array(n).fill(middle),0),1/n)
const ex=[G.ordinal([2,4]).mass,G.ordinal([3]).mass]
close(G.win(ex,0),.5671875506510754,1e-7)
close(G.win(ex,0)+G.win(ex,1),1)
const three=[...ex,middle]
close(BF.sum(three.map((_,j)=>G.win(three,j))),1)
assert(G.win(three,0)<G.win(ex,0))
for(let counts of [[0,0],[1,0],[8,2,1],[900,913,943],[100000,100000]]){
 let p=G.interview(counts,.1),ms=p.map(v=>v.mass)
 close(BF.sum(p.map(a=>a.mean)),1)
 close(BF.sum(ms.map((_,i)=>G.win(ms,i))),1)
 for(let a of p){close(BF.sum(a.mu),1);assert(a.lo<=a.mean&&a.mean<=a.hi)}
 if(counts[0]===1)close(G.win(ms,0),.75,.001)
}
const learned=G.calibrate([[4,4],[4]]),weak=G.calibrate([[0,0],[0]])
assert(G.ordinal([2],.1,learned).mean>.5)
close(learned.mean,-weak.mean)
close(learned.sd,weak.sd)
const trial={person:'K',c:0,ctx:'A',scope:[35],mode:'quick',a:{'35-0-0':4,'35-1-0':4},i:0,order:E.build('quick',[35]),base:2,cal:{},width:.1,extended:false,model:'3.1',id:'s',date:'2026-02-01',done:false}
const both=G.rows(trial,'hr')[0]
assert(both.poles.every(G.strong));close(both.best,.5)
assert(!G.next(trial))
const unresolved={...trial,a:{'35-0-0':2,'35-1-0':4}}
assert.equal(G.next(unresolved),'35-0-1')
const missing=G.rows({...trial,a:{'35-0-0':4}},'hr')[0]
assert(missing.best==null)
const one={...trial,done:true}
let cal=G.calibration(trial,[one,one],sameCtx);assert.equal(cal['35-0'].n,1)
const old30={...trial,model:undefined,order:[...trial.order],a:{...trial.a}}
let oldKey=E.next(old30);old30.order.push(oldKey);old30.a[oldKey]=3;old30.done=true
const imported30=validate({app:'metaprofil',v:3,runs:[old30],plans:[]}).runs[0]
assert.equal(rows(imported30)[0].poles[0].mu.length,5)
assert.equal(rows(one)[0].poles[0].mu.length,7)
db.runs.push(imported30);id=imported30.id;exploreWidth(35,.10)
assert(modal.innerHTML.includes('3.1')&&!modal.innerHTML.includes('NaN'));modal.close()
db.runs.pop()
assert.throws(()=>validate({app:'metaprofil',v:3,runs:[{...trial,width:.99}],plans:[]}))
const priorRun={...trial,cal,extended:true}
let extra=G.next(priorRun)
while(extra){priorRun.order.push(extra);priorRun.a[extra]=1;extra=G.next(priorRun)}
const dupe=validate(JSON.parse(JSON.stringify({app:'metaprofil',v:3,runs:[priorRun],plans:[]}))).runs[0]
close(G.rows(priorRun,'hr')[0].prob,G.rows(dupe,'sr')[0].prob)
console.log('PASS 3.1: Gaussian, dominance, interview, priors, stopping, legacy and roundtrip')
// A button click must not rebuild the page or change a control's markup.
let ctrl={dataset:{a:'rate:3'},classList:{toggle:(k,v)=>{ctrl.picked=v}},setAttribute:(k,v)=>{ctrl.state=v}}
const stub={querySelectorAll:s=>s.startsWith('button')?[ctrl]:[]}
root.querySelector=s=>s==='.quest'?stub:null
id=trial.id;db.runs.unshift(trial);page='test'
let before=root.innerHTML
change(3);assert(ctrl.picked&&ctrl.state==='true');assert.equal(root.innerHTML,before)
change(2);assert(!ctrl.picked&&ctrl.state==='false');assert.equal(root.innerHTML,before)
ctrl.dataset.a='one:1';syncAnswer(1);assert(ctrl.picked)
ctrl.dataset.a='sub:1:3';syncAnswer([2,3]);assert(ctrl.picked)
delete root.querySelector
console.log('PASS answer selection stays in place')


let seed=39,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
let error=0
for(let i=0;i<2000;i++){
 let theta=1.35*Math.sqrt(-2*Math.log(rand()))*Math.cos(2*Math.PI*rand()),truth=1/(1+Math.exp(-theta))
 let a=Array.from({length:3},()=>{let u=rand(),v=theta+.68*Math.log(u/(1-u));return [-1.5,-.5,.5,1.5].filter(k=>k<v).length})
 let p=G.ordinal(a);error+=(truth-p.mean)**2
}
console.log('Monte Carlo RMSE, 2000 simulations',Math.sqrt(error/2000));assert(error/2000<.04)
})()`,box)
test.catch(e=>{console.error(e);process.exitCode=1})
const files=JSON.parse(read('sw.js').match(/const files=(\[.*\])/)[1].replaceAll("'",'"'))
for(let f of files)if(f!=='./')assert(read(f).length>0)
for(let icon of JSON.parse(read('manifest.webmanifest')).icons)assert(files.includes(icon.src))

const styles=read('style.css')
assert(!/translate[XY]?\(.*?-\d+px/.test(styles.replace(/[^}]*#toast[^}]*}/g,'')))
assert(!/\.picked[^{]*\{[^}]*(?:padding|margin|font-size|translateY)/.test(styles))
assert(!/transition:[^;}]*(?:transform|all)/.test(styles))
