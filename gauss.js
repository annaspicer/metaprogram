'use strict'
// 3.1 numerics. The 3.0 scorer is retained solely for old and unfinished runs.
const G=(()=>{
 const sum=BF.sum
 const range=(n,f)=>Array.from({length:n},(_,i)=>f(i))
 const sigmoid=t=>1/(1+Math.exp(-t))
 const theta=range(161,i=>(i-80)/10),x=theta.map(sigmoid)
 const bell=(v,c,w)=>Math.exp(-.5*((v-c)/w)**2)
 const norm=a=>{let z=sum(a); if(!(z>0&&Number.isFinite(z)))throw Error('Invalid mass');return a.map(v=>v/z)}
 const exponential=a=>{const m=Math.max(...a);return norm(a.map(t=>Math.exp(t-m)))}
 const cut=[-Infinity,-1.5,-.5,.5,1.5,Infinity]
 const likelihood=range(5,j=>theta.map(t=>sigmoid((cut[j+1]-t)/.68)-sigmoid((cut[j]-t)/.68)))
 const prior=norm(theta.map(t=>bell(t,0,1.35)))
 const centers=range(7,i=>i/6)
 const widths=[.07,.10,.14]
 function membership(value,width=.10){
  return norm(centers.map(c=>bell(value,c,width)))
 }
 const tables=new Map()
 function table(width){
  if(!tables.has(width))tables.set(width,{
   in:x.map(v=>membership(v,width)),
   out:range(301,i=>centers.map(c=>bell(i/300,c,width)))
  })
  return tables.get(width)
 }
 // Integrate normalized membership under the posterior, then apply Gaussian
 // output sets with min clipping, max union and a numerical centroid on [0,1].
 function statistics(values,mass,width){
  const mean=sum(mass.map((w,i)=>w*values[i]))
  const variance=sum(mass.map((w,i)=>w*(values[i]-mean)**2))
  const quantile=q=>{let c=0;for(let i=0;i<mass.length;i++){c+=mass[i];if(c>=q)return values[i]}return values.at(-1)}
  const mu=centers.map(()=>0),bins=Array(21).fill(0),T=table(width)
  for(let i=0;i<mass.length;i++){
   let f=values===x?T.in[i]:membership(values[i],width)
   for(let j=0;j<7;j++)mu[j]+=mass[i]*f[j]
   bins[Math.round(values[i]*20)]+=mass[i]
  }
  let area=0,moment=0
  for(let i=0;i<=300;i++){
   let h=0
   for(let j=0;j<7;j++)h=Math.max(h,Math.min(mu[j],T.out[i][j]))
   if(!i||i===300)h*=.5
   area+=h;moment+=h*i/300
  }
  return {mean,variance,lo:quantile(.025),hi:quantile(.975),mu,bins,bf:moment/area,width}
 }
 function info(mass){
  let bits=0
  for(let l of likelihood){
   const pred=sum(mass.map((p,i)=>p*l[i]))
   for(let i=0;i<mass.length;i++)bits+=mass[i]*l[i]*Math.log2(l[i]/pred)
  }
  return bits
 }
 const cached=new Map()
 function ordinal(answers,width=.10,cal=null){
  if(!answers.length||answers.some(y=>!Number.isInteger(y)||y<0||y>4)||!widths.includes(width))throw Error('Invalid answer or width')
  const k=JSON.stringify([answers.slice().sort(),width,cal])
  if(cached.has(k))return cached.get(k)
  const base=cal?norm(theta.map(t=>bell(t,cal.mean,cal.sd))):prior
  const mass=norm(base.map((p,i)=>answers.reduce((v,y)=>v*likelihood[y][i],p)))
  const out={...statistics(x,mass,width),mass,gain:info(mass),count:answers.length,conflict:Math.max(...answers)-Math.min(...answers)>=3,cal}
  if(cached.size>=2400)cached.clear()
  cached.set(k,out)
  return out
 }
 // Context-specific latent variable given a person's typical orientation.
 // Each scale has the same marginal N(0,1.35²), with a different correlation
 // between observations in different contexts. Integrate over u and tau.
 const layers=[.65,.95,1.2].flatMap(tau=>{
  const u=theta.filter((_,i)=>i%4===0)
  const hyper=norm(u.map(t=>bell(t,0,Math.sqrt(1.35**2-tau**2))))
  return u.map((t,i)=>({u:t,tau,weight:hyper[i]/3,conditional:norm(theta.map(v=>bell(v,t,tau)))}))
 })
 function calibrate(history){
  if(!history.length)return null
  const evidence=history.map(a=>theta.map((_,i)=>a.reduce((p,y)=>p*likelihood[y][i],1)))
  const weights=norm(layers.map(l=>l.weight*evidence.reduce((total,ev)=>{
   let p=0
   for(let j=0;j<ev.length;j++)p+=ev[j]*l.conditional[j]
   return total*p
  },1)))
  const mean=sum(weights.map((w,i)=>w*layers[i].u))
  const variance=sum(weights.map((w,i)=>w*((layers[i].u-mean)**2+layers[i].tau**2)))
  return {mean:+mean.toFixed(7),sd:+Math.sqrt(variance).toFixed(7),n:history.length}
 }
 // Freeze the predictive prior. No IDs, names or prior answers are copied.
 function calibration(r,previous,sameContext){
  const out={}
  for(const n of r.scope)banks.hr[n-1].poles.forEach((_,j)=>{
   const used=[],samples=[]
   for(const t of previous){
    if(used.length===4)break
    if(!t.scope.includes(n)||used.some(u=>sameContext(u,t)))continue
    let a=E.values(t,n,j)
    if(!a.length)continue
    used.push(t);samples.push(a)
   }
   if(samples.length)out[n+'-'+j]=calibrate(samples)
  })
  return out
 }
 // For independent continuous marginals discretized on a common grid, spread
 // ties uniformly within a cell. Four-point quadrature is exact to degree 7.
 const nodes=[.069431844202974,.330009478207572,.669990521792428,.930568155797026]
 const weights=[.173927422568727,.326072577431273,.326072577431273,.173927422568727]
 function win(masses,j){
  let result=0,cdf=masses.map(()=>0)
  for(let k=0;k<masses[j].length;k++){
   let add=0
   for(let t=0;t<4;t++){
    let p=weights[t]
    for(let i=0;i<masses.length;i++)if(i!==j)p*=cdf[i]+nodes[t]*masses[i][k]
    add+=p
   }
   result+=masses[j][k]*add
   for(let i=0;i<masses.length;i++)cdf[i]+=masses[i][k]
  }
  return Math.min(1,Math.max(0,result))
 }
 // Dirichlet components share their order with independent Gamma components.
 // Merge quadrature grids around each log-Gamma mode to retain precision at
 // high counts as well as near zero.
 function gammaMass(alpha){
  const grid=[...new Set(alpha.flatMap(a=>range(321,i=>Math.log(a)+(i-240)*.1/Math.sqrt(a))))].sort((a,b)=>a-b)
  return alpha.map(a=>exponential(grid.map((z,i)=>a*z-Math.exp(z)+Math.log((grid[i+1]??z)-(grid[i-1]??z)))))
 }
 const interviews=new Map()
 function interview(counts,width){
  const key=width+':'+counts.join(',')
  if(interviews.has(key))return interviews.get(key)
  const result=interviewStats(counts,width)
  if(interviews.size>=120)interviews.clear()
  interviews.set(key,result)
  return result
 }
 function interviewStats(counts,width){
  let alpha=counts.map(v=>v+1),total=sum(alpha),mass=gammaMass(alpha)
  return alpha.map((a,i)=>{
   const b=total-a,z=range(641,k=>Math.log(a/b)+(k-320)*.075*Math.sqrt(1/a+1/b))
   const prob=exponential(z.map(t=>-a*Math.log1p(Math.exp(-t))-b*Math.log1p(Math.exp(t))))
   const mean=a/total
   return {...statistics(z.map(sigmoid),prob,width),mass:mass[i],mean,variance:mean*(1-mean)/(total+1),count:total-alpha.length}
  })
 }
 const byRecord=new WeakMap()
 function rows(r,l){
  if(!r.done)return compute(r,l)
  const found=byRecord.get(r)
  if(found?.lang===l)return found.list
  const list=compute(r,l)
  byRecord.set(r,{lang:l,list})
  return list
 }
 function compute(r,l){
  if(!r||r.mode==='nav')return []
  const isInt=r.mode==='int'
  return r.scope.flatMap(n=>{
   const m=banks[l][n-1],counts=r.a[n]?.counts
   if(isInt&&(!counts||sum(counts)===0))return []
   const poles=isInt?interview(counts,r.width):m.poles.map((_,i)=>{
    const a=E.values(r,n,i)
    return a.length?ordinal(a,r.width,r.cal?.[n+'-'+i]):null
   })
   const order=poles.map((p,j)=>j).filter(j=>poles[j]).sort((a,b)=>poles[b].mean-poles[a].mean)
   if(!order.length)return []
   const [first,second]=order,complete=order.length===poles.length
   const I=poles[first].mean,other=complete?poles[second].mean:null
   const s={m,poles,first,next:second,I,D:null,B:null,U:null,H:null,low:isInt&&sum(counts)<3,disagree:poles.some(p=>p?.conflict),modern:true}
   if(complete){
    let total=sum(poles.map(p=>p.mean))
    s.D=Math.max(0,I-other);s.B=other/I;s.tie=s.D<1e-8
    s.H=-sum(poles.map(p=>p.mean/total*Math.log(p.mean/total)))/Math.log(poles.length)
    s.U=Math.sqrt(isInt?(I+other-s.D**2)/(sum(counts)+poles.length+1):poles[first].variance+poles[second].variance)
    let masses=poles.map(p=>p.mass)
    s.prob=win([masses[first],masses[second]],0)
    s.wins=poles.map((_,i)=>win(masses,i))
    s.best=s.wins[first]
   }
   return [s]
  })
 }
 function strength(p){return p?sum(p.mu.slice(4)):0}
 function strong(p){return !!p&&!p.conflict&&strength(p)>=.6&&Math.sqrt(p.variance)<=.19}
 function combo(rows,l){
  const map=new Map(rows.map(s=>[s.m.n,s]))
  return MPBank[l].rules.flatMap(([ids,title,tip])=>{
   const poles=ids.map(id=>map.get(Math.abs(id))?.poles[id>0?0:1])
   if(!poles.every(strong))return []
   return [{title,tip,ids,strength:Math.min(...poles.map(strength))}]
  }).sort((a,b)=>b.strength-a.strength)
 }
 const budgets={quick:5,standard:7,deep:35}
 function limit(r){
  if(!budgets[r.mode])return r.base
  if(!r.extended)return r.base+budgets[r.mode]
  return r.base+sum(r.scope.map(n=>{
   const m=banks.hr[n-1]
   return m.type==='bi'?2:sum(m.extra.map(a=>a.length))
  }))
 }
 function next(r){
  if(r.order.length>=limit(r))return
  const target={quick:.18,standard:.166,deep:.15}[r.mode]
  const seen=new Set(r.order)
  let best,utility=0
  for(const n of r.scope){
   const m=banks.hr[n-1]
   m.poles.forEach((_,i)=>{
    const key=n+'-'+i,answers=E.values(r,n,i)
    if(!answers.length)return
    const index=answers.length,item=key+'-'+index
    if(seen.has(item)||index>(m.type==='bi'?1:m.extra[i].length))return
    const p=ordinal(answers,r.width,r.cal?.[key]),sd=Math.sqrt(p.variance)
    if(!p.conflict&&sd<=target)return
    const score=p.gain*sd*(p.conflict?1.5:1)
    if(score>utility){best=item;utility=score}
   })
  }
  return best
 }
 function valid(r){
  if(!widths.includes(r.width)||typeof r.extended!=='boolean'||!r.cal||typeof r.cal!=='object'||Array.isArray(r.cal))return false
  let allowed=new Set(r.scope.flatMap(n=>banks.hr[n-1].poles.map((_,j)=>n+'-'+j)))
  return Object.entries(r.cal).every(([key,v])=>allowed.has(key)&&v&&Number.isFinite(v.mean)&&Math.abs(v.mean)<=8&&Number.isFinite(v.sd)&&v.sd>=.6&&v.sd<=8&&Number.isInteger(v.n)&&v.n>=1&&v.n<=4)
 }
 return {ordinal,rows,next,limit,combo,calibrate,calibration,centers,widths,membership,win,interview,strong,strength,valid}
})()

