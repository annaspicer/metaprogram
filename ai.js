'use strict'
// Explicit allowlist. Only controlled vocabulary, catalogue labels and numbers
// may cross this boundary. Do not spread run, person, answer, score or plan objects.
const AIExport=(()=>{
 const filename='Metaprofil-AI.json'
 const score=x=>Number.isFinite(x)?Math.round(1000*x)/10:null
 const bounded=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max
 const allowed=(n,sensitive)=>Number.isInteger(n)&&M(n)&&n!==60&&(sensitive||(!M(n).sens&&(n<50||n>56)))
 const eligible=r=>r?.done===true&&(!r.old||r.old.done===true)&&modes.includes(r.mode)
 const format='metaprofil-ai/1'
 function situationRows(r){
  const list=[]
  navigatorItems.forEach(([n,q,kind],i)=>{
   if(!['one','second','shapes','timeline','ten','rate'].includes(kind))return
   let v=r.a[i]
   if(v==null||!validNav(i,v))return
   const m=M(n)
   const item={item:i+1,mp:n,dimension:m.name,kind}
   if(currentModel(r))item.prompt=L(q)
   if(kind==='timeline'){
    item.range=[-10,10];item.past=v[0];item.future=v[1]
   }else if(kind==='rate'||kind==='ten'){
    item.range=kind==='ten'?[1,10]:[0,4]
    item.ratings=m.poles.map((p,j)=>({orientation:p.name,value:v[j]}))
   }else item.choice=m.poles[v].name
   list.push(item)
  })
  return list
 }
 function selfItems(r,sensitive){
  const items=[]
  for(const k of r.order){
   if(typeof k!=='string'||!/^\d{1,2}-\d-\d$/.test(k))continue
   const [n,j,t]=k.split('-').map(Number)
   if(!allowed(n,sensitive)||!M(n).poles[j])continue
   const code=[n,j,t].join('-')
   if(k!==code||!r.scope.includes(n))continue
   const v=r.a[code]
   if(v!==null&&!bounded(v,0,4))throw Error('rating')
   const item={item:code,mp:n,orientation:M(n).poles[j].name,phase:t?'adaptive':'base',rating:v}
   if(currentModel(r))item.statement=E.statement(code,db.lang)
   items.push(item)
  }
  return items
 }
 function build(r,options={}){
  if(!eligible(r))throw Error('unfinished')
  const sensitive=options.sensitive===true
  const details=options.details===true&&!r.old&&r.mode!=='nav'
  const out={
   format,model:versionOf(r),catalog_version:'3.1.2',wording_at_start:r.wording==='3.1.2'?'3.1.2':'unknown',label_language:db.lang==='sr'?'sr-Latn':'hr',
   mode:r.mode,content:r.mode==='nav'?'structured_choices':details?'scores_and_numeric_items':'scores',
   interpretation:T('Jedna samoprocjena ili jedan razgovor. Nema populacijskih normi. Rezultati ne služe dijagnostici. Vrijednosti koje nedostaju nisu nule.','Jedna samoprocena ili jedan razgovor. Nema populacionih normi. Rezultati ne služe dijagnostici. Vrednosti koje nedostaju nisu nule.')
  }
  if(r.mode==='nav'){
   out.items=situationRows(r)
   out.interpretation=T('Samo strukturirani odgovori, bez slobodnog teksta i bodovanja. Sredina vremenske crte je 0. Ljestvice se mogu razlikovati.','Samo strukturirani odgovori, bez slobodnog teksta i bodovanja. Sredina vremenske linije je 0. Skale mogu da se razlikuju.')
   return out
  }
  const scope=r.scope.filter(n=>allowed(n,sensitive))
  // Re-score using only this session. This avoids inferring past measurements
  // from per-person priors and makes a self-report interpretable on its own.
  const source=currentModel(r)?{...r,scope,cal:{}}:{...r,scope}
  const list=rows(source)
  out.measure=r.mode==='int'?T('Udjeli opaženih obrazaca prema Dirichletovu modelu.','Udeli uočenih obrazaca prema Dirihleovom modelu.'):r.old?'Model 2.1':T('Intenziteti se procjenjuju zasebno. Zbroj postotaka ne mora biti 100 %.','Intenziteti se procenjuju zasebno. Zbir procenata ne mora biti 100 %.')
  out.units=T('Rezultati, granice intervala od 95 %, vjerojatnosti i stupnjevi pripadnosti izraženi su u postocima od 0 do 100. P_first je vjerojatnost prvog mjesta u metaprogramu prema modelu.','Rezultati, granice intervala od 95 %, verovatnoće i stepeni pripadnosti izraženi su u procentima od 0 do 100. P_first je verovatnoća prvog mesta u metaprogramu prema modelu.')
  out.prior=r.mode==='int'?'Dirichlet(1,...,1)':T('Početna raspodjela na latentnoj ljestvici je N(0, 1,35²). Ranije procjene nisu uključene u izračun.','Početna raspodela na latentnoj skali je N(0, 1,35²). Ranije procene nisu uključene u izračunavanje rezultata.')
  if(currentModel(r)){
   if(!G.widths.includes(r.width))throw Error('width')
   out.gaussian_sigma=r.width
   out.membership_order=scaleNames()
  }
  out.dimensions=list.map(s=>{
   const dimension={mp:s.m.n,dimension:s.m.name}
   dimension.orientations=s.m.poles.map((pole,j)=>{
    let p=s.poles[j]
    const entry={orientation:pole.name}
    if(!p)return {...entry,missing:true}
    entry.intensity_pct=score(p.mean)
    entry.credible95_pct=[score(p.lo),score(p.hi)]
    entry.fuzzy_pct=score(p.bf)
    if(s.wins)entry.P_first_pct=score(s.wins[j])
    if(s.modern){
     entry.memberships_pct=p.mu.map(score)
     if(r.mode!=='int')entry.n=p.count
    }
    if(details&&r.mode==='int'){
     const count=r.a[s.m.n]?.counts?.[j]
     if(!bounded(count,0,100000))throw Error('count')
     entry.observations=count
    }
    return entry
   })
   if(s.disagree)dimension.inconsistent_responses=true
   if(s.low)dimension.few_observations=true
   return dimension
  })
  if(details&&r.mode!=='int'){
   out.items=selfItems(r,sensitive)
   out.response_scale=scale()
   out.design={
    order:T('Nakon filtriranja zadržan je redoslijed prikaza. Osnovne tvrdnje prethode dodatnima. Vrijednost null označava preskočenu tvrdnju. Oznake se odnose samo na tvrdnje.','Posle filtriranja zadržan je redosled prikaza. Osnovne tvrdnje prethode dodatnim tvrdnjama. Vrednost null označava preskočenu tvrdnju. Oznake se odnose samo na tvrdnje.'),
    selection:currentModel(r)?T('Prema nesigurnosti procjene i očekivanom informacijskom dobitku','Prema nesigurnosti procene i očekivanoj informacionoj dobiti'):T('Prema očekivanom informacijskom dobitku','Prema očekivanoj informacionoj dobiti'),
    selection_used_history:currentModel(r)&&Object.keys(r.cal).length>0,
    extended:r.extended===true,
    cutpoints:[-1.5,-.5,.5,1.5],logistic_scale:.68
   }
  }
  return out
 }
 return {filename,build,eligible}
})()

