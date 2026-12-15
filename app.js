'use strict'
const $=s=>document.querySelector(s),root=$('#root'),modal=$('#modal')
const esc=x=>String(x??'').replace(/[<>"'&]/g,c=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[c]))
const uid=()=>crypto.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2)
let db={runs:[],lang:'hr',dark:false,plans:[],rev:0},storage,transient=false,blocked=false
let page='home',id='',timer,promptEvent,level=0,mode='quick',left='',right='',query='',category='',selected='',activeTab='all'
const T=(h,s=h)=>db.lang==='sr'?s:h,L=s=>localize(s,db.lang),cat=()=>banks[db.lang],M=n=>cat()[n-1],get=k=>db.runs.find(r=>r.id===k),run=()=>get(id)
function counted(n,one,few,many){
 const last=Math.abs(n)%10,teen=Math.abs(n)%100
 return n+' '+(teen>=11&&teen<=14?many:last===1?one:last>=2&&last<=4?few:many)
}
const pointCount=n=>T(counted(n,'postotni bod','postotna boda','postotnih bodova'),counted(n,'procentni poen','procentna poena','procentnih poena'))
const mpCount=n=>counted(n,'metaprogram','metaprograma','metaprograma')
const itemCount=n=>counted(n,'stavka','stavke','stavki')
const pct=x=>x==null?'—':Math.round(100*x)+' %',date=r=>isNaN(Date.parse(r.date))?'—':new Date(r.date).toLocaleDateString(T('hr-HR','sr-Latn-RS'))
const contexts=()=>['Posao i karijera',T('Privatni život','Privatan život'),'Partnerski odnosi',T('Obitelj','Porodica'),T('Financije','Finansije'),'Sport','Učenje','Sukob','Stres','Donošenje odluka',T('Vlastiti kontekst','Sopstveni kontekst')]
const name=k=>({quick:T('Brza procjena','Brza procena'),standard:T('Standardna procjena','Standardna procena'),deep:T('Dubinska procjena','Dubinska procena'),nav:'Situacije',int:'Intervju',map:'Preslikavanje'})[k]
const times={quick:'5–8',standard:'12–20',deep:'30–50',nav:'10–20',int:'20–60'}
const desc=k=>({
quick:T('Upoznaj osnovne obrasce svoje motivacije i načina razmišljanja.','Upoznaj osnovne obrasce svoje motivacije i načina razmišljanja.'),
standard:T('Istraži kako komuniciraš, planiraš i donosiš odluke.','Istraži kako komuniciraš, planiraš i donosiš odluke.'),
deep:T('Sagledaj svoje obrasce u detalje, od uvjerenja do ponašanja.','Sagledaj svoje obrasce detaljno, od uverenja do ponašanja.'),
nav:'21 '+T('situacijski zadatak','situacioni zadatak'),int:T('Vođeni razgovor','Vođeni razgovor'),map:T('Iz jedne situacije u drugu','Iz jedne situacije u drugu')
})[k]
const icons={
 home:'M3 10 12 3 21 10V20Q21 21 19 21H15V14H9V21H5Q3 21 3 19Z',
 history:'M3 4v6h6M3 10a9 9 0 1 1 1 7M12 7v5l4 2',
 compare:'M4 20v-7h4v7zM10 20V4h4v16zM16 20V9h4v11z',
 book:'M12 6Q6 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 moon:'M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z',sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
 settings:'M9 4l1-2h4l1 2 2 1 2-.3 2 3.5-1.6 1.7v4.2l1.6 1.7-2 3.5-2-.3-2 1-1 2h-4l-1-2-2-1-2 .3-2-3.5 1.6-1.7V10L3 8.2l2-3.5L7 5ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 play:'M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.5 2.6Q12 12.4 12 14M12 17v.1',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',close:'M5 5l14 14m0-14L5 19',
 quick:'M14 2 3 14h8l-1 8 11-13h-8Z',standard:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 deep:'M2 9l5-6h10l5 6-10 12ZM2 9h20M12 21 8 9l4-6 4 6Z',
 nav:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16 8l-2 6-6 2 2-6Z',
 int:'M16 13a2 2 0 0 1-2 2H7l-5 3V5q0-2 2-2h10q2 0 2 2ZM20 8q2 0 2 2v12l-5-3h-6q-2 0-2-1M6 8h6M6 11h3',
 map:'M9 5a8 8 0 1 1 0 14 8 8 0 1 1 0-14M15 5a8 8 0 1 1 0 14 8 8 0 1 1 0-14',
 lock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
 down:'M6 9l6 6 6-6',download:'M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5',
 list:'M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2',plus:'M4 12h16M12 4v16',
 star:'M10 4Q11 12 19 13Q11 14 10 22Q9 14 1 13Q9 12 10 4M19 1v6M16 4h6',
 check:'M4 12l5 5L20 6',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
 trash:'M3 6h18M6 6l1 15h10l1-15M10 10v7m4-7v7M9 6V3h6v3'
}
const icon=(k,s=19)=>'<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="'+(k==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
const btn=(a,t,c='soft',i='',extra='')=>'<button type="button" class="'+c+'" data-a="'+esc(a)+'" '+extra+'>'+(i?icon(i):'')+t+'</button>'
const ib=(a,k,label)=>btn(a,'','ib',k,'title="'+label+'" aria-label="'+label+'"')
function checkOption(id,title,description=''){
 const hint=description?' aria-describedby="'+id+'-hint"':''
 return '<label class="checkOption"><input type="checkbox" id="'+id+'" aria-labelledby="'+id+'-title"'+hint+'>'+
  '<span id="'+id+'-title">'+esc(title)+'</span>'+
  (description?'<small id="'+id+'-hint">'+esc(description)+'</small>':'')+'</label>'
}
const opt=(k,v,t)=>'<option value="'+esc(k)+'" '+(k===v?'selected':'')+'>'+esc(t)+'</option>'
const tag=(i)=>'<span class="symbol '+i+'">'+icon(i,27)+'</span>'
const head=(t,sub='',b='')=>'<div class="row spread title"><div><h1>'+t+'</h1>'+(sub?'<p>'+sub+'</p>':'')+'</div>'+b+'</div>'
const block=(title,body)=>'<section class="panel"><h2>'+title+'</h2>'+body+'</section>'
function toast(s){$('#toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',3500)}
function warn(){ $('#warn').textContent=blocked?T('Podaci su promijenjeni u drugoj kartici. Preuzmi kopiju pa osvježi stranicu.','Podaci su promenjeni u drugoj kartici. Preuzmi kopiju pa osveži stranicu.'):transient?T('Trajna pohrana nije dostupna. Prije izlaska izvezi JSON.','Trajno čuvanje nije dostupno. Pre izlaska izvezi JSON.'):'' }
function save(){
 if(!storage||blocked)return warn()
 let snapshot=structuredClone(db),tx=storage.transaction('state','readwrite'),st=tx.objectStore('state'),req=st.get('v3')
 db.rev++
 req.onsuccess=()=>{if((req.result?.rev||0)!==snapshot.rev){blocked=true;warn();return}snapshot.rev++;st.put(snapshot,'v3')}
 tx.onabort=tx.onerror=()=>{transient=true;warn()}
}
async function boot(){
 try{
  if(document.documentElement.lang==='sr-Latn')db.lang='sr'
  db=await new Promise((ok,no)=>{
   let req=indexedDB.open('metaprofil-3'+location.pathname.replace(/index\.html$/,''),1)
   req.onupgradeneeded=()=>req.result.createObjectStore('state')
   req.onsuccess=()=>{storage=req.result;let load=storage.transaction('state').objectStore('state').get('v3');load.onsuccess=()=>ok(load.result||db);load.onerror=no}
   req.onerror=req.onblocked=no
  })
 }catch{transient=true}
 warn()
 if(location.hash==='#history')page='history'
 draw()
 if(location.hash==='#quick')setup('quick')
 if(location.protocol!=='file:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').then(reg=>{window.reg=reg;reg.addEventListener('updatefound',()=>{let w=reg.installing;w?.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)toast(T('Dostupna je nadogradnja u postavkama.','Dostupno je ažuriranje u podešavanjima.'))})})}).catch(()=>toast(T('Rad bez mreže nije dostupan.','Rad bez mreže nije dostupan.')))
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e})
function pop(title,s){
 modal.innerHTML='<div class="row spread"><h2>'+title+'</h2>'+ib('close','close','Zatvori')+'</div>'+s
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function go(k){
 const nextQuestion=page==='test'&&k==='test'
 modal.close()
 page=k
 if(nextQuestion){
  // Keep the surrounding page and its vertical anchor during navigation.
  const wrapper=root.querySelector?.('.narrow')
  if(wrapper){
   const template=document.createElement('template')
   template.innerHTML=question()
   const fresh=template.content.querySelector('.quest')
   const panel=wrapper.querySelector('.quest')
   panel.replaceChildren(...fresh.childNodes)
   return
  }
 }
 draw()
 if(!nextQuestion)scrollTo(0,0)
}
function draw(){
 document.documentElement.lang=T('hr','sr-Latn')
 const mf=$('link[rel="manifest"]'),mfUrl=T('manifest.webmanifest','manifest-sr.webmanifest')
 if(mf?.getAttribute&&mf.getAttribute('href')!==mfUrl)mf.setAttribute('href',mfUrl)
 const meta=$('meta[name="description"]')
 if(meta)meta.content=T('Samoprocjena, istraživanje metaprograma i praćenje promjena.','Samoprocena, istraživanje metaprograma i praćenje promena.')
 document.documentElement.classList.toggle('dark',db.dark)
 const nav={home:'Početna',history:'Moji profili',compare:T('Usporedba','Poređenje'),book:'Katalog'}
 $('#head').innerHTML='<div class="wrap bar">'+btn('home','<img width="39" height="39" src="logo.svg" alt="">Metaprofil <span>3.1.3</span>','brand')+'<nav>'+Object.entries(nav).map(([k,v])=>btn(k,v,'tab '+((page==='result'?'history':page)===k?'active':''),k)).join('')+'</nav><div class="row actions">'+btn('language',db.lang.toUpperCase()+icon('down',14),'lng','globe')+ib('theme',db.dark?'sun':'moon',T('Promijeni temu','Promeni temu'))+ib('settings','settings',T('Postavke','Podešavanja'))+'</div></div>'
 root.innerHTML=({home,history:profiles,book:catalog,compare:compareView,test:question,result:resultView})[page]()
 warn()
}
function home(){
 let r=db.runs.find(x=>!x.done&&!x.old)
 return '<section class="hero"><div><span class="eyebrow">'+icon('star',18)+T('Osobni razvoj','Lični razvoj')+'</span><h1>'+T('Otkrij svoje obrasce','Otkrij svoje obrasce')+'<em>.</em></h1><p>'+T('Istraži kako razmišljaš, što te pokreće i kako donosiš odluke u različitim situacijama.','Istraži kako razmišljaš, šta te pokreće i kako donosiš odluke u različitim situacijama.')+'</p><div class="row">'+(r?btn('open:'+r.id,T('Nastavi procjenu','Nastavi procenu')+' · '+(r.i+1),'primary','play'):btn('setup:quick',T('Započni procjenu','Započni procenu'),'primary','play'))+btn('about','Kako radi?','text','help')+'</div></div></section>'+
 '<div class="row spread section"><h2>'+T('Odaberi procjenu','Izaberi procenu')+'</h2>'+btn('differences',T('Usporedi procjene','Uporedi procene'),'text','compare')+'</div><div class="grid">'+modes.slice(0,3).map((k,i)=>'<button class="panel card" data-a="setup:'+k+'"><span class="row spread">'+tag(k)+'<span class="time">'+icon('clock',16)+times[k]+' min</span></span><strong>'+name(k)+'</strong><span class="description">'+desc(k)+'</span><span class="row spread cardfoot"><span class="row">'+icon('list',17)+['30–35','83–90','171–222'][i]+' pitanja</span><b>'+T('Odaberi','Izaberi')+'</b></span></button>').join('')+'</div>'+
 '<h2 class="section">'+T('Dodatni alati','Dodatni alati')+'</h2><div class="grid tools">'+['nav','int','map'].map(k=>'<button class="panel tool" data-a="'+(k==='map'?'compare':'setup:'+k)+'">'+tag(k)+'<span><strong>'+name(k)+'</strong><small>'+desc(k)+'</small></span></button>').join('')+'</div>'+
 '<footer>'+icon('lock',16)+T('Odgovori ostaju u ovom pregledniku.','Odgovori ostaju u ovom pregledaču.')+btn('settings',T('Instalacija i podaci','Instalacija i podaci'),'text')+'</footer>'
}
function setup(k){
 mode=k
 const interview=k==='int',extra=k==='deep'||interview
 pop(name(k),'<div class="stack"><label>'+T('Vrsta procjene','Vrsta procene')+'<select id="mode">'+modes.map(m=>opt(m,k,name(m)+' · '+times[m]+' min')).join('')+'</select></label><label>'+T('Ime ili nadimak','Ime ili nadimak')+'<input maxlength="70" id="person" list="people" value="'+esc(db.runs[0]?.person||'')+'" placeholder="Ja"><datalist id="people">'+[...new Set(db.runs.map(r=>r.person))].map(s=>opt(s,'',s)).join('')+'</datalist></label><label>Kontekst<select id="ctx">'+contexts().map((c,i)=>opt(i,0,c)).join('')+'</select></label><input id="custom" maxlength="120" hidden placeholder="'+T('Opiši situaciju','Opiši situaciju')+'">'+
 (interview?'<label>'+T('Opseg','Obim')+'<select id="extent"><option value="short">'+T('Osnovni razgovor','Osnovni razgovor')+' · 12</option><option value="all">'+T('Cijeli katalog','Ceo katalog')+'</option>'+cat().filter(m=>m.n!==60&&!m.sens).map(m=>opt(m.n,0,m.name)).join('')+'</select></label>':'')+
 (extra?checkOption('sens',T('Uključi i osjetljive teme 50–56','Uključi i osetljive teme 50–56')):'')+
 modelControls(k)+'<small>'+(k==='nav'?T('Zadaci se odnose na različite situacije. Kontekst je oznaka zapisa.','Zadaci se odnose na različite situacije. Kontekst je oznaka zapisa.'):T('Dok odgovaraš, misli na odabranu situaciju. Svaki se odgovor automatski sprema.','Dok odgovaraš, misli na izabranu situaciju. Svaki odgovor se automatski čuva.'))+'</small>'+btn('start','Započni','primary','play')+'</div>')
}
function start(){
 let c=+$('#ctx').value,ctx=c===10?$('#custom').value.trim():contexts()[c]
 if(!ctx)return $('#custom').focus()
 let person=$('#person').value.trim()||'Ja',extent=$('#extent')?.value
 let scope=extent==='all'?scopeFor('deep',$('#sens').checked):+extent?[+extent]:mode==='nav'?[]:scopeFor(mode,$('#sens')?.checked)
 let order=E.build(mode,scope)
 let r={person,ctx,c,mode,scope,order,wording:'3.1.2',id:uid(),a:{},base:order.length,i:0,date:new Date().toISOString(),done:false}
 configure(r);id=r.id;db.runs.unshift(r);save();go('test')
}
const context=r=>r.c>=0&&r.c<10?contexts()[r.c]:r.ctx
const label=r=>[r.person,context(r),name(r.mode),date(r),versionOf(r)].join(' · ')

const scale=()=>T(['Uopće ne','Uglavnom ne','Ponekad','Uglavnom da','Potpuno'],['Uopšte ne','Uglavnom ne','Ponekad','Uglavnom da','Potpuno'])
function rating(v,prefix='rate'){
 return '<div class="scale">'+scale().map((t,j)=>btn(prefix+':'+j,'<b>'+j+'</b><span>'+t+'</span>',v===j?'picked':'','','aria-pressed="'+(v===j)+'"')).join('')+'</div>'
}
function question(){
 let r=run(),k=r.order[r.i],a=r.a[k],total=scorer(r).limit(r),main='',m=M(k.split('-')[0]),nav=r.mode==='nav',interview=r.mode==='int'
 if(nav){m=M(navigatorItems[r.i][0]); main=navQuestion(r,a,m)}
 else if(interview){
 let counts=a?.counts||[]
 main='<h2>'+esc(m.q)+'</h2><textarea id="notes" rows="4" maxlength="4000" placeholder="'+L('Bilješke iz razgovora')+'">'+esc(a?.note)+'</textarea><p>'+T('Zabilježi koliko puta prepoznaješ pojedini obrazac u odgovoru.','Zabeleži koliko puta prepoznaješ pojedini obrazac u odgovoru.')+'</p>'+m.poles.map((p,j)=>'<div class="row spread line"><div><b>'+esc(p.name)+'</b><small>'+esc(p.mk)+'</small></div><div class="row">'+btn('less:'+j,'−')+'<b data-count="'+j+'">'+(counts[j]||0)+'</b>'+btn('more:'+j,'+')+'</div></div>').join('')
 }else main='<p>'+T('Koliko se ova tvrdnja odnosi na tebe?','Koliko se ova tvrdnja odnosi na tebe?')+'</p><h2>'+esc(E.statement(k,db.lang))+'</h2>'+rating(a)
 let end=r.i===r.order.length-1&&r.order.length===total
 return '<div class="narrow"><div class="row spread"><h2>'+name(r.mode)+'</h2>'+btn('home',T('Spremi i izađi','Sačuvaj i izađi'),'text','close')+'</div><p>'+esc(r.person)+' · '+esc(context(r))+'</p><section class="panel quest '+(nav?'navQ':interview?'intQ':'selfQ')+'"><div class="row spread"><b class="purple">'+esc(m.name)+'</b><small>'+(r.i+1)+' / '+(r.base===total?'':T('do ','do '))+total+'</small></div><progress max="'+total+'" value="'+(r.i+1)+'"></progress>'+main+
 '<div class="row spread qfoot">'+btn('back','Prethodno','soft','',''+(r.i?'':'disabled'))+'<div class="row">'+btn('skip','Preskoči','text')+btn('next',end?'Završi':T('Dalje','Dalje'),'primary')+'</div></div></section><small>'+T('Pitanja možeš preskočiti. Preskočena se pitanja ne boduju.','Možeš da preskočiš pitanja. Preskočena pitanja se ne boduju.')+'</small></div>'
}
function navQuestion(r,a,m){
 let [n,q,type,subset]=navigatorItems[r.i],s='<h2>'+esc(L(q))+'</h2>'
 if(type==='text')return s+'<textarea id="navtext" rows="6" maxlength="4000" placeholder="'+T('Upiši odgovor','Upiši odgovor')+'">'+esc(a)+'</textarea>'
 if(type==='rank')return s+[0,1,2].map(j=>'<div class="row line"><b>'+(j+1)+'</b><input maxlength="150" data-rank="'+j+'" placeholder="'+T('Vrijednost','Vrednost')+'" value="'+esc(a?.[j])+'">'+(j?btn('raise:'+j,T('Pomakni više','Pomeri više')):'')+'</div>').join('')
 if(type==='timeline')return s+'<div class="axis"><b>'+T('Lijevo','Levo')+'</b><b>Sada</b><b>Desno</b></div>'+['Prošlost','Budućnost'].map((t,j)=>'<label>'+t+'<input type="range" min="-10" max="10" value="'+(a?.[j]??0)+'" data-time="'+j+'"></label>').join('')+'<p>'+T('Pomakni klizače ili potvrdi sredinu.','Pomeri klizače ili potvrdi sredinu.')+'</p>'+btn('center','Oba klizača u sredini')
 if(type==='ten'||type==='rate')return s+m.poles.map((p,j)=>'<div class="line"><b>'+esc(p.name)+'</b><small>'+esc(p.st)+'</small>'+(type==='ten'?'<div class="ten">'+Array.from({length:10},(_,i)=>btn('sub:'+j+':'+(i+1),i+1,a?.[j]===i+1?'picked':'','','aria-pressed="'+(a?.[j]===i+1)+'"')).join('')+'</div>':rating(a?.[j],'sub:'+j))+'</div>').join('')
 if(type==='shapes')s+='<svg viewBox="0 0 300 82" width="100%" height="110" fill="#ad87f7" stroke="#6740bf"><defs><g id="trail"><circle r="33" fill="#efe9ff"/><path d="M-21 14L-5 -14L3 -1L10 -9L23 14Z" stroke-width="2"/></g></defs><use href="#trail" x="59" y="41"/><use href="#trail" x="150" y="41"/><use href="#trail" transform="translate(241 41) scale(-1 1)"/><circle cx="224" cy="24" r="6" fill="#efb454" stroke="none"/></svg>'
 return s+'<div class="stack">'+m.poles.map((p,j)=>(subset&&!subset.includes(j)||type==='second'&&r.a[r.i-1]===j)?'':btn('one:'+j,'<b>'+esc(p.name)+'</b>'+(n===39||n===57?'':'<small>'+esc(p.st)+'</small>'),'choice '+(a===j?'picked':''),'','aria-pressed="'+(a===j)+'"')).join('')+'</div>'
}
function validNav(i,v){
 let [n,,type,indices]=navigatorItems[i],m=M(n)
 if(type==='text')return typeof v==='string'&&v.trim().length>0
 if(['rank','timeline','ten','rate'].includes(type)){
  let len=type==='rank'?3:type==='timeline'?2:m.poles.length
  return Array.isArray(v)&&v.length===len&&Array.from(v).every(x=>type==='rank'?typeof x==='string'&&x.trim():Number.isInteger(x)&&x>=(type==='timeline'?-10:type==='ten'?1:0)&&x<=(type==='rate'?4:10))
 }
 return Number.isInteger(v)&&!!m.poles[v]&&(!indices||indices.includes(v))
}
// A selection changes only paint and ARIA state. Keep every control and its focus in place.
function syncAnswer(v){
 const panel=root.querySelector?.('.quest')
 if(!panel)return
 for(const el of panel.querySelectorAll('button[data-a]')){
  let [op,i,j]=el.dataset.a.split(':')
  if(!['rate','one','sub'].includes(op))continue
  let chosen=op==='sub'?v?.[i]===+j:v===+i
  el.classList.toggle('picked',chosen)
  el.setAttribute('aria-pressed',String(chosen))
 }
 panel.querySelectorAll('[data-count]').forEach(el=>{el.textContent=v?.counts?.[el.dataset.count]||0})
 panel.querySelectorAll('[data-rank]').forEach(el=>{el.value=v?.[el.dataset.rank]||''})
 panel.querySelectorAll('[data-time]').forEach(el=>{el.value=v?.[el.dataset.time]??0})
}
function change(v,refresh=true){
 let r=run(),k=r.order[r.i]
 if(r.mode==='nav'&&[8,13].includes(r.i)&&r.a[r.i+1]===v)delete r.a[r.i+1]
 if(r.mode!=='nav'&&r.mode!=='int'&&r.a[k]!==v){
 let keep=Math.max(r.base,r.i+1)
 for(const key of r.order.splice(keep))delete r.a[key]
 }
 r.a[k]=v;save()
 if(refresh)syncAnswer(v)
}
function advance(skip){
 let r=run(),k=r.order[r.i],a=r.a[k]
 if(skip)change(null,false)
 else if(!(r.mode==='nav'?validNav(r.i,a):r.mode==='int'?a&&(a.note.trim()||BF.sum(a.counts)):Number.isInteger(a)))return pop(T('Nedostaje odgovor','Nedostaje odgovor'),'<p>'+T('Dovrši odgovor ili preskoči pitanje.','Dovrši odgovor ili preskoči pitanje.')+'</p>'+btn('close','U redu','primary'))
 if(r.i===r.order.length-1){
 let extra=scorer(r).next(r)
 if(extra)r.order.push(extra)
 else{
 if(!Object.values(r.a).some(v=>v!=null))return pop('Nema odgovora','<p>'+T('Vrati se na prethodna pitanja ili izbriši procjenu u Mojim profilima.','Vrati se na prethodna pitanja ili izbriši procenu u Mojim profilima.')+'</p>')
 r.done=true;r.date=new Date().toISOString();level=0;save();return go('result')
 }
 }
 r.i++;save();go('test')
}
function profiles(){
 let filtered=db.runs.filter(r=>activeTab==='all'||(activeTab==='done')===r.done)
 return head('Moji profili',T('Otvori izvještaj ili nastavi započetu procjenu.','Otvori izveštaj ili nastavi započetu procenu.'),btn('setup:quick',T('Nova procjena','Nova procena'),'primary','plus'))+
 '<div class="row tabs">'+['all','unfinished','done'].map((k,i)=>btn('tab:'+k,['Sve',T('U tijeku','U toku'),'Završeno'][i],k===activeTab?'active':'text')).join('')+btn('settings',T('Uvoz i izvoz','Uvoz i izvoz'),'text','download')+'</div>'+
 (filtered.length?filtered.map(r=>'<section class="panel row spread"><div class="row">'+tag(r.mode)+'<div><b>'+esc(r.person)+' · '+esc(context(r))+'</b><small>'+name(r.mode)+' · '+date(r)+(r.old?'':' · '+versionOf(r))+(r.old?' · Arhiva 2.1'+(!r.old.done?' · '+T('nedovršeno','nedovršeno'):''):!r.done?' · '+(r.i+1)+' / '+scorer(r).limit(r):'')+'</small></div></div><div class="row">'+btn('open:'+r.id,r.done||r.old?'Otvori':'Nastavi')+ib('delete:'+r.id,'trash','Izbriši')+'</div></section>').join(''):block(T('Nema procjena u ovom prikazu','Nema procena u ovom prikazu'),'<p>'+T('Ovdje će se pojaviti tvoje procjene. Postojeće rezultate možeš uvesti iz JSON kopije.','Ovde će se pojaviti tvoje procene. Postojeće rezultate možeš uvesti iz JSON kopije.')+'</p>'+btn('import','Uvezi JSON')))+plansView()
}
function catalog(){
 return head('Katalog metaprograma',T('70 obrazaca · Opisi, primjeri i pitanja za razgovor','70 obrazaca · Opisi, primeri i pitanja za razgovor'))+
 '<div class="grid filters"><input type="search" id="search" placeholder="'+T('Pretraži katalog','Pretraži katalog')+'" value="'+esc(query)+'"><select id="category">'+opt('',category,'Sve kategorije')+[...new Set(cat().map(m=>m.cat))].map(k=>opt(k,category,cat().find(m=>m.cat===k).catName)).join('')+'</select></div><div class="grid" id="matches">'+matches()+'</div>'
}
const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d')
function matches(){
 return cat().filter(m=>(!category||m.cat===category)&&clean([m.n,m.name,m.opis,...m.poles.map(p=>p.name)].join(' ')).includes(clean(query))).map(m=>btn('detail:'+m.n,'<small>'+m.catName+' · '+m.n+'</small><strong>'+esc(m.name)+'</strong><span>'+esc(m.opis)+'</span>','panel entry')).join('')||'<p>Nema rezultata.</p>'
}
function detail(n){
 let m=M(n)
 pop(esc(m.name),'<p>'+esc(m.opis)+'</p><div class="notice">'+esc(m.q)+'</div>'+m.poles.map(p=>'<div class="line"><b>'+esc(p.name)+'</b><p>'+esc(p.st)+'</p><small>'+T('Jezični tragovi','Jezički tragovi')+' · '+esc(p.mk)+'</small><small>'+T('Primjer','Primer')+' · '+esc(p.inf)+'</small></div>').join(''))
}
const track=x=>'<div class="track"><i style="width:'+pct(x)+'"></i></div>'
const measure=r=>r.old?'old'+r.mode:r.mode==='int'?'interview':r.mode==='nav'?'nav':'self'
const equals=(a,b)=>BF.norm(a.person)===BF.norm(b.person)
const sameCtx=(a,b)=>a.c!=null&&a.c<10&&b.c!=null&&b.c<10?a.c===b.c:BF.norm(a.ctx)===BF.norm(b.ctx)
const rows=r=>scorer(r).rows(r,db.lang)
const high=p=>p.mu[3]+p.mu[4]
function radar(items){
 let n=items.length
 if(n<3)return ''
 function poly(a){return a.map((v,i)=>[150+88*v*Math.sin(i*2*Math.PI/n),115-88*v*Math.cos(i*2*Math.PI/n)].join(',')).join(' ')}
 return '<svg class="chart" viewBox="0 0 300 234" role="img" aria-label="Radar">'+[1,.75,.5,.25].map(x=>'<polygon fill="none" stroke="var(--stroke)" points="'+poly(items.map(()=>x))+'"/>').join('')+'<polygon fill="#9455eb4a" stroke="var(--accent)" stroke-width="2" points="'+poly(items.map(s=>s.I))+'"/>'+items.map((s,i)=>'<text fill="currentColor" text-anchor="middle" font-size="12" x="'+(150+110*Math.sin(i*2*Math.PI/n))+'" y="'+(119-108*Math.cos(i*2*Math.PI/n))+'">'+(i+1)+'</text>').join('')+'</svg>'
}
function overview(list){
 let a=list.slice(0,7)
 if(a.length<3)return ''
 return '<div class="figures panel"><div><h3>'+T('Intenzitet vodećih orijentacija','Intenzitet vodećih orijentacija')+'</h3>'+radar(a)+'</div><div>'+a.map((s,i)=>'<small>'+(i+1)+'. '+esc(s.m.name)+' · '+pct(s.I)+'</small>'+track(s.I)).join('')+'</div></div>'
}
function distribution(p){
 if(!p.bins)return ''
 return '<svg width="100%" height="110" viewBox="0 0 310 94" role="img" aria-label="Posterior i fuzzy funkcije">'+p.bins.map((v,i)=>{let h=65*v/Math.max(...p.bins);return '<rect x="'+(10+i*14)+'" width="12" y="'+(73-h)+'" height="'+h+'" fill="#9962ed88"/>'}).join('')+
 ['#aa77ee','#517cd5','#ba55bd','#8053df','#ab476d'].map((c,i)=>'<polyline points="'+(i?16+i*70-70+',73 ':'')+(16+i*70)+',7 '+(i<4?86+i*70+',73':'')+'" fill="none" stroke="'+c+'" stroke-width="1.5"/>').join('')+
 '<text x="12" y="90" font-size="11" fill="currentColor">0</text><text x="145" y="90" font-size="11" fill="currentColor">50</text><text x="282" y="90" font-size="11" fill="currentColor">100</text></svg>'
}
function trajectory(r,s,j){
 let history=db.runs.filter(t=>t.done&&measure(t)===measure(r)&&equals(r,t)&&t.scope.includes(s.m.n)).map(t=>({r:t,p:rows(t).find(v=>v.m.n===s.m.n)?.poles[j]})).filter(x=>x.p).sort((a,b)=>Date.parse(a.r.date)-Date.parse(b.r.date))
 if(history.length<2)return ''
 let groups=[]
 history.forEach(x=>{let group=groups.find(g=>sameCtx(g[0].r,x.r));if(group)group.push(x);else groups.push([x])})
 let same=history.filter(x=>sameCtx(x.r,r)),other=groups.filter(g=>!sameCtx(g[0].r,r))
 let pool=!currentModel(r)&&measure(r)==='self'&&other.length?E.pooled(groups.map(g=>g.flatMap(x=>E.values(x.r,s.m.n,j))),groups.findIndex(g=>sameCtx(g[0].r,r))):null
 let stats=[]
 if(same.length>1){
 let sims=same.filter(x=>x.r!==r).map(x=>Math.min(x.p.mean,s.poles[j].mean)/Math.max(x.p.mean,s.poles[j].mean))
 stats.push('C '+pct(BF.avg(sims)),'S '+pct(1-BF.avg(same.slice(1).map((x,i)=>Math.abs(x.p.mean-same[i].p.mean)))))
 }
 if(other.length)stats.push('F '+pct(BF.avg(other.map(g=>Math.abs(BF.avg(g.map(x=>x.p.mean))-BF.avg(same.map(x=>x.p.mean)))))))
 return '<small>'+stats.join(' · ')+(pool!=null?' · '+T('Hijerarhijska procjena','Hijerarhijska procena')+' '+pct(pool):'')+'</small><details><summary>'+T('Kretanje kroz vrijeme','Kretanje kroz vreme')+'</summary>'+history.map(x=>'<small>'+date(x.r)+' · '+esc(context(x.r))+' · '+pct(x.p.mean)+'</small>'+track(x.p.mean)).join('')+'</details>'
}
function interpret(s,r){
 if(s.modern)return interpretation31(s,r)
 const names=s.poles.flatMap((p,i)=>p&&high(p)>=.5?[esc(s.m.poles[i].name)]:[])
 let text=s.disagree?T('Odgovori se znatno razlikuju. Razmisli u kojim situacijama vrijedi svaki odgovor.','Odgovori se znatno razlikuju. Razmisli u kojim situacijama važi svaki odgovor.'):s.low?T('Malo opažanja. Prikupi još primjera.','Malo zapažanja. Prikupi još primera.'):names.length>1?T('Istodobno izraženi obrasci','Istovremeno izraženi obrasci')+' · '+names.join(', '):names.length?T('Izražen obrazac','Izražen obrazac')+' · '+names[0]:T('Nema jasno izraženog obrasca.','Nema jasno izraženog obrasca.')
 if(s.D==null)text+=' '+T('Dio odgovora nedostaje.','Deo odgovora nedostaje.')
 let tips=s.poles.flatMap((p,j)=>p&&high(p)>=.5&&coaching[s.m.n]?.[j]&&!s.disagree&&!r.old?[T(...coaching[s.m.n][j])]:[])
 if(s.m.n===35&&s.poles.every(p=>p&&p.mu[0]+p.mu[1]>.5))text=T('Oba su motiva slabije izražena. Koji bi drugi razlog potaknuo tvoj prvi korak?','Oba motiva su slabije izražena. Koji bi drugi razlog pokrenuo tvoj prvi korak?')
 return '<p>'+text+'</p>'+tips.map(t=>'<p>'+t+'</p>').join('')
}
function rowView(s,r,i){
 let m=s.m
 return '<details class="panel result" '+(i<2?'open':'')+'><summary>'+esc(m.name)+'<small>'+esc(m.opis)+'</small></summary>'+interpret(s,r)+s.poles.map((p,j)=>{
 let pole=m.poles[j]
 if(!p)return '<small>'+esc(pole.name)+' · —</small>'
 return '<div class="row spread"><b>'+esc(pole.name)+'</b><b class="purple">'+pct(p.mean)+'</b></div>'+track(p.mean)+
 (s.modern?stats31(p,s,j)+(level?'<small>'+esc(pole.st)+'</small>'+trajectory(r,s,j):''):'')+
 (!s.modern&&level?'<small>'+esc(pole.st)+'</small><small>'+T('Vjerodostojni interval od 95 %','Interval verodostojnosti od 95 %')+' · '+pct(p.lo)+' – '+pct(p.hi)+' · Fuzzy '+pct(p.bf)+'</small>'+trajectory(r,s,j):'')+
 (!s.modern&&level===2?'<div class="expert">'+distribution(p)+'<div class="heat">'+p.mu.map((v,k)=>'<span style="background:rgba(146,89,235,'+(.08+.48*v)+')">'+['−−','−','≈','+','++'][k]+'<b>'+pct(v)+'</b></span>').join('')+'</div><small>'+p.variance.toFixed(5)+' (σ²)'+(p.count?' · n = '+p.count:'')+'</small></div>':'')
 }).join('')+
 (level===2?'<p>'+['I','D','B','H','U'].map(k=>k+' '+pct(s[k])).join(' · ')+'</p>':'')+
 (level&&s.next!=null?'<div class="notice">'+T('Isprobaj i drugi pristup','Isprobaj i drugi pristup')+' · '+esc(m.poles[s.next].st)+'</div>':'')+
 '<div class="row">'+btn('detail:'+m.n,'Opis i '+T('primjeri','primeri'),'text','book')+(!r.old?btn('explore:'+m.n+':'+(r.width||.1),currentModel(r)?T('Isprobaj širinu σ','Isprobaj širinu σ'):T('Izračun 3.1','Izračunavanje 3.1'),'soft'):'')+'</div></details>'
}
function navAnswer(r,i){
 const [n,,type]=navigatorItems[i],a=r.a[i],m=M(n)
 if(a==null)return '—'
 if(type==='text')return a
 if(type==='rank')return a.map((v,j)=>j+1+'. '+v).join('\n')
 if(type==='timeline')return 'Prošlost '+a[0]+' · Sada 0 · Budućnost '+a[1]
 if(type==='ten'||type==='rate')return a.map((v,j)=>m.poles[j].name+' '+v+'/'+(type==='rate'?4:10)).join(' · ')
 return m.poles[a].name
}
function notes(r){
 if(r.mode==='nav')return block('Situacije',navigatorItems.map(([n,q],i)=>'<div class="line"><small>'+(i+1)+' · '+esc(M(n).name)+'</small><b>'+(r.model==='3.1'?esc(L(q)):'')+'</b><p class="reading">'+esc(navAnswer(r,i))+'</p></div>').join(''))
 let out=r.scope.map(n=>{
 let a=r.old?r.old.answers[n]:r.a[n]
 let t=[a?.note,a?.vals?.join(' · '),a?.legacy?.filter(x=>x!=null).map(i=>M(n).poles[i].name).join(' / ')].filter(Boolean).join('\n')
 return t?'<b>'+esc(M(n).name)+'</b><p class="reading">'+esc(t)+'</p>':''
 }).join('')
 if(r.old?.note)out+='<p class="reading">'+esc(r.old.note)+'</p>';return out?block(L('Bilješke'),out):''
}
function resultView(){
 let r=run(),list=rows(r),rules=measure(r)==='self'?scorer(r).combo(list,db.lang):[]
 let intro=r.old?T('Arhiva · izvorni model 2.1. Stara mjerenja ostaju odvojena.','Arhiva · izvorni model 2.1. Stara merenja ostaju odvojena.'):r.mode==='nav'?T('Odgovori i redoslijed prioriteta prikazani su onako kako su uneseni.','Odgovori i redosled prioriteta prikazani su onako kako su uneti.'):r.mode==='int'?T('Procijenjeni udjeli zabilježenih obrazaca u razgovoru.','Procenjeni udeli zabeleženih obrazaca u razgovoru.'):T('Postoci su procjene intenziteta u odabranom kontekstu. Svaka se orijentacija procjenjuje zasebno.','Procenti su procene intenziteta u izabranom kontekstu. Svaka orijentacija se procenjuje zasebno.')
 return head(esc(r.person)+' · '+esc(context(r)),name(r.mode)+' · '+date(r),'<div class="row">'+(list.length?btn('pair:'+id,T('Usporedi','Uporedi'),'soft','compare'):'')+btn('export','Izvoz','primary','download')+'</div>')+
 (list.length?'<div class="tabs row">'+T(['Osnovno','Napredno','Stručno'],['Osnovno','Napredno','Stručno']).map((v,i)=>btn('level:'+i,v,level===i?'active':'text')).join('')+btn('method','Metoda','text','help')+btn('expand',T('Otvori sve','Otvori sve'),'text')+'</div>':'')+
 '<div class="notice">'+intro+' '+T('Rezultati služe za razmišljanje o vlastitim postupcima. Nemaju dijagnostičku svrhu.','Rezultati služe za razmišljanje o sopstvenim postupcima. Nemaju dijagnostičku svrhu.')+'</div>'+
 modelNotice(r)+overview(list)+(rules.length?block(T('Kombinacije obrazaca','Kombinacije obrazaca'),rules.map(o=>'<div class="line"><b>'+esc(o.title)+' · '+pct(o.strength)+'</b><small>'+o.ids.map(n=>esc(M(Math.abs(n)).poles[n>0?0:1].name)).join(' + ')+'</small><p>'+esc(o.tip)+'</p></div>').join('')):'')+
 (measure(r)==='self'&&list.some(s=>s.poles.some(p=>p?.count===1))?'<small>'+T('Procjene s jednim odgovorom čitaj oprezno.','Procene sa jednim odgovorom čitaj oprezno.')+'</small>':'')+list.map((s,i)=>rowView(s,r,i)).join('')+notes(r)+
 (list.length?block(T('Osobni cilj','Lični cilj'),goalForm(r,list)): '')+plansView(r.id)
}
function goalForm(r,list){
 let choices=list.flatMap(s=>s.poles.flatMap((p,j)=>p?[opt(s.m.n+'-'+j,selected,s.m.name+' · '+s.m.poles[j].name+' ('+pct(p.mean)+')')]:[])).join('')
 return '<div class="stack noprint"><label>Obrazac<select id="aim">'+choices+'</select></label><div class="cols"><label>'+T('Željeni intenzitet (%)','Željeni intenzitet (%)')+'<input type="number" min="0" max="100" step="1" value="70" id="target"></label><label>'+T('Datum provjere','Datum provere')+'<input type="date" id="due"></label></div><textarea maxlength="1200" id="plan" placeholder="'+T('Koji konkretan korak želiš isprobati?','Koji konkretan korak želiš da isprobaš?')+'"></textarea>'+btn('plan:'+r.id,T('Spremi plan','Sačuvaj plan'),'primary')+'</div>'
}
function plansView(key){
 let all=db.plans.filter(p=>!key||p.from===key)
 if(!all.length)return ''
 return block(T('Planovi razvoja','Planovi razvoja'),all.map(p=>{
 let r=get(p.from),[n,j]=p.aim.split('-').map(Number)
 let history=db.runs.filter(x=>x.done&&equals(r,x)&&sameCtx(r,x)&&measure(x)===measure(r)&&Date.parse(x.date)>=Date.parse(r.date)&&x.scope.includes(n)).map(x=>[x,rows(x).find(v=>v.m.n===n)?.poles[j]]).filter(x=>x[1]).sort((a,b)=>Date.parse(a[0].date)-Date.parse(b[0].date))
 return '<div class="line"><div class="row spread"><b>'+esc(r.person)+' · '+esc(M(n).poles[j].name)+' · '+p.target+' %</b>'+ib('remove:'+p.id,'trash','Izbriši')+'</div><small>'+esc(context(r))+' · '+esc(p.due)+'</small><p class="reading">'+esc(p.note)+'</p>'+history.map(([x,v])=>'<small>'+date(x)+' · '+pct(v.mean)+' · Δ '+pointCount(Math.round(v.mean*100-p.target))+'</small>'+track(v.mean)).join('')+btn('repeat:'+p.from,T('Ponovi procjenu','Ponovi procenu'))+'</div>'
 }).join(''))
}
function compareView(){
 let all=db.runs.filter(r=>r.done&&r.mode!=='nav'&&rows(r).length)
 let a=all.find(r=>r.id===left)||all[0];left=a?.id
 let others=all.filter(r=>r!==a&&measure(r)===measure(a)&&equals(r,a))
 let b=others.find(r=>r.id===right)||others[0];right=b?.id
 let pairs=b?E.compare(rows(a),rows(b)):[]
 return head(T('Usporedba i preslikavanje','Poređenje i preslikavanje'),T('Usporedi dvije procjene iste osobe. Odaberi izazov i situaciju u kojoj ti je bilo lakše.','Uporedi dve procene iste osobe. Izaberi izazov i situaciju u kojoj ti je bilo lakše.'),btn('setup:quick',T('Nova procjena','Nova procena'),'primary','plus'))+
 (a?'<section class="panel cols"><label>A · '+T('Početna situacija','Početna situacija')+'<select id="left">'+all.map(r=>opt(r.id,left,label(r))).join('')+'</select></label><label>B · '+T('Uspješna situacija ili drugo mjerenje','Uspešna situacija ili drugo merenje')+'<select id="right">'+others.map(r=>opt(r.id,right,label(r))).join('')+'</select></label></section>':'')+
 (!pairs.length?block(T('Potrebna su dva usporediva profila','Potrebna su dva uporediva profila'),'<p>'+T('Koristi isti nadimak i barem jedan zajednički obrazac. Intervju i arhivski zapisi uspoređuju se zasebno. Situacije su opisni zapis.','Koristi isti nadimak i bar jedan zajednički obrazac. Intervju i arhivski zapisi se porede zasebno. Situacije su opisni zapis.')+'</p>'+(a&&!a.old?btn('repeat:'+a.id,T('Ponovi procjenu','Ponovi procenu')):'')):
 '<div class="notice">'+T('Sličnost profila','Sličnost profila')+' · '+pct(E.summary(pairs))+' · '+counted(pairs.length,'zajednička orijentacija','zajedničke orijentacije','zajedničkih orijentacija')+T('. Razlike su izražene u postotnim bodovima. Znak ± označava standardnu devijaciju razlike uz pretpostavku neovisnosti.','. Razlike su izražene u procentnim poenima. Znak ± označava standardnu devijaciju razlike pod pretpostavkom nezavisnosti.')+(versionOf(a)!==versionOf(b)||Object.keys(a.cal||{}).length||Object.keys(b.cal||{}).length?' '+T('Različite verzije ili korištenje povijesti mogu utjecati na usporedbu.','Različite verzije ili korišćenje istorije mogu uticati na poređenje.'):'')+'</div>'+
 block(T('Najveće razlike','Najveće razlike'),pairs.map(({m,j,p,q,d,sd},i)=>(i===4?'<details><summary>'+T('Prikaži ostale razlike','Prikaži ostale razlike')+'</summary>':'')+'<div class="line"><div class="row spread"><b>'+esc(m.name)+' · '+esc(m.poles[j].name)+'</b><span>Δ '+(d>0?'+':'')+Math.round(d*100)+' ± '+Math.round(sd*100)+'</span></div><div class="cols"><div>A · '+pct(p.mean)+track(p.mean)+'</div><div>B · '+pct(q.mean)+track(q.mean)+'</div></div>'+btn('transfer:'+m.n+'-'+j+':'+Math.round(q.mean*100),T('Prenesi u plan','Prenesi u plan'),'text','map')+'</div>').join('')+(pairs.length>4?'</details>':''))+block('Preslikavanje','<p>'+T('Što radiš u situaciji B što možeš isprobati u situaciji A? Odaberi jedan korak i dogovori provjeru.','Koji postupak iz situacije B možeš da isprobaš u situaciji A? Izaberi jedan korak i zakaži proveru.')+'</p>'+goalForm(a,rows(a)))+plansView(a.id))
}
function settings(){
 let available=false
 try{available=!!(localStorage.getItem(MPData.key)||localStorage.getItem(MPData.oldKey))}catch{}
 pop(T('Postavke','Podešavanja'),'<div class="stack"><b>Metaprofil 3.1.3 · '+(location.protocol==='file:'?'HTML':window.reg?.active?T('Dostupno bez mreže','Dostupno bez mreže'):T('Web verzija','Veb verzija'))+'</b>'+
 btn('install',T('Instaliraj aplikaciju','Instaliraj aplikaciju'),'primary','download')+(window.reg?btn('update',T('Provjeri nadogradnje','Proveri ažuriranja')):'')+
 '<div class="notice">'+T('Podaci su lokalni i dostupni svima koji koriste isti profil preglednika. Brisanje podataka stranice uklanja lokalne zapise. JSON kopija sadrži i osobne bilješke. Čuvaj je na sigurnom.','Podaci su lokalni i dostupni svima koji koriste isti profil pregledača. Brisanje podataka sajta uklanja lokalne zapise. JSON kopija sadrži i lične beleške. Čuvaj je na sigurnom.')+'</div>'+
 btn('aiLocal',T('Izvoz za AI iz lokalnog JSON-a','Izvoz za AI iz lokalnog JSON-a'),'soft','lock')+
 '<small>'+T('Odaberi ranije spremljen JSON jednog profila. Aplikacija obrađuje datoteku na uređaju i ne sprema je u bazu.','Izaberi ranije sačuvan JSON jednog profila. Aplikacija obrađuje fajl na uređaju i ne čuva ga u bazi.')+'</small>'+
 btn('backup',T('Preuzmi sigurnosnu kopiju','Preuzmi rezervnu kopiju')+' · JSON')+btn('import',T('Uvezi podatke','Uvezi podatke')+' · 1.x / 2.x / 3.x')+(available?btn('legacy',T('Uvezi lokalnu arhivu','Uvezi lokalnu arhivu')):'')+btn('method','Bayesian–Fuzzy · Metoda','text','help')+btn('wipe',T('Izbriši sve zapise verzije 3.x','Izbriši sve zapise verzije 3.x'),'danger','trash')+'</div>')
}
function method(){
 pop('Bayesian–Fuzzy 3.0','<p>'+T('Svaka se orijentacija procjenjuje zasebno ordinalnim logističkim modelom. Neutralni početni prior je N(0, 1,35²). Dodatna pitanja biraju se po očekivanom informacijskom dobitku.','Svaka orijentacija se procenjuje zasebno ordinalnim logističkim modelom. Neutralni početni prior je N(0, 1,35²). Dodatna pitanja biraju se po očekivanoj informacionoj dobiti.')+'</p><p>'+T('Stupci prikazuju posteriornu masu, a linije pet funkcija pripadnosti. Fuzzy vrijednost dobiva se Mamdanijevim pravilima i težištem. Za kombinacije koristimo minimum pripadnosti izraženim obrascima.','Stubovi prikazuju posteriornu masu, a linije pet funkcija pripadnosti. Fuzzy vrednost se dobija Mamdanijevim pravilima i težištem. Za kombinacije koristimo minimum pripadnosti izraženim obrascima.')+'</p><div class="notice">'+T('I · intenzitet, D · razmak vodećih, B · omjer, H · normalizirana entropija, U · standardna devijacija razlike. C · sličnost ponavljanja, S · stabilnost uzastopnih procjena, F · razlike konteksta.','I · intenzitet, D · razmak vodećih, B · odnos, H · normalizovana entropija, U · standardna devijacija razlike. C · sličnost ponavljanja, S · stabilnost uzastopnih procena, F · razlike konteksta.')+'</div><p>'+T('Hijerarhijska procjena povezuje kontekste iste osobe preko zajedničkog prosjeka. Intervju koristi Dirichletov model za broj opažanja.','Hijerarhijska procena povezuje kontekste iste osobe preko zajedničkog proseka. Intervju koristi Dirihleov model za broj zapažanja.')+'</p><small>'+T('Model je eksperimentalan. Nema populacijskih normi ni psihometrijske validacije. Jedan odgovor daje širok interval. Izbjegavaj zaključke o osobnosti ili sposobnosti.','Model je eksperimentalan. Nema populacionih normi ni psihometrijske validacije. Jedan odgovor daje širok interval. Izbegavaj zaključke o ličnosti ili sposobnosti.')+'</small>')
}
function download(file,data,type='application/json'){
 let url=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a')
 a.href=url;a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(url),20000)
}
function backup(single){
 let runs=single?[run()]:db.runs
 download('Metaprofil-3-'+(single?'profil':'backup')+'.json',JSON.stringify({app:'metaprofil',v:3,runs,plans:db.plans.filter(p=>runs.some(r=>r.id===p.from))},null,2))
}
function csv(){
 let r=run(),table=[['Profil','Kontekst','Datum','MP','Obrazac','I','P025','P975','Fuzzy','Odgovor','Model','Sigma','n','P_max','P_top2','SD','IG','prior_mean','prior_sd',...scaleNames()]]
 const base=[r.person,context(r),date(r)]
 if(r.mode==='nav')navigatorItems.forEach(([n,q],i)=>table.push([...base,M(n).name,r.model==='3.1'?L(q):'3.0','','','','',navAnswer(r,i),versionOf(r),...Array(15).fill('')]))
 else rows(r).forEach(s=>s.poles.forEach((p,j)=>{if(p)table.push([...base,s.m.name,s.m.poles[j].name,...[p.mean,p.lo,p.hi,p.bf].map(v=>v.toFixed(5).replace('.',',')),'',versionOf(r),...[p.width,p.count,s.wins?.[j],s.first===j?s.prob:null,Math.sqrt(p.variance),p.gain,p.cal?.mean,p.cal?.sd,...(s.modern?p.mu:Array(7).fill(null))].map(v=>v==null?'':String(+v.toFixed(6)).replace('.',','))])}))
 const quote=v=>'"'+(/^[\s]*[=@+\-]/.test(v)?"'":'')+String(v).replaceAll('"','""')+'"'
 download('Metaprofil-3.csv','\ufeff'+table.map(a=>a.map(quote).join(';')).join('\r\n'),'text/csv')
}
const check=x=>{if(!x)throw Error('format')}
function migrate(data){
 let old=MPData.read(data.prijenos??data,cat())
 return {plans:[],runs:old.runs.map(r=>{
 let person=old.people.find(p=>p.id===r.personId)
 return {old:r,metadata:person,id:uid(),person:person.name,ctx:r.ctx,scope:r.scope,mode:r.mode,date:r.date,done:true}
 })}
}
function validate(d){
 if(d?.v!==3)return migrate(d)
 const str=s=>typeof s==='string'&&s.length<10000
 check(d.app==='metaprofil'&&Array.isArray(d.runs)&&Array.isArray(d.plans))
 let map=new Map()
 let runs=d.runs.map(r=>{
 check(str(r.id)&&!map.has(r.id)&&str(r.person)&&r.person.trim()&&str(r.ctx)&&str(r.date)&&modes.includes(r.mode)&&typeof r.done==='boolean')
 let id=uid();map.set(r.id,id)
 if(r.old){
 let data=migrate({app:'metaprofil',v:2,people:[r.metadata],runs:[r.old]})
 return {...data.runs[0],id}
 }
 check(Array.isArray(r.scope)&&r.scope.every(n=>Number.isInteger(n)&&M(n)&&n!==60)&&new Set(r.scope).size===r.scope.length)
 check(r.model==null||currentModel(r)&&G.valid(r))
 let base=E.build(r.mode,r.scope)
 check(base.length===r.base&&base.length>0&&Array.isArray(r.order)&&base.every((k,j)=>k===r.order[j])&&r.order.length<=scorer(r).limit(r)&&Number.isInteger(r.i)&&r.i>=0&&r.i<r.order.length&&r.a&&typeof r.a==='object'&&Number.isInteger(r.c)&&r.c>=0&&r.c<=10)
 let a={}
 for(let [i,k] of r.order.entries()){
 if(i>=base.length)check(k===scorer(r).next({...r,a,order:r.order.slice(0,i)})&&typeof k==='string')
 let v=r.a[k]
 if(v!=null){
 if(r.mode==='nav'){
 if(r.done||i<r.i)check(validNav(i,v))
 else {
 let typ=navigatorItems[i][2]
 check(validNav(i,v)||typ==='text'&&str(v)||typ==='rank'&&Array.isArray(v)&&v.length===3&&v.every(str)||['ten','rate'].includes(typ)&&Array.isArray(v)&&v.length===M(navigatorItems[i][0]).poles.length&&v.every(x=>x==null||Number.isInteger(x)&&x>=0&&x<=10))
 }
 }else if(r.mode==='int')check(str(v.note)&&Array.isArray(v.counts)&&v.counts.length===M(k).poles.length&&v.counts.every(x=>Number.isInteger(x)&&x>=0&&x<=100000))
 else check(Number.isInteger(v)&&v>=0&&v<=4)
 }
 a[k]=v
 }
 return {...r,a,id}
 })
 let plans=d.plans.map(p=>{
 check(str(p.aim)&&/^\d+-\d+$/.test(p.aim)&&str(p.due)&&str(p.note)&&Number.isInteger(p.target)&&p.target>=0&&p.target<=100&&map.has(p.from))
 let [n,j]=p.aim.split('-').map(Number)
 check(M(n)?.poles[j])
 return {...p,id:uid(),from:map.get(p.from)}
 })
 return {runs,plans}
}
function restore(raw){
 try{
 let imported=validate(JSON.parse(raw))
 check(imported.runs.length)
 if(!confirm(T('Dodati zapise bez brisanja postojećih? Broj zapisa','Dodati zapise bez brisanja postojećih? Broj zapisa')+' · '+imported.runs.length))return
 db.runs=imported.runs.concat(db.runs);db.plans=imported.plans.concat(db.plans);activeTab='all';save();go('history')
 }catch{pop(T('Uvoz nije uspio','Uvoz nije uspeo'),'<p>'+T('Provjeri sadrži li JSON valjanu kopiju s mjerenjima. Postojeći podaci su sačuvani.','Proveri da li JSON sadrži ispravnu kopiju sa merenjima. Postojeći podaci su sačuvani.')+'</p>')}
}
modal.addEventListener?.('close',()=>{if(!modal.open)aiDialog.reset()})
document.addEventListener('input',e=>{
 let t=e.target
 if(t.id==='search'){query=t.value;$('#matches').innerHTML=matches();return}
 if(page!=='test')return
 let r=run(),k=r.order[r.i],a=r.a[k]
 if(t.id==='navtext')change(t.value,false)
 if(t.id==='notes')change({counts:a?.counts||M(k).poles.map(()=>0),note:t.value},false)
 if(t.dataset.rank!=null||t.dataset.time!=null){
 let v=t.dataset.rank!=null?[...(a||['','',''])]:[...(a||[0,0])]
 if(t.dataset.rank!=null)v[t.dataset.rank]=t.value;else v[t.dataset.time]=+t.value
 change(v,false)
 }
})
document.addEventListener('change',async e=>{
 let t=e.target,v=t.value
 switch(t.id){
 case 'aiRaw':case 'aiSensitive':return aiDialog.refresh()
 case 'ctx':$('#custom').hidden=v!=='10';break
 case 'mode':{let data=[$('#person').value,$('#ctx').value,$('#custom').value];setup(v);$('#person').value=data[0];$('#ctx').value=data[1];$('#custom').hidden=data[1]!=='10';$('#custom').value=data[2];break}
 case 'category':category=v;$('#matches').innerHTML=matches();break
 case 'left':left=v;draw();break
 case 'right':right=v;draw();break
 case 'file':if(t.files[0]){let file=t.files[0];t.value='';restore(await file.text())}break
 }
})
document.addEventListener('click',async e=>{
 let el=e.target.closest('[data-a]');if(!el)return
 let [cmd,v,w]=el.dataset.a.split(':'),r=run(),k=r?.order?.[r.i],a=r?.a?.[k]
 if(['home','history','book','compare'].includes(cmd))return go(cmd)
 switch(cmd){
 case 'theme':db.dark=!db.dark;save();draw();break
 case 'language':return pop('Jezik','<div class="stack">'+['hr','sr'].map((l,i)=>btn('lang:'+l,['Hrvatski','Srpski · latinica'][i],l===db.lang?'primary':'soft')).join('')+'</div>')
 case 'lang':db.lang=v;try{localStorage.setItem('mp-lang:'+location.pathname.replace(/index\.html$/,''),v)}catch{}save();modal.close();draw();break
 case 'close':return modal.close()
 case 'about':return pop('Kako radi Metaprofil?', '<p>'+T('Odaberi procjenu i jednu stvarnu situaciju. Za svaku tvrdnju označi u kojoj se mjeri odnosi na tebe. Nema točnih ni pogrešnih odgovora.','Izaberi procenu i jednu stvarnu situaciju. Za svaku tvrdnju označi u kojoj meri se odnosi na tebe. Nema tačnih ni pogrešnih odgovora.')+'</p><p>'+T('Nakon procjene otvori rezultate, usporedi različite situacije i odaberi što želiš isprobati.','Posle procene otvori rezultate, uporedi različite situacije i izaberi šta želiš da isprobaš.')+'</p><small>'+T('Alat za samoprocjenu bez kliničke ili selekcijske primjene.','Alat za samoprocenu bez kliničke ili selekcione primene.')+'</small>'+btn('method','Bayesian–Fuzzy','text','book'))
 case 'differences':return pop(T('Usporedi procjene','Uporedi procene'),modes.slice(0,3).map((m,i)=>'<div class="line"><b>'+name(m)+'</b><p>'+desc(m)+'</p><small>'+mpCount(scopeFor(m).length)+' · '+counted([30,83,171][i],'pitanje','pitanja','pitanja')+' + do '+[5,7,35][i]+' dodatnih pitanja'+'</small>'+(i===2?'<small>'+T('Po izboru još 16 pitanja o osjetljivim temama.','Po izboru još 16 pitanja o osetljivim temama.')+'</small>':'')+btn('setup:'+m,T('Odaberi','Izaberi'),'text')+'</div>').join(''))
 case 'detail':return detail(+v)
 case 'explore':return exploreWidth(+v,+w)
 case 'setup':return setup(v)
 case 'repeat':{
 let prior=get(v);setup(prior.mode);
 if(currentModel(prior)&&$('#gaussWidth'))$('#gaussWidth').value=String(prior.width)
 if($('#extend'))$('#extend').checked=!!prior.extended
 $('#person').value=prior.person;$('#ctx').value=prior.c??10;$('#custom').hidden=$('#ctx').value!=='10';$('#custom').value=prior.ctx
 if($('#sens'))$('#sens').checked=prior.scope.includes(50)
 if($('#extent'))$('#extent').value=prior.scope.length===1?String(prior.scope[0]):prior.scope.length>12?'all':'short'
 break}
 case 'start':return start()
 case 'open':id=v;level=0;selected='';return go(get(v).done?'result':'test')
 case 'tab':activeTab=v;draw();break
 case 'rate':case 'one':change(+v);break
 case 'sub':{let arr=[...(a||M(navigatorItems[r.i][0]).poles.map(()=>null))];arr[+v]=+w;change(arr);break}
 case 'raise':{let arr=[...(a||['','',''])];[arr[v],arr[v-1]]=[arr[v-1],arr[v]];change(arr);break}
 case 'center':change([0,0]);break
 case 'more':case 'less':{let counts=a?.counts||M(k).poles.map(()=>0);counts[v]=Math.max(0,counts[v]+(cmd==='more'?1:-1));change({counts,note:a?.note||''});break}
 case 'back':if(r.i>0){r.i--;save();go('test')}break
 case 'next':case 'skip':return advance(cmd==='skip')
 case 'level':level=+v;draw();break
 case 'expand':root.querySelectorAll('details').forEach(t=>t.open=true);break
 case 'method':return page==='result'&&run()&&!currentModel(run())?method():method31()
 case 'settings':return settings()
 case 'install':
 if(promptEvent){modal.close();await promptEvent.prompt();promptEvent=null;return}
 return pop(T('Instalacija','Instalacija'),'<p>'+T('Otvori HTTPS adresu u pregledniku. U izborniku potraži Instaliraj aplikaciju ili Dodaj na početni zaslon. Na iPhoneu u Safariju odaberi Dijeli pa Dodaj na početni zaslon.','Otvori HTTPS adresu u pregledaču. U meniju potraži Instaliraj aplikaciju ili Dodaj na početni ekran. Na iPhone uređaju u Safariju izaberi Deli pa Dodaj na početni ekran.')+'</p><small>'+T('Samostalnu HTML datoteku nije moguće instalirati kao PWA. Ako je aplikacija već instalirana, otvori je preko njezine ikone.','Samostalni HTML fajl ne može da se instalira kao PWA. Ako je aplikacija već instalirana, otvori je preko njene ikone.')+'</small>')
 case 'update':try{let reg=await window.reg.update();modal.close();if(reg.waiting){navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});reg.waiting.postMessage('apply')}else toast(reg.installing?T('Preuzimanje je u tijeku. Provjeri ponovno.','Preuzimanje je u toku. Proveri ponovo.'):'Nema novih verzija.')}catch{modal.close();toast(T('Provjeri mrežnu vezu.','Proveri mrežnu vezu.'))}break
 case 'backup':return backup(false)
 case 'import':return $('#file').click()
 case 'legacy':return restore(localStorage.getItem(MPData.key)||localStorage.getItem(MPData.oldKey))
 case 'export':return exportMenu(r)
 case 'ai':return aiDialog.show(r)
 case 'aiSave':return aiDialog.saveFile()
 case 'aiLocal':return chooseLocalProfile()
 case 'print':modal.close();root.querySelectorAll('details').forEach(t=>t.open=true);return window.print()
 case 'csv':return csv()
 case 'json':return backup(true)
 case 'pair':left=v;right='';return go('compare')
 case 'transfer':$('#aim').value=v;$('#target').value=w;$('#plan').focus();return
 case 'plan':{
 let target=$('#target'),note=$('#plan')
 if(!target.value||!target.checkValidity())return target.focus()
 if(!note.value.trim())return note.focus()
 db.plans.unshift({id:uid(),from:v,aim:$('#aim').value,target:+target.value,due:$('#due').value,note:note.value.trim()})
 save();draw();toast(T('Plan je spremljen.','Plan je sačuvan.'));break}
 case 'delete':case 'remove':case 'wipe':
 if(confirm(cmd==='wipe'?T('Trajno izbrisati sve lokalne procjene i planove verzije 3.x?','Trajno izbrisati sve lokalne procene i planove verzije 3.x?'):T('Izbrisati zapis i njegove planove?','Izbrisati zapis i njegove planove?'))){
 if(cmd==='wipe'){db.runs=[];db.plans=[]}
 if(cmd==='delete'){db.runs=db.runs.filter(t=>t.id!==v);db.plans=db.plans.filter(p=>p.from!==v)}
 if(cmd==='remove')db.plans=db.plans.filter(p=>p.id!==v)
 save();go(cmd==='wipe'?'home':page)
 }break
 }
})
document.addEventListener('keydown',e=>{
 if(modal.open||page!=='test'||['TEXTAREA','INPUT','SELECT'].includes(e.target.tagName)||e.ctrlKey||e.altKey||e.metaKey)return
 if(/^[0-4]$/.test(e.key)&&measure(run())==='self')change(+e.key)
 if(e.key==='Enter'&&(e.target.tagName!=='BUTTON'||e.target.dataset?.a?.startsWith('rate:'))){e.preventDefault();advance(false)}
})
boot()
