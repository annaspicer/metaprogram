# Metaprofil 2.1.1

Ako prikaz ne pokreće skripte, preuzmi ZIP, raspakiraj ga i otvori **index.html** u pregledniku. Svi dijelovi moraju ostati u istoj mapi.

Ako pregled ne pokreće skripte, preuzmi ZIP, raspakuj ga i otvori **index.html** u pregledaču. Sve datoteke moraju ostati u istom direktorijumu.

**Hrvatski · Srpski (latinica)** · Bayesian–Fuzzy · GitHub Pages

[Hrvatski](#hrvatski) · [Srpski](#srpski) · [Model](#model) · [Izvori](#izvori)

## Hrvatski

Metaprofil pomaže u razgovoru o načinu odlučivanja i ponašanju u određenoj situaciji. Sadrži 41 bipolarni obrazac, 18 višepolarnih obrazaca i otvoreno pitanje o vrijednostima. Svi se izračuni izvode u pregledniku.

### Odakle početi

Na početnoj stranici pritisni **Isprobaj model**. Na primjeru obrasca 35 mijenjaj odgovore i promatraj interval i BF indeks. Simulator ne stvara mjerenja. Ako je baza prazna, u **Postavkama** možeš učitati ogledni profil.

| Način | Jezgra od 14 obrazaca | Puni profil od 60 obrazaca |
|---|---:|---:|
| Brza samoprocjena | 33 ocjene i otvoreno pitanje | 115 ocjena i otvoreno pitanje |
| Dubinska samoprocjena | 99 ocjena i otvoreno pitanje | 345 ocjena i otvoreno pitanje |
| Intervju | 14 pitanja | 60 pitanja |

1. Za prvi pokušaj odaberi **Brza samoprocjena → Jezgra**. Unesi nadimak i odaberi konkretan kontekst. Pod **Vlastiti izbor** možeš odabrati samo nekoliko obrazaca.
2. Kod para opisa odaberi položaj između A i B. Za pojedinačne tvrdnje koristi ocjene od 0 do 4. Dubinski par dodaje dvije različite tvrdnje. Kod više polova prolaziš tri kruga. Svaki krug donosi drugačiju tvrdnju za svaki pol.
3. **Pauza** vraća na početnu stranicu. Za nastavak otvori nacrt. Pod **Pregled i završetak** možeš se vratiti na pojedini obrazac. Nepotpuni i preskočeni odgovori ostaju izvan izračuna. Završeno mjerenje možeš ponoviti kao novi zapis.
4. Odaberi obrazac u profilu za pojedinačne Bayesove procjene, 95 % intervale, pet fuzzy pripadnosti i ostale pokazatelje. Otvori **Model** za objašnjenje oznaka.
5. Za usporedbu dovrši još jedno mjerenje istog načina. Za praćenje kroz vrijeme koristi istu osobu u aplikaciji. **Izvoz** nudi JSON, CSV i ispis u PDF putem preglednika.

**Ograničenje.** Metaprofil 2.1 nije psihometrijski validiran. Brojčani rezultati ovise o pretpostavkama modela. Upitnik, pragovi i pitanja za razgovor služe samopromatranju. Ne koristi ih za dijagnozu, zapošljavanje ili ocjenjivanje druge osobe. Za intervju zatraži pristanak.

### Nadogradnja i GitHub Pages

1. U staroj aplikaciji odaberi **Postavke → Preuzmi sigurnosnu kopiju**. Zatvori stare kartice. Kopiju drži izvan repozitorija.
2. Raspakiraj ZIP. Prenesi svih **13 datoteka** izravno u postojeću mapu objave tako da se `index.html` nalazi u njezinu korijenu. Kod nadogradnje zamijeni staru aplikaciju i `sw.js` zajedno. Ako si mijenjao README, prvo usporedi njegove inačice. Zadrži vlastitu datoteku CNAME ako je koristiš.
3. Za postojeći repozitorij na grani `main` možeš otvoriti `https://github.com/VLASNIK/REPOZITORIJ/upload/main` uz svoje nazive. U praznom repozitoriju slijedi poveznicu **uploading an existing file**. Pregledaj izmjene i potvrdi ih porukom `Metaprofil 2.1 – Bayesian-Fuzzy HR i SR`.
4. Ako Pages već radi, zadrži izvor objave. Za novu objavu odaberi **Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save**. Ako koristiš mapu `/docs`, prenesi sadržaj tamo i odaberi nju kao izvor.
5. Nakon objave otvori istu HTTPS adresu u istom profilu preglednika uz mrežnu vezu. Ako se prikaže 2.0, pričekaj da se ažuriranje preuzme pa zatvori sve kartice i instalirane prozore aplikacije te ponovno otvori stranicu. Provjeri oznaku 2.1, broj osoba i mjerenja, promjenu jezika i ponovno otvaranje bez mreže.
6. Za instalaciju na telefonu odaberi dodavanje na početni zaslon u izborniku preglednika. Samostalna HTML verzija služi lokalnom pokretanju i može imati zasebnu ili ograničenu pohranu.

### Podaci i prijenos

- Nema prijave ni sinkronizacije. Podaci nisu šifrirani. Svatko tko koristi isti profil preglednika na istom protokolu, domeni i portu može otvoriti te zapise. Različite putanje na istoj domeni GitHub Pages dijele pohranu. Za privatnost razdvoji profile preglednika.
- Ako nema zapisa `metaprofil.v21`, prilikom pokretanja aplikacija čita staru pohranu `metaprofil.v1` za verzije 1.2 i 2.0. Prva promjena piše u novi ključ. Stari ključ ostaje neizmijenjen čak i nakon brisanja zapisa verzije 2.1. Brisanje svih podataka stranice može ukloniti obje verzije. Napravi kopiju prije promjene uređaja.
- Staru samoprocjenu prenosimo kao brzu, intervju kao intervju. Stari rangovi bez ocjena ostaju čitljivi, bez BF indeksa. Izvorne odgovore računamo po novom modelu. Brojevi iz 2.0 nisu izravno usporedivi s 2.1. Za dubinsku procjenu potrebni su novi odgovori.
- Pod **Postavke → Uvezi kopiju ili profil** učitaj JSON. Potpuna kopija nakon potvrde zamjenjuje sve zapise u 2.1. Jedan profil dodaje zasebnu osobu i mjerenje. Potpuna kopija sadrži i nacrte te bilješke. Izvoz pojedinačnog profila zadano izostavlja obrasce 50–56 i bilješke. Ostaju ime, kontekst i unesene vrijednosti pa ih pregledaj prije dijeljenja.
- **Ne objavljuj kopije, rezultate ili bilješke u javnom repozitoriju.** Ako se pojavi upozorenje o pohrani, preuzmi kopiju prije izlaska. Uređuj podatke u jednoj kartici.

## Srpski

Metaprofil koristi 41 bipolarni obrazac, 18 višepolarnih obrazaca i otvoreno pitanje o vrednostima. Izaberi **SR** u zaglavlju. Jezik možeš da promeniš i tokom merenja. Imena, sopstveni konteksti, beleške i odgovori ostaju u izvornom obliku.

### Prvi koraci

1. Izaberi **Isprobaj model**. Primer se ne čuva. Ako je baza prazna, u **Podešavanjima** možeš da učitaš primer profila.
2. Za početak izaberi **Brza samoprocena → Jezgro**. Unesi ime ili nadimak i konkretnu situaciju. Jezgro ima 14 obrazaca, 33 ocene za brzu ili 99 za dubinsku procenu, uz otvoreno pitanje. Puni profil ima 60 obrazaca, 115 odnosno 345 ocena i otvoreno pitanje. Možeš da izabereš i manji broj obrazaca.
3. Za par opisa izaberi položaj između A i B. Za pojedinačne tvrdnje izaberi ocenu od 0 do 4. Dubinska procena dodaje dve tvrdnje suprotnog smera kod para. Kod više polova postoje tri kruga sa različitim tvrdnjama. U intervjuu beleži zasebne jezičke markere.
4. **Pauza** vraća na početnu stranicu. Otvori nacrt za nastavak. Pre završetka proveri odgovore. Nepotpuni i preskočeni obrasci ne ulaze u obračun.
5. Otvori red u profilu za procene, intervale i fuzzy pripadnosti. **Model** objašnjava oznake. **Poređenje** traži još jedno završeno merenje na isti način. **Izvoz** nudi JSON, CSV i štampu u PDF.

Metaprofil nije psihometrijski validiran. Koristi ga za razgovor i samoposmatranje. Ne koristi rezultate za dijagnozu, zapošljavanje ili ocenjivanje osobe. Za intervju pribavi pristanak.

### GitHub Pages i prenos podataka

1. U prethodnoj verziji otvori **Podešavanja → Preuzmi rezervnu kopiju**. Zatvori stare kartice.
2. Raspakuj ZIP. Prenesi svih 13 datoteka na mesto prethodne verzije, tako da `index.html` bude u korenu objave. Za postojeći repozitorijum otvori `https://github.com/VLASNIK/REPOZITORIJUM/upload/main` sa svojim nazivima. Za prazan repozitorijum koristi **uploading an existing file**. Proveri izmene pre potvrde.
3. Ako Pages već radi, zadrži podešavanja. Za novu objavu izaberi **Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save**.
4. Otvori istu HTTPS adresu u istom profilu pregledača. Ako vidiš staru verziju, sačekaj ažuriranje i zatvori sve prozore aplikacije. Ponovo otvori stranicu i proveri verziju 2.1, broj merenja i rad bez mreže. Za instalaciju koristi meni pregledača.
5. Verzija 2.1 čita staru lokalnu kopiju ako nova još ne postoji. Prethodna samoprocena otvara se kao brza. Rangovi bez ocena ostaju bez BF indeksa. Novi rezultati se računaju iz izvornih odgovora. Raniji zapisi ostaju na starom ključu čak i ako obrišeš sve iz 2.1.
6. U **Podešavanjima** možeš da uvezeš JSON. Potpuna kopija zamenjuje zapise nakon potvrde. Pojedinačni profil dodaje osobu i merenje. Izvoz profila podrazumevano izostavlja obrasce 50–56 i beleške. Ime, kontekst i slobodan tekst proveri pre deljenja.

Aplikacija nema naloge ni sinhronizaciju. Podaci nisu šifrovani. Isti profil pregledača na istom protokolu, domenu i portu deli podatke i na različitim putanjama. Za privatnost koristi odvojene profile pregledača. Samostalni HTML može imati zasebno ili ograničeno čuvanje. Pre promene uređaja ili brisanja podataka sajta preuzmi kopiju. **Ne objavljuj privatne podatke u javnom repozitorijumu.**

## Model

### Samoprocjena / Samoprocena

Za latentnu sklonost θ koristimo normalnu početnu raspodjelu sa sredinom 0 i standardnom devijacijom 1,35. Za odgovor j od 0 do 4 i logističku funkciju σ koristimo

`P(j | θ) = σ((c[j+1] − θ)/0,68) − σ((c[j] − θ)/0,68)`

s granicama `c = [−∞, −1,5, −0,5, 0,5, 1,5, +∞]`. Posterior je proporcionalan umnošku početne gustoće i vjerodostojnosti odgovora. Integracija koristi 801 točku od −8 do 8. Na skali sklonosti x = σ(θ) prikazuju se sredina i kvantili 0,025 i 0,975.

- Kod para je 0 potpuni A, a 4 potpuni B. Za prvi pol model koristi `4 − izbor`. Dubinski dodaje `ocjena A` i `4 − ocjena B`. Drugi pol je 1 − x.
- Kod više polova svaki ima neovisnu procjenu na temelju jedne ili triju ocjena. Nule su valjani odgovori. Sredine ne moraju dati zbroj 1. Nedostajuća ocjena ostavlja obrazac bez rezultata.
- U dodatnoj zajedničkoj procjeni spajaju se tekući i najviše četiri prethodna potpuna odgovora po redoslijedu zapisa, unutar osobe, istog načina i naziva konteksta. Uneseni datumi ne služe sortiranju. Pretpostavka stabilnosti može biti pogrešna. Slične tvrdnje i ponavljanja mogu biti povezani pa intervali mogu biti preuski. Pojedinačni rezultat i izvoz zadržavaju samo aktualno mjerenje.

### Intervju

Simetrični Dirichletov prior s parametrima 1 daje sredinu `(nᵢ+1)/(N+k)` i marginalnu raspodjelu `Beta(nᵢ+1, N−nᵢ+k−1)`. Za svaki odsječak fuzzy funkcije integral se računa iz beta CDF-a i skraćenog prvog momenta. Za ukupni posteriorni parametar iznad 100 007 koristi se normalna aproksimacija intervala i funkcija pripadnosti u sredini uz upozorenje u prikazu. Broj markera 0 ne daje rezultat. Ponavljanje iste izjave može umjetno povećati preciznost.

### Fuzzy

Pet funkcija pripadnosti ima oblik `μᵢ(x) = max(0, 1 − |4x − i|)`, za i od 0 do 4. Svaki pol daje očekivane pripadnosti `hᵢ = E[μᵢ(x) | odgovori]`. Mamdanijeva pravila koriste minimum za odsijecanje izlaznih trokuta i maksimum za spajanje. Trokuti imaju središta 0,1 + 0,2i i poluširinu 0,1. Normalizirano težište iznosi `Σ(i wᵢ)/(4 Σ wᵢ)`, pri čemu je `wᵢ = hᵢ(2 − hᵢ)`. BF je apsolutna razlika tih dvaju rezultata za polove s najvišim Bayesovim sredinama. Ako su sredine jednake, BF je nula.

| Primjer za obrazac 35 | Sredina prvog pola | 95 % interval | BF | U |
|---|---:|---:|---:|---:|
| Brza, odabir A | 76,2 | 33,8 – 96,9 | 51,2 | 33,5 |
| Dubinska, A i ocjene 4 i 0 | 88,8 | 69,5 – 98,2 | 76,0 | 15,1 |
| Intervju, markeri 3 i 1 | 66,7 | 28,4 – 94,7 | 32,6 | 35,6 |

### Pokazatelji

Izračun koristi skalu 0–1. Prikaz množi rezultate sa 100 osim fuzzy pripadnosti. Neka su a i b dvije vodeće sredine, a ≥ b.

| Oznaka | Hrvatski / Srpski | Definicija |
|---|---|---|
| D | Razlika | a − b |
| I | Vrh | a |
| B | Ravnoteža | b / a |
| H | Entropija | Shannonova entropija normaliziranih sredina podijeljena s ln(k) |
| U | Nesigurnost | Posteriorna standardna devijacija razlike dvaju fiksno odabranih polova, prije fuzzy transformacije |
| C | Dosljednost / Doslednost | Prosječna sličnost prema drugim završenim mjerenjima u istom kontekstu |
| F | Promjena / Promena | Prosjek udaljenosti prema drugim kontekstima, jednaka težina svakog konteksta |

U je za samoprocjenu para dvostruka standardna devijacija prvog pola, za samostalne polove korijen zbroja varijanci, za intervju `√((a+b−D²)/(N+k+1))`. Izbor vodećih polova nije uključen u U. C i F koriste istu osobu i način. Usporedba koristi fuzzy Jaccard `Σ min(xᵢ,yᵢ) / Σ max(xᵢ,yᵢ)` na Bayesovim sredinama. Udaljenost je 1 umanjeno za sličnost. Crtica označuje nedostupnu mjeru.

Za prijedloge se traži D > 0,25 i barem tri markera kod intervjua. U dubinskoj procjeni raspon od tri ili četiri boda među jednako usmjerenim ocjenama bilo kojeg pola isključuje prijedlog. Deset kombinacijskih pravila koristi najmanji BF uključenih obrazaca. Parametri modela, broj tvrdnji i pragovi autorske su radne pretpostavke. Nema normativnog uzorka ni dokaza o pouzdanosti ili valjanosti ovog upitnika.

## Razvoj i provjera / Razvoj i provera

Nisu potrebni npm paketi ni izgradnja prije objave. `app.js` upravlja sučeljem, `app.css` prikazom, `catalog.js` sadrži oba jezika, `model.js` matematiku, a `data.js` provjeru formata i prijenos. `sw.js` sprema samo javne datoteke aplikacije. Pri izmjeni bilo kojeg dijela aplikacije promijeni oznaku CACHE u `sw.js` radi ažuriranja predmemorije.

`node test.cjs` pokreće provjere izračuna i podataka. Za pokretanje lokalnog poslužitelja u raspakiranoj mapi koristi `python -m http.server 8000 --bind 127.0.0.1` i otvori [lokalnu adresu](http://127.0.0.1:8000/).

## Izvori

- [Stan User’s Guide, ordered logistic regression](https://mc-stan.org/docs/stan-users-guide/regression.html)
- [The Book of Statistical Proofs, multinomial posterior](https://statproofbook.github.io/P/mult-post.html)
- [Zadeh, Fuzzy sets, 1965](https://doi.org/10.1016/S0019-9958%2865%2990241-X)
- [Mamdani i Assilian, 1975](https://doi.org/10.1016/S0020-7373%2875%2980002-2)
- [MathWorks, Fuzzy Inference Process](https://www.mathworks.com/help/fuzzy/fuzzy-inference-process.html)
- [Sturt i sur., 2012, pregled učinaka NLP-a na zdravstvene ishode](https://pmc.ncbi.nlm.nih.gov/articles/PMC3481516/). Pregled nije evaluacija Metaprofila.
- [GitHub Pages, izvor objave](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
