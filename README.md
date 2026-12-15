# Metaprofil 3.0

Dvojezična PWA za osobnu samoprocjenu i razgovor. Uključuje katalog od 70 metaprograma, pet načina rada, usporedbu konteksta, planove i izvještaje. Aplikacija radi bez vanjskih biblioteka, analitike ili poslužitelja za odgovore. Sučelje je dostupno na hrvatskom i srpskom jeziku, latinicom.

## Prvo pokretanje i GitHub Pages

1. U verziji 2.1.1 preuzmi sigurnosnu kopiju prije promjene adrese. Ne stavljaj svoje JSON kopije u repozitorij.
2. Raspakiraj ZIP. Ako želiš zadržati 2.1.1, koristi novu mapu `v3` ili poseban repozitorij. U odabranu mapu prenesi raspakirane datoteke zajedno. Na vrhu moraju biti index.html, sw.js i manifest.webmanifest. Ne treba npm ni postupak izgradnje.
3. Na GitHub Pages posluži granu i mapu koja sadrži aplikaciju. Ako je izvor korijen grane main, a stavio si datoteke u v3, za repozitorij annaspicer/metaprogram putanja bi bila https://annaspicer.github.io/metaprogram/v3/ nakon objave.
4. Adresu prvi put otvori uz dostupnu mrežu preko HTTPS-a. Provjeri stanje u Postavkama. Nakon preuzimanja datoteka ponovno otvori aplikaciju bez mreže.
5. U podržanom pregledniku odaberi instalaciju iz Postavki ili iz izbornika preglednika. Na iPhoneu u Safariju odaberi Dijeli pa Dodaj na početni zaslon. Pregled u ugrađenom okviru može ograničiti instalaciju.
6. Za provjeru na vlastitom računalu iz mape s index.html pokreni `python -m http.server 8080 --bind 127.0.0.1` i otvori http://localhost:8080/. Otvaranje lokalne HTML datoteke ne registrira service worker.

## Srpski

Raspakuj ZIP i prenesi sve fajlove zajedno na HTTPS adresu. Pri prvom otvaranju koristi mrežu. U gornjem meniju izaberi HR pa Srpski. U Podešavanjima izaberi instalaciju ili koristi meni pregledača. Na iPhone uređaju u Safariju izaberi Deli pa Dodaj na početni ekran. Za prelazak sa verzije 2.1.1 prvo sačuvaj rezervnu kopiju. U novoj aplikaciji izaberi Podešavanja i Uvezi podatke. Rezultati se čuvaju u profilu pregledača. Na zajedničkom računaru koristi poseban profil pregledača. Za drugi uređaj prenesi kopiju ručno.

## Rad i privatnost

- Brza procjena pokriva 12 metaprograma, standardna 31, dubinska 62 odnosno 69 s uključenim osjetljivim temama. Metaprogram 60 obuhvaća slobodno izražene vrijednosti pa se istražuje u Navigatoru. Za skale 0–4 podržane su brojke na tipkovnici i Enter. Dodatnih pitanja može biti manje ako se odgovori preskaču.
- Navigator ima 21 prilagođeni zadatak. Opisni zadaci, rangovi i vremenska crta ostaju u izvornoj skali. Otvoreni tekst ne donosi automatske bodove. Intervju koristi bilješke i ručno evidentirane pojave obrazaca.
- Za usporedbu upiši isti nadimak. Upotrebljavaj jedinstven nadimak po osobi. Biraj isti opseg pitanja kad pratiš promjene. Procjene različitog opsega mogu se razlikovati i zbog broja odgovora. Intervjui se uspoređuju samo s intervjuima. Za preslikavanje odaberi situacije A i B, prenesi cilj, zapiši korak te ponovi procjenu u situaciji A.
- Izvoz pojedinačnog profila uključuje JSON s odgovorima i planovima, CSV s rezultatima ili ispis prikazane razine u PDF putem dijaloga preglednika. Prije izvoza pregledaj sadržaj. Potpuna JSON kopija sadrži sve osobe, bilješke i osjetljive teme. Kopije nisu šifrirane. Uvoz dodaje zapise pa ponovljeni uvoz može stvoriti duplikate.
- Uvoz 1.x/2.x čuva stare zapise u arhivi. Nepotpuni stari zapisi mogu se samo pregledavati. Za njih se ne izmišljaju nedostajući podaci. Na istoj adresi ponudit će se uvoz ako postoji stari lokalni zapis. Nova adresa ne vidi staru pohranu. Izvorne ključeve metaprofil.v1 i metaprofil.v21 aplikacija ne mijenja.
- Lokalna baza IndexedDB odvojena je po profilu preglednika, poslužitelju i putanji. Nema korisničkih računa, sinkronizacije ili zaključavanja po nadimku. Svi s pristupom istom profilu preglednika mogu vidjeti zapise. Koristi uređaj kojem vjeruješ i redovito radi kopije. Brisanje podataka web-mjesta, privatni način rada ili ograničenja pohrane mogu ukloniti lokalne zapise. Uređuj u jednoj kartici.
- Za novu objavu promijeni oznaku verzije predmemorije u sw.js i popis datoteka pri dodavanju resursa. Ne mijenjaj putanju ako želiš zadržati lokalne rezultate. Koristi provjeru nadogradnje u Postavkama ili zatvori sve kartice i ponovno otvori aplikaciju.

