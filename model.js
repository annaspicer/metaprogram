/* Metaprofil 2.1. No personal data or network access. Scores are in [0,1]. */
const BF=(()=>{
'use strict';
const sum=a=>a.reduce((s,x)=>s+x,0), avg=a=>sum(a)/a.length;
const clamp=x=>Math.max(0,Math.min(1,x)), sigmoid=x=>1/(1+Math.exp(-x));
const thresholds=[-Infinity,-1.5,-.5,.5,1.5,Infinity], cache=new Map();
const levels=x=>[0,1,2,3,4].map(i=>Math.max(0,1-Math.abs(x*4-i)));
function centroid(mu){
  // Min implication, max aggregation of disjoint symmetric triangular outputs.
  const w=mu.map(h=>h*(2-h));
  return sum(w.map((x,i)=>x*i))/(4*sum(w));
}
function weight(t,values){
  let w=Math.exp(-.5*(t/1.35)**2);
  for(const j of values)w*=sigmoid((thresholds[j+1]-t)/.68)-sigmoid((thresholds[j]-t)/.68);
  return w;
}
function ordinal(values){
  if(!values.length||values.some(i=>!Number.isInteger(i)||i<0||i>4))throw Error('ordinal');
  const key=values.slice().sort().join('');
  if(cache.has(key))return cache.get(key);
  // Ordered logistic likelihood, normal prior. Quadrature on theta, not on x.
  let mass=0,moment=0,second=0,mu=[0,0,0,0,0],grid=[];
  for(let i=0;i<=800;i++){
    const t=(i-400)/50, x=sigmoid(t);
    const w=weight(t,values)*((i===0||i===800) ? .5 : 1);
    grid.push([x,w]);mass+=w;moment+=x*w;second+=x*x*w;
    levels(x).forEach((m,j)=>mu[j]+=w*m);
  }
  mu=mu.map(x=>x/mass);
  const mean=moment/mass;
  // Interpolation between successive cell centres of cumulative mass.
  function quantile(q){
    let prev=0,last=0,cum=0;
    for(const [x,w] of grid){
      let p=(cum+w*.5)/mass;
      if(p>=q)return last+(x-last)*(q-prev)/(p-prev);
      cum+=w;last=x;prev=p;
    }
    return 1;
  }
  const p={mean,variance:Math.max(0,second/mass-mean**2),lo:quantile(.025),hi:quantile(.975),mu,bf:centroid(mu)};
  if(cache.size>1500)cache.clear();
  cache.set(key,p);
  return p;
}
function mirror(p){return {mean:1-p.mean,variance:p.variance,lo:1-p.hi,hi:1-p.lo,mu:p.mu.slice().reverse(),bf:1-p.bf}}
// Regularized incomplete beta for integer parameters using a mode-centred binomial tail.
function cdf(x,a,b){
  if(x<=0)return 0;if(x>=1)return 1;
  const n=a+b-1,m=Math.floor((n+1)*x);
  let all=1,tail=m>=a?1:0,w=1;
  for(let i=m;i>0;i--){w*=i/(n-i+1)*(1-x)/x;if(w<1e-16)break;all+=w;if(i-1>=a)tail+=w}
  w=1;
  for(let i=m;i<n;i++){w*=(n-i)/(i+1)*x/(1-x);if(w<1e-16)break;all+=w;if(i+1>=a)tail+=w}
  return tail/all;
}
function beta(a,b){
  const mean=a/(a+b),variance=mean*(1-mean)/(a+b+1);
  // Very large imported counts: normal approximation to marginal intervals, point limit for memberships.
  if(a+b>100007){
    const mu=levels(mean),z=1.96*Math.sqrt(variance);
    return {mean,variance,mu,bf:centroid(mu),lo:clamp(mean-z),hi:clamp(mean+z),approx:true};
  }
  const mu=[0,0,0,0,0];
  let prev=0,prevX=0;
  for(let i=0;i<4;i++){
    const x=(i+1)/4, prob=cdf(x,a,b), mx=mean*cdf(x,a+1,b);
    // Exact integration of each linear segment via truncated first moments.
    const delta=prob-prev, right=4*(mx-prevX)-i*delta;
    mu[i]+=delta-right;mu[i+1]+=right;prev=prob;prevX=mx;
  }
  function quantile(q){
    let l=0,h=1;
    for(let i=0;i<34;i++){const m=(l+h)/2;if(cdf(m,a,b)<q)l=m;else h=m}
    return (l+h)/2;
  }
  const clean=mu.map(clamp);
  return {mean,variance,mu:clean,bf:centroid(clean),lo:quantile(.025),hi:quantile(.975)};
}
function size(m,mode){return m.type==='open'?0:mode==='int'?m.poles.length:(m.type==='bi'?1:m.poles.length)*(mode==='deep'?3:1)}
function complete(r,m){
  const a=r.answers[m.n];
  if(!a||a.skip)return false;
  if(m.type==='open')return !!a.vals?.some(x=>x.trim());
  if(a.legacy)return true;
  return a.x?.length===size(m,r.mode)&&a.x.every(Number.isInteger)&&(r.mode!=='int'||sum(a.x)>0);
}
function series(r,m){
  const x=r.answers[m.n].x;
  if(m.type==='bi')return [x.length===1?[4-x[0]]:[4-x[0],x[1],4-x[2]]];
  return m.poles.map((_,j)=>x.filter((_,k)=>k%m.poles.length===j));
}
const memo=new Map();
function score(r,m,prior=[]){
  if(!complete(r,m)||m.type==='open'||r.answers[m.n].legacy)return null;
  const x=r.answers[m.n].x, k=m.poles.length, interview=r.mode==='int';
  const usable=prior.filter(p=>p.done&&p.id!==r.id&&p.personId===r.personId&&norm(p.ctx)===norm(r.ctx)&&p.mode===r.mode&&complete(p,m)&&!p.answers[m.n].legacy).slice(0,4);
  const key=JSON.stringify([m.n,r.mode,x,...usable.map(p=>p.answers[m.n].x)]);
  if(memo.has(key))return memo.get(key);
  let poles,count,disagree=false;
  if(interview){
    const counts=x.map((v,i)=>v+sum(usable.map(p=>p.answers[m.n].x[i])));
    count=sum(counts);
    poles=counts.map(n=>beta(n+1,count+k-n-1));
  }else{
    const rows=series(r,m);
    disagree=rows.some(a=>Math.max(...a)-Math.min(...a)>=3);
    const previous=usable.map(p=>series(p,m));
    const data=rows.map((a,i)=>a.concat(...previous.map(b=>b[i])));
    count=data[0].length;
    poles=data.map(ordinal);
    if(k===2)poles.push(mirror(poles[0]));
  }
  const order=poles.map((p,i)=>i).sort((a,b)=>poles[b].mean-poles[a].mean);
  const [first,next]=order,a=poles[first],b=poles[next],D=Math.max(0,a.mean-b.mean),tie=D<1e-9;
  const I=a.mean,B=clamp(b.mean/I),bf=tie?0:Math.abs(a.bf-b.bf);
  const total=sum(poles.map(p=>p.mean)),H=clamp(-sum(poles.map(p=>(p.mean/total)*Math.log(p.mean/total)))/Math.log(k));
  const variance=interview?(I+b.mean-D**2)/(count+k+1):k===2?4*a.variance:a.variance+b.variance;
  const U=Math.sqrt(Math.max(0,variance)), low=interview&&count<3;
  const out={poles,first,next,tie,low,count,D:tie?0:D,B,I,H,U,bf,disagree,eligible:!low&&!disagree&&!tie&&D>.25+1e-10,used:1+usable.length};
  if(memo.size>1800)memo.clear();memo.set(key,out);return out;
}
function norm(s){return s.trim().normalize('NFC').replace(/\s+/g,' ').toLowerCase()}
function similarity(a,b){
  const x=a.poles.map(p=>p.mean),y=b.poles.map(p=>p.mean);
  return clamp(sum(x.map((v,i)=>Math.min(v,y[i])))/sum(x.map((v,i)=>Math.max(v,y[i]))));
}
function history(r,m,runs){
  const current=score(r,m), groups=new Map();
  if(current&&!current.low&&r.done)for(const p of runs){
    if(p.id===r.id||!p.done||r.personId!==p.personId||r.mode!==p.mode||!p.scope.includes(m.n))continue;
    const s=score(p,m);
    if(!s||s.low)continue;
    const key=norm(p.ctx);if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(similarity(current,s));
  }
  const same=groups.get(norm(r.ctx))||[];groups.delete(norm(r.ctx));
  return {C:same.length?avg(same):null,F:groups.size?1-avg([...groups.values()].map(avg)):null,same:same.length,other:groups.size};
}
function combinations(rows,rules){
  const map=new Map(rows.map(r=>[r.m.n,r.s]));
  return rules.flatMap(([ids,title,tip])=>{
    const contributors=ids.map(n=>map.get(Math.abs(n)));
    if(!contributors.every((s,i)=>s?.eligible&&s.first===(ids[i]>0?0:1)))return [];
    return [{ids,title,tip,strength:Math.min(...contributors.map(s=>s.bf))}];
  }).sort((a,b)=>b.strength-a.strength);
}
return {score,weight,ordinal,centroid,levels,series,complete,size,similarity,history,combinations,beta,norm,sum,avg};
})();
if(typeof module!=='undefined')module.exports=BF;
