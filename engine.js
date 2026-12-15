'use strict'
const E=(()=>{
const {sum,avg,levels,centroid}=BF
const logistic=x=>1/(1+Math.exp(-x))
const grid=Array.from({length:161},(_,i)=>(i-80)/10),xs=grid.map(logistic)
const memo=new Map()
function norm(a){let s=sum(a);return a.map(x=>x/s)}
function stats(prob){
 let mean=sum(prob.map((p,i)=>p*xs[i])),variance=sum(prob.map((p,i)=>p*(xs[i]-mean)**2))
 function quantile(q){let s=0;return xs[prob.findIndex(p=>(s+=p)>=q)]??1}
 let mu=[0,1,2,3,4].map(j=>sum(prob.map((p,i)=>p*levels(xs[i])[j])))
 let bins=Array(21).fill(0)
 prob.forEach((v,i)=>bins[Math.round(xs[i]*20)]+=v)
 return {mean,variance,mu,lo:quantile(.025),hi:quantile(.975),bf:centroid(mu),bins}
}
function ordinal(a){
 const key=a.slice().sort().join('')
 if(!memo.has(key)){
  let w=norm(grid.map(t=>BF.weight(t,a)))
  let gain=0
  for(let y=0;y<5;y++){
   let l=grid.map(t=>BF.weight(t,[y])/BF.weight(t,[])),py=sum(w.map((v,i)=>v*l[i]))
   gain+=sum(w.map((v,i)=>v*l[i]*Math.log2(l[i]/py)))
  }
  memo.set(key,{...stats(w),gain,count:a.length,conflict:Math.max(...a)-Math.min(...a)>=3})
 }
 return memo.get(key)
}
// One higher-level mean per orientation. Context offsets are integrated out.
function pooled(groups,target){
 const g=grid.filter((_,i)=>i%4===0),lik=groups.map(a=>g.map(t=>sum(a.map(y=>Math.log(BF.weight(t,[y])/BF.weight(t,[]))))))
 const logsum=a=>{let m=Math.max(...a);return m+Math.log(sum(a.map(x=>Math.exp(x-m))))}
 let joint=g.map(u=>{
  let row=g.map(t=>-.5*((t-u)/.95)**2),z=logsum(row)
  let rest=sum(lik.map((ls,i)=>i===target?0:logsum(ls.map((l,j)=>l+row[j]))-z))
  return row.map((k,j)=>k-z-.5*(u/1.35)**2+rest+lik[target][j])
 })
 let logs=g.map((_,j)=>logsum(joint.map(r=>r[j]))),z=logsum(logs)
 return sum(logs.map((v,i)=>Math.exp(v-z)*logistic(g[i])))
}
const key=(n,j)=>n+'-'+j
function statement(k,l){
 let [n,j,r]=k.split('-').map(Number),m=banks[l][n-1]
 return r===0?m.poles[j].st:m.type==='bi'?m.extra[0][j]:m.extra[j][r-1]
}
function build(mode,scope){
 if(mode==='nav')return navigatorItems.map((_,i)=>String(i))
 if(mode==='int')return scope.map(String)
 let list=[]
 for(let j=0;j<7;j++)for(let n of scope)if(banks.hr[n-1].poles[j])list.push(key(n,j)+'-0')
 return list
}
function limit(r){
 return r.base+({quick:5,standard:7,deep:35}[r.mode]||0)
}
function values(r,n,j){return [0,1,2].map(i=>r.a[key(n,j)+'-'+i]).filter(Number.isInteger)}
function next(r){
 if(r.order.length>=limit(r))return
 let best,score=-1
 for(const n of r.scope){
 const m=banks.hr[n-1]
 m.poles.forEach((_,j)=>{
 let vals=values(r,n,j),k=key(n,j)+'-'+vals.length
 if(!vals.length||vals.length>=(m.type==='bi'?2:1+m.extra[j].length)||r.order.includes(k))return
 let g=ordinal(vals).gain
 if(g>score){best=k;score=g}
 })
 }
 return best
}
function rows(r,l){
 if(!r||r.mode==='nav')return []
 return r.scope.flatMap(n=>{
 let m=banks[l][n-1],s
 if(r.old||r.mode==='int'){
  const legacy=r.old||{mode:'int',answers:{[n]:{x:r.a[n]?.counts}}}
  if(!r.old&&!sum(r.a[n]?.counts||[]))return []
  s=BF.score(legacy,m)
  if(!s)return []
  return [{m,...s}]
 }
 const poles=m.poles.map((_,i)=>{let a=values(r,n,i);return a.length?ordinal(a):null})
 if(!poles.some(Boolean))return []
 let order=poles.map((p,i)=>i).filter(i=>poles[i]).sort((a,b)=>poles[b].mean-poles[a].mean)
 let [first,next]=order,I=poles[first].mean,total=sum(poles.filter(Boolean).map(p=>p.mean)),complete=order.length===poles.length
 let D=complete?I-poles[next].mean:null
 return [{m,poles,first,next,I,D,tie:D!==null&&D<1e-8,disagree:poles.some(p=>p?.conflict),
 B:complete?poles[next].mean/I:null,U:complete?Math.sqrt(poles[first].variance+poles[next].variance):null,
 H:complete?-sum(poles.map(p=>p.mean/total*Math.log(p.mean/total)))/Math.log(poles.length):null}]
 })
}
function combo(rows,l){
 const map=new Map(rows.map(s=>[s.m.n,s]))
 return MPBank[l].rules.flatMap(([ids,title,tip])=>{
 let degrees=ids.map(id=>{let p=map.get(Math.abs(id))?.poles[id>0?0:1];return p&&!p.conflict?p.mu[3]+p.mu[4]:0})
 let strength=Math.min(...degrees)
 return strength>=.5?[{title,tip,strength,ids}]:[]
 }).sort((a,b)=>b.strength-a.strength)
}
function compare(a,b){
 return a.flatMap(s=>{
 let t=b.find(x=>x.m.n===s.m.n)
 if(!t)return []
 return s.poles.flatMap((p,j)=>{
 let q=t.poles[j]
 if(!p||!q)return []
 let d=q.mean-p.mean,sd=Math.sqrt(p.variance+q.variance)
 return [{m:s.m,j,p,q,d,sd}]
 })
 }).sort((x,y)=>Math.abs(y.d)-Math.abs(x.d))
}
function summary(pairs){
 if(!pairs.length)return null
 return sum(pairs.map(x=>Math.min(x.p.mean,x.q.mean)))/sum(pairs.map(x=>Math.max(x.p.mean,x.q.mean)))
}
return {ordinal,pooled,statement,build,limit,values,next,rows,combo,compare,summary}
})()
