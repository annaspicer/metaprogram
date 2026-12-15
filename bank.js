'use strict';
// Preserve all original IDs and response semantics for the 1.x/2.x reader.
const langText=(s,l)=>s.replace(/\[([^|\]]+)\|([^\]]+)\]/g,(_,a,b)=>l==='sr'?b:a)
const additions=[
['Perspektiva','Iz [kojeg kuta|kog ugla] promatraš situaciju?','31',
'Vlastita;Polazim od svojih potreba i dojma.;[Prvo provjerim što osjećam.|Prvo proverim šta osećam.]',
'Tuđa;Zamišljam kako je drugoj osobi u toj situaciji.;Pokušavam opisati događaj iz tuđeg [kuta|ugla].',
'Promatrač;Odmaknem se i pratim odnos svih sudionika.;Gledam događaj kao da ga pratim na snimci.'],
['Strategija uspjeha','[Što ti prvo privuče pažnju na projektu?|Šta prvo privuče tvoju pažnju na projektu?]','33',
'Vizija;Zamišljam kako bi projekt mogao izgledati.;Smišljam nove pravce razvoja.',
'Realizacija;Ideju brzo pretvaram u zadatke.;Odmah tražim prvi izvediv korak.',
'Kontrola kvalitete;Tražim slaba mjesta u prijedlogu.;Provjeravam odgovara li rezultat kriterijima.'],
['Radna orijentacija','[Što ti je važno u zajedničkom radu?|Šta ti je važno u zajedničkom radu?]','34',
'Odnos;Važno mi je kako se ljudi slažu dok rade.;Posvećujem pažnju atmosferi u timu.',
'Zadatak;Pratim napredak prema dogovorenom rezultatu.;U razgovoru se vraćam na zadatak.'],
['Stil razmišljanja','[Što ti pomaže razumjeti novi pojam?|Šta ti pomaže da razumeš novi pojam?]','37',
'Apstraktno;Tražim opći princip iza događaja.;Lako razmišljam pomoću simbola.',
'Konkretno;Oslanjam se na primjere iz prakse.;Tražim opipljiv dokaz za ideju.'],
['Reakcija na prijedlog','Kako odgovaraš na tuđu ideju?','37',
'Slaganje;Ističem dijelove s kojima se slažem.;Tražim kako nadograditi tuđu ideju.',
'Protivljenje;Ispitujem argumente protiv prijedloga.;Provjeravam ideju tražeći protuprimjer.'],
['Način provjere','Kako se uvjeriš da nešto radi?','38',
'Gledanje;Želim vidjeti demonstraciju.;Gledam kako drugi koriste rješenje.',
'Slušanje;Pomaže mi usmeno objašnjenje.;Tražim da mi netko ispriča svoje iskustvo.',
'Čitanje;Čitam pisane dokaze.;Prije odluke proučavam dokumentaciju.',
'Isprobavanje;Želim samostalno isprobati postupak.;Prije odluke napravim mali pokus.'],
['Stil rukovođenja','Kako usmjeravaš sebe i druge?','40',
'Usmjeravanje;Raspoređujem zadatke za sebe i druge.;Govorim timu kako podijeliti posao.',
'Samorefleksija;Usmjeravam svoj rad i ostavljam drugima slobodu.;Samostalno procjenjujem svoje obaveze.',
'Podučavanje;Lakše usmjerim druge nego sebe.;Drugima dajem upute dok još tražim vlastiti smjer.',
'Suzdržano vodstvo;Vidim što treba učiniti, ali oklijevam davati upute.;Čekam da me pitaju za savjet.',
'Uz mentorstvo;Tražim da mi netko pomogne odrediti korake.;Trebam vodstvo da razjasnim uloge.'],
['Redoslijed usporedbe','[Što primjećuješ i kojim redom?|Šta primećuješ i kojim redom?]','27–28',
'Samo sličnosti;Kod usporedbe ostajem na zajedničkim crtama.;Opisujem samo ono što je isto.',
'Sličnosti pa razlike;Prvo tražim zajedničko pa odstupanja.;Nakon sličnosti nabrajam razlike.',
'Razlike pa sličnosti;Prvo tražim odstupanja pa zajedničko.;Nakon razlika nabrajam sličnosti.',
'Samo razlike;Uspoređujem samo po razlikama.;Zadržim se na onome što je različito.'],
['Razina aktivnosti','Kada obično kreneš u akciju?','28–29',
'Preaktivno;Djelujem prije nego što se pojavi potreba.;Unaprijed pripremam rješenja.',
'Aktivno;Na novu potrebu reagiram odmah.;Brzo krećem čim dobijem zadatak.',
'Reaktivno;Pričekam dok ne osjetim pritisak roka.;Prvo dugo analiziram pa tek onda djelujem.',
'Nereaktivno;Zadržavam vlastiti ritam unatoč vanjskom poticaju.;Mogu pustiti da zahtjev prođe bez odgovora.'],
['Vrsta vrijednosti','Kako biraš ono što ti je važno?','32',
'Temeljne;Vodim se načelima čak i kad nemam konkretan cilj.;Važno mi je kako postupam putem.',
'Ciljne;Vodim se stanjem koje želim postići.;Birajući smjer mislim na željeni ishod.']
]
function localize(s,l){
 s=langText(s,l)
 if(l==='hr')return s
 const pairs={'Iz kojeg kuta':'Iz kog ugla','izbjeći':'izbeći','funkcioniraš':'funkcionišeš','cjeline':'celine','primjećuješ':'primećuješ','na crti':'na liniji','utječe':'utiče','projekt?':'projekat?','prisjeti':'priseti','dio projekta':'deo projekta','kvalitetu':'kvalitet','kriterijima':'kriterijumima','Trebam vodstvo':'Potrebno mi je vođstvo','podučavanje':'obučavanje','Vidim što':'Vidim šta','tuđeg ugla':'tuđeg ugla','vlastit':'sopstven','dojma':'utiska','promatrač':'posmatrač','promatraš':'posmatraš','sudionika':'učesnika','snimci':'snimku','uspjeha':'uspeha','projekt ':'projekat ','izvediv':'izvodljiv','kvalitete':'kvaliteta','mjesta':'mesta','prijedlog':'predlog','provjer':'prover','opći':'opšti','primjer':'primer','dijelove':'delove','protu':'kontra','uvjeriš':'uveriš','vidjeti':'videti','rješenj':'rešenj','netko':'neko','prije':'pre','pokus':'eksperiment','usmjer':'usmer','podijeliti':'podeliti','procjen':'procen','podučavanje':'obučavanje','upute':'uputstva','smjer':'smer','Što':'Šta','oklijevam':'oklevam','savjet':'savet','redoslijed':'redosled','usporedbe':'poređenja','uspoređujem':'poredim','razina':'nivo','djelujem':'delujem','unaprijed':'unapred','reagiram':'reagujem','pričekam':'sačekam','osjetim':'osetim','unatoč vanjskom poticaju':'uprkos spoljašnjem podsticaju','zahtjev':'zahtev','vrijednosti':'vrednosti','temeljne':'osnovne','ovdje':'ovde','gdje':'gde','vrijeme':'vreme','uvijek':'uvek','ocijeni':'oceni','odaberi':'izaberi','dvije':'dve','sljedeć':'sledeć','osjeć':'oseć','vještin':'veštin','željeni':'željeni','surad':'sarad','tjed':'nedelj','promjen':'promen','bilješk':'belešk','riječ':'reč','savjet':'savet','ciljane':'ciljne'}
 for(let [a,b] of Object.entries(pairs))s=s.replaceAll(a,b).replaceAll(a[0].toUpperCase()+a.slice(1),b[0].toUpperCase()+b.slice(1))
 return s
}
const sources={3:'34',4:'27–28',23:'24',24:'26',29:'32',30:'35',34:'39',35:'23',36:'25',39:'30',57:'36',60:'32'}
const banks={}
for(const l of ['hr','sr']){
 let items=banks[l]=MPBank[l].m.slice()
 additions.forEach(([name,q,src,...lines],i)=>{
 const poles=lines.map(r=>{
 let [name,st,more]=localize(r,l).split(';')
 return {name,st,more,mk:name.toLowerCase(),inf:more}
 })
 items.push({n:i+61,cat:'N',catName:'Navigator',name:localize(name,l),opis:localize(q,l),q:localize(q,l),src,poles,type:'multi',extra:poles.map(p=>[p.more])})
 })
}
const modes=['quick','standard','deep','nav','int']
const quickIds=[35,23,36,3,24,61,62,63,69,68,64,65]
const standardIds=quickIds.concat([1,4,6,14,16,18,22,26,29,30,34,37,43,46,47,57,66,67,70])
function scopeFor(mode,sensitive=false){
 if(mode==='quick'||mode==='int')return quickIds
 if(mode==='standard')return standardIds
 return banks.hr.filter(m=>m.n!==60&&(sensitive||!m.sens)).map(m=>m.n)
}
// Navigator keeps answers in their own measurement units.
const navigatorItems=[
[60,'Zapiši četiri stvari koje želiš na poslu i zašto su ti važne.','text'],
[35,'Kad biraš auto, koliko te privlači udobna vožnja, a koliko želiš izbjeći kvarove?','rate'],
[23,'Kako znaš da je posao dobro obavljen? Ocijeni oba izvora potvrde.','rate'],
[61,'Iz kojeg kuta obično promatraš razgovor u kojem postoji neslaganje?','one'],
[66,'Kako najlakše provjeriš kvalitetu nove usluge?','one'],
[34,'Kada imaš dovoljno dokaza da se možeš osloniti na nekoga?','one'],
[69,'Stiže novi zadatak. Kako započinješ?','one'],
[30,'U kakvom radnom okruženju najbolje funkcioniraš?','one'],
[39,'Biraš restoran. Koja ti je stavka najvažnija?','one',[0,1,2,3,5]],
[39,'Koja ti je druga po važnosti?','second',[0,1,2,3,5]],
[3,'Za novi projekt ocijeni koliko ti treba pregled cjeline, a koliko pojedinosti.','rate'],
[68,'Pogledaj oblike. Što primjećuješ i kojim redom?','shapes'],
[58,'Rasporedi prošlost i budućnost oko sadašnjeg trenutka na crti.','timeline'],
[57,'Koje vrijeme najviše utječe na tvoje odluke?','one',[0,1,2]],
[57,'Koje vrijeme najmanje utječe na tvoje odluke?','second',[0,1,2]],
[36,'Kako pripremaš novi projekt? Ocijeni oba pristupa.','rate'],
[63,'Prisjeti se dobrog radnog dana. Koliko su ti bili važni odnosi, a koliko zadaci?','rate'],
[62,'Koji te dio projekta najviše privlači?','one'],
[60,'Poredaj tri vrijednosti u karijeri, od najvažnije.','rank'],
[60,'Koja tri očekivanja imaš od posla i zašto?','text'],
[29,'Ocijeni jačinu svakog motiva u grupi.','ten']
]
// Prompts describe possible uses and tradeoffs. They are never diagnostic labels.
const coaching={
 35:[['Cilj ti može dati jasan pravac. Provjeri što bi te moglo zaustaviti i pripremi rezervni korak.','Cilj ti može dati jasan pravac. Proveri šta bi moglo da te zaustavi i pripremi rezervni korak.'],['Uočavanje rizika pomaže u pripremi. Uz svaku prepreku imenuj ishod koji želiš postići.','Uočavanje rizika pomaže u pripremi. Uz svaku prepreku navedi ishod koji želiš da postigneš.']],
 23:[['Vlastiti kriteriji olakšavaju samostalan rad. Prije važne odluke zatraži i vanjsku provjeru.','Sopstveni kriterijumi olakšavaju samostalan rad. Pre važne odluke zatraži i spoljnu proveru.'],['Povratne informacije pomažu u učenju. Prvo zapiši vlastitu ocjenu da je možeš usporediti s tuđom.','Povratne informacije pomažu u učenju. Prvo zapiši sopstvenu ocenu da možeš da je uporediš sa tuđom.']],
 36:[['Traženje opcija otvara nove putove. Odredi rok za izbor i prvi korak.','Traženje opcija otvara nove puteve. Odredi rok za izbor i prvi korak.'],['Procedure olakšavaju ponavljanje uspješnog rada. Provjeri u kojim uvjetima treba promijeniti postupak.','Procedure olakšavaju ponavljanje uspešnog rada. Proveri u kojim uslovima treba promeniti postupak.']],
 3:[['Pregled cjeline pomaže u usmjeravanju. Prije odluke provjeri važan detalj.','Pregled celine pomaže u usmeravanju. Pre odluke proveri važan detalj.'],['Preciznost pomaže otkriti propuste. Zastani i sažmi svrhu u jednoj rečenici.','Preciznost pomaže da otkriješ propuste. Zastani i sažmi svrhu u jednoj rečenici.']],
 62:[['Zamišljanje ishoda pomaže ti prepoznati prilike. Pretvori ideju u jedan pokus.','Zamišljanje ishoda pomaže da prepoznaš prilike. Pretvori ideju u jedan eksperiment.'],['Brz početak pretvara ideju u rad. Prvo utvrdi kako ćeš prepoznati uspjeh.','Brz početak pretvara ideju u rad. Prvo utvrdi kako ćeš prepoznati uspeh.'],['Provjera kvalitete otkriva propuste. Unaprijed odredi kada je rezultat dovoljno dobar.','Provera kvaliteta otkriva propuste. Unapred odredi kada je rezultat dovoljno dobar.']],
 63:[['Briga o odnosima olakšava suradnju. Na kraju razgovora dogovori rok i odgovornost.','Briga o odnosima olakšava saradnju. Na kraju razgovora dogovori rok i odgovornost.'],['Jasan zadatak pomaže pri raspodjeli posla. Provjeri i kako se ljudi osjećaju u svojim ulogama.','Jasan zadatak pomaže pri raspodeli posla. Proveri i kako se ljudi osećaju u svojim ulogama.']]
}
