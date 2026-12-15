'use strict';
// Preserve all original IDs and response semantics for the 1.x/2.x reader.
function localize(s,l){
 if(Array.isArray(s))return s[l==='sr'?1:0]
 return l==='sr'?s.replace('Bilješke','Beleške'):s
}
const additions={
 "hr": [
  {
   "n": 61,
   "name": "Perspektiva",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Iz čije perspektive tumačiš događaje?",
   "q": "Dvije osobe različito pamte isti sastanak. Kako opisuješ što se dogodilo?",
   "type": "multi",
   "poles": [
    {
     "name": "Vlastita",
     "st": "U raspravi najprije razmišljam o tome kako odluka utječe na mene.",
     "mk": "vlastita",
     "inf": "Nakon razgovora pamtim vlastitu reakciju."
    },
    {
     "name": "Tuđa",
     "st": "Kad dođe do nesporazuma, pokušavam shvatiti što je druga osoba očekivala.",
     "mk": "tuđa",
     "inf": "Mogu prepričati razgovor onako kako ga je druga osoba doživjela."
    },
    {
     "name": "Promatračka",
     "st": "Pratim kako potez jedne osobe mijenja ponašanje druge.",
     "mk": "promatračka",
     "inf": "Kad dođe do spora, opisujem slijed događaja bez zauzimanja strane."
    }
   ],
   "extra": [
    [
     "Nakon razgovora pamtim vlastitu reakciju."
    ],
    [
     "Mogu prepričati razgovor onako kako ga je druga osoba doživjela."
    ],
    [
     "Kad dođe do spora, opisujem slijed događaja bez zauzimanja strane."
    ]
   ]
  },
  {
   "n": 62,
   "name": "Strategija uspjeha",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Koji ti dio posla najviše odgovara na putu od ideje do gotovog proizvoda?",
   "q": "Pripremate prvu epizodu podcasta. Koji dio posla preuzimaš?",
   "type": "multi",
   "poles": [
    {
     "name": "Vizija",
     "st": "Prije nego što počnemo, zamišljam što će ljudi moći učiniti kad naš rad bude gotov.",
     "mk": "vizija",
     "inf": "Kad se tim okupi, opisujem nekoliko mogućih ishoda."
    },
    {
     "name": "Realizacija",
     "st": "Čim se složimo oko ideje, pretvaram je u mali probni zadatak.",
     "mk": "realizacija",
     "inf": "Na kraju razgovora želim znati tko će napraviti prvi korak."
    },
    {
     "name": "Kontrola kvalitete",
     "st": "Prije predaje provjeravam ima li u radu slabih mjesta.",
     "mk": "kontrola kvalitete",
     "inf": "Dovršeni rad uspoređujem s unaprijed dogovorenim kriterijima."
    }
   ],
   "extra": [
    [
     "Kad se tim okupi, opisujem nekoliko mogućih ishoda."
    ],
    [
     "Na kraju razgovora želim znati tko će napraviti prvi korak."
    ],
    [
     "Dovršeni rad uspoređujem s unaprijed dogovorenim kriterijima."
    ]
   ]
  },
  {
   "n": 63,
   "name": "Radna orijentacija",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Koliko pozornosti posvećuješ odnosima u timu, a koliko napretku posla?",
   "q": "Tim kasni jedan dan s isporukom. O čemu najprije želiš razgovarati?",
   "type": "multi",
   "poles": [
    {
     "name": "Odnos",
     "st": "Pazim na to ima li svatko u grupi priliku govoriti.",
     "mk": "odnos",
     "inf": "Kad poraste napetost, odvojim vrijeme da svi saslušaju jedni druge."
    },
    {
     "name": "Zadatak",
     "st": "U razgovoru ističem zadatke koje još treba obaviti.",
     "mk": "zadatak",
     "inf": "Kad se rasprava oduži, vraćam se dogovorenom roku."
    }
   ],
   "extra": [
    [
     "Kad poraste napetost, odvojim vrijeme da svi saslušaju jedni druge."
    ],
    [
     "Kad se rasprava oduži, vraćam se dogovorenom roku."
    ]
   ]
  },
  {
   "n": 64,
   "name": "Stil razmišljanja",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Kako povezuješ ideje s onim što se može vidjeti ili isprobati?",
   "q": "Učiš pravila nove igre. Kako ih objašnjavaš nekome tko tek počinje?",
   "type": "multi",
   "poles": [
    {
     "name": "Apstraktno",
     "st": "Iz nekoliko različitih primjera pokušavam izvesti opće pravilo.",
     "mk": "apstraktno",
     "inf": "Nove pojmove povezujem s modelima koje već poznajem."
    },
    {
     "name": "Konkretno",
     "st": "Za svaki novi pojam tražim konkretan primjer.",
     "mk": "konkretno",
     "inf": "Objašnjenje najbolje razumijem kad ga mogu primijeniti na stvarnom zadatku."
    }
   ],
   "extra": [
    [
     "Nove pojmove povezujem s modelima koje već poznajem."
    ],
    [
     "Objašnjenje najbolje razumijem kad ga mogu primijeniti na stvarnom zadatku."
    ]
   ]
  },
  {
   "n": 65,
   "name": "Reakcija na prijedlog",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Kako ispituješ tuđe ideje u razgovoru?",
   "q": "Susjed predlaže novi raspored korištenja dvorišta. Kako započinješ razgovor?",
   "type": "multi",
   "poles": [
    {
     "name": "Slaganje",
     "st": "U tuđem prijedlogu tražim ono oko čega se možemo složiti i nastaviti suradnju.",
     "mk": "slaganje",
     "inf": "Kad razgovaramo o izmjeni plana, istaknem oko čega se već slažemo."
    },
    {
     "name": "Protivljenje",
     "st": "Kad čujem novu ideju, potražim primjer u kojem ne bi funkcionirala.",
     "mk": "protivljenje",
     "inf": "Čak i kad mi se plan sviđa, iznosim razlog za oprez."
    }
   ],
   "extra": [
    [
     "Kad razgovaramo o izmjeni plana, istaknem oko čega se već slažemo."
    ],
    [
     "Čak i kad mi se plan sviđa, iznosim razlog za oprez."
    ]
   ]
  },
  {
   "n": 66,
   "name": "Način provjere",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Što ti pomaže provjeriti je li neki izbor dobar?",
   "q": "Prvi put koristiš uređaj za snimanje zvuka. Kako ćeš provjeriti radi li ispravno?",
   "type": "multi",
   "poles": [
    {
     "name": "Gledanje",
     "st": "Najviše mi pomaže kad uživo mogu pratiti kako netko radi.",
     "mk": "gledanje",
     "inf": "Kad biram alat, tražim snimku koja pokazuje kako se njime radi."
    },
    {
     "name": "Slušanje",
     "st": "Pri odlučivanju se oslanjam na ono što mi drugi ispričaju o svojim iskustvima.",
     "mk": "slušanje",
     "inf": "Kad se dvoumim, zamolim nekoga da mi usmeno objasni postupak."
    },
    {
     "name": "Čitanje",
     "st": "Prije odluke tražim pisani prikaz rezultata.",
     "mk": "čitanje",
     "inf": "U dokumentaciji uspoređujem opise dostupnih mogućnosti."
    },
    {
     "name": "Isprobavanje",
     "st": "Prije odluke volim osobno isprobati kako nešto radi.",
     "mk": "isprobavanje",
     "inf": "Najviše povjerenja stječem kad ponovim postupak bez pomoći."
    }
   ],
   "extra": [
    [
     "Kad biram alat, tražim snimku koja pokazuje kako se njime radi."
    ],
    [
     "Kad se dvoumim, zamolim nekoga da mi usmeno objasni postupak."
    ],
    [
     "U dokumentaciji uspoređujem opise dostupnih mogućnosti."
    ],
    [
     "Najviše povjerenja stječem kad ponovim postupak bez pomoći."
    ]
   ]
  },
  {
   "n": 67,
   "name": "Stil vođenja",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Kako dijeliš odgovornost i usmjeravaš druge?",
   "q": "Grupa priprema jednodnevni izlet. Nitko još ne vodi organizaciju. Koji dio posla preuzimaš?",
   "type": "multi",
   "poles": [
    {
     "name": "Usmjeravanje",
     "st": "Na početku se s ostalima dogovaram tko će što preuzeti i što ću raditi ja.",
     "mk": "usmjeravanje",
     "inf": "Provjeravam zna li svatko u grupi koja je njegova uloga."
    },
    {
     "name": "Samorefleksija",
     "st": "Najprije organiziram svoj dio posla, a drugima prepuštam da organiziraju svoj.",
     "mk": "samorefleksija",
     "inf": "Samostalno provjeravam ispunjavam li svoju obvezu."
    },
    {
     "name": "Podučavanje",
     "st": "Lakše razložim tuđi zadatak na korake nego vlastiti.",
     "mk": "podučavanje",
     "inf": "Često već imam upute za kolege dok još izrađujem vlastiti plan."
    },
    {
     "name": "Suzdržano vodstvo",
     "st": "Vidim kako podijeliti posao, ali čekam da netko drugi to predloži.",
     "mk": "suzdržano vodstvo",
     "inf": "Znam tko bi što mogao preuzeti, ali nerado drugima dodjeljujem zadatke."
    },
    {
     "name": "Uz mentorstvo",
     "st": "Kad uloge nisu jasne, tražim da me iskusnija osoba usmjeri.",
     "mk": "uz mentorstvo",
     "inf": "Lakše počnem kad s nekim razgovaram o podjeli posla."
    }
   ],
   "extra": [
    [
     "Provjeravam zna li svatko u grupi koja je njegova uloga."
    ],
    [
     "Samostalno provjeravam ispunjavam li svoju obvezu."
    ],
    [
     "Često već imam upute za kolege dok još izrađujem vlastiti plan."
    ],
    [
     "Znam tko bi što mogao preuzeti, ali nerado drugima dodjeljujem zadatke."
    ],
    [
     "Lakše počnem kad s nekim razgovaram o podjeli posla."
    ]
   ]
  },
  {
   "n": 68,
   "name": "Redoslijed usporedbe",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Kojim redom uočavaš podudarnosti i odstupanja?",
   "q": "Pred tobom su dva različita rasporeda namještaja u istoj sobi. Kako ih opisuješ nekome telefonom?",
   "type": "multi",
   "poles": [
    {
     "name": "Samo sličnosti",
     "st": "U opisu dvaju rješenja zadržim se samo na zajedničkim crtama.",
     "mk": "samo sličnosti",
     "inf": "Dok gledam dvije verzije, navodim isključivo nepromijenjene elemente."
    },
    {
     "name": "Sličnosti pa razlike",
     "st": "Krećem od poznatih elemenata pa prelazim na izmjene.",
     "mk": "sličnosti pa razlike",
     "inf": "Nakon zajedničkih obilježja izdvajam ono što odskače."
    },
    {
     "name": "Razlike pa sličnosti",
     "st": "Najprije nabrojim razlike, a zatim tražim sličnosti.",
     "mk": "razlike pa sličnosti",
     "inf": "Uočim pomaknute dijelove prije onih koji su ostali na mjestu."
    },
    {
     "name": "Samo razlike",
     "st": "Kad opisujem dvije verzije, izdvajam isključivo promjene.",
     "mk": "samo razlike",
     "inf": "U opisu se zadržim na odstupanjima i preskočim zajedničke crte."
    }
   ],
   "extra": [
    [
     "Dok gledam dvije verzije, navodim isključivo nepromijenjene elemente."
    ],
    [
     "Nakon zajedničkih obilježja izdvajam ono što odskače."
    ],
    [
     "Uočim pomaknute dijelove prije onih koji su ostali na mjestu."
    ],
    [
     "U opisu se zadržim na odstupanjima i preskočim zajedničke crte."
    ]
   ]
  },
  {
   "n": 69,
   "name": "Ritam pokretanja",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Kakav ti je poticaj potreban za prvi korak?",
   "q": "Doznaješ da se mijenja vozni red. Kada prilagođavaš plan putovanja?",
   "type": "multi",
   "poles": [
    {
     "name": "Unaprijed",
     "st": "Prije nego što mi zatreba, isplaniram alternativni put.",
     "mk": "unaprijed",
     "inf": "Kad primijetim da će nekome trebati pomoć, ponudim je prije nego što me za nju zamoli."
    },
    {
     "name": "Odmah",
     "st": "Čim stigne zahtjev, napravim prvi potez.",
     "mk": "odmah",
     "inf": "Nakon dogovora odmah počinjem raditi."
    },
    {
     "name": "Nakon stanke",
     "st": "Prije nego što krenem, ostavim si vremena za razmišljanje.",
     "mk": "nakon stanke",
     "inf": "Često krenem tek kad osjetim da se rok približava."
    },
    {
     "name": "Vlastitim ritmom",
     "st": "Zadržim svoj uobičajeni tempo i kad me netko požuruje.",
     "mk": "vlastitim ritmom",
     "inf": "Događa se da na tuđi poziv za akciju uopće ne reagiram."
    }
   ],
   "extra": [
    [
     "Kad primijetim da će nekome trebati pomoć, ponudim je prije nego što me za nju zamoli."
    ],
    [
     "Nakon dogovora odmah počinjem raditi."
    ],
    [
     "Često krenem tek kad osjetim da se rok približava."
    ],
    [
     "Događa se da na tuđi poziv za akciju uopće ne reagiram."
    ]
   ]
  },
  {
   "n": 70,
   "name": "Vrsta vrijednosti",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Što presuđuje kad se načela i željeni ishod razilaze?",
   "q": "Uvjeti dviju ponuda vrlo su slični. Kako odlučuješ koju prihvatiti?",
   "type": "multi",
   "poles": [
    {
     "name": "Temeljne",
     "st": "Odbit ću dobru priliku ako se kosi s mojim načelima.",
     "mk": "temeljne",
     "inf": "Jednako mi je važno kako dolazim do rezultata kao i sam rezultat."
    },
    {
     "name": "Ciljne",
     "st": "Kad biram, zamišljam kako želim da izgleda moj dan nakon te odluke.",
     "mk": "ciljne",
     "inf": "Prednost dajem mogućnosti koja me približava željenom ishodu."
    }
   ],
   "extra": [
    [
     "Jednako mi je važno kako dolazim do rezultata kao i sam rezultat."
    ],
    [
     "Prednost dajem mogućnosti koja me približava željenom ishodu."
    ]
   ]
  }
 ],
 "sr": [
  {
   "n": 61,
   "name": "Perspektiva",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Iz čije perspektive tumačiš događaje?",
   "q": "Dve osobe različito pamte isti sastanak. Kako opisuješ šta se dogodilo?",
   "type": "multi",
   "poles": [
    {
     "name": "Sopstvena",
     "st": "U raspravi prvo razmišljam o tome kako odluka utiče na mene.",
     "mk": "sopstvena",
     "inf": "Nakon razgovora pamtim sopstvenu reakciju."
    },
    {
     "name": "Tuđa",
     "st": "Kad dođe do nesporazuma, pokušavam da razumem šta je druga osoba očekivala.",
     "mk": "tuđa",
     "inf": "Mogu da prepričam razgovor onako kako ga je druga osoba doživela."
    },
    {
     "name": "Posmatračka",
     "st": "Pratim kako potez jedne osobe menja ponašanje druge.",
     "mk": "posmatračka",
     "inf": "Kad dođe do spora, opisujem redosled događaja bez zauzimanja strane."
    }
   ],
   "extra": [
    [
     "Nakon razgovora pamtim sopstvenu reakciju."
    ],
    [
     "Mogu da prepričam razgovor onako kako ga je druga osoba doživela."
    ],
    [
     "Kad dođe do spora, opisujem redosled događaja bez zauzimanja strane."
    ]
   ]
  },
  {
   "n": 62,
   "name": "Strategija uspeha",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Koji deo posla ti najviše odgovara na putu od ideje do gotovog proizvoda?",
   "q": "Pripremate prvu epizodu podkasta. Koji deo posla preuzimaš?",
   "type": "multi",
   "poles": [
    {
     "name": "Vizija",
     "st": "Pre nego što počnemo, zamišljam šta će ljudi moći da urade kada naš posao bude završen.",
     "mk": "vizija",
     "inf": "Kad se tim okupi, opisujem nekoliko mogućih ishoda."
    },
    {
     "name": "Realizacija",
     "st": "Čim se složimo oko ideje, pretvaram je u mali probni zadatak.",
     "mk": "realizacija",
     "inf": "Na kraju razgovora želim da znam ko će napraviti prvi korak."
    },
    {
     "name": "Kontrola kvaliteta",
     "st": "Pre predaje proveravam da li u radu ima slabih tačaka.",
     "mk": "kontrola kvaliteta",
     "inf": "Dovršeni rad poredim s unapred dogovorenim kriterijumima."
    }
   ],
   "extra": [
    [
     "Kad se tim okupi, opisujem nekoliko mogućih ishoda."
    ],
    [
     "Na kraju razgovora želim da znam ko će napraviti prvi korak."
    ],
    [
     "Dovršeni rad poredim s unapred dogovorenim kriterijumima."
    ]
   ]
  },
  {
   "n": 63,
   "name": "Radna orijentacija",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Koliko pažnje posvećuješ odnosima u timu, a koliko napretku posla?",
   "q": "Tim kasni jedan dan sa isporukom. O čemu prvo želiš da razgovaraš?",
   "type": "multi",
   "poles": [
    {
     "name": "Odnos",
     "st": "Obraćam pažnju na to da li svako u grupi ima priliku da govori.",
     "mk": "odnos",
     "inf": "Kad poraste napetost, odvojim vreme da svi saslušaju jedni druge."
    },
    {
     "name": "Zadatak",
     "st": "U razgovoru izdvajam zadatke koje još treba obaviti.",
     "mk": "zadatak",
     "inf": "Kad se rasprava oduži, vraćam se dogovorenom roku."
    }
   ],
   "extra": [
    [
     "Kad poraste napetost, odvojim vreme da svi saslušaju jedni druge."
    ],
    [
     "Kad se rasprava oduži, vraćam se dogovorenom roku."
    ]
   ]
  },
  {
   "n": 64,
   "name": "Stil razmišljanja",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Kako povezuješ ideje s onim što se može videti ili isprobati?",
   "q": "Učiš pravila nove igre. Kako ih objašnjavaš nekome ko tek počinje?",
   "type": "multi",
   "poles": [
    {
     "name": "Apstraktno",
     "st": "Na osnovu nekoliko različitih primera pokušavam da izvedem opšte pravilo.",
     "mk": "apstraktno",
     "inf": "Nove pojmove povezujem s modelima koje već poznajem."
    },
    {
     "name": "Konkretno",
     "st": "Za svaki novi pojam tražim konkretan primer.",
     "mk": "konkretno",
     "inf": "Objašnjenje najbolje razumem kad mogu da ga primenim na stvarnom zadatku."
    }
   ],
   "extra": [
    [
     "Nove pojmove povezujem s modelima koje već poznajem."
    ],
    [
     "Objašnjenje najbolje razumem kad mogu da ga primenim na stvarnom zadatku."
    ]
   ]
  },
  {
   "n": 65,
   "name": "Reakcija na predlog",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Kako ispituješ tuđe ideje u razgovoru?",
   "q": "Komšija predlaže novi raspored korišćenja dvorišta. Kako započinješ razgovor?",
   "type": "multi",
   "poles": [
    {
     "name": "Slaganje",
     "st": "U tuđem predlogu tražim ono oko čega možemo da se složimo i nastavimo saradnju.",
     "mk": "slaganje",
     "inf": "Kad razgovaramo o izmeni plana, istaknem oko čega se već slažemo."
    },
    {
     "name": "Protivljenje",
     "st": "Kad čujem novu ideju, potražim primer u kojem ona ne bi funkcionisala.",
     "mk": "protivljenje",
     "inf": "Čak i kad mi se plan sviđa, iznosim razlog za oprez."
    }
   ],
   "extra": [
    [
     "Kad razgovaramo o izmeni plana, istaknem oko čega se već slažemo."
    ],
    [
     "Čak i kad mi se plan sviđa, iznosim razlog za oprez."
    ]
   ]
  },
  {
   "n": 66,
   "name": "Način provere",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Šta ti pomaže da proveriš da li je neki izbor dobar?",
   "q": "Prvi put koristiš uređaj za snimanje zvuka. Kako ćeš proveriti da li radi kako treba?",
   "type": "multi",
   "poles": [
    {
     "name": "Gledanje",
     "st": "Najviše mi pomaže kad mogu uživo da pratim kako neko radi.",
     "mk": "gledanje",
     "inf": "Kad biram alat, tražim snimak koji pokazuje kako se njime radi."
    },
    {
     "name": "Slušanje",
     "st": "Kad odlučujem, oslanjam se na ono što mi drugi ispričaju o svojim iskustvima.",
     "mk": "slušanje",
     "inf": "Kad se dvoumim, zamolim nekoga da mi usmeno objasni postupak."
    },
    {
     "name": "Čitanje",
     "st": "Pre odluke tražim pisani prikaz rezultata.",
     "mk": "čitanje",
     "inf": "U dokumentaciji poredim opise dostupnih mogućnosti."
    },
    {
     "name": "Isprobavanje",
     "st": "Pre odluke volim da lično isprobam kako nešto radi.",
     "mk": "isprobavanje",
     "inf": "Najviše poverenja stičem kad ponovim postupak bez pomoći."
    }
   ],
   "extra": [
    [
     "Kad biram alat, tražim snimak koji pokazuje kako se njime radi."
    ],
    [
     "Kad se dvoumim, zamolim nekoga da mi usmeno objasni postupak."
    ],
    [
     "U dokumentaciji poredim opise dostupnih mogućnosti."
    ],
    [
     "Najviše poverenja stičem kad ponovim postupak bez pomoći."
    ]
   ]
  },
  {
   "n": 67,
   "name": "Stil vođenja",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Kako deliš odgovornost i usmeravaš druge?",
   "q": "Grupa priprema jednodnevni izlet. Još niko ne vodi organizaciju. Koji deo posla preuzimaš?",
   "type": "multi",
   "poles": [
    {
     "name": "Usmeravanje",
     "st": "Na početku se sa ostalima dogovaram ko će šta da preuzme i šta ću ja da radim.",
     "mk": "usmeravanje",
     "inf": "Proveravam da li svako u grupi zna koja je njegova uloga."
    },
    {
     "name": "Samorefleksija",
     "st": "Prvo organizujem svoj deo posla, a drugima prepuštam da organizuju svoj.",
     "mk": "samorefleksija",
     "inf": "Samostalno proveravam da li ispunjavam svoju obavezu."
    },
    {
     "name": "Obučavanje",
     "st": "Lakše razložim tuđi zadatak na korake nego sopstveni.",
     "mk": "obučavanje",
     "inf": "Često već imam uputstva za kolege dok još pravim svoj plan."
    },
    {
     "name": "Uzdržano vođstvo",
     "st": "Znam kako bismo mogli da podelimo posao, ali čekam da to predloži neko drugi.",
     "mk": "uzdržano vođstvo",
     "inf": "Znam ko bi šta mogao da preuzme, ali nerado drugima dodeljujem zadatke."
    },
    {
     "name": "Uz mentorstvo",
     "st": "Kad uloge nisu jasne, tražim da me iskusnija osoba usmeri.",
     "mk": "uz mentorstvo",
     "inf": "Lakše počnem kad sa nekim razgovaram o podeli posla."
    }
   ],
   "extra": [
    [
     "Proveravam da li svako u grupi zna koja je njegova uloga."
    ],
    [
     "Samostalno proveravam da li ispunjavam svoju obavezu."
    ],
    [
     "Često već imam uputstva za kolege dok još pravim svoj plan."
    ],
    [
     "Znam ko bi šta mogao da preuzme, ali nerado drugima dodeljujem zadatke."
    ],
    [
     "Lakše počnem kad sa nekim razgovaram o podeli posla."
    ]
   ]
  },
  {
   "n": 68,
   "name": "Redosled poređenja",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Kojim redom uočavaš podudarnosti i odstupanja?",
   "q": "Pred tobom su dva različita rasporeda nameštaja u istoj sobi. Kako ih opisuješ nekome telefonom?",
   "type": "multi",
   "poles": [
    {
     "name": "Samo sličnosti",
     "st": "U opisu dva rešenja zadržim se samo na zajedničkim crtama.",
     "mk": "samo sličnosti",
     "inf": "Dok gledam dve verzije, navodim isključivo nepromenjene elemente."
    },
    {
     "name": "Sličnosti pa razlike",
     "st": "Krećem od poznatih elemenata pa prelazim na izmene.",
     "mk": "sličnosti pa razlike",
     "inf": "Nakon zajedničkih obeležja izdvajam ono što odskače."
    },
    {
     "name": "Razlike pa sličnosti",
     "st": "Prvo nabrojim razlike, a zatim tražim sličnosti.",
     "mk": "razlike pa sličnosti",
     "inf": "Uočim pomerene delove pre onih koji su ostali na mestu."
    },
    {
     "name": "Samo razlike",
     "st": "Kad opisujem dve verzije, izdvajam isključivo promene.",
     "mk": "samo razlike",
     "inf": "U opisu se zadržim na odstupanjima i preskočim zajedničke crte."
    }
   ],
   "extra": [
    [
     "Dok gledam dve verzije, navodim isključivo nepromenjene elemente."
    ],
    [
     "Nakon zajedničkih obeležja izdvajam ono što odskače."
    ],
    [
     "Uočim pomerene delove pre onih koji su ostali na mestu."
    ],
    [
     "U opisu se zadržim na odstupanjima i preskočim zajedničke crte."
    ]
   ]
  },
  {
   "n": 69,
   "name": "Ritam pokretanja",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Kakav ti je podsticaj potreban za prvi korak?",
   "q": "Saznaješ da se menja red vožnje. Kada prilagođavaš plan putovanja?",
   "type": "multi",
   "poles": [
    {
     "name": "Unapred",
     "st": "Pre nego što mi zatreba, isplaniram drugi put do odredišta.",
     "mk": "unapred",
     "inf": "Kad primetim da će nekome trebati pomoć, ponudim je pre nego što me za nju zamoli."
    },
    {
     "name": "Odmah",
     "st": "Čim stigne zahtev, napravim prvi potez.",
     "mk": "odmah",
     "inf": "Posle dogovora odmah počinjem da radim."
    },
    {
     "name": "Posle pauze",
     "st": "Pre nego što krenem, ostavim sebi vremena da razmislim.",
     "mk": "posle pauze",
     "inf": "Često krenem tek kad osetim da se rok približava."
    },
    {
     "name": "Sopstvenim ritmom",
     "st": "Zadržim svoj uobičajeni tempo i kad me neko požuruje.",
     "mk": "sopstvenim ritmom",
     "inf": "Događa se da na tuđi poziv za akciju uopšte ne reagujem."
    }
   ],
   "extra": [
    [
     "Kad primetim da će nekome trebati pomoć, ponudim je pre nego što me za nju zamoli."
    ],
    [
     "Posle dogovora odmah počinjem da radim."
    ],
    [
     "Često krenem tek kad osetim da se rok približava."
    ],
    [
     "Događa se da na tuđi poziv za akciju uopšte ne reagujem."
    ]
   ]
  },
  {
   "n": 70,
   "name": "Vrsta vrednosti",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Šta je presudno kad se načela i željeni ishod razilaze?",
   "q": "Uslovi dve ponude su veoma slični. Kako odlučuješ koju da prihvatiš?",
   "type": "multi",
   "poles": [
    {
     "name": "Osnovne",
     "st": "Odbiću dobru priliku ako se kosi s mojim načelima.",
     "mk": "osnovne",
     "inf": "Jednako mi je važno kako dolazim do rezultata kao i sam rezultat."
    },
    {
     "name": "Ciljne",
     "st": "Kad biram, zamišljam kako želim da izgleda moj dan posle te odluke.",
     "mk": "ciljne",
     "inf": "Prednost dajem opciji koja me približava željenom ishodu."
    }
   ],
   "extra": [
    [
     "Jednako mi je važno kako dolazim do rezultata kao i sam rezultat."
    ],
    [
     "Prednost dajem opciji koja me približava željenom ishodu."
    ]
   ]
  }
 ]
}
const banks={hr:MPBank.hr.m.concat(additions.hr),sr:MPBank.sr.m.concat(additions.sr)}
const modes=['quick','standard','deep','nav','int']
const quickIds=[35,23,36,3,24,61,62,63,69,68,64,65]
const standardIds=quickIds.concat([1,4,6,14,16,18,22,26,29,30,34,37,43,46,47,57,66,67,70])
function scopeFor(mode,sensitive=false){
 if(mode==='quick'||mode==='int')return quickIds
 if(mode==='standard')return standardIds
 return banks.hr.filter(m=>m.n!==60&&(sensitive||!m.sens)).map(m=>m.n)
}
// This module keeps answers in their own measurement units.
const navigatorItems=[
[60,["Imaš slobodan dan bez obveza. Kako ga želiš provesti i zašto?", "Imaš slobodan dan bez obaveza. Kako želiš da ga provedeš i zašto?"],'text'],
[35,["Pripremaš izlet. Koliko te pokreće želja za novim doživljajem, a koliko briga da nešto ne pođe po zlu?", "Pripremaš izlet. Koliko te pokreće želja za novim doživljajem, a koliko briga da nešto ne krene po zlu?"],'rate'],
[23,["Pripremaš fotografiju za izložbu. Zasebno ocijeni koliko se oslanjaš na vlastiti sud, a koliko na tuđe mišljenje.", "Pripremaš fotografiju za izložbu. Posebno oceni koliko se oslanjaš na sopstveni sud, a koliko na tuđe mišljenje."],'rate'],
[61,["Prijatelj kasni na važan dogovor. Iz čije perspektive prvo pokušavaš shvatiti situaciju?", "Prijatelj kasni na važan dogovor. Iz čije perspektive prvo pokušavaš da razumeš situaciju?"],'one'],
[66,["Učiš novu vježbu. Što ti najviše pomaže provjeriti izvodiš li je pravilno?", "Učiš novu vežbu. Šta ti najviše pomaže da proveriš da li je pravilno izvodiš?"],'one'],
[34,["Nova aplikacija predlaže prečac do kuće. Kada ćeš se pouzdati u taj prijedlog?", "Nova aplikacija predlaže prečicu do kuće. Kada ćeš se pouzdati u taj predlog?"],'one'],
[69,["Pomiče se termin nastupa. Kada obično prilagodiš svoj raspored?", "Pomera se termin nastupa. Kada obično prilagodiš svoj raspored?"],'one'],
[30,["Treba urediti zbirku starih fotografija. Koji ti način rada najviše odgovara?", "Treba urediti zbirku starih fotografija. Koji ti način rada najviše odgovara?"],'one'],
[39,["Na festivalu možeš provesti samo sat vremena. Što prvo tražiš na programu?", "Na festivalu možeš da provedeš samo sat vremena. Šta prvo tražiš u programu?"],'one',[0,1,2,3,5]],
[39,["Nakon prvog odabira, što još želiš istražiti na festivalu?", "Posle prvog izbora, šta još želiš da istražiš na festivalu?"],'second',[0,1,2,3,5]],
[3,["Slažeš komad namještaja. Koliko ti pomaže slika gotovog predmeta, a koliko upute za svaki spoj?", "Sklapaš komad nameštaja. Koliko ti pomaže slika gotovog predmeta, a koliko uputstva za svaki spoj?"],'rate'],
[68,["Na karti su tri oznake za staze. Kako ih uspoređuješ?", "Na karti su tri oznake za staze. Kako ih porediš?"],'shapes'],
[58,["U sredini je današnji dan. Klizačima označi gdje zamišljaš ranija iskustva i planove koji te čekaju.", "U sredini je današnji dan. Klizačima označi gde zamišljaš ranija iskustva i planove koji te čekaju."],'timeline'],
[57,["Razmišljaš o preseljenju. Što najviše utječe na odluku – prošla iskustva, sadašnje okolnosti ili budući planovi?", "Razmišljaš o preseljenju. Šta najviše utiče na odluku – ranija iskustva, sadašnje okolnosti ili budući planovi?"],'one',[0,1,2]],
[57,["Koji od preostalih čimbenika najmanje utječe na odluku o preseljenju?", "Koji od preostalih faktora najmanje utiče na odluku o preseljenju?"],'second',[0,1,2]],
[36,["Od nekoliko sastojaka pripremaš večeru. Ocijeni koliko ti odgovara improvizirati, a koliko slijediti recept.", "Od nekoliko sastojaka pripremaš večeru. Oceni koliko ti odgovara da improvizuješ, a koliko da pratiš recept."],'rate'],
[63,["Nakon zajedničkog čišćenja parka ocijeni koliko ti je važno dobro ozračje u grupi, a koliko čist park.", "Posle zajedničkog čišćenja parka oceni koliko ti je važna dobra atmosfera u grupi, a koliko čist park."],'rate'],
[62,["Pripremate prvi broj časopisa. Koji bi ti dio posla donio najviše zadovoljstva?", "Pripremate prvi broj časopisa. Koji deo posla bi ti doneo najviše zadovoljstva?"],'one'],
[60,["Biraš tečaj koji će trajati šest mjeseci. Upiši tri kriterija i poredaj ih po važnosti.", "Biraš kurs koji će trajati šest meseci. Upiši tri kriterijuma i poređaj ih po važnosti."],'rank'],
[60,["Zamisli da se nakon pola godine osvrćeš na taj izbor. Po čemu znaš da se trud isplatio?", "Zamisli da se posle pola godine osvrćeš na taj izbor. Po čemu znaš da se trud isplatio?"],'text'],
[29,["Sudjeluješ u organizaciji humanitarne utrke. Ocijeni svaki motiv od 1 do 10.", "Učestvuješ u organizaciji humanitarne trke. Oceni svaki motiv od 1 do 10."],'ten']
]
// Prompts describe possible uses and tradeoffs. They are never diagnostic labels.
const coaching={
 35:[['Jasan cilj pomaže ti odrediti smjer. Provjeri što bi te moglo zaustaviti i pripremi rezervni korak.','Jasan cilj ti pomaže da odrediš pravac. Proveri šta bi moglo da te zaustavi i pripremi rezervni korak.'],['Uočavanje rizika pomaže u pripremi. Uz svaku prepreku imenuj ishod koji želiš postići.','Uočavanje rizika pomaže u pripremi. Uz svaku prepreku navedi ishod koji želiš da postigneš.']],
 23:[['Vlastiti kriteriji olakšavaju samostalan rad. Prije važne odluke zatraži i vanjsku provjeru.','Sopstveni kriterijumi olakšavaju samostalan rad. Pre važne odluke zatraži i spoljnu proveru.'],['Povratne informacije pomažu u učenju. Prvo zapiši vlastitu ocjenu da je možeš usporediti s tuđom.','Povratne informacije pomažu u učenju. Prvo zapiši sopstvenu ocenu da možeš da je uporediš sa tuđom.']],
 36:[['Kad razmotriš više opcija, lakše uočavaš nove mogućnosti. Odredi rok za izbor i prvi korak.','Kad razmotriš više opcija, lakše uočavaš nove mogućnosti. Odredi rok za izbor i prvi korak.'],['Provjeren postupak olakšava ponavljanje dobrih rezultata. Provjeri u kojim uvjetima treba promijeniti postupak.','Proveren postupak olakšava ponavljanje dobrih rezultata. Proveri u kojim uslovima treba promeniti postupak.']],
 3:[['Kad sagledaš cjelinu, lakše određuješ smjer. Prije odluke provjeri važan detalj.','Kad sagledaš celinu, lakše određuješ pravac. Pre odluke proveri važan detalj.'],['Preciznost pomaže otkriti propuste. Zastani i sažmi svrhu u jednoj rečenici.','Preciznost pomaže da otkriješ propuste. Zastani i sažmi svrhu u jednoj rečenici.']],
 62:[['Zamišljanje ishoda pomaže ti prepoznati prilike. Pretvori ideju u jedan pokus.','Zamišljanje ishoda pomaže da prepoznaš prilike. Pretvori ideju u jedan eksperiment.'],['Brz početak olakšava provedbu ideje. Prvo utvrdi kako ćeš prepoznati uspjeh.','Brz početak olakšava sprovođenje ideje. Prvo odredi po čemu ćeš prepoznati uspeh.'],['Provjera kvalitete otkriva propuste. Unaprijed odredi kada je rezultat dovoljno dobar.','Provera kvaliteta otkriva propuste. Unapred odredi kada je rezultat dovoljno dobar.']],
 63:[['Briga o odnosima olakšava suradnju. Na kraju razgovora dogovori rok i odgovornost.','Briga o odnosima olakšava saradnju. Na kraju razgovora dogovori rok i odgovornost.'],['Jasan zadatak pomaže pri raspodjeli posla. Provjeri i kako se ljudi osjećaju u svojim ulogama.','Jasan zadatak pomaže pri raspodeli posla. Proveri i kako se ljudi osećaju u svojim ulogama.']]
}
