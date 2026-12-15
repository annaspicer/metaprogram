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
   "opis": "Čiji doživljaj vodi tvoje tumačenje događaja.",
   "q": "Dvoje kolega različito pamte sastanak. Kako bi opisao što se dogodilo?",
   "type": "multi",
   "poles": [
    {
     "name": "Vlastita",
     "st": "U raspravi najprije prepoznam kako odluka utječe na mene.",
     "mk": "vlastita",
     "inf": "Nakon razgovora pamtim vlastitu reakciju."
    },
    {
     "name": "Tuđa",
     "st": "U nesporazumu pokušavam shvatiti što je druga osoba očekivala.",
     "mk": "tuđa",
     "inf": "Mogu prepričati razgovor onako kako ga je druga osoba doživjela."
    },
    {
     "name": "Promatrač",
     "st": "Pratim kako potez jedne osobe mijenja ponašanje druge.",
     "mk": "promatrač",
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
   "opis": "Doprinos koji najradije daješ dok ideja postaje gotov proizvod.",
   "q": "Pripremate prvu epizodu podcasta. Koji dio posla uzimaš za sebe?",
   "type": "multi",
   "poles": [
    {
     "name": "Vizija",
     "st": "Prije prvog koraka zamišljam što bi gotov rezultat mogao omogućiti ljudima.",
     "mk": "vizija",
     "inf": "Kad se tim okupi, nudim nekoliko slika mogućeg ishoda."
    },
    {
     "name": "Realizacija",
     "st": "Čim se složimo oko ideje, pretvaram je u mali probni zadatak.",
     "mk": "realizacija",
     "inf": "Na kraju dogovora želim znati tko preuzima prvi korak."
    },
    {
     "name": "Kontrola kvalitete",
     "st": "Prije predaje ispitujem gdje bi rezultat mogao zakazati.",
     "mk": "kontrola kvalitete",
     "inf": "Dovršeni rad uspoređujem s unaprijed dogovorenim kriterijima."
    }
   ],
   "extra": [
    [
     "Kad se tim okupi, nudim nekoliko slika mogućeg ishoda."
    ],
    [
     "Na kraju dogovora želim znati tko preuzima prvi korak."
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
   "opis": "Koliku pozornost posvećuješ odnosima i napretku posla.",
   "q": "Tim kasni jedan dan s isporukom. O čemu najprije želiš razgovarati?",
   "type": "multi",
   "poles": [
    {
     "name": "Odnos",
     "st": "U grupi obraćam pažnju na to ima li svatko priliku govoriti.",
     "mk": "odnos",
     "inf": "U napetom trenutku odvajam vrijeme da se ljudi međusobno čuju."
    },
    {
     "name": "Zadatak",
     "st": "U razgovoru izdvajam obveze koje još treba završiti.",
     "mk": "zadatak",
     "inf": "Kad se rasprava oduži, vraćam se dogovorenom roku."
    }
   ],
   "extra": [
    [
     "U napetom trenutku odvajam vrijeme da se ljudi međusobno čuju."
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
   "opis": "Kako povezuješ ideje s onim što se može vidjeti ili isprobati.",
   "q": "Učiš pravila nove igre. Kako bi ih objasnio nekome tko tek počinje?",
   "type": "multi",
   "poles": [
    {
     "name": "Apstraktno",
     "st": "Iz nekoliko različitih primjera pokušavam izvesti jedno pravilo.",
     "mk": "apstraktno",
     "inf": "Nove pojmove povezujem s modelima koje već poznajem."
    },
    {
     "name": "Konkretno",
     "st": "Za novi pojam tražim događaj koji ga dobro prikazuje.",
     "mk": "konkretno",
     "inf": "Objašnjenje najbolje razumijem kad ga mogu isprobati na stvarnom zadatku."
    }
   ],
   "extra": [
    [
     "Nove pojmove povezujem s modelima koje već poznajem."
    ],
    [
     "Objašnjenje najbolje razumijem kad ga mogu isprobati na stvarnom zadatku."
    ]
   ]
  },
  {
   "n": 65,
   "name": "Reakcija na prijedlog",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Kako ispituješ tuđe ideje u razgovoru.",
   "q": "Susjed predlaže novi raspored korištenja dvorišta. Kako započinješ razgovor?",
   "type": "multi",
   "poles": [
    {
     "name": "Slaganje",
     "st": "U tuđoj ideji tražim dio na kojem zajedno možemo dalje graditi.",
     "mk": "slaganje",
     "inf": "Kad razgovaramo o izmjeni plana, istaknem oko čega se već slažemo."
    },
    {
     "name": "Protivljenje",
     "st": "Kad čujem novu ideju, potražim slučaj u kojem ne bi radila.",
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
   "opis": "Vrsta dokaza koja ti pomaže pri izboru.",
   "q": "Prvi put koristiš uređaj za snimanje zvuka. Kako ćeš provjeriti da radi kako treba?",
   "type": "multi",
   "poles": [
    {
     "name": "Gledanje",
     "st": "Najviše mi pomaže kad mogu pratiti nečiji rad uživo.",
     "mk": "gledanje",
     "inf": "Pri izboru alata tražim snimku njegove upotrebe."
    },
    {
     "name": "Slušanje",
     "st": "U odluci se oslanjam na iskustvo koje mi netko ispriča.",
     "mk": "slušanje",
     "inf": "Kad se dvoumim, tražim da mi osoba objasni postupak naglas."
    },
    {
     "name": "Čitanje",
     "st": "Prije odluke tražim pisani prikaz rezultata.",
     "mk": "čitanje",
     "inf": "Uspoređujem opis mogućnosti u dokumentaciji."
    },
    {
     "name": "Isprobavanje",
     "st": "Prije odluke volim vlastitim rukama napraviti mali test.",
     "mk": "isprobavanje",
     "inf": "Najviše povjerenja stječem kad ponovim postupak bez pomoći."
    }
   ],
   "extra": [
    [
     "Pri izboru alata tražim snimku njegove upotrebe."
    ],
    [
     "Kad se dvoumim, tražim da mi osoba objasni postupak naglas."
    ],
    [
     "Uspoređujem opis mogućnosti u dokumentaciji."
    ],
    [
     "Najviše povjerenja stječem kad ponovim postupak bez pomoći."
    ]
   ]
  },
  {
   "n": 67,
   "name": "Stil rukovođenja",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Kako se dogovaraš o odgovornosti i usmjeravaš druge.",
   "q": "Organizirate jednodnevni izlet bez imenovanog voditelja. Koji dio organizacije preuzimaš?",
   "type": "multi",
   "poles": [
    {
     "name": "Usmjeravanje",
     "st": "Na početku dogovaram tko će šta preuzeti, uključujući mene.",
     "mk": "usmjeravanje",
     "inf": "Pratim jesu li uloge u grupi svima jasne."
    },
    {
     "name": "Samorefleksija",
     "st": "Najprije složim svoj dio posla i prepustim drugima da organiziraju svoj.",
     "mk": "samorefleksija",
     "inf": "Samostalno provjeravam ispunjavam li svoju obvezu."
    },
    {
     "name": "Podučavanje",
     "st": "Lakše razložim tuđi zadatak na korake nego vlastiti.",
     "mk": "podučavanje",
     "inf": "Često već imam upute za kolege dok svoj plan još slažem."
    },
    {
     "name": "Suzdržano vodstvo",
     "st": "Vidim kako podijeliti posao, ali čekam da netko drugi to predloži.",
     "mk": "suzdržano vodstvo",
     "inf": "Znam tko bi mogao šta preuzeti, ali nerado raspoređujem druge."
    },
    {
     "name": "Uz mentorstvo",
     "st": "Kad uloge nisu jasne, tražim da me iskusnija osoba usmjeri.",
     "mk": "uz mentorstvo",
     "inf": "Lakše počnem kad sa mnom netko prođe raspodjelu posla."
    }
   ],
   "extra": [
    [
     "Pratim jesu li uloge u grupi svima jasne."
    ],
    [
     "Samostalno provjeravam ispunjavam li svoju obvezu."
    ],
    [
     "Često već imam upute za kolege dok svoj plan još slažem."
    ],
    [
     "Znam tko bi mogao šta preuzeti, ali nerado raspoređujem druge."
    ],
    [
     "Lakše počnem kad sa mnom netko prođe raspodjelu posla."
    ]
   ]
  },
  {
   "n": 68,
   "name": "Redoslijed usporedbe",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Kojim redom uočavaš podudarnosti i odstupanja.",
   "q": "Pred tobom su dva rasporeda iste sobe. Kako ih opisuješ nekome telefonom?",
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
     "st": "Najprije nabrojim novosti pa tek onda tražim poveznice.",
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
   "opis": "Kakav ti je poticaj potreban za prvi korak.",
   "q": "Dobivaš najavu da se mijenja vozni red. Kada prilagođavaš putovanje?",
   "type": "multi",
   "poles": [
    {
     "name": "Unaprijed",
     "st": "Pripremim drugi put prije nego što mi zatreba.",
     "mk": "unaprijed",
     "inf": "Uočim da će trebati pomoć i ponudim je prije poziva."
    },
    {
     "name": "Odmah",
     "st": "Čim stigne zahtjev, napravim prvi potez.",
     "mk": "odmah",
     "inf": "Nakon dogovora odmah započinjem s poslom."
    },
    {
     "name": "Nakon odmaka",
     "st": "Prije prvog poteza ostavljam sebi prostor da razmislim.",
     "mk": "nakon odmaka",
     "inf": "Često krenem tek kad osjetim da se rok približava."
    },
    {
     "name": "Vlastitim ritmom",
     "st": "Ako netko požuruje stvar, zadržim svoj uobičajeni tempo.",
     "mk": "vlastitim ritmom",
     "inf": "Događa se da na tuđi poziv za akciju uopće ne reagiram."
    }
   ],
   "extra": [
    [
     "Uočim da će trebati pomoć i ponudim je prije poziva."
    ],
    [
     "Nakon dogovora odmah započinjem s poslom."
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
   "opis": "Što vodi izbor kada se načela i željeni ishod razilaze.",
   "q": "Dvije ponude imaju slične uvjete. Koji razlog ipak može presuditi?",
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
     "st": "Kad biram, zamišljam kako želim da mi izgleda jedan običan dan poslije te odluke.",
     "mk": "ciljne",
     "inf": "Dajem prednost opciji koja me vodi bliže željenom ishodu."
    }
   ],
   "extra": [
    [
     "Jednako mi je važno kako dolazim do rezultata kao i sam rezultat."
    ],
    [
     "Dajem prednost opciji koja me vodi bliže željenom ishodu."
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
   "opis": "Čiji doživljaj vodi tvoje tumačenje događaja.",
   "q": "Dvoje kolega različito pamte sastanak. Kako bi opisao šta se dogodilo?",
   "type": "multi",
   "poles": [
    {
     "name": "Sopstvena",
     "st": "U raspravi najpre prepoznam kako odluka utiče na mene.",
     "mk": "sopstvena",
     "inf": "Nakon razgovora pamtim sopstvenu reakciju."
    },
    {
     "name": "Tuđa",
     "st": "U nesporazumu pokušavam shvatiti šta je druga osoba očekivala.",
     "mk": "tuđa",
     "inf": "Mogu da prepričam razgovor onako kako ga je druga osoba doživela."
    },
    {
     "name": "Posmatrač",
     "st": "Pratim kako potez jedne osobe menja ponašanje druge.",
     "mk": "posmatrač",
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
   "opis": "Doprinos koji najradije daješ dok ideja postaje gotov proizvod.",
   "q": "Pripremate prvu epizodu podcasta. Koji deo posla uzimaš za sebe?",
   "type": "multi",
   "poles": [
    {
     "name": "Vizija",
     "st": "Pre prvog koraka zamišljam šta bi gotov rezultat mogao omogućiti ljudima.",
     "mk": "vizija",
     "inf": "Kad se tim okupi, nudim nekoliko slika mogućeg ishoda."
    },
    {
     "name": "Realizacija",
     "st": "Čim se složimo oko ideje, pretvaram je u mali probni zadatak.",
     "mk": "realizacija",
     "inf": "Na kraju dogovora želim znati ko preuzima prvi korak."
    },
    {
     "name": "Kontrola kvaliteta",
     "st": "Pre predaje ispitujem gde bi rezultat mogao zakazati.",
     "mk": "kontrola kvaliteta",
     "inf": "Dovršeni rad poredim s unapred dogovorenim kriterijumima."
    }
   ],
   "extra": [
    [
     "Kad se tim okupi, nudim nekoliko slika mogućeg ishoda."
    ],
    [
     "Na kraju dogovora želim znati ko preuzima prvi korak."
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
   "opis": "Koliku pažnju posvećuješ odnosima i napretku posla.",
   "q": "Tim kasni jedan dan s isporukom. O čemu najpre želiš razgovarati?",
   "type": "multi",
   "poles": [
    {
     "name": "Odnos",
     "st": "U grupi obraćam pažnju na to ima li svako priliku govoriti.",
     "mk": "odnos",
     "inf": "U napetom trenutku odvajam vreme da se ljudi međusobno čuju."
    },
    {
     "name": "Zadatak",
     "st": "U razgovoru izdvajam obaveze koje još treba završiti.",
     "mk": "zadatak",
     "inf": "Kad se rasprava oduži, vraćam se dogovorenom roku."
    }
   ],
   "extra": [
    [
     "U napetom trenutku odvajam vreme da se ljudi međusobno čuju."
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
   "opis": "Kako povezuješ ideje s onim što se može videti ili isprobati.",
   "q": "Učiš pravila nove igre. Kako bi ih objasnio nekome ko tek počinje?",
   "type": "multi",
   "poles": [
    {
     "name": "Apstraktno",
     "st": "Iz nekoliko različitih primera pokušavam izvesti jedno pravilo.",
     "mk": "apstraktno",
     "inf": "Nove pojmove povezujem s modelima koje već poznajem."
    },
    {
     "name": "Konkretno",
     "st": "Za novi pojam tražim događaj koji ga dobro prikazuje.",
     "mk": "konkretno",
     "inf": "Objašnjenje najbolje razumem kad ga mogu isprobati na stvarnom zadatku."
    }
   ],
   "extra": [
    [
     "Nove pojmove povezujem s modelima koje već poznajem."
    ],
    [
     "Objašnjenje najbolje razumem kad ga mogu isprobati na stvarnom zadatku."
    ]
   ]
  },
  {
   "n": 65,
   "name": "Reakcija na predlog",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Kako ispituješ tuđe ideje u razgovoru.",
   "q": "Komšija predlaže novi raspored korišćenja dvorišta. Kako započinješ razgovor?",
   "type": "multi",
   "poles": [
    {
     "name": "Slaganje",
     "st": "U tuđoj ideji tražim deo na kojem zajedno možemo dalje graditi.",
     "mk": "slaganje",
     "inf": "Kad razgovaramo o izmeni plana, istaknem oko čega se već slažemo."
    },
    {
     "name": "Protivljenje",
     "st": "Kad čujem novu ideju, potražim slučaj u kojem ne bi radila.",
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
   "opis": "Vrsta dokaza koja ti pomaže pri izboru.",
   "q": "Prvi put koristiš uređaj za snimanje zvuka. Kako ćeš proveriti da radi kako treba?",
   "type": "multi",
   "poles": [
    {
     "name": "Gledanje",
     "st": "Najviše mi pomaže kad mogu pratiti nečiji rad uživo.",
     "mk": "gledanje",
     "inf": "Pri izboru alata tražim snimak njegove upotrebe."
    },
    {
     "name": "Slušanje",
     "st": "U odluci se oslanjam na iskustvo koje mi neko ispriča.",
     "mk": "slušanje",
     "inf": "Kad se dvoumim, tražim da mi osoba objasni postupak naglas."
    },
    {
     "name": "Čitanje",
     "st": "Pre odluke tražim pisani prikaz rezultata.",
     "mk": "čitanje",
     "inf": "Poredim opis mogućnosti u dokumentaciji."
    },
    {
     "name": "Isprobavanje",
     "st": "Pre odluke volim sopstvenim rukama napraviti mali test.",
     "mk": "isprobavanje",
     "inf": "Najviše poverenja stičem kad ponovim postupak bez pomoći."
    }
   ],
   "extra": [
    [
     "Pri izboru alata tražim snimak njegove upotrebe."
    ],
    [
     "Kad se dvoumim, tražim da mi osoba objasni postupak naglas."
    ],
    [
     "Poredim opis mogućnosti u dokumentaciji."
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
   "opis": "Kako se dogovaraš o odgovornosti i usmeravaš druge.",
   "q": "Organizujete jednodnevni izlet bez imenovanog voditelja. Koji deo organizacije preuzimaš?",
   "type": "multi",
   "poles": [
    {
     "name": "Usmeravanje",
     "st": "Na početku dogovaram ko će šta preuzeti, uključujući mene.",
     "mk": "usmeravanje",
     "inf": "Pratim jesu li uloge u grupi svima jasne."
    },
    {
     "name": "Samorefleksija",
     "st": "Najpre složim svoj deo posla i prepustim drugima da organizuju svoj.",
     "mk": "samorefleksija",
     "inf": "Samostalno proveravam ispunjavam li svoju obavezu."
    },
    {
     "name": "Obučavanje",
     "st": "Lakše razložim tuđi zadatak na korake nego sopstveni.",
     "mk": "obučavanje",
     "inf": "Često već imam uputstva za kolege dok svoj plan još slažem."
    },
    {
     "name": "Suzdržano vodstvo",
     "st": "Vidim kako podeliti posao, ali čekam da neko drugi to predloži.",
     "mk": "suzdržano vodstvo",
     "inf": "Znam ko bi mogao šta preuzeti, ali nerado raspoređujem druge."
    },
    {
     "name": "Uz mentorstvo",
     "st": "Kad uloge nisu jasne, tražim da me iskusnija osoba usmeri.",
     "mk": "uz mentorstvo",
     "inf": "Lakše počnem kad sa mnom neko prođe raspodelu posla."
    }
   ],
   "extra": [
    [
     "Pratim jesu li uloge u grupi svima jasne."
    ],
    [
     "Samostalno proveravam ispunjavam li svoju obavezu."
    ],
    [
     "Često već imam uputstva za kolege dok svoj plan još slažem."
    ],
    [
     "Znam ko bi mogao šta preuzeti, ali nerado raspoređujem druge."
    ],
    [
     "Lakše počnem kad sa mnom neko prođe raspodelu posla."
    ]
   ]
  },
  {
   "n": 68,
   "name": "Redosled poređenja",
   "cat": "N",
   "catName": "Situacije",
   "opis": "Kojim redom uočavaš podudarnosti i odstupanja.",
   "q": "Pred tobom su dva rasporeda iste sobe. Kako ih opisuješ nekome telefonom?",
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
     "st": "Najpre nabrojim novosti pa tek onda tražim veze.",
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
   "opis": "Kakav ti je podsticaj potreban za prvi korak.",
   "q": "Dobijaš najavu da se menja vozni red. Kada prilagođavaš putovanje?",
   "type": "multi",
   "poles": [
    {
     "name": "Unapred",
     "st": "Pripremim drugi put pre nego što mi zatreba.",
     "mk": "unapred",
     "inf": "Uočim da će trebati pomoć i ponudim je pre poziva."
    },
    {
     "name": "Odmah",
     "st": "Čim stigne zahtev, napravim prvi potez.",
     "mk": "odmah",
     "inf": "Nakon dogovora odmah započinjem s poslom."
    },
    {
     "name": "Nakon odmaka",
     "st": "Pre prvog poteza ostavljam sebi prostor da razmislim.",
     "mk": "nakon odmaka",
     "inf": "Često krenem tek kad osetim da se rok približava."
    },
    {
     "name": "Sopstvenim ritmom",
     "st": "Ako neko požuruje stvar, zadržim svoj uobičajeni tempo.",
     "mk": "sopstvenim ritmom",
     "inf": "Događa se da na tuđi poziv za akciju uopšte ne reagujem."
    }
   ],
   "extra": [
    [
     "Uočim da će trebati pomoć i ponudim je pre poziva."
    ],
    [
     "Nakon dogovora odmah započinjem s poslom."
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
   "opis": "Šta vodi izbor kada se načela i željeni ishod razilaze.",
   "q": "Dve ponude imaju slične uslove. Koji razlog ipak može presuditi?",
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
     "st": "Kad biram, zamišljam kako želim da mi izgleda jedan običan dan posle te odluke.",
     "mk": "ciljne",
     "inf": "Dajem prednost opciji koja me vodi bliže željenom ishodu."
    }
   ],
   "extra": [
    [
     "Jednako mi je važno kako dolazim do rezultata kao i sam rezultat."
    ],
    [
     "Dajem prednost opciji koja me vodi bliže željenom ishodu."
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
[60,["Dobivaš slobodan dan bez obveza. Kako ga želiš provesti i zbog čega?", "Dobijaš slobodan dan bez obaveza. Kako želiš da ga provedeš i zbog čega?"],'text'],
[35,["Pripremaš izlet. Koliko te pokreće želja za novim doživljajem, a koliko briga da nešto ne pođe po zlu?", "Pripremaš izlet. Koliko te pokreće želja za novim doživljajem, a koliko briga da nešto ne krene po zlu?"],'rate'],
[23,["Pripremaš fotografiju za izložbu. Ocijeni koliko se oslanjaš na svoj sud i na mišljenje drugih.", "Pripremaš fotografiju za izložbu. Oceni koliko se oslanjaš na svoj sud i na mišljenje drugih."],'rate'],
[61,["Prijatelj kasni na važan dogovor. Iz čije perspektive prvo pokušavaš shvatiti situaciju?", "Prijatelj kasni na važan dogovor. Iz čije perspektive prvo pokušavaš da razumeš situaciju?"],'one'],
[66,["Želiš naučiti kako se radi nova vježba. Koji bi ti način provjere najviše pomogao?", "Želiš da naučiš kako se radi nova vežba. Koji način provere bi ti najviše pomogao?"],'one'],
[34,["Nova aplikacija predlaže prečac do kuće. Kada bi se oslonio na njezin izbor?", "Nova aplikacija predlaže prečicu do kuće. Kada bi se oslonio na njen izbor?"],'one'],
[69,["Pomiče se termin nastupa. Kada obično prilagodiš svoj raspored?", "Pomera se termin nastupa. Kada obično prilagodiš svoj raspored?"],'one'],
[30,["Treba urediti zbirku starih fotografija. Kako bi najradije radio na tome?", "Treba urediti zbirku starih fotografija. Kako bi najradije radio na tome?"],'one'],
[39,["Na festivalu možeš provesti samo sat vremena. Što prvo tražiš na programu?", "Na festivalu možeš da provedeš samo sat vremena. Šta prvo tražiš u programu?"],'one',[0,1,2,3,5]],
[39,["Kad je prvi izbor osiguran, što još želiš istražiti na festivalu?", "Kad je prvi izbor osiguran, šta još želiš da istražiš na festivalu?"],'second',[0,1,2,3,5]],
[3,["Slažeš komad namještaja. Koliko ti pomaže slika gotovog predmeta, a koliko upute za svaki spoj?", "Sklapaš komad nameštaja. Koliko ti pomaže slika gotovog predmeta, a koliko uputstva za svaki spoj?"],'rate'],
[68,["Na karti su tri oznake za staze. Kako bi ih usporedio u jednoj rečenici?", "Na karti su tri oznake za staze. Kako bi ih uporedio u jednoj rečenici?"],'shapes'],
[58,["U sredini je današnji dan. Klizačima označi gdje zamišljaš ranija iskustva i planove koji te čekaju.", "U sredini je današnji dan. Klizačima označi gde zamišljaš ranija iskustva i planove koji te čekaju."],'timeline'],
[57,["Razmatraš preseljenje. Koliko se oslanjaš na ranija iskustva, današnje okolnosti ili buduće planove? Odaberi najvažnije.", "Razmatraš preseljenje. Da li se oslanjaš na ranija iskustva, današnje okolnosti ili buduće planove? Izaberi najvažnije."],'one',[0,1,2]],
[57,["Koji od preostalih pogleda na preseljenje najmanje utječe na tvoj izbor?", "Koji od preostalih pogleda na preseljenje najmanje utiče na tvoj izbor?"],'second',[0,1,2]],
[36,["Imaš nekoliko sastojaka za večeru. Ocijeni želju za improvizacijom i želju da slijediš recept.", "Imaš nekoliko sastojaka za večeru. Oceni želju za improvizacijom i želju da pratiš recept."],'rate'],
[63,["Nakon zajedničke akcije čišćenja parka, koliko ti znači dobra atmosfera, a koliko očišćen prostor?", "Posle zajedničke akcije čišćenja parka, koliko ti znači dobra atmosfera, a koliko očišćen prostor?"],'rate'],
[62,["Pripremate prvi broj časopisa. Koji bi ti dio posla donio najviše zadovoljstva?", "Pripremate prvi broj časopisa. Koji deo posla bi ti doneo najviše zadovoljstva?"],'one'],
[60,["Biraš tečaj koji će trajati šest mjeseci. Upiši tri kriterija i poredaj ih po važnosti.", "Biraš kurs koji će trajati šest meseci. Upiši tri kriterijuma i poređaj ih po važnosti."],'rank'],
[60,["Zamisli da se nakon pola godine osvrćeš na taj izbor. Po čemu znaš da se trud isplatio?", "Zamisli da se posle pola godine osvrćeš na taj izbor. Po čemu znaš da se trud isplatio?"],'text'],
[29,["Sudjeluješ u organizaciji humanitarne utrke. Ocijeni svaki motiv od 1 do 10.", "Učestvuješ u organizaciji humanitarne trke. Oceni svaki motiv od 1 do 10."],'ten']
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
