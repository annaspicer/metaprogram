/* 2.1 storage schema. Do not write to the 1.x/2.0 key. */
const MPData=(()=>{
'use strict';
const check=ok=>{if(!ok)throw Error('invalid')};
const str=x=>typeof x==='string', id=x=>str(x)&&!!x.trim(), opt=x=>x==null?'':(check(str(x)),x);
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
const key='metaprofil.v21',oldKey='metaprofil.v1';
function read(d,catalog){
  check(obj(d)&&d.app==='metaprofil'&&[1,2].includes(d.v)&&Array.isArray(d.people)&&Array.isArray(d.runs));
  const old=d.v===1,seen=new Set(),ids=new Set();
  const people=d.people.map(p=>{
    check(obj(p)&&id(p.name)&&id(p.id)&&!seen.has(p.id));seen.add(p.id);
    return {id:p.id,name:p.name,role:opt(p.role),note:opt(p.note)};
  });
  const runs=d.runs.map(r=>{
    check(obj(r)&&id(r.id)&&!ids.has(r.id)&&seen.has(r.personId)&&id(r.ctx)&&typeof r.done==='boolean'&&obj(r.answers));
    ids.add(r.id);
    check(Array.isArray(r.scope)&&r.scope.length&&new Set(r.scope).size===r.scope.length&&r.scope.every(n=>Number.isInteger(n)&&n>=1&&n<=60));
    check((old?['self','int']:['quick','deep','int']).includes(r.mode));
    const mode=old&&r.mode==='self'?'quick':r.mode;
    const answers={};
    for(const [key,a] of Object.entries(r.answers)){
      const n=Number(key),m=catalog[n-1];
      check(obj(a)&&r.scope.includes(n)&&key===String(n)&&(a.skip===undefined||typeof a.skip==='boolean'));
      const b=answers[n]={note:opt(a.note),skip:!!a.skip};
      if(a.skip&&(old||n===60&&!a.vals)){
        if(n===60)b.vals=[];
        continue;
      }
      if(n===60){
        check(Array.isArray(a.vals)&&a.vals.length<=5&&a.vals.every(str));b.vals=a.vals.slice();continue;
      }
      if(mode==='quick'&&m.type==='multi'&&(old&&a.p!=null||!old&&a.legacy)){
        const pair=old?[a.p,a.s??null]:a.legacy;
        const valid=i=>Number.isInteger(i)&&i>=0&&i<m.poles.length;
        check(Array.isArray(pair)&&pair.length===2&&valid(pair[0])&&(pair[1]===null||valid(pair[1])&&pair[1]!==pair[0]));
        b.legacy=pair.slice();continue;
      }
      let x=a.x;
      if(old){
        if(mode==='int')x=a.t;
        else if(m.type==='bi'){check(Number.isInteger(a.v));x=[a.v+2]}
        else x=a.ratings;
      }
      if(x==null&&b.skip)continue;
      check(Array.isArray(x)&&x.length===BF.size(m,mode)&&x.every(v=>mode!=='int'&&v===null||Number.isSafeInteger(v)&&v>=0&&(mode==='int'||v<=4)));
      if(mode==='int')check(Number.isSafeInteger(BF.sum(x)));
      b.x=x.slice();
    }
    return {id:r.id,personId:r.personId,ctx:r.ctx,customContext:!!r.customContext,mode,scope:r.scope.slice(),answers,done:r.done,date:opt(r.date),note:opt(r.note),step:Number.isSafeInteger(r.step)&&r.step>0?r.step:0};
  });
  return {app:'metaprofil',v:2,defScope:d.defScope==='all'?'all':'core',people,runs};
}
function pack(run,person,catalog,notes=false,sensitive=false){
  const scope=run.scope.filter(n=>sensitive||!catalog[n-1].sens);
  if(!scope.length)return null;
  const answers={},scores=[];
  for(const n of scope){
    const a=run.answers[n],m=catalog[n-1];
    if(a){
      const base=a.skip?{skip:true}:a;
      answers[n]={...base,note:notes?a.note||'':''};
    }
    const s=BF.score(run,m);
    if(s)scores.push({n,name:m.name,...s,poles:s.poles.map((p,i)=>({name:m.poles[i].name,...p}))});
  }
  return {app:'metaprofil',v:2,model:'BF-2.1',vrsta:'profil',scores,
    prijenos:{app:'metaprofil',v:2,people:[{id:'p',name:person.name,role:'',note:''}],
      runs:[{id:'r',personId:'p',ctx:run.ctx,customContext:!!run.customContext,mode:run.mode,scope,answers,done:run.done,date:run.date,note:notes?run.note||'':''}]}};
}
return {read,pack,key,oldKey};
})();
