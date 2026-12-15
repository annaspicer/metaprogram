'use strict'
// Shared for Croatian and Serbian displays.
const currentModel=r=>r?.model==='3.1'
const scorer=r=>currentModel(r)?G:E
const versionOf=r=>r.old?'2.1':currentModel(r)?'3.1':'3.0'
const scaleNames=()=>T(['Vrlo slabo','Slabo','Blago','Srednje','Umjereno jako','Jako','Vrlo jako'],['Vrlo slabo','Slabo','Blago','Srednje','Umereno jako','Jako','Vrlo jako'])
const dec=x=>x.toFixed(2).replace('.',',')
const detailedPct=x=>x==null?'—':(100*x).toFixed(1).replace('.',',')+' %'
function modelControls(k){
 if(k==='nav')return ''
 const self=k!=='int'
 const widthChoices=G.widths.map((w,i)=>opt(w,.1,[T('Uske','Uske'),T('Standardne','Standardne'),T('Široke','Široke')][i]+' · σ = '+dec(w))).join('')
 return '<details class="tuning"><summary>'+T('Postavke modela','Podešavanja modela')+' · 3.1</summary><div class="stack line">'+
 '<label>'+T('Širina Gaussovih funkcija','Širina Gausovih funkcija')+'<select id="gaussWidth">'+widthChoices+'</select></label>'+
 '<small>'+T('Širina mijenja preklapanje kategorija. Procjena intenziteta ostaje ista.','Širina menja preklapanje kategorija. Procena intenziteta ostaje ista.')+'</small>'+
 (self?'<label class="row"><input id="extend" type="checkbox">'+T('Više pitanja za nesigurne procjene','Više pitanja za nesigurne procene')+'</label><small>'+T('Najviše ','Najviše ')+({quick:60,standard:188,deep:448}[k])+T(' pitanja. Procjena može završiti ranije ako dodatna pitanja više ne daju korisne informacije.',' pitanja. Procena može da se završi ranije ako dodatna pitanja više ne daju korisne informacije.')+'</small>'+
 '<label class="row"><input id="learn" type="checkbox">'+T('Uključi prethodne procjene iste osobe','Uključi prethodne procene iste osobe')+'</label><small>'+T('Za svaku osobu koristi poseban nadimak. Model povezuje do četiri konteksta te u novom zapisu čuva izračunate početne parametre.','Za svaku osobu koristi poseban nadimak. Model povezuje do četiri konteksta i u novom zapisu čuva izračunate početne parametre.')+'</small>':'')+'</div></details>'
}
function configure(r){
 r.model='3.1'
 r.width=+$('#gaussWidth')?.value||.1
 r.extended=measure(r)==='self'&&!!$('#extend')?.checked
 r.cal={}
 if(measure(r)==='self'&&$('#learn')?.checked){
  const previous=db.runs.filter(t=>currentModel(t)&&t.done&&measure(t)==='self'&&equals(r,t))
   .sort((a,b)=>Date.parse(b.date)-Date.parse(a.date))
  r.cal=G.calibration(r,previous,sameCtx)
 }
}
function normalGraph(p){
 const colors=['#8969cc','#5b85de','#428fa7','#9970d7','#bc60c1','#ca618a','#9d459a']
 let lines=G.centers.map((_,j)=>{
  const points=Array.from({length:101},(_,i)=>(14+i*2.8).toFixed(1)+','+(77-66*G.membership(i/100,p.width)[j]).toFixed(2)).join(' ')
  return '<polyline fill="none" stroke="'+colors[j]+'" stroke-width="1.7" points="'+points+'"/>'
 }).join('')
 let bars=p.bins.map((v,i)=>{const h=66*v/Math.max(...p.bins);return '<rect x="'+(8+i*14)+'" width="12" y="'+(77-h)+'" height="'+h+'" rx="2" fill="#9468dc50"/>'}).join('')
 return '<svg class="bellPlot" viewBox="0 0 310 96" role="img" aria-label="'+T('Raspodjela i sedam Gaussovih funkcija','Raspodela i sedam Gausovih funkcija')+'">'+bars+lines+
 [0,25,50,75,100].map(i=>'<text text-anchor="middle" x="'+(14+2.8*i)+'" y="92" fill="currentColor" font-size="10">'+i+'</text>').join('')+'</svg>'
}
function stats31(p,s,j){
 let t='<small class="interval">'+T('Vjerodostojni interval od 95 %','Interval verodostojnosti od 95 %')+' · '+pct(p.lo)+' – '+pct(p.hi)+' · n = '+p.count+'</small>'
 if(!level)return t
 t+='<small>Fuzzy · '+detailedPct(p.bf)+(s.wins?' · '+T('Vjerojatnost prvog mjesta','Verovatnoća prvog mesta')+' '+detailedPct(s.wins[j]):'')+'</small>'
 if(level<2)return t
 return t+'<div class="expert gauss">'+normalGraph(p)+'<small>'+T('Stupci prikazuju raspodjelu u odnosu na njezin vrh. Linije prikazuju pripadnost.','Stubovi prikazuju raspodelu u odnosu na njen vrh. Linije prikazuju pripadnost.')+'</small><div class="gLevels">'+
 p.mu.map((v,i)=>'<div><span>'+scaleNames()[i]+'</span>'+track(v)+'<b>'+detailedPct(v)+'</b></div>').join('')+'</div>'+
 '<small>σ '+T('funkcije','funkcije')+' = '+dec(p.width)+' · SD = '+detailedPct(Math.sqrt(p.variance))+(p.gain!=null?' · IG = '+dec(p.gain)+' bit':'')+'</small>'+
 (p.cal?'<small>'+T('Prilagođeni prior','Prilagođeni prior')+' · N('+dec(p.cal.mean)+'; '+dec(p.cal.sd)+'²) · '+counted(p.cal.n,'kontekst','konteksta','konteksta')+'</small>':'')+'</div>'
}
function interpretation31(s,r){
 const names=s.poles.flatMap((p,j)=>G.strong(p)?[esc(s.m.poles[j].name)]:[])
 const label=j=>esc(s.m.poles[j].name)
 const missing=s.best==null
 let text=''
 if(missing)text=T('Nedostaju odgovori za potpunu usporedbu.','Nedostaju odgovori za potpuno poređenje.')
 else if(s.low)text=T('Premalo je opažanja da bi se izdvojio vodeći obrazac.','Nema dovoljno zapažanja da bi se izdvojio vodeći obrazac.')
 else if(s.disagree)text=T('Odgovori se razilaze. Provjeri odnose li se na istu situaciju.','Odgovori se razlikuju. Proveri da li se odnose na istu situaciju.')
 else if(s.best>=.90)text=T('Najvjerojatnije prednjači','Najverovatnije prednjači')+' · '+label(s.first)+'.'
 else text=T('Nema dovoljno dokaza za jasnu prednost.','Nema dovoljno dokaza za jasnu prednost.')
 if(!s.low&&!s.disagree&&names.length)text+=' '+(names.length>1?T('Istodobno izraženi obrasci','Istovremeno izraženi obrasci'):'Izražen obrazac')+' · '+names.join(', ')+'.'
 if(s.m.n===35&&s.poles.every(p=>p&&BF.sum(p.mu.slice(0,3))>.6))text+=' '+T('Oba motiva djeluju slabo.','Oba motiva deluju slabo.')
 let evidence=missing?'':'<div class="evidence"><div class="row spread"><b>'+label(s.first)+' · '+T('vjerojatnost prvog mjesta','verovatnoća prvog mesta')+'</b><b>'+detailedPct(s.best)+'</b></div>'+
 (s.poles.length>2?'<small>P('+label(s.first)+' &gt; '+label(s.next)+') = '+detailedPct(s.prob)+'</small>':'')+
 '<small>'+T('Razlika između dviju vodećih procjena u postotnim bodovima','Razlika između dve vodeće procene u procentnim poenima')+' · '+(100*s.D).toFixed(1).replace('.',',')+'</small></div>'
 let tips=s.low||s.disagree||missing||s.best<.90?'':s.poles.flatMap((p,j)=>G.strong(p)&&coaching[s.m.n]?.[j]?[T(...coaching[s.m.n][j])]:[]).map(t=>'<p>'+t+'</p>').join('')
 return '<p>'+text+'</p>'+evidence+tips
}
function modelNotice(r){
 if(!currentModel(r))return '<div class="notice">'+T('Arhivski prikaz','Arhivski prikaz')+' · '+versionOf(r)+' · '+T('Bodovanje je sačuvano.','Bodovanje je sačuvano.')+'</div>'
 if(r.mode==='nav')return ''
 const n=Object.keys(r.cal).length
 return '<div class="modelNote"><b>3.1 · '+T('7 Gaussovih funkcija','7 Gausovih funkcija')+' · σ = '+dec(r.width)+'</b><small>'+
 (r.mode==='int'?T('Zbroj udjela u razgovoru iznosi 100 %.','Zbir udela u razgovoru iznosi 100 %.'):T('Zbroj intenziteta ne mora biti 100 %. ','Zbir intenziteta ne mora biti 100 %. ')+(n?T('Broj orijentacija s prilagođenim priorom','Broj orijentacija sa prilagođenim priorom')+' · '+n:T('Neutralni početni prior.','Neutralni početni prior.')))+
 ' '+T('Vjerojatnost prvog mjesta pokazuje koliko je vjerojatno da je određeni obrazac najizraženiji u skupini. Širi interval znači veću nesigurnost.','Verovatnoća prvog mesta pokazuje koliko je verovatno da je određeni obrazac najizraženiji u grupi. Širi interval znači veću nesigurnost.')+'</small></div>'
}
function method31(){
 pop('Bayesian–Fuzzy 3.1','<div class="explain"><h3>'+T('Intenzitet i nesigurnost','Intenzitet i nesigurnost')+'</h3><p>'+
 T('Postotak prikazuje prosječni procijenjeni intenzitet obrasca. Oznaka n pokazuje broj odgovora ili opažanja. Središnji interval obuhvaća 95 % vjerojatnosti prema modelu. Odgovore od 0 do 4 obrađujemo ordinalnim logističkim modelom. Dodatna pitanja ovise o nesigurnosti i očekivanom dobitku informacija.','Procenat prikazuje prosečan procenjeni intenzitet obrasca. Oznaka n pokazuje broj odgovora ili zapažanja. Centralni interval obuhvata 95 % verovatnoće prema modelu. Odgovore od 0 do 4 obrađujemo ordinalnim logističkim modelom. Dodatna pitanja zavise od nesigurnosti i očekivane informacione dobiti.')+'</p><h3>'+
 T('Sedam Gaussovih funkcija','Sedam Gausovih funkcija')+'</h3><p>'+
 T('Svaki intenzitet pripada kategorijama u različitoj mjeri. Širina σ određuje njihovo preklapanje. Model računa prosječnu pripadnost kroz cijelu raspodjelu i težište fuzzy izlaza.','Svaki intenzitet pripada kategorijama u različitoj meri. Širina σ određuje njihovo preklapanje. Model računa prosečnu pripadnost kroz celu raspodelu i težište fuzzy izlaza.')+'</p><h3>'+
 T('Poredak i kontekst','Poredak i kontekst')+'</h3><p>'+
 T('Za procjenu vjerojatnosti prvog mjesta uspoređujemo jednu orijentaciju sa svim ostalima. Za jasnu prednost traži se barem 90 % uz usklađene odgovore. P(A > B) uspoređuje samo dvije orijentacije. Za intervju računamo udjele opažanja Dirichletovim modelom.','Za procenu verovatnoće prvog mesta poredimo jednu orijentaciju sa svim ostalima. Za jasnu prednost potrebno je bar 90 % uz usklađene odgovore. P(A > B) poredi samo dve orijentacije. Za intervju računamo udele zapažanja Dirihleovim modelom.')+'</p><p>'+
 T('Početna raspodjela (prior) na latentnoj ljestvici jest N(0, 1,35²). Po izboru se prilagođava prethodnim procjenama 3.1 za najviše četiri konteksta istog nadimka. Arhivski rezultati zadržavaju staru metodu.','Početna raspodela (prior) na latentnoj skali je N(0, 1,35²). Po izboru se prilagođava prethodnim procenama 3.1 za najviše četiri konteksta istog nadimka. Arhivski rezultati zadržavaju staru metodu.')+'</p><small>'+
 T('I · intenzitet, D · razlika, B · omjer, H · entropija, U · nesigurnost razlike, C · sličnost ponavljanja, S · stabilnost, F · razlike konteksta.','I · intenzitet, D · razlika, B · odnos, H · entropija, U · nesigurnost razlike, C · sličnost ponavljanja, S · stabilnost, F · razlike konteksta.')+'</small><div class="notice">'+T('Pragovi su radne postavke. Model nije psihometrijski validiran.','Pragovi su radna podešavanja. Model nije psihometrijski validiran.')+'</div></div>')
}