## Model i ograničenja

Skala 0–4 koristi ordinalni logistički model za svaku orijentaciju. Prior za θ je normalan sa sredinom 0 i standardnom devijacijom 1,35. Pragovi su −1,5, −0,5, 0,5 i 1,5. Skala logističke pogreške iznosi 0,68. Kvadratura na 161 točki računa očekivanje sigmoide, kvantile i pripadnosti. Dodatni izbor među dostupnim pitanjima maksimizira očekivani informacijski dobitak u bitovima. Parametri su projektne pretpostavke. Pitanja ravnopravno doprinose, a odgovori su uvjetno neovisni prema modelu. Početni krug pokriva svaku odabranu orijentaciju. Novi rezultati ne nameću zbroj od 100%.

Pet linearnih funkcija s vrhovima 0, 0,25, 0,5, 0,75 i 1 ulazi u Mamdanijev izračun s težištem. Za kombinacije vrijedi minimum zbrojeva gornje dvije pripadnosti uz prag 0,5. Ovi heuristički pragovi nisu populacijske norme. Udjeli u intervjuu imaju Dirichletov prior sa svim parametrima 1. Za stari format koristi se BF 2.1.

I je najveća sredina, D razlika vodećih sredina, B omjer druge i prve, H entropija normaliziranih sredina, U standardna devijacija razlike. C je prosječna sličnost ponavljanja za orijentaciju, S jedan umanjen za prosjek apsolutnih uzastopnih promjena, F prosječna apsolutna razlika sredina različitih konteksta i odabranog konteksta. F opisuje promjenu i ne mjeri sposobnost prilagodbe. Usporedba rabi fuzzy Jaccardov indeks. Nesigurnost razlike pretpostavlja neovisna mjerenja. Hijerarhijski prikaz dodatno integrira kontekstualne parametre oko zajedničke latentne sredine s pretpostavljenim raspršenjem 0,95 na mreži od 41 točke. Taj prikaz ne zamjenjuje rezultat pojedinog mjerenja.

Polazišta su katalog Metaprofil 2.1.1 i korisnikova skripta NLP Master, IN, modul 2, str. 21–51. Nove stavke su prilagođene i nisu službena inačica testa. Metaprogrami služe razgovoru o ponašanju u određenoj situaciji. Aplikacija nije psihometrijski validirana. Ne koristi je za dijagnostiku ili selekciju ljudi. Dostupni rezultati nisu dokaz prediktivne točnosti. Psihometrijske provjere, uključujući pouzdanost ponavljanja, faktorsku strukturu, jezičnu ekvivalenciju i kalibraciju, zahtijevaju zasebne podatke i istraživanje.

## Provjera koda

Pokreni `node test.cjs` i `node legacy-test.cjs` s Nodeom 22 ili novijim. Testovi koriste sintetičke odgovore, provjeravaju oba jezika, granice modela, uvoz i popis statičkih resursa. Ne zamjenjuju provjeru instalacije na stvarnim uređajima.
