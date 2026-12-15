const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const dir=fs.existsSync(__dirname+'/dist/app.js')?__dirname+'/dist/':__dirname+'/'
const read=f=>fs.readFileSync(dir+f,'utf8')
let events={},nodes={}
function node(id){return nodes[id]??={value:'',classList:{toggle(){}},close(){this.open=false},showModal(){this.open=true},focus(){},click(){}}}
const document={querySelector:node,documentElement:node('html'),addEventListener:(k,fn)=>events[k]=fn}
const box=vm.createContext({console,document,window:{addEventListener(){}},crypto,location:{protocol:'file:',hash:''},scrollTo(){},clearTimeout,setTimeout,assert,structuredClone,confirm:()=>true})
for(let f of ['catalog','model','data','bank','engine','app']) vm.runInContext(read(f+'.js'),box,{filename:f+'.js'})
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
let seed=39,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
let error=0
for(let i=0;i<2000;i++){
 let theta=1.35*Math.sqrt(-2*Math.log(rand()))*Math.cos(2*Math.PI*rand()),truth=1/(1+Math.exp(-theta))
 let a=Array.from({length:3},()=>{let u=rand(),v=theta+.68*Math.log(u/(1-u));return [-1.5,-.5,.5,1.5].filter(k=>k<v).length})
 let p=E.ordinal(a);error+=(truth-p.mean)**2
}
console.log('Monte Carlo RMSE, 2000 simulations',Math.sqrt(error/2000));assert(error/2000<.04)
})()`,box)
test.catch(e=>{console.error(e);process.exitCode=1})
const files=JSON.parse(read('sw.js').match(/const files=(\[.*\])/)[1].replaceAll("'",'"'))
for(let f of files)if(f!=='./')assert(read(f).length>0)
for(let icon of JSON.parse(read('manifest.webmanifest')).icons)assert(files.includes(icon.src))