// A read-only view over the saved answers. No duplicate or rescored record.
function exploreWidth(n,width){
 const r=run(),original=rows(r).find(s=>s.m.n===n)
 if(!original||r.old||!G.widths.includes(width))return
 const sample={...r,model:'3.1',cal:r.cal||{},scope:[n],width}
 const s=G.rows(sample,db.lang)[0]
 if(!s)return
 pop(esc(s.m.name)+' · 3.1','<small>'+T('Probni izračun istih odgovora. Izvorni zapis ostaje sačuvan.','Probno izračunavanje rezultata na osnovu istih odgovora. Izvorni zapis ostaje sačuvan.')+'</small><div class="steps line">'+
 G.widths.map(w=>btn('explore:'+n+':'+w,'σ = '+dec(w),w===width?'active':'text')).join('')+'</div>'+
 interpretation31(s,sample)+s.poles.map((p,j)=>p?'<div class="line"><div class="row spread"><b>'+esc(s.m.poles[j].name)+'</b><b>'+detailedPct(p.mean)+'</b></div><small>Fuzzy '+versionOf(r)+' · '+detailedPct(original.poles[j].bf)+' &nbsp; / &nbsp; '+T('Probni','Probni')+' 3.1 · '+detailedPct(p.bf)+'</small>'+normalGraph(p)+'<small>'+scaleNames().map((a,i)=>a+' '+detailedPct(p.mu[i])).join(' · ')+'</small></div>':'').join(''))
}