function exportMenu(r){
 const regular=T('PDF, CSV i potpuni JSON mogu sadržavati ime, bilješke i druge privatne podatke.','PDF, CSV i potpuni JSON mogu sadržati ime, beleške i druge privatne podatke.')
 pop('Izvoz','<div class="stack">'+(AIExport.eligible(r)?
 btn('ai','Izvoz za AI','primary','lock')+'<small>'+T('Jedna procjena bez imena i slobodnog teksta. Sadržaj možeš pregledati prije preuzimanja.','Jedna procena bez imena i slobodnog teksta. Sadržaj možeš pregledati pre preuzimanja.')+'</small>':'')+
 '<div class="line"><b>'+T('Osobne datoteke','Lični fajlovi')+'</b><small>'+regular+'</small></div>'+
 btn('print',T('Ispis / PDF','Štampa / PDF'))+btn('csv','CSV · Rezultati')+btn('json',T('JSON · Cijeli zapis','JSON · Ceo zapis'))+'</div>')
}

const aiDialog=(()=>{
 let active=null,preview=''
 function reset(){active=null;preview=''}
 function show(r){
  reset()
  if(!AIExport.eligible(r))return
  active=r
  const choices=r.mode==='nav', counts=r.mode==='int'
  const containsSensitive=r.scope.some(n=>n>=50&&n<=56)
  const personal=currentModel(r)&&Object.keys(r.cal).length>0
  const wording=r.wording==='3.1.2'?'':'<small>'+T('Prikazuje se tekst iz sadašnjeg kataloga. Izvorne formulacije mogu se razlikovati.','Prikazuje se tekst iz sadašnjeg kataloga. Prvobitne formulacije mogu da se razlikuju.')+'</small>'
  const rawLabel=counts?T('Uključi broj opažanja','Uključi broj zapažanja'):T('Uključi brojčane odgovore za kalibraciju','Uključi brojčane odgovore za kalibraciju')
  pop('Izvoz za AI','<div class="stack aiBox"><div><b>'+name(r.mode)+' · '+versionOf(r)+'</b><small>'+
   (choices?T('Uključeni su samo odabiri i brojčane ocjene.','Uključeni su samo izbori i brojčane ocene.'):T('Sažetak jednog testa s rezultatima i rasponima nesigurnosti.','Sažetak jednog testa sa rezultatima i rasponima nesigurnosti.'))+'</small></div>'+
   wording+(choices||r.old?'':'<label class="row"><input type="checkbox" id="aiRaw">'+rawLabel+'</label>')+
   (containsSensitive?'<label class="row"><input type="checkbox" id="aiSensitive">'+T('Uključi osjetljive teme 50–56','Uključi osetljive teme 50–56')+'</label>':'')+
   (personal?'<small>'+T('Za izvoz ponovno računamo rezultat bez ranijih mjerenja. Može se razlikovati od prikaza u aplikaciji.','Za izvoz ponovo računamo rezultat bez ranijih merenja. Može se razlikovati od prikaza u aplikaciji.')+'</small>':'')+
   '<div class="notice">'+T('Izostavljeni su ime, identifikatori osobe i testa, vrijeme, kontekst, bilješke, slobodni tekst i planovi. Kombinacija odgovora ipak može biti prepoznatljiva.','Izostavljeni su ime, identifikatori osobe i testa, vreme, kontekst, beleške, slobodan tekst i planovi. Kombinacija odgovora ipak može biti prepoznatljiva.')+'</div>'+
   '<small id="aiInfo" role="status"></small><details class="tuning"><summary>'+T('Pregled cijele datoteke','Pregled celog fajla')+'</summary><pre id="aiPreview" tabindex="0"></pre></details>'+
   btn('aiSave','Preuzmi '+AIExport.filename,'primary','download','id="aiDownload" disabled')+
   '<small>'+T('Datoteka ostaje na uređaju. Ti odlučuješ želiš li je priložiti u razgovoru s AI-jem.','Fajl ostaje na uređaju. Ti odlučuješ da li želiš da ga priložiš u razgovoru sa AI sistemom.')+'</small></div>')
  refresh()
 }
 function refresh(){
  if(!active||!$('#aiDownload'))return
  preview=''
  $('#aiDownload').disabled=true
  $('#aiPreview').textContent=''
  try{
   const obj=AIExport.build(active,{details:!!$('#aiRaw')?.checked,sensitive:!!$('#aiSensitive')?.checked})
   if(!(obj.dimensions?.length||obj.items?.some(o=>o.rating!==null)))throw Error('empty')
   preview=JSON.stringify(obj,null,2)
   $('#aiPreview').textContent=preview
   $('#aiInfo').textContent=[obj.dimensions?.length?mpCount(obj.dimensions.length):'',obj.items?.length?itemCount(obj.items.length):'',Math.ceil(new Blob([preview]).size/1024)+' KB'].filter(Boolean).join(' · ')
   $('#aiDownload').disabled=false
  }catch{
   $('#aiInfo').textContent=T('Nema prikladnih podataka za odabrani izvoz.','Nema odgovarajućih podataka za izabrani izvoz.')
  }
 }
 function saveFile(){
  if(!active||!preview||!$('#aiDownload')||$('#aiDownload').disabled)return
  download(AIExport.filename,preview)
  modal.close();reset()
 }
 return {show,refresh,saveFile,reset}
})()


// Optional offline conversion of one previously exported JSON profile.
// Parsing stays in memory. This path never imports records into IndexedDB.
function chooseLocalProfile(){
 const picker=document.createElement('input')
 picker.type='file'
 picker.accept='.json,application/json'
 picker.addEventListener('change',async()=>{
  const f=picker.files[0]
  if(!f)return
  try{
   const r=readLocalProfile(await f.text())
   aiDialog.show(r)
  }catch{
   pop('Izvoz za AI','<p>'+T('Odaberi JSON jedne završene procjene. Za kopiju s više profila koristi lokalni uvoz, zatim otvori samo željeni rezultat.','Izaberi JSON jedne završene procene. Za kopiju sa više profila koristi lokalni uvoz, zatim otvori samo željeni rezultat.')+'</p>'+btn('aiLocal',T('Odaberi datoteku','Izaberi fajl'),'primary'))
  }
 },{once:true})
 picker.click()
}
function readLocalProfile(raw){
 const data=JSON.parse(raw)
 if((data?.prijenos??data)?.runs?.length!==1)throw Error('single profile only')
 const parsed=validate(data)
 if(parsed.runs.length!==1||!AIExport.eligible(parsed.runs[0]))throw Error('incomplete')
 return parsed.runs[0]
}

