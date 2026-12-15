/* Metaprofil 2.1 • local, bilingual, no remote services */
(()=>{
'use strict';
const $=s=>document.querySelector(s), root=$('#app');
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
let sr=false,db={app:'metaprofil',v:2,people:[],runs:[],defScope:'core'},base=null,invalid=false,failed=false,conflict=false,migrated=false;
try{
 sr=localStorage.getItem('metaprofil.language')==='sr-Latn';
 base=localStorage.getItem(MPData.key);
 const data=base??localStorage.getItem(MPData.oldKey);
 if(data!==null){db=MPData.read(JSON.parse(data),MPBank.hr.m);migrated=base===null}
}catch(e){if(e.name==='SecurityError')failed=true;else invalid=true}
let page='home',rid='',pid='',tab='overview',cat='',query='',target='',detail=0,setup=null,exportOpts={notes:false,sensitive:false},lab=[4,4,4],labMode='deep',labFrom='',timer,offline=false;
const t=(a,b)=>sr&&b?b:a;
const bank=()=>sr?MPBank.sr:MPBank.hr, mp=n=>bank().m[n-1];
const person=id=>db.people.find(p=>p.id===id), run=()=>db.runs.find(r=>r.id===rid), name=r=>person(r.personId)?.name||'—';
const pct=x=>x==null?'—':(100*x).toFixed(1).replace('.',','), fmt=x=>x==null?'—':pct(x)+' %';
const modes=()=>({quick:t('Brza samoprocjena','Brza samoprocena'),deep:t('Dubinska samoprocjena','Dubinska samoprocena'),int:'Intervju'});
const contexts=['Posao','Partnerski odnos','Obitelj','Učenje','Kupnja i novac','Sport i zdravlje'];
const translateContext=c=>sr?({'Obitelj':'Porodica','Kupnja i novac':'Kupovina i novac'}[c]||c):c;
const ctx=r=>r.customContext?r.ctx:translateContext(r.ctx);
const navs=()=>({home:t('Početna','Početna'),people:'Osobe',catalog:t('Obrasci','Obrasci'),lab:'Model',settings:t('Postavke','Podešavanja')});
const paths={
 home:'M3 4h7v7H3z M14 4h7v4h-7z M3 15h7v5H3z M14 12h7v8h-7z',
 people:'M15 20v-2a6 6 0 0 0-12 0v2 M9 10a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7 M16 4a3 3 0 0 1 0 6 M18 13q4 1 4 7',
 catalog:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 lab:'M2 19h20 M2 16q5 0 7-8t6 0 7 8 M12 4v15',
 settings:'M3 7h3m5 0h10M3 17h10m5 0h3 M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0 M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
 quick:'M14 2 4 14h7l-1 8 10-12h-7z',deep:'M3 7l9-5 9 5-9 5z M3 12l9 5 9-5 M3 17l9 5 9-5',
 int:'M3 5q0-2 2-2h14q2 0 2 2v10q0 2-2 2H9l-6 4z M7 8h10M7 12h6',
 next:'M5 12h14m-6-6 6 6-6 6',back:'M19 12H5m6-6-6 6 6 6',plus:'M4 12h16M12 4v16',check:'M4 12l5 5L20 6',
 lock:'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3',save:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',chart:'M4 20v-7m8 7V4m8 16V9'
};
const icon=k=>k?`<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`:'';
const brand=()=>`<div class="brand"><svg aria-hidden="true" width="36" height="36" viewBox="0 0 36 36"><rect width="36" height="36" rx="11" fill="#9de4c8"/><path d="M7 24V11l11 12 11-12v13M12 11l6 6 6-6" fill="none" stroke="#10383a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Metaprofil<small>2.1.1</small></div>`;
function art(){
 const lines=Array.from({length:38},(_,i)=>{
 const a=i/37;
 return `<ellipse cx="${234+35*Math.sin(a*4)}" cy="${188+22*Math.cos(a*4)}" rx="${57+i*3.4}" ry="${34+i*2.35}" transform="rotate(${-68+123*a} 240 190)" stroke="${i%9===0?'#ffd3a1':'url(#grad)'}" opacity="${.55+.4*Math.sin(a*3)}"/>`}).join('');
 return `<svg aria-hidden="true" class="art" viewBox="0 0 485 380" fill="none"><defs><linearGradient id="grad" x2="95%" y2="90%"><stop stop-color="#7cefc3"/><stop offset="1" stop-color="#77b5c6"/></linearGradient></defs><g stroke-width="1.25">${lines}</g><circle cx="238" cy="187" r="13" fill="#ffb57d"/><circle cx="238" cy="187" r="22" stroke="#ffb57d" opacity=".55"/><circle cx="350" cy="100" r="5" fill="#aeffdc"/><circle cx="127" cy="278" r="6" fill="#ffb57d"/></svg>`;
}
const A=(cmd,arg='')=>`data-act="${cmd}" data-arg="${esc(arg)}"`;
const btn=(label,cmd,arg='',cls='btn',sym='',disabled=false)=>`<button type="button" class="${cls}" ${A(cmd,arg)} ${disabled?'disabled':''}>${icon(sym)}${esc(label)}</button>`;
const back=(cmd='home',label=t('Natrag','Nazad'),arg='')=>btn(label,cmd,arg,'link','back');
const field=(label,body)=>`<label class="field">${esc(label)}${body}</label>`;
const inp=(id,value='',placeholder='',type='text')=>`<input id="${id}" type="${type}" placeholder="${esc(placeholder)}" value="${esc(value)}" maxlength="160">`;
const area=(id,value='')=>`<textarea id="${id}" rows="3">${esc(value)}</textarea>`;
const check=(id,label,state)=>`<label class="check"><input type="checkbox" id="${id}" ${state?'checked':''}>${esc(label)}</label>`;
const select=(id,options,value)=>`<select id="${id}">${options.map(([k,v])=>`<option value="${esc(k)}" ${String(value)===String(k)?'selected':''}>${esc(v)}</option>`).join('')}</select>`;
const track=(ratio,color='')=>`<div class="track"><i style="width:${100*ratio}%;${color?'background:'+color:''}"></i></div>`;
const tag=(label,c='tag')=>`<span class="${c}">${esc(label)}</span>`;
const box=(content,c='card')=>`<section class="${c} stack">${content}</section>`;
const warn=msg=>`<div class="notice">${msg}</div>`;
const empty=msg=>`<div class="empty">${msg}</div>`;
const symbol=k=>`<span class="symbol ${k}">${icon(k)}</span>`;
const labelRun=r=>name(r)+' · '+ctx(r)+' · '+modes()[r.mode]+' · '+r.date;
function toast(msg){clearTimeout(timer);$('#toast').textContent=msg;timer=setTimeout(()=>$('#toast').textContent='',4300)}
function persist(){
 if(invalid||conflict)return false;
 try{
  if(localStorage.getItem(MPData.key)!==base){conflict=true;return false}
  const value=JSON.stringify(db);localStorage.setItem(MPData.key,value);base=value;failed=false;migrated=false;return true;
 }catch(e){failed=true;return false}
}
function save(){persist();if($('#status'))$('#status').innerHTML=statusBox()}
function statusBox(){
 let msg=invalid?t('Pohranjeni zapis ne mogu pročitati. Pisanje je zaustavljeno. Preuzmi izvornik u postavkama.','Sačuvani zapis ne mogu da pročitam. Upis je zaustavljen. Preuzmi original u podešavanjima.'):conflict?t('Podaci su promijenjeni u drugoj kartici. Preuzmi kopiju pa osvježi stranicu.','Podaci su promenjeni u drugoj kartici. Preuzmi kopiju pa osveži stranicu.'):failed?t('Promjene su samo u memoriji. Preuzmi kopiju prije zatvaranja.','Promene su samo u memoriji. Preuzmi kopiju pre zatvaranja.'):'';
 return (msg?warn(esc(msg)+' '+btn(t('Preuzmi kopiju','Preuzmi kopiju'),'backup','','link')):'')+(offline?warn(t('Rad bez mreže nije spreman. Ponovno učitaj uz mrežnu vezu.','Rad bez mreže nije spreman. Ponovo učitaj uz mrežnu vezu.')):'');
}
function listRow(r){
 const done=r.scope.filter(n=>BF.complete(r,mp(n))).length;
 return `<button class="item" ${A('open',r.id)}>${symbol(r.mode)}<div class="grow stack tight"><div><h3>${esc(name(r))} · ${esc(ctx(r))}</h3><div class="meta">${modes()[r.mode]} · ${esc(r.date)}</div></div>${r.done?'':track(done/r.scope.length)}</div><div class="stack tight">${tag(r.done?done+' / '+r.scope.length:t('Nastavi','Nastavi'),r.done?'chip':'tag')}</div>${icon('next')}</button>`;
}
function modeCards(chosen){
 const help={quick:t('Jedan odgovor po paru ili po pojedinom polu. Za prvi pregled.','Jedan odgovor po paru ili po pojedinačnom polu. Za prvi pregled.'),deep:t('Tri odgovora po paru ili polu. Provjeri koliko su tvoji odgovori usklađeni.','Tri odgovora po paru ili polu. Proveri koliko su tvoji odgovori usklađeni.'),int:t('Postavljaj otvorena pitanja i bilježi jezične markere.','Postavljaj otvorena pitanja i beleži jezičke markere.')};
 return `<div class="three">${Object.entries(modes()).map(([k,label])=>`<button class="tile ${chosen===k?'chosen':''}" ${A(chosen?'mode':'start',k)} ${chosen?'aria-pressed="'+(k===chosen)+'"':''}><div class="spread">${symbol(k)}${chosen===k?icon('check'):icon('next')}</div><h3>${label}</h3><p>${help[k]}</p><div class="end">${k==='int'?'Dirichlet + Fuzzy':k==='deep'?'3× · Bayes + Fuzzy':'1× · Bayes + Fuzzy'}</div></button>`).join('')}</div>`;
}
function home(){
 const drafts=db.runs.filter(r=>!r.done),done=db.runs.filter(r=>r.done),latest=done[0];
 return `${migrated?warn(t('Prethodna mjerenja učitana su u 2.1. Stara kopija ostaje sačuvana.','Prethodna merenja učitana su u 2.1. Stara kopija ostaje sačuvana.')):''}
 <section class="hero">${art()}<div class="copy stack"><div class="eyebrow">Bayesian–Fuzzy · 2.1</div><h2>${t('Kako razmišljaš i odlučuješ?','Kako razmišljaš i odlučuješ?')}</h2><p>${t('Istraži kako se tvoji obrasci mijenjaju na poslu, kod kuće ili u sportu. Odaberi situaciju i odgovaraj imajući je na umu.','Istraži kako se tvoji obrasci menjaju na poslu, kod kuće ili u sportu. Izaberi situaciju i odgovaraj imajući je na umu.')}</p><div class="actions">${btn(t('Novo mjerenje','Novo merenje'),'start','quick','btn warm','plus')}${btn('Isprobaj model','lab','','link')}</div></div></section>
 ${drafts.length?box(`<h2>${t('Nastavi gdje si stao','Nastavi gde si stao')}</h2>${drafts.map(listRow).join('')}`,'') :''}
 <section class="stack"><div class="spread"><h2>${t('Odaberi način mjerenja','Izaberi način merenja')}</h2>${tag('60 obrazaca','chip')}</div>${modeCards()}</section>
 <section class="stack"><div class="spread"><h2>${t('Zadnji rezultati','Poslednji rezultati')}</h2>${btn(t('Sve osobe','Sve osobe'),'people','','link','people')}</div>
 ${latest?done.slice(0,5).map(listRow).join(''):empty(t('Ovdje će se pojaviti tvoji završeni profili. Za pregled bez spremanja odaberi „Isprobaj model”.','Ovde će se pojaviti tvoji završeni profili. Za pregled bez čuvanja izaberi „Isprobaj model”.'))}</section>
 <p class="small">${disclaimer()}</p>`;
}
const disclaimer=()=>t('Ovo je alat za razgovor i samopromatranje. Nije psihometrijski validiran. Ne koristi rezultate za dijagnozu, zapošljavanje ili ocjenjivanje osobe.','Ovo je alat za razgovor i samoposmatranje. Nije psihometrijski validiran. Ne koristi rezultate za dijagnozu, zapošljavanje ili ocenjivanje osobe.');
function allScope(s){
 const ids=s.scope==='core'?MPBank.core:s.scope==='custom'?s.custom:bank().m.map(m=>m.n);
 return ids.filter(n=>!s.exclude||!mp(n).sens);
}
function start(mode,p='',prev=null){
 setup={mode,person:p||db.people[0]?.id||'',newName:db.people.length?'':'Ja',ctx:prev?.customContext?'own':prev?.ctx||'Posao',customCtx:prev?.customContext?prev.ctx:'',scope:prev?'custom':db.defScope,custom:prev?prev.scope.slice():MPBank.core.slice(),exclude:false};
 go('setup');
}
function wizard(){
 const s=setup,scope=allScope(s),count=BF.sum(scope.map(n=>BF.size(mp(n),s.mode)));
 return `${modeCards(s.mode)}
 ${box(`<h2>${t('Osoba i kontekst','Osoba i kontekst')}</h2><div class="formgrid">
 <div class="stack tight">${field('Osoba',select('who',[...db.people.map(p=>[p.id,p.name]),['',t('+ Nova osoba','+ Nova osoba')]],s.person))}${!s.person?field(t('Ime ili nadimak','Ime ili nadimak'),inp('newName',s.newName)):''}</div>
 <div class="stack tight">${field('Kontekst',select('ctx',[...contexts.map(c=>[c,translateContext(c)]),['own',t('Drugi kontekst','Drugi kontekst')]],s.ctx))}${s.ctx==='own'?field('Opis',inp('customCtx',s.customCtx,t('Npr. vođenje tima','Npr. vođenje tima'))):''}</div></div>`)}
 ${box(`<h2>${t('Opseg','Obim')}</h2><div class="actions">${[['core',t('Jezgra · 14','Jezgro · 14')],['all','Puni profil · 60'],['custom',t('Vlastiti izbor','Sopstveni izbor')]].map(([k,v])=>btn(v,'scope',k,'pill '+(s.scope===k?'selected':''))).join('')}</div>
 ${s.scope==='custom'?`<div class="actions">${btn('Sve','pickcat','all','link')}${btn(t('Očisti','Očisti'),'pickcat','none','link')}${cats().map(([k,v])=>btn(v,'pickcat',k,'link')).join('')}</div><div class="formgrid">${bank().m.map(m=>check('m'+m.n,m.n+' · '+m.name,s.custom.includes(m.n))).join('')}</div>`:''}
 ${check('exclude',t('Izostavi osjetljive obrasce 50–56','Izostavi osetljive obrasce 50–56'),s.exclude)}
 <div class="soft">${t('Broj obrazaca','Broj obrazaca')} <b>${scope.length}</b> · ${s.mode==='int'?t('Broj pitanja','Broj pitanja')+' <b>'+scope.length+'</b>':t('Broj ocjena','Broj ocena')+' <b>'+count+'</b>'+(scope.includes(60)?' + '+t('otvoreno pitanje','otvoreno pitanje'):'')}<br>${t('Možeš zastati i nastaviti kasnije u istom pregledniku.','Možeš da zastaneš i nastaviš kasnije u istom pregledaču.')}</div>
 <small>${disclaimer()}</small><div class="spread">${back()}${btn(t('Započni','Započni'),'begin','','btn primary','next',!scope.length)}</div>`)}`;
}
function begin(){
 const s=setup;
 if(!s.person&&!s.newName.trim()||s.ctx==='own'&&!s.customCtx.trim())return toast(t('Unesi ime i kontekst.','Unesi ime i kontekst.'));
 const scope=allScope(s);if(!scope.length)return;
 if(!s.person){s.person=uid();db.people.unshift({id:s.person,name:s.newName.trim(),role:'',note:''})}
 rid=uid();const custom=s.ctx==='own';
 db.runs.unshift({id:rid,personId:s.person,ctx:custom?s.customCtx.trim():s.ctx,customContext:custom,mode:s.mode,scope,date:new Date().toLocaleDateString('hr-HR'),done:false,answers:{},note:'',step:0});
 save();go('question');
}
function cats(){return [...new Map(bank().m.map(m=>[m.cat,m.catName]))]}
function steps(r){
 return r.scope.flatMap(n=>Array.from({length:r.mode==='deep'&&mp(n).type==='multi'?3:1},(_,round)=>({n,round})));
}
function current(){
 const r=run(),all=steps(r);r.step=Math.min(r.step||0,all.length-1);
 const {n,round}=all[r.step],m=mp(n),a=r.answers[n]||{};
 return {r,all,n,round,m,a};
}
function answer(){
 const {r,n,m}=current(),a=r.answers[n]??={};
 if(n===60)a.vals??=[];
 else a.x??=Array(BF.size(m,r.mode)).fill(r.mode==='int'?0:null);
 return a;
}
function stepOK(){
 const {r,m,a,round}=current();
 if(a.skip||a.legacy||m.n===60||r.mode==='int')return true;
 const k=m.poles.length;
 return m.type==='bi'?BF.complete(r,m):!!a.x&&a.x.slice(round*k,(round+1)*k).every(Number.isInteger);
}
function ratings(i,value,paired=false){
 const labels=paired?['A',t('Više A','Više A'),'A = B',t('Više B','Više B'),'B']:['0','1','2','3','4'];
 const descr=paired?[t('Potpuno A','Potpuno A'),'','', '',t('Potpuno B','Potpuno B')]:[t('Uopće ne','Uopšte ne'),t('Uglavnom ne','Uglavnom ne'),t('Djelomično','Delimično'),'Uglavnom da','Potpuno'];
 return `<div class="steps" role="group" aria-label="${paired?'A / B':t('Ocjena','Ocena')}">${labels.map((v,j)=>`<button ${A('rate',i+'-'+j)} aria-pressed="${value===j}" aria-label="${esc(v+' '+descr[j])}">${v}</button>`).join('')}</div><div class="ends"><span>${descr[0]}</span><span>${paired?'':descr[2]}</span><span>${descr[4]}</span></div>`;
}
function updateAnswered(){
 const r=run();
 if($('#answered'))$('#answered').textContent='Odgovoreno · '+r.scope.filter(n=>BF.complete(r,mp(n))).length+' / '+r.scope.length;
 const pick=$('#jump'),expanded=steps(r);
 if(pick?.options)for(const opt of pick.options){
  const n=expanded[+opt.value].n;
  opt.textContent=opt.textContent.replace(/ ✓$/,'')+(BF.complete(r,mp(n))?' ✓':'');
 }
}
function question(){
 const {r,all,m,a,n,round}=current(),k=m.poles.length,xx=a.x||[],last=r.step===all.length-1;
 const answered=r.scope.filter(n=>BF.complete(r,mp(n))).length;
 let body='';
 if(a.legacy)body=warn(t('Sačuvan je stari rang. Možeš ga zadržati ili unijeti nove ocjene.','Sačuvan je stari rang. Možeš ga zadržati ili uneti nove ocene.')+' '+btn(t('Nove ocjene','Nove ocene'),'replace','','link'));
 else if(n===60)body=`<p>${esc(m.q)}</p><small>${t('Upiši do pet odgovora vlastitim riječima. Ovaj se obrazac ne boduje.','Unesi do pet odgovora svojim rečima. Ovaj obrazac se ne boduje.')}</small>${Array.from({length:5},(_,i)=>field(String(i+1),inp('val'+i,a.vals?.[i]))).join('')}`;
 else if(r.mode==='int')body=`<strong>${esc(m.q)}</strong><p>${t('Zabilježi zasebne markere iz razgovora. Bez markera nema procjene.','Zabeleži zasebne markere iz razgovora. Bez markera nema procene.')}</p>${m.poles.map((p,i)=>`<div class="qa"><strong>${esc(p.name)}</strong><p>${esc(p.mk)}</p><div class="stepper">${btn('−','minus',i)}<input type="number" min="0" step="1" id="mark${i}" aria-label="${esc(p.name)}" value="${xx[i]||0}">${btn('+','plus',i)}</div></div>`).join('')}`;
 else if(m.type==='bi'){
 body=`<div class="qa"><strong>${t('Koji te opis bolje predstavlja u ovoj situaciji?','Koji te opis bolje predstavlja u ovoj situaciji?')}</strong><div class="two">${m.poles.map((p,i)=>`<div class="pair"><b>${i?'B':'A'}</b> · ${esc(p.st)}</div>`).join('')}</div>${ratings(0,xx[0],true)}</div>`;
 if(r.mode==='deep')body+=`<p>${t('Ocijeni koliko se svaka sljedeća tvrdnja odnosi na tebe.','Oceni koliko se svaka sledeća tvrdnja odnosi na tebe.')}</p>${m.extra[0].map((s,i)=>`<div class="qa"><strong>${esc(s)}</strong>${ratings(i+1,xx[i+1])}</div>`).join('')}`;
 }else body=`<p>${t('Koliko se svaka tvrdnja odnosi na tebe? Možeš dati istu ocjenu više puta.','Koliko se svaka tvrdnja odnosi na tebe? Možeš dati istu ocenu više puta.')}</p>${m.poles.map((p,i)=>`<div class="qa"><strong>${esc(round?m.extra[i][round-1]:p.st)}</strong>${ratings(round*k+i,xx[round*k+i])}</div>`).join('')}`;
 return `<div class="question stack"><div class="spread"><div><strong>${esc(name(r))} · ${esc(ctx(r))}</strong><p class="small">${modes()[r.mode]}</p></div>${btn('Pauza','home')}</div>
 ${track((r.step+1)/all.length)}<div class="spread small"><span>Korak ${r.step+1} / ${all.length}</span><span id="answered">${t('Odgovoreno','Odgovoreno')} · ${answered} / ${r.scope.length}</span></div>
 ${box(`<div class="spread"><span class="eyebrow">${m.catName} / ${n}</span>${r.mode==='deep'&&m.type==='multi'?tag('Krug '+(round+1)+' / 3'):''}</div><h2>${esc(m.name)}</h2>
 ${m.sens?warn(t('Osjetljiv obrazac. Možeš ga preskočiti.','Osetljiv obrazac. Možeš da ga preskočiš.')):''}
 ${a.skip?warn(t('Preskočen obrazac.','Preskočen obrazac.')+' '+btn(t('Odgovori','Odgovori'),'unskip','','link')):body}
 <details ${a.note?'open':''}><summary>${t('Bilješka','Beleška')}</summary>${field(t('Uz ovaj obrazac','Uz ovaj obrazac'),area('qnote',a.note))}</details>
 <div class="spread"><div class="actions">${btn(t('Natrag','Nazad'),'prev','','btn','back',r.step===0)}${btn(t('Preskoči obrazac','Preskoči obrazac'),'skip','','link')}</div>
 <button class="btn primary" data-act="next" id="next" ${stepOK()?'':'disabled'}>${last?t('Pregledaj odgovore','Pregledaj odgovore'):t('Dalje','Dalje')}${icon('next')}</button></div>`)}
 ${field(t('Prijeđi na korak','Pređi na korak'),select('jump',all.map(({n,round},i)=>[i,(i+1)+'. '+mp(n).name+(r.mode==='deep'&&mp(n).type==='multi'?' · '+(round+1)+'/3':'')+(BF.complete(r,mp(n))?' ✓':'')]),r.step))}
 <div class="spread">${btn(t('Pregled i završetak','Pregled i završetak'),'review','','link')}${btn(t('Obriši nacrt','Obriši nacrt'),'discard','','btn danger')}</div></div>`;
}
function review(){
 const r=run(),valid=r.scope.filter(n=>BF.complete(r,mp(n))).length;
 return `<div class="question stack">${back('question')}${box(`<h2>${esc(name(r))} · ${esc(ctx(r))}</h2><p>${t('Odgovoreni obrasci','Odgovoreni obrasci')} · ${valid} / ${r.scope.length}</p>${track(valid/r.scope.length)}
 ${valid<r.scope.length?warn(t('Nepotpuni i preskočeni obrasci ne ulaze u izračun. Odaberi obrazac za izmjenu prije završetka.','Nepotpuni i preskočeni obrasci ne ulaze u obračun. Izaberi obrazac za izmenu pre završetka.')):''}
 ${field(t('Bilješka uz mjerenje','Beleška uz merenje'),area('rnote',r.note))}
 ${btn(t('Završi i prikaži profil','Završi i prikaži profil'),'finish','','btn primary','check',!valid)}`)}
 ${r.scope.map(n=>`<button class="item" ${A('editstep',n)}><strong class="grow">${n} · ${esc(mp(n).name)}</strong>${BF.complete(r,mp(n))?tag('OK'):tag(r.answers[n]?.skip?'Preskočeno':t('Nepotpuno','Nepotpuno'),'chip amber')}${icon('next')}</button>`).join('')}</div>`;
}
function rows(r){
 return r.scope.map(n=>({m:mp(n),s:BF.score(r,mp(n))})).filter(x=>x.s).sort((a,b)=>b.s.bf-a.s.bf||a.m.n-b.m.n);
}
const leader=(m,s)=>s.tie?'Podjednako':m.poles[s.first].name;
const bands=p=>[t('Vrlo nisko','Vrlo nisko'),'Nisko',t('Srednje','Srednje'),'Visoko','Vrlo visoko'].map((l,i)=>`<div class="band"><span>${l}</span>${track(p.mu[i],['#63818b','#5986aa','#635eaa','#369f92','#00675e'][i])}<b>${p.mu[i].toFixed(2).replace('.',',')}</b></div>`).join('');
function poleView(label,p,raw=''){
 return `<div class="stack inset"><div class="spread"><h3>${esc(label)}</h3><span class="score">${pct(p.mean)} / 100</span></div>${raw?`<small>${esc(raw)}</small>`:''}<div class="track ci"><i style="left:${p.lo*100}%;width:${100*(p.hi-p.lo)}%"></i><b style="left:${p.mean*100}%"></b></div><div class="spread small"><span>${p.approx?'≈ ':''}95 % · ${pct(p.lo)} – ${pct(p.hi)}</span><strong>Fuzzy · ${pct(p.bf)}</strong></div><div class="stack tight">${bands(p)}</div></div>`;
}
function metrics(s,h){
 const terms=[['D','Razlika',s.D],['I','Vrh',s.I],['B','Ravnoteža',s.B],['H','Entropija',s.H],['U','Nesigurnost',s.U]];
 if(h)terms.push(['C',t('Dosljednost','Doslednost'),h.C],['F',t('Promjena','Promena'),h.F]);
 return `<div class="metrics">${terms.map(([k,label,v])=>`<div class="metric"><small>${k} · ${label}</small><b>${pct(v)}</b></div>`).join('')}</div>`;
}
const caution=s=>s.disagree?t('Odgovori se razilaze','Odgovori se razilaze'):s.low?'Malo markera':'';
const expBF=()=>t('BF pokazuje razliku dvaju vodećih fuzzy rezultata na skali 0–100. Veći broj znači izraženiju razliku. U prikazuje nesigurnost razlike Bayesovih sredina.','BF pokazuje razliku dva vodeća fuzzy rezultata na skali 0–100. Veći broj znači izraženiju razliku. U prikazuje nesigurnost razlike Bajesovih sredina.');
function scoreRow({m,s}){
 return `<button class="item" ${A('detail',m.n)}><span class="number">${String(m.n).padStart(2,'0')}</span><div class="grow stack tight"><div class="spread"><h3>${esc(m.name)}</h3><b class="score">BF ${pct(s.bf)}</b></div>${track(s.bf)}<div class="spread small"><span>${esc(leader(m,s))} ${caution(s)?tag(caution(s),'chip amber'):''}</span><span>U · ${pct(s.U)}</span></div></div>${icon('next')}</button>`;
}
function overview(r,rr){
 const rules=BF.combinations(rr,bank().rules),values=r.answers[60];
 return `${box(`<div class="spread"><h2>${t('Najizraženije razlike','Najizraženije razlike')}</h2>${tag('Bayes + Fuzzy')}</div><p>${expBF()}</p>
 ${rr.length?rr.slice(0,5).map(scoreRow).join(''):empty(t('Nema potpunih bodovanih odgovora.','Nema potpunih bodovanih odgovora.'))}
 ${btn(t('Prikaži sve obrasce','Prikaži sve obrasce'),'tab','all','link','next')}`)}
 ${values&&!values.skip&&values.vals?.some(v=>v.trim())?box(`<h2>${esc(mp(60).name)}</h2><div class="actions">${values.vals.filter(v=>v.trim()).map(v=>tag(v)).join('')}</div>`):''}
 ${box(`<h2>Pitanja za razgovor</h2><p>${t('Prijedlozi ovise o kombinaciji obrazaca. Provjeri s osobom odgovaraju li joj.','Predlozi zavise od kombinacije obrazaca. Proveri sa osobom da li joj odgovaraju.')}</p>
 ${rules.length?rules.map(rule=>`<div class="inset stack tight"><div class="spread"><strong>${esc(rule.title)}</strong>${tag(pct(rule.strength)+' / 100')}</div><div>${esc(rule.tip)}</div><small>${rule.ids.map(n=>Math.abs(n)+' · '+mp(Math.abs(n)).poles[n>0?0:1].name).join(' + ')}</small></div>`).join(''):empty(t('Nema dovoljno izraženih kombinacija za prijedlog.','Nema dovoljno izraženih kombinacija za predlog.'))}
 <details><summary>${t('Pojedinačni prijedlozi','Pojedinačni predlozi')}</summary><div class="stack">${rr.filter(o=>o.s.eligible).map(({m,s})=>`<div><b>${esc(m.name)} · ${esc(leader(m,s))}</b><p>${esc(m.poles[s.first].inf)}</p></div>`).join('')||'—'}</div></details>`)}
 ${r.note?box(`<h3>${t('Bilješka','Beleška')}</h3><p>${esc(r.note)}</p>`):''}
 <small>${disclaimer()}</small>`;
}
function allResults(r){
 const order=r.scope.map(n=>mp(n)).filter(m=>!cat||cat===m.cat);
 return `${categoryBar()}<div class="stack tight">${order.map(m=>{
  const s=BF.score(r,m),a=r.answers[m.n];
  if(s)return scoreRow({m,s});
  const label=a?.legacy?t('Stari rang','Stari rang'):a?.skip?'Preskočeno':BF.complete(r,m)?'Tekst':'Bez rezultata';
  return `<button class="item" ${A('detail',m.n)}><strong class="grow">${m.n} · ${esc(m.name)}</strong>${tag(label,'chip')}${icon('next')}</button>`;
 }).join('')||empty(t('Nema obrazaca u ovoj skupini.','Nema obrazaca u ovoj grupi.'))}</div>
 ${box(`<h2>${t('Bilješke','Beleške')}</h2>${r.scope.map(n=>r.answers[n]?.note?`<div><b>${esc(mp(n).name)}</b><p>${esc(r.answers[n].note)}</p></div>`:'').join('')||'—'}`)}`;
}
function compare(r,rr){
 const opts=db.runs.filter(p=>p.done&&p.id!==r.id&&p.mode===r.mode);
 if(!opts.length)return empty(t('Za usporedbu završi još jedno mjerenje istim načinom.','Za poređenje završi još jedno merenje na isti način.'));
 const other=opts.find(p=>p.id===target)||opts.find(p=>p.personId===r.personId)||opts[0];
 const pairs=rr.flatMap(({m,s})=>{
  const b=BF.score(other,m);
  return !b||s.low||b.low?[]:[{m,s,b,sim:BF.similarity(s,b)}];
 }).sort((a,b)=>a.sim-b.sim);
 return box(`${field(t('Usporedi s','Uporedi sa'),select('target',opts.map((p,i)=>[p.id,(i+1)+' · '+labelRun(p)]),other.id))}
 ${pairs.length?`<div class="soft"><span class="num">${fmt(BF.avg(pairs.map(p=>p.sim)))}</span><br>${t('Prosječna fuzzy sličnost','Prosečna fuzzy sličnost')} · ${pairs.length} obrazaca</div>
 <p>${t('Prvi stupac prikazuje otvoreni profil, drugi odabrani profil. Brojevi uz polove su Bayesove procjene. Izostavljeni su stari rangovi i intervjui s manje od tri markera.','Prva kolona prikazuje otvoreni profil, druga izabrani profil. Brojevi uz polove su Bajesove procene. Izostavljeni su stari rangovi i intervjui sa manje od tri markera.')}</p>
 ${pairs.map(({m,s,b,sim})=>`<div class="stack tight inset"><div class="spread"><strong>${esc(m.name)}</strong>${tag(fmt(sim))}</div>${track(sim)}<div class="two">${[s,b].map((x,i)=>`<div><strong>${esc(name(i?other:r))} · ${esc(ctx(i?other:r))}</strong><p class="small">${x.poles.map((p,j)=>esc(m.poles[j].name)+' '+pct(p.mean)).join(' · ')}</p></div>`).join('')}</div></div>`).join('')}`:empty(t('Nema usporedivih odgovora.','Nema uporedivih odgovora.'))}`);
}
function report(r){
 return MPData.pack(r,person(r.personId),bank().m,exportOpts.notes,exportOpts.sensitive);
}
function exportPage(r){
 const data=report(r);
 return box(`<h2>Izvoz profila</h2><p>${t('Izvoz sadrži ime i kontekst. Provjeri slobodan tekst prije dijeljenja. Povijest drugih mjerenja ostaje na uređaju.','Izvoz sadrži ime i kontekst. Proveri slobodan tekst pre deljenja. Istorija drugih merenja ostaje na uređaju.')}</p>
 ${check('showNotes',t('Uključi bilješke','Uključi beleške'),exportOpts.notes)}
 ${check('showSensitive',t('Uključi osjetljive obrasce 50–56','Uključi osetljive obrasce 50–56'),exportOpts.sensitive)}
 ${data?`<div class="soft">${t('Broj obrazaca za izvoz','Broj obrazaca za izvoz')} · ${data.prijenos.runs[0].scope.length}</div><div class="actions">${btn('JSON','json','','btn primary','save')}${btn('CSV','csv','','btn','save')}${btn(t('Ispis / PDF','Štampa / PDF'),'print')}</div>`:warn(t('Svi su obrasci izostavljeni.','Svi obrasci su izostavljeni.'))}`);
}
function result(){
 const r=run(),rr=rows(r);
 const tabs={overview:'Pregled',all:'Svi obrasci',compare:t('Usporedba','Poređenje'),export:'Izvoz'};
 return `<div class="spread">${back('home',t('Početna','Početna'))}<div class="actions">${btn(t('Ponovi','Ponovi'),'again','','btn','plus')}${btn(t('Obriši','Obriši'),'remove',rid,'btn danger')}</div></div>
 ${box(`<div class="spread"><div class="stack tight"><div class="eyebrow">${modes()[r.mode]}</div><h2>${esc(name(r))} · ${esc(ctx(r))}</h2><div class="meta">${esc(r.date)} · ${t('Bodovani obrasci','Bodovani obrasci')} · ${rr.length}</div></div>${symbol(r.mode)}</div>`)}
 <div class="tabs">${Object.entries(tabs).map(([k,v])=>`<button class="${tab===k?'on':''}" ${A('tab',k)}>${v}</button>`).join('')}</div>
 ${tab==='all'?allResults(r):tab==='compare'?compare(r,rr):tab==='export'?exportPage(r):overview(r,rr)}`;
}
function detailPage(){
 const m=mp(detail),r=run(),s=BF.score(r,m),a=r.answers[m.n];
 let body='';
 if(s){
  const h=BF.history(r,m,db.runs);
  const prev=db.runs.slice(db.runs.indexOf(r)+1);
  const pooled=BF.score(r,m,prev);
  body=`${box(`<div class="spread"><h2>${esc(leader(m,s))}</h2><span class="num score">BF ${pct(s.bf)}</span></div>${track(s.bf)}<p>${expBF()}</p>${caution(s)?warn(caution(s)+t('. Rezultat služi samo za opis.','. Rezultat služi samo za opis.')):''}
  ${metrics(s,h)}<small>${t('Druga mjerenja u istom kontekstu','Druga merenja u istom kontekstu')} · ${h.same} &nbsp; / &nbsp; ${t('Drugi konteksti','Drugi konteksti')} · ${h.other}</small>
  ${btn(t('Kako čitati pokazatelje','Kako čitati pokazatelje'),'learn','','link','lab')}`)}
  ${box(`<h2>${t('Procjene i pripadnosti','Procene i pripadnosti')}</h2><p>${t('Crta označava Bayesovu sredinu, a obojeni pojas središnji 95 % interval vjerodostojnosti. Pet stupaca prikazuje očekivane fuzzy pripadnosti od 0 do 1.','Linija označava Bajesovu sredinu, a obojeni pojas centralni 95 % interval verodostojnosti. Pet traka prikazuje očekivane fuzzy pripadnosti od 0 do 1.')}</p>
  ${m.type==='bi'&&r.mode!=='int'?`<small>${t('Odabir','Izbor')} · ${['A','Više A','A = B','Više B','B'][a.x[0]]}${r.mode==='deep'?' · A '+a.x[1]+'/4 · B '+a.x[2]+'/4':''}</small>`:''}
  <div class="two">${s.poles.map((p,i)=>poleView(m.poles[i].name,p,r.mode==='int'?'Markeri · '+a.x[i]+' / '+s.count:m.type==='multi'?t('Ocjene','Ocene')+' · '+BF.series(r,m)[i].join(' / '):'')).join('')}</div>
  ${s.poles.some(p=>p.approx)?warn(t('Za vrlo velik unos koristi se približan izračun.','Za veoma veliki unos koristi se približan proračun.')):''}`)}
  ${pooled.used>1?box(`<h2>${t('Zajednička procjena','Zajednička procena')}</h2><p>${t('Ovaj dodatni izračun povezuje trenutačne odgovore s najviše četiri prethodna unosa za istu osobu, kontekst i način. Pretpostavlja stabilnu sklonost i neovisne odgovore. Ponavljanje može podcijeniti nesigurnost.','Ovaj dodatni proračun povezuje trenutne odgovore sa najviše četiri prethodna unosa za istu osobu, kontekst i način. Pretpostavlja stabilnu sklonost i nezavisne odgovore. Ponavljanje može da potceni nesigurnost.')}</p><div class="soft">${pooled.used} × · ${esc(leader(m,pooled))} · BF ${pct(pooled.bf)} · U ${pct(pooled.U)}</div><div class="two">${pooled.poles.map((p,i)=>poleView(m.poles[i].name,p)).join('')}</div>`):''}`;
 }else body=box(a?.legacy?t('Stari rang','Stari rang')+' · '+a.legacy.filter(v=>v!==null).map(i=>esc(m.poles[i].name)).join(' → '):a?.skip?'Preskočeno':a?.vals?.map(esc).join(' · ')||'Bez rezultata');
 return `${back('result',t('Natrag na profil','Nazad na profil'))}<div class="stack tight"><span class="eyebrow">${detail} / ${m.catName} · ${esc(ctx(r))}</span><h2>${esc(m.name)}</h2><p>${esc(m.opis)}</p></div>
 ${m.sens?warn(t('Osjetljiv obrazac. Ne dijeli bez pristanka osobe.','Osetljiv obrazac. Ne deli bez pristanka osobe.')):''}
 ${body}${a?.note?box(`<p>${esc(a.note)}</p>`):''}${info(m,true)}`;
}
function categoryBar(){return `<div class="actions">${[['','Sve'],...cats()].map(([k,v])=>btn(v,'cat',k,'pill '+(cat===k?'selected':''))).join('')}</div>`}
function info(m,full=false){
 return `<details class="card"><summary>${full?t('Pitanja i tvrdnje','Pitanja i tvrdnje'):m.n+' · '+esc(m.name)}</summary><div class="stack"><p>${esc(m.opis)}</p><strong>${esc(m.q)}</strong>
 ${m.poles.map((p,i)=>`<div class="stack tight inset"><h3>${esc(p.name)}</h3><div>${esc(p.st)}</div>${(m.type==='bi'?[m.extra[0][i]]:m.extra[i]).map(x=>`<div>${esc(x)}</div>`).join('')}<small>Markeri · ${esc(p.mk)}</small><small>${t('Razgovor','Razgovor')} · ${esc(p.inf)}</small></div>`).join('')}</div></details>`;
}
function found(){
 const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
 return bank().m.filter(m=>(!cat||cat===m.cat)&&[m.n,m.en,...[MPBank.hr,MPBank.sr].flatMap(b=>{const x=b.m[m.n-1];return [x.name,...x.poles.map(p=>p.name)]})].some(x=>fold(String(x)).includes(fold(query.trim())))).map(m=>info(m)).join('')||empty(t('Nema rezultata.','Nema rezultata.'));
}
function catalog(){
 return `${field(t('Pretraži 60 obrazaca','Pretraži 60 obrazaca'),inp('query',query,t('Naziv, pol ili broj','Naziv, pol ili broj'),'search'))}${categoryBar()}<div id="found" class="stack tight">${found()}</div>`;
}
function people(){
 return `<div class="spread"><h2>${t('Profili osoba','Profili osoba')}</h2>${btn('Nova osoba','edit','','btn primary','plus')}</div>
 ${db.people.map(p=>`<button ${A('person',p.id)} class="item">${symbol('people')}<div class="grow"><h3>${esc(p.name)}</h3><div class="meta">${esc(p.role)} · ${t('Mjerenja','Merenja')} ${db.runs.filter(r=>r.personId===p.id).length}</div></div>${icon('next')}</button>`).join('')||empty(t('Dodaj osobu ili započni mjerenje.','Dodaj osobu ili započni merenje.'))}`;
}
let editor;
function edit(){
 return box(`${field(t('Ime ili nadimak','Ime ili nadimak'),inp('pName',editor.name))}${field('Uloga',inp('pRole',editor.role))}${field(t('Bilješka','Beleška'),area('pNote',editor.note))}
 <div class="spread">${back('people')}${btn(t('Spremi','Sačuvaj'),'storePerson','','btn primary')}</div>`);
}
function personPage(){
 const p=person(pid);
 return `${back('people','Osobe')}${box(`<h2>${esc(p.name)}</h2><p>${esc(p.role)}</p><p>${esc(p.note)}</p><div class="actions">${btn(t('Novo mjerenje','Novo merenje'),'startPerson','','btn primary','plus')}${btn(t('Uredi','Izmeni'),'edit',pid)}${btn(t('Obriši osobu','Obriši osobu'),'delPerson',pid,'btn danger')}</div>`)}
 ${db.runs.filter(r=>r.personId===pid).map(listRow).join('')||empty(t('Još nema mjerenja.','Još nema merenja.'))}`;
}
// Relative posterior density on the 0–1 scale for the first pole in the simulator.
function plot(m,s,x){
 const p=s.poles[0],isInt=labMode==='int';
 const observations=isInt?[]:BF.series({mode:labMode,answers:{35:{x}}},m)[0];
 const density=Array.from({length:301},(_,i)=>{
  const v=i/300;
  if(isInt)return Math.pow(v,x[0])*Math.pow(1-v,x[1]);
  if(!i||i===300)return 0;
  const theta=Math.log(v/(1-v));
  return BF.weight(theta,observations)/(v*(1-v));
 });
 const peak=Math.max(...density),px=v=>30+540*v;
 const path=density.map((y,i)=>(i?'L':'M')+px(i/300).toFixed(2)+' '+(158-136*y/peak).toFixed(2)).join(' ');
 const label=t('Raspodjela za pol „Prema”','Raspodela za pol „Prema”');
 return `<div class="stack tight inset"><div class="spread"><strong>${label}</strong>${tag('95 % · '+pct(p.lo)+' – '+pct(p.hi))}</div>
 <svg role="img" aria-label="${label} · ${pct(p.mean)}" viewBox="0 0 600 195" style="width:100%;max-height:300px">
 <rect x="${px(p.lo)}" y="12" width="${540*(p.hi-p.lo)}" height="146" fill="#cfeae0"/>
 ${[0,.25,.5,.75,1].map((v,i)=>`<path d="M${px(v)} 12V158" stroke="#afc7c1" stroke-dasharray="3 5"/><text x="${px(v)}" y="186" font-size="18" text-anchor="middle" fill="#36575a">${v*100}</text>`).join('')}
 <path d="${path} L570 158H30Z" fill="#208574" fill-opacity=".19"/>
 <path d="${path}" fill="none" stroke="#00675e" stroke-width="3"/>
 <path d="M${px(p.mean)} 9V158" stroke="#b65a25" stroke-width="2.8"/>
 <circle cx="${px(p.mean)}" cy="10" r="5" fill="#b65a25"/>
 <path d="M30 158H570" stroke="#36575a"/></svg>
 <small>${t('Zelena krivulja prikazuje relativnu gustoću. Obojeni pojas obuhvaća 95 % raspodjele, a narančasta crta označava sredinu.','Zelena kriva prikazuje relativnu gustinu. Obojeni pojas obuhvata 95 % raspodele, a narandžasta linija označava srednju vrednost.')}</small></div>`;
}
function simulation(){
 const m=mp(35),x=labMode==='int'?markers.slice():labMode==='quick'?[4-lab[0]]:[4-lab[0],lab[1],4-lab[2]];
 const s=BF.score({mode:labMode,answers:{35:{x}}},m);
 if(!s)return warn(t('Dodaj barem jedan marker.','Dodaj bar jedan marker.'));
 return `<div class="spread"><h2>${leader(m,s)}</h2><span class="num score">BF ${pct(s.bf)}</span></div>${caution(s)?warn(caution(s)):''}${metrics(s)}${plot(m,s,x)}<div class="two">${s.poles.map((p,i)=>poleView(m.poles[i].name,p)).join('')}</div>`;
}
let markers=[3,1];
function modelLab(){
 const isInt=labMode==='int',values=isInt?markers:labMode==='quick'?lab.slice(0,1):lab;
 const labels=isInt?['Prema','Od']:[t('Odabir u korist pola „Prema”','Izbor u korist pola „Prema”'),t('Slaganje s tvrdnjom „Prema”','Slaganje sa tvrdnjom „Prema”'),t('Obrnuta ocjena tvrdnje „Od”','Obrnuta ocena tvrdnje „Od”')];
 return `${labFrom?back('detail',t('Natrag na rezultat','Nazad na rezultat'),detail):''}
 ${box(`<div class="eyebrow">35 / ${mp(35).name}</div><h2>Isprobaj model</h2>
 <p>${t('Primjer se ne sprema. Usporedi jednu ocjenu s trima jednakim ocjenama pa promijeni samo jednu. Prati kako se mijenjaju intervali.','Primer se ne čuva. Uporedi jednu ocenu sa tri jednake ocene pa promeni samo jednu. Prati kako se menjaju intervali.')}</p>
 <div class="actions">${Object.entries(modes()).map(([k,v])=>btn(v,'labMode',k,'pill '+(labMode===k?'selected':''))).join('')}</div>
 ${isInt?`<div class="actions">${btn('3 : 1','example','3')+btn('30 : 10','example','30')}</div>`:`<small>${t('Sve su ocjene već usmjerene prema prvom polu. Nula znači „Od”, a 4 znači „Prema”.','Sve ocene su već usmerene prema prvom polu. Nula znači „Od”, a 4 znači „Prema”.')}</small>`}
 ${values.map((v,i)=>`<label class="stack tight"><span class="spread">${labels[i]}<b id="out${i}">${v}</b></span><input id="lab${i}" type="range" min="0" max="${isInt?50:4}" value="${v}" step="1"></label>`).join('')}
 <div id="sim" class="stack" aria-live="polite">${simulation()}</div>`)}
 ${box(`<h2>${t('Kako čitati rezultate','Kako čitati rezultate')}</h2><p>${expBF()}</p>
 <p>${t('Obojeni pojas obuhvaća središnjih 95 % posteriorne raspodjele za jedan pol. Širi pojas znači veću nesigurnost. Pet traka pokazuje koliko se raspodjela preklapa sa svakom fuzzy razinom.','Obojeni pojas obuhvata centralnih 95 % posteriorne raspodele za jedan pol. Širi pojas znači veću nesigurnost. Pet traka prikazuje koliko se raspodela preklapa sa svakim fuzzy nivoom.')}</p>
 <p>${t('D je razlika dviju vodećih Bayesovih sredina, I je najveća sredina, B omjer druge i prve, H normirana entropija, U standardna devijacija razlike. C je prosječna sličnost ponavljanja, a F prosječna razlika prema drugim kontekstima. Crtica označuje nedostupne podatke.','D je razlika dve vodeće Bajesove sredine, I je najveća sredina, B odnos druge i prve, H normalizovana entropija, U standardna devijacija razlike. C je prosečna sličnost ponavljanja, a F prosečna razlika u odnosu na druge kontekste. Crtica označava nedostupne podatke.')}</p>
 <p>${t('C i F koriste završena mjerenja iste osobe i istog načina. Sličnost računamo kao zbroj manjih sredina po polu podijeljen zbrojem većih. Svaki drugi kontekst ima jednaku težinu.','C i F koriste merenja iste osobe i istog načina. Sličnost računamo kao zbir manjih sredina po polu podeljen zbirom većih. Svaki drugi kontekst ima jednaku težinu.')}</p>
 <h3>${t('Brza i dubinska samoprocjena','Brza i dubinska samoprocena')}</h3>
 <p>${t('Ordinalni logistički model koristi početnu normalnu raspodjelu sa sredinom 0 i standardnom devijacijom 1,35. Pragovi su −1,5, −0,5, 0,5 i 1,5, a skala je 0,68. Kod para je drugi pol suprotan prvom. Kod više polova svaki se procjenjuje zasebno.','Ordinalni logistički model koristi početnu normalnu raspodelu sa sredinom 0 i standardnom devijacijom 1,35. Pragovi su −1,5, −0,5, 0,5 i 1,5, a skala je 0,68. Kod para je drugi pol suprotan prvom. Kod više polova svaki se procenjuje zasebno.')}</p>
 <h3>Intervju</h3><p>${t('Dirichletov model dodaje jedan virtualni marker po polu. Više ponavljanja iste izjave može dati neopravdano uske intervale.','Dirihleov model dodaje jedan virtuelni marker po polu. Više ponavljanja iste izjave može dati neopravdano uske intervale.')}</p>
 <h3>Bayes + Fuzzy</h3><p>${t('Integriramo pet trokutastih funkcija pripadnosti po posteriornoj raspodjeli svakog pola. Mamdanijeva pravila koriste minimum, maksimum i težište. Prijedlozi traže D iznad 25, u intervjuu barem tri markera i u dubinskoj procjeni raspon usklađenih ocjena manji od tri.','Integrišemo pet trougaonih funkcija pripadnosti po posteriornoj raspodeli svakog pola. Mamdanijeva pravila koriste minimum, maksimum i težište. Predlozi zahtevaju D iznad 25, u intervjuu bar tri markera i u dubinskoj proceni raspon usklađenih ocena manji od tri.')}</p>
 ${warn(disclaimer()+' '+t('Parametri i pragovi su radne pretpostavke.','Parametri i pragovi su radne pretpostavke.'))}`)}`;
}
function settings(){
 return `${box(`<div class="spread"><h2>Metaprofil 2.1.1</h2>${tag('Bayesian–Fuzzy')}</div>
 ${field(t('Jezik sučelja','Jezik interfejsa'),select('language',[['hr','Hrvatski'],['sr','Srpski · latinica']],sr?'sr':'hr'))}
 ${field(t('Zadani opseg','Podrazumevani obim'),select('defaultScope',[['core',t('Jezgra · 14','Jezgro · 14')],['all','Puni profil · 60']],db.defScope))}
 <p>${t('Za instalaciju otvori objavljenu HTTPS stranicu i u izborniku preglednika odaberi instalaciju ili dodavanje na početni zaslon.','Za instalaciju otvori objavljenu HTTPS stranicu i u meniju pregledača izaberi instalaciju ili dodavanje na početni ekran.')}</p>`)}
 ${box(`<h2>${t('Podaci i sigurnosne kopije','Podaci i rezervne kopije')}</h2><div class="actions">${tag('Osobe · '+db.people.length)}${tag(t('Mjerenja','Merenja')+' · '+db.runs.length)}</div>
 <p>${t('Nema prijave ni sinkronizacije. Podaci su dostupni svakome tko koristi ovaj profil preglednika na istoj domeni. Za odvojene podatke koristi zasebne profile preglednika.','Nema prijave ni sinhronizacije. Podaci su dostupni svakome ko koristi ovaj profil pregledača na istom domenu. Za odvojene podatke koristi zasebne profile pregledača.')}</p>
 ${warn(t('Kopija uključuje imena, odgovore i sve bilješke. Čuvaj je na sigurnom. Ne prenosi je u javni repozitorij.','Kopija uključuje imena, odgovore i sve beleške. Čuvaj je na sigurnom. Ne šalji je u javni repozitorijum.'))}
 <div class="actions">${btn(t('Preuzmi sigurnosnu kopiju','Preuzmi rezervnu kopiju'),'backup','','btn primary','save')}
 ${invalid?btn(t('Preuzmi izvornik','Preuzmi original'),'original'):''}</div>
 <hr><h3>${t('Uvezi kopiju ili profil','Uvezi kopiju ili profil')}</h3><p>${t('Podržane verzije 1.2, 2.0 i 2.1. Potpuna kopija zamjenjuje sve zapise nakon potvrde. Pojedinačni profil dodaje osobu i mjerenje.','Podržane verzije 1.2, 2.0 i 2.1. Potpuna kopija zamenjuje sve zapise posle potvrde. Pojedinačni profil dodaje osobu i merenje.')}</p>
 ${field('JSON','<input id="upload" type="file" accept=".json,application/json">')}
 <details><summary>${t('Zalijepi JSON','Nalepi JSON')}</summary>${area('paste')}${btn(t('Provjeri i uvezi','Proveri i uvezi'),'paste')}</details>
 <div class="actions">${!db.runs.length&&!db.people.length?btn(t('Učitaj ogledni profil','Učitaj primer profila'),'demo'):''}${db.people.length?btn(t('Obriši sve iz 2.1','Obriši sve iz 2.1'),'wipe','','btn danger'):''}</div>`)}
 <small>${disclaimer()}</small>`;
}
function download(file,str,type='application/json'){
 const url=URL.createObjectURL(new Blob([str],{type})),a=document.createElement('a');
 a.href=url;a.download=file;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),20000);
}
function backup(){download('Metaprofil-2.1-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify(db,null,2))}
function loadData(raw){
 try{
  const obj=JSON.parse(raw),profile=obj?.vrsta==='profil';
  const imported=MPData.read(profile?obj.prijenos:obj,bank().m);
  if(profile&&(imported.people.length!==1||imported.runs.length!==1))throw Error();
  if(conflict||invalid&&profile)return toast(t('Prvo riješi upozorenje o pohrani.','Prvo reši upozorenje o čuvanju.'));
  if(invalid&&!confirm(t('Oštećeni zapis bit će zamijenjen. Jesi li preuzeo izvornik?','Oštećeni zapis će biti zamenjen. Da li si preuzeo original?')))return;
  if(!confirm(profile?t('Dodati profil kao zasebnu osobu?','Dodati profil kao zasebnu osobu?'):t('Zamijeniti sve podatke?','Zameniti sve podatke?')+' '+imported.people.length+' osoba · '+imported.runs.length+' '+t('mjerenja','merenja')))return;
  if(profile){
   const p=imported.people[0],r=imported.runs[0];p.id=uid();r.personId=p.id;r.id=uid();db.people.unshift(p);db.runs.unshift(r);
   }else{db=imported;invalid=false}
  save();go('home');
 }catch(e){toast(t('Neispravan JSON ili format podataka.','Neispravan JSON ili format podataka.'))}
}
function exportFile(type){
 const r=run(),d=report(r);if(!d)return;
 const rr=d.prijenos.runs[0];d.jezik=sr?'sr-Latn':'hr';
 if(type==='json')return download('Metaprofil-profil-2.1.json',JSON.stringify(d,null,2));
 const rows=rr.scope.map(n=>{
  const m=mp(n),s=d.scores.find(x=>x.n===n),a=rr.answers[n];
  return {m,s,n,answer:a?.skip?'Preskočeno':a?.legacy?a.legacy.filter(v=>v!=null).map(i=>m.poles[i].name).join(' → '):a?.vals?.join(' · ')||a?.x?.map(x=>x??'—').join(' / ')||'—',note:a?.note||''};
 });
 if(type==='csv'){
  const quote=v=>{let str=String(v??'');if(/^\s*[=+@-]/.test(str))str="'"+str;return '"'+str.replace(/"/g,'""')+'"'};
  const data=[['Osoba','Kontekst','Datum',t('Način','Način'),'Br.','Obrazac','Odgovori','Pol','Bayes','2,5 %','97,5 %','Fuzzy','BF','D','I','B','H','U',t('Bilješka','Beleška'),t('Bilješka uz mjerenje','Beleška uz merenje')]];
  for(const {m,s,n,answer,note} of rows)for(const p of s?.poles||[null])data.push([name(r),ctx(r),r.date,modes()[r.mode],n,m.name,answer,p?.name,...[p?.mean,p?.lo,p?.hi,p?.bf,s?.bf,s?.D,s?.I,s?.B,s?.H,s?.U].map(pct),note,rr.note]);
  return download('Metaprofil-2.1.csv','\ufeff'+data.map(row=>row.map(quote).join(';')).join('\r\n'),'text/csv;charset=utf-8');
 }
 $('#print').innerHTML=`<h1>Metaprofil 2.1.1</h1><h2>${esc(labelRun(r))}</h2><p>${disclaimer()} ${expBF()}</p><p>${esc(rr.note)}</p>${rows.map(({m,s,n,answer,note})=>`<section><h2>${n} · ${esc(m.name)}</h2><p>${esc(answer)}</p>${s?`<p>BF ${pct(s.bf)} · U ${pct(s.U)} · ${esc(leader(m,s))} ${caution(s)}</p>${s.poles.map(p=>`<p>${esc(p.name)} · Bayes ${pct(p.mean)} [${pct(p.lo)}, ${pct(p.hi)}] · Fuzzy ${pct(p.bf)}</p>`).join('')}`:''}<p>${esc(note)}</p></section>`).join('')}`;
 window.print();
}
function demo(){
 const p={id:uid(),name:t('Ogledni profil','Primer profila'),role:'Demo',note:''};db.people.push(p);
 const r={id:uid(),personId:p.id,ctx:'Posao',mode:'deep',date:new Date().toLocaleDateString('hr-HR'),done:true,note:'',scope:[35,23,36,3,4,19],answers:{}};
 for(const n of r.scope)r.answers[n]={x:n===19?[4,2,1,3,4,2,2,3,3,2,1,3]:n===4?[4,0,4]:n===3?[2,3,2]:[0,4,0]};
 db.runs.push(r);save();openRun(r.id);
}
function render(){
 document.documentElement.lang=sr?'sr-Latn':'hr';
 const nav=navs(),heading={...nav,home:t('Pregled','Pregled'),setup:t('Novo mjerenje','Novo merenje'),edit:'Osoba',person:'Osoba',review:'Pregled odgovora',question:t('Mjerenje','Merenje'),detail:'Bayes + Fuzzy',result:'Profil'};
 const pages={home,people,edit,person:personPage,setup:wizard,question,review,result,detail:detailPage,settings,lab:modelLab,catalog};
 const section=nav[page]?page:['edit','person'].includes(page)?'people':'home';
 root.innerHTML=`<aside>${brand()}<nav>${Object.entries(nav).map(([k,v])=>`<button ${A(k)} class="${section===k?'active':''}" ${section===k?'aria-current="page"':''}>${icon(k)}${v}</button>`).join('')}</nav>
 <div class="sidefoot"><div class="row">${icon('lock')}${t('Lokalna pohrana','Lokalno čuvanje')}</div><p>${t('Odgovori ostaju u ovom pregledniku.','Odgovori ostaju u ovom pregledaču.')}</p></div></aside>
 <main><div class="wrap"><header><div>${brand()}<h1 tabindex="-1">${heading[page]}</h1></div><div class="lang" role="group" aria-label="Jezik"><button ${A('lang','hr')} aria-label="Hrvatski" aria-pressed="${!sr}">HR</button><button ${A('lang','sr')} aria-label="Srpski" aria-pressed="${sr}">SR</button></div></header>
 <div id="status">${statusBox()}</div><div class="stack room">${pages[page]()}</div></div></main>`;
}
function go(next){page=next;render();window.scrollTo(0,0);$('h1').focus({preventScroll:true})}
function openRun(id){
 rid=id;tab='overview';cat='';target='';exportOpts={notes:false,sensitive:false};go(run().done?'result':'question');
}
function language(k){
 sr=k==='sr';try{localStorage.setItem('metaprofil.language',sr?'sr-Latn':'hr')}catch(e){}
 render();
}
function advance(skip=false){
 const {r,all,n}=current();
 if(skip)answer().skip=true;
 if(!skip&&!stepOK())return;
 let i=r.step+1;
 if(skip)while(i<all.length&&all[i].n===n)i++;
 if(i>=all.length){save();return go('review')}
 r.step=i;save();go('question');
}
function doAction(cmd,arg,el){
 if(['home','people','settings','question','review','result'].includes(cmd))return go(cmd);
 if(cmd==='catalog'){cat='';query='';return go('catalog')}
 if(cmd==='lab'||cmd==='learn'){labFrom=cmd==='learn'?'detail':'';return go('lab')}
 if(cmd==='labMode'){labMode=arg;return render()}
 if(cmd==='example'){markers=[+arg,+arg/3];return render()}
 if(cmd==='lang')return language(arg);
 if(cmd==='start')return start(arg);
 if(cmd==='discard'){
  if(confirm(t('Obrisati nedovršeno mjerenje?','Obrisati nedovršeno merenje?'))){
   db.runs=db.runs.filter(p=>p.id!==rid);save();go('home');
  }
  return;
 }
 if(cmd==='startPerson')return start('quick',pid);
 if(cmd==='again')return start(run().mode,run().personId,run());
 if(cmd==='mode'||cmd==='scope'){setup[cmd]=arg;return render()}
 if(cmd==='pickcat'){
  const group=bank().m.filter(m=>m.cat===arg).map(m=>m.n),selected=group.every(n=>setup.custom.includes(n));
  setup.custom=arg==='all'?bank().m.map(m=>m.n):arg==='none'?[]:selected?setup.custom.filter(n=>!group.includes(n)):[...new Set([...setup.custom,...group])].sort((a,b)=>a-b);
  return render();
 }
 if(cmd==='begin')return begin();
 if(cmd==='open')return openRun(arg);
 if(cmd==='rate'){
  const [i,v]=arg.split('-').map(Number),a=answer();a.x[i]=v;
  for(const b of el.parentNode.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b===el));
  $('#next').disabled=!stepOK();
  updateAnswered();
  save();return;
 }
 if(cmd==='plus'||cmd==='minus'){
  const a=answer(),v=Math.max(0,a.x[+arg]+(cmd==='plus'?1:-1));
  if(Number.isSafeInteger(v)&&Number.isSafeInteger(BF.sum(a.x)-a.x[+arg]+v))a.x[+arg]=v;
  save();return render();
 }
 if(cmd==='prev'){run().step=Math.max(0,run().step-1);save();return go('question')}
 if(cmd==='next'||cmd==='skip'){
  if(cmd==='skip'){
   const {a,r}=current();
   const filled=a.legacy||a.vals?.some(v=>v.trim())||a.x?.some(v=>r.mode==='int'?v>0:v!=null);
   if(filled&&!a.skip&&!confirm(t('Izostaviti odgovore cijelog obrasca iz rezultata?','Izostaviti odgovore celog obrasca iz rezultata?')))return;
  }
  return advance(cmd==='skip');
 }
 if(cmd==='unskip'||cmd==='replace'){
  const a=answer();a.skip=false;delete a.legacy;save();return render();
 }
 if(cmd==='editstep'){run().step=steps(run()).findIndex(s=>s.n===+arg);save();return go('question')}
 if(cmd==='finish'){
  const r=run();if(!r.scope.some(n=>BF.complete(r,mp(n))))return;
  r.done=true;db.runs=[r,...db.runs.filter(p=>p!==r)];save();return openRun(r.id);
 }
 if(cmd==='tab'){tab=arg;cat='';render();$('.tabs')?.scrollIntoView?.({block:'nearest'});return}
 if(cmd==='cat'){cat=arg;return render()}
 if(cmd==='detail'){detail=+arg;return go('detail')}
 if(cmd==='person'){pid=arg;return go('person')}
 if(cmd==='edit'){editor=arg?{...person(arg)}:{id:'',name:'',role:'',note:''};return go('edit')}
 if(cmd==='storePerson'){
  if(!editor.name.trim())return toast(t('Unesi ime.','Unesi ime.'));
  editor.name=editor.name.trim();
  if(editor.id)Object.assign(person(editor.id),editor);
  else{editor.id=uid();db.people.unshift({...editor})}
  pid=editor.id;save();return go('person');
 }
 if(cmd==='remove'||cmd==='delPerson'||cmd==='wipe'){
  const msg=cmd==='wipe'?t('Obrisati sve osobe i mjerenja verzije 2.1?','Obrisati sve osobe i merenja verzije 2.1?'):cmd==='remove'?t('Obrisati ovo mjerenje?','Obrisati ovo merenje?'):t('Obrisati osobu i sva njezina mjerenja?','Obrisati osobu i sva njena merenja?');
  if(!confirm(msg))return;
  if(cmd==='remove')db.runs=db.runs.filter(p=>p.id!==arg);
  else if(cmd==='delPerson'){db.people=db.people.filter(p=>p.id!==arg);db.runs=db.runs.filter(p=>p.personId!==arg)}
  else{db.people=[];db.runs=[]}
  save();return go('home');
 }
 if(cmd==='backup')return backup();
 if(cmd==='demo')return demo();
 if(cmd==='original')return download('metaprofil-original.json',base??localStorage.getItem(MPData.oldKey));
 if(cmd==='paste')return loadData($('#paste').value);
 if(['json','csv','print'].includes(cmd))return exportFile(cmd);
}
root.addEventListener('click',e=>{const el=e.target.closest('button[data-act]');if(el&&!el.disabled)doAction(el.dataset.act,el.dataset.arg||'',el)});
root.addEventListener('input',e=>{
 const {id,value}=e.target;
 if(id==='query'){query=value;$('#found').innerHTML=found();return}
 if(id==='newName'||id==='customCtx'){setup[id]=value;return}
 if(['pName','pRole','pNote'].includes(id)){editor[id.slice(1).toLowerCase()]=value;return}
 if(/^lab\d$/.test(id)){
  (labMode==='int'?markers:lab)[+id[3]]=+value;$('#out'+id[3]).textContent=value;$('#sim').innerHTML=simulation();return;
 }
 if(id==='qnote')answer().note=value;
 else if(id==='rnote')run().note=value;
 else if(/^val\d$/.test(id)){
  const a=answer();while(a.vals.length<5)a.vals.push('');a.vals[+id[3]]=value;
 }else if(/^mark\d+$/.test(id)){
  const v=Number(value),i=+id.slice(4),a=answer();
  if(v<0||!Number.isSafeInteger(v)||!Number.isSafeInteger(BF.sum(a.x)-a.x[i]+v)){e.target.value=a.x[i];return}
  a.x[i]=v;
 }else return;
 if(page==='question')updateAnswered();
 save();
});
root.addEventListener('change',async e=>{
 const {id,value,checked,files}=e.target;
 if(id==='language')return language(value);
 if(id==='upload'&&files?.length){
  try{const raw=await files[0].text();e.target.value='';loadData(raw)}catch(e){toast(t('Datoteku nije moguće otvoriti.','Datoteku nije moguće otvoriti.'))}return;
 }
 if(id==='who')setup.person=value;
 else if(id==='ctx')setup.ctx=value;
 else if(id==='exclude')setup.exclude=checked;
 else if(/^m\d+$/.test(id)){
  const n=+id.slice(1);setup.custom=setup.custom.filter(x=>x!==n);
  if(checked)setup.custom.push(n);setup.custom.sort((a,b)=>a-b);
 }else if(id==='jump'){run().step=+value;save();return go('question')}
 else if(id==='showNotes')exportOpts.notes=checked;
 else if(id==='showSensitive')exportOpts.sensitive=checked;
 else if(id==='target')target=value;
 else if(id==='defaultScope'){db.defScope=value;save()}
 else if(/^mark\d+$/.test(id)){e.target.value=answer().x[+id.slice(4)];return}
 else return;
 render();
});
window.addEventListener('storage',e=>{if((e.key===MPData.key||e.key===null)&&e.newValue!==base){conflict=true;$('#status').innerHTML=statusBox()}});
window.addEventListener('beforeunload',e=>{if(conflict||failed||invalid){e.preventDefault();e.returnValue=''}});
window.addEventListener('afterprint',()=>{$('#print').innerHTML=''});
window.addEventListener('mp-offline-error',()=>{offline=true;$('#status').innerHTML=statusBox()});
render();
})();
