import Ctenar, { type Cast } from '@/components/Ctenar';

// Data structure for the 3 chapters of "Království boží na zemi" (Kovář, 1920)
const kapitoly: Cast[] = [
  {
    id: 1,
    label: 'Kapitola I',
    title: 'Harmonie zítřka',
    deck: 'Vize nového náboženství, které smiřuje rozum, cit a vůli. Království boží jako mravní ideál člověka i společnosti.',
    calmContent: [
      'Století XVIII., „století rozumu", skládalo víru svou ve filosofii a očekávalo od vítězství rozumu příchod zlatého věku. Století XIX., zklamáno filosofií, vložilo víru a naději svou ve **vědy přírodní**, čekalo od nich odpovědi na všecky otázky, rozluštění záhady světa, života i vlastního nitra.',
      'Teprve století XX. poznává jednostrannost tohoto dosavadního počínání. Na počátku století svítá pravé a správné poznání, že nemá člověk pouze rozumu, jejž třeba upokojiti, ale také **cit a vůli**, jež nutno ve jménu harmonického života také upokojiti jako rozum.',
      'Citu pak a vůle neupokojí pouze věda sama, která je především věcí rozumu. A tak hned na samém počátku století u vůdčích hlav života duchovního jsme svědky **obrození náboženství**.',
      'Smír může vytvořiti pouze náboženství, které upokojí rozum, vůli i cit a přinese harmonii nitra, tím i spokojenost a tvořivost nového činorodého života.',
      'Přiblížilo se království boží! Oblecte se v nového člověka! Stanete se syny božími!',
      'Nové náboženství žádá především **náboženskosti** od člověka, vede ho k ní, pěstuje a zdokonaluje ho v ní. Jsou pak náboženskostí životní vztahy, vztahy citu a vůle k nadosobnímu, nadlidskému, nadsvětovému, absolutnímu, věčnému, božskému.',
      'Existenci tohoto božství si nový člověk rozumem nedokazuje, protože rozumem nelze ji dokázati, ale ví také, že nelze ji vyvrátiti. To co k uznání a žití dle toho přesvědčení ho vede, je jeho **cit, vnitřní hlas**, který mu praví, že za tím vším – vesmírem, jehož zákony věda stanoví a zkoumá, i jeho nitrem – za tím vším a nad tím vším něco musí být.',
      'Člověk poznává, že jsou tu pravdy, které jeho rozum uznati musí, že jsou tu dobra, po nichž nutně touží jeho vůle, že jsou tu krásna, jimž nemůže se jeho cit oddati jinak než s láskou. Uvědomuje si soubor **Pravdy, Dobra a Krásna** jako něčeho, co je nad ním, nadindividuálné, ale i nad jinými, nadlidské, ano nadsvětové, absolutní, věčné, božské.',
      'A čím více lidí žije tak, tím více uskutečňuje se království boží na zemi, život dle oněch věčných pravd, vyššího řádu, řádu Pravdy, Dobra a Krásna, jehož hlasatelem jest svědomí.',
    ],
    quote: {
      text: '„Smyšlet a žít v souhlase s tím, znamená štěstí, harmonii, plnost života, spolupracovnictví na díle božím, synovství boží."',
      author: 'František Kovář, Království boží na zemi (1920)',
    },
    magCol1: [
      'Století XVIII., „století rozumu", skládalo víru svou ve filosofii a očekávalo od vítězství rozumu příchod zlatého věku. Století XIX., zklamáno filosofií, vložilo víru a naději svou ve **vědy přírodní**, čekalo od nich odpovědi na všecky otázky.',
      'Teprve století XX. poznává jednostrannost tohoto dosavadního počínání. Svítá pravé poznání, že nemá člověk pouze rozumu, jejž třeba upokojiti, ale také **cit a vůli**, jež nutno ve jménu harmonického života také upokojiti jako rozum.',
      'A tak hned na samém počátku století u vůdčích hlav života duchovního jsme svědky **obrození náboženství**. U většiny je to však hledání nové formy náboženství.',
      'Nové náboženství žádá především **náboženskosti** od člověka. Jsou pak náboženskostí životní vztahy, vztahy citu a vůle k nadosobnímu, nadlidskému, nadsvětovému, absolutnímu, věčnému, božskému.',
    ],
    magCol2: [
      'Existenci tohoto božství si nový člověk rozumem nedokazuje, protože rozumem nelze ji dokázati, ale ví také, že nelze ji vyvrátiti. To co k uznání a žití dle toho přesvědčení ho vede, je jeho **cit, vnitřní hlas**.',
      'Člověk poznává, že jsou tu pravdy, které jeho rozum uznati musí, že jsou tu dobra, po nichž nutně touží jeho vůle, že jsou tu krásna, jimž nemůže se jeho cit oddati jinak než s láskou.',
      'Uvědomuje si soubor **Pravdy, Dobra a Krásna** jako něčeho nadindividuálního, nadlidského, nadsvětového, absolutního, věčného, božského.',
    ],
    aside: {
      label: 'Základ nového náboženství',
      text: 'Smír může vytvořiti pouze náboženství, které upokojí rozum, vůli i cit a přinese **harmonii nitra**, tím i spokojenost a tvořivost nového činorodého života.',
    },
    box: {
      title: 'Království boží',
      text: 'Čím více lidí žije v souhlase s Pravdou, Dobrem a Krásnem, tím více uskutečňuje se **království boží na zemi**.',
    },
    reflection: 'Nový člověk v království božím má duševní harmonii synů božích. Není v něm rozporu mezi poznáním a životem, mezi rozumem a mravností, mezi světem vnějším a vnitřním.',
  },
  {
    id: 2,
    label: 'Kapitola II',
    title: 'Disharmonie dneška',
    deck: 'Proč dosavadní náboženské formy nestačí. Krize víry po válce, selhání katolicismu i rozumového monismu – a naléhavá potřeba nových cest.',
    calmContent: [
      'Pravým opakem této duchové a náboženské harmonie zítřka jsou poměry dneška. Snad ani v době vzniku křesťanství nebyla krise náboženství tak veliká, jako v době naší, bezradnost v otázkách náboženských a následkem toho i v oceňování hodnot mravních tak tíživá.',
      'Válkou krise náboženská vyvrcholila, ale rozhodla se již, aspoň u vůdčích duchů, ve prospěch **návratu k náboženství**. Vidí se však jasně, že žádná z dosavadních náboženských forem nepostačuje.',
      'Počátek novodobé krise náboženské způsobil rozvoj vědy, která na mnohé otázky podala odpovědi jiné než podávaly dosavadní formy náboženské. Odtud vznikaly v myslích rozpory mezi vědou a vírou.',
      'Dosavadní náboženské formy se nedovedly přizpůsobit, uvědomit si, že náboženství nelze pojímati jako poznání. Je sice náboženská víra vždy provázena z jedné strany poznáním, ale tento rozumový prvek, nezbytný sice, není přece podstatný a základní.',
      'Je mnoho lidí u nás, kteří stojí vůči náboženství každému na stanovisku úplné **negace**. Popírají potřebu náboženství vůbec, nepotřebují ho, je dle nich něčím překonaným a odbytým, moderního člověka nedůstojným. Většinou plynou tyto názory z nevědomosti, neboť náboženstvím je pro ně jen církev katolická.',
      'Vojna ukázala však mnohým absurdnost a neudržitelnost těchto názorů, nemá-li se lidstvo navzájem vyhubiti. Pouhou nevěrou nelze žíti, je potřeba kladného životního názoru, který by dal směr jednání a žití.',
      'Na pouhém rozumu a vědě nelze budovat mravnosti. Mravnosti nelze žádným rozumováním dokázati, dobré a zlé nepoznává se rozumem, nýbrž hodnotí se citem a vůlí.',
      'Církev staví na slepé víře v autoritu, její dogmata třeba míti za pravdu ne proto, že by rozum člověka je za pravdu uznati musel, nýbrž proto, že je církev k věření předkládá. Moderní člověk však nemůže slepě věřit autoritě, může uznat jen to, o čem se sám přesvědčí, **žádá zdůvodněného přesvědčení, ne slepé víry**.',
    ],
    quote: {
      text: '„Náboženství není pouze poměr člověka k Bohu, ale světovým názorem, kterým si zodpovídáme též otázky po účelu a cíli našeho života a snažení."',
      author: 'T. G. Masaryk',
    },
    magCol1: [
      'Pravým opakem duchové a náboženské harmonie zítřka jsou poměry dneška. Snad ani v době vzniku křesťanství nebyla krise náboženství tak veliká jako v době naší.',
      'Válkou krise náboženská vyvrcholila, ale rozhodla se již, aspoň u vůdčích duchů, ve prospěch **návratu k náboženství**. Vidí se však jasně, že žádná z dosavadních náboženských forem nepostačuje.',
      'Počátek novodobé krise náboženské způsobil rozvoj vědy, která na mnohé otázky podala odpovědi jiné než podávaly dosavadní formy náboženské. Odtud vznikaly v myslích rozpory mezi vědou a vírou.',
      'Na pouhém rozumu a vědě nelze budovat mravnosti. Mravnosti nelze žádným rozumováním dokázati, dobré a zlé nepoznává se rozumem, nýbrž hodnotí se **citem a vůlí**.',
    ],
    magCol2: [
      'Je mnoho lidí u nás, kteří stojí vůči náboženství na stanovisku úplné **negace**. Většinou plynou tyto názory z nevědomosti, neboť náboženstvím je pro ně jen církev katolická.',
      'Vojna ukázala však mnohým absurdnost těchto názorů. Pouhou nevěrou nelze žíti, je potřeba kladného životního názoru, který by dal směr jednání a žití.',
      'Moderní člověk nemůže slepě věřit autoritě, může uznat jen to, o čem se sám přesvědčí – žádá **zdůvodněného přesvědčení, ne slepé víry**.',
    ],
    aside: {
      label: 'Proč věda nestačí',
      text: 'Nový člověk si je vědom toho, že **žádná věda ani filosofie nemůže mu odpověděti na otázky**, přesahující lidskou zkušenost, na otázky o původu, osudu a podstatě světa, člověka, života.',
    },
    box: {
      title: 'Mareš o vědě a náboženství',
      text: '„Věda nemůže náboženství nahraditi, aniž může náboženství vytvořiti, může jen sloužiti životu v jeho úsilí po vyšších ideálech. **Není sporu mezi náboženstvím a vědou**, avšak těžký spor mezi náboženstvím a náboženstvím theologických theorií." (Mareš)',
    },
    reflection: 'Dnes vidí se jasně, že náboženství je třeba, nestačí jeho negace, ale že také nestačí dosavadní jeho formy; nezbývá tedy, než začít tvořiti formy nové.',
  },
  {
    id: 3,
    label: 'Kapitola III',
    title: 'Cesta za souladem',
    deck: 'Praktický program nové církve: bez násilí, organickým vývojem, návratem ke Kristu – a vírou, že půda je připravena.',
    calmContent: [
      'Vytčený ideál, vysoký cíl by tu byl, ale každý ví, jak příliš vzdáleni jsme dosud onoho stavu harmonie. Pro vzdálený ideál nelze pouštěti se zřetele úkolů dne a den je proniknut disharmonií.',
      'A v tom je právě úkol nejtěžší, jak překlenouti obě propasti, jak z dnešní disharmonie dospěti k souladu, kterou cestou.',
      'Žijeme v otroctví egyptském, v dálce kyne svobodná země zaslíbená, mlékem a medem oplývající. Ale cesta do ní vede vyprahlou pouští duševních přerodů, bezvodou, plnou nebezpečí.',
      'Především tedy třeba velikého uvědomování, poučování o přítomnosti, budoucnosti a nutnosti cesty a jejím nebezpečí, ale i sladkosti cíle.',
      'Tolik především je jisto, že **cesta za souladem musí býti bez násilí**. Jen organickým vývojem může vše dozráti. Dílna duše lidské je příliš jemného složení než aby se v ní bez hrozných následků řádilo násilím.',
      'Třeba stavěti na tom, co tu je. Ne přelom, ale vývoj, ponenáhlý vzrůst. **Nikomu ničeho nebrati, ničeho nevnucovati**, pouze nové předkládati a hlavně dle nového žíti a vše ponechati vývoji.',
      'Žijeme za svítání. Není již noc, ale také ne ještě jasný den. Třtiny nalomené nesmíme dolomiti, knotu doutnajícího uhasiti.',
      'Nemůžeme pro své jednání nalézti vzoru lepšího, než Ježíše samého. Jeho učení bylo základem a příčinou vzniku nové formy náboženské. Kristus hlásá jen království Boží a to samo působí v srdcích a roste.',
      'Zasejeme dobré símě království božího, Pravdy, Dobra a Krásna. Je to dnes ještě zrno hořčičné, ale i ono vzroste v strom.',
      'Co tu vypsáno a co hluboce a bolestně bylo prožito v nitrech reformních kněží českých po dlouhých zápasech, vedlo k tomu, že **8. ledna 1920 prohlášena byla církev československá**, která chce jíti cestou za novými náboženskými ideály a volá všecky lidi dobré vůle k spolupráci.',
    ],
    quote: {
      text: '„Nezbývá tedy, než začít tvořiti formy nové, vyhovující stupni duchového vývoje současného lidstva, nejsoucí ve sporu s poznatky vědeckými."',
      author: 'František Kovář, Království boží na zemi (1920)',
    },
    magCol1: [
      'Vytčený ideál, vysoký cíl by tu byl, ale každý ví, jak příliš vzdáleni jsme dosud onoho stavu harmonie. A v tom je právě úkol nejtěžší, jak překlenouti obě propasti, jak z dnešní disharmonie dospěti k souladu.',
      'Žijeme v otroctví egyptském, v dálce kyne svobodná země zaslíbená. Ale cesta do ní vede vyprahlou pouští duševních přerodů.',
      'Tolik je jisto, že **cesta za souladem musí býti bez násilí**. Jen organickým vývojem může vše dozráti. Ne přelom, ale vývoj, ponenáhlý vzrůst.',
      'Nikomu ničeho nebrati, ničeho nevnucovati, pouze nové předkládati a hlavně dle nového žíti a vše ponechati vývoji.',
    ],
    magCol2: [
      'Nemůžeme pro své jednání nalézti vzoru lepšího, než Ježíše samého. Kristus hlásá jen království Boží a to samo působí v srdcích a roste.',
      'Zasejeme dobré símě království božího, Pravdy, Dobra a Krásna. Je to dnes ještě zrno hořčičné, ale i ono vzroste v strom.',
      'Co tu vypsáno a co hluboce a bolestně bylo prožito v nitrech reformních kněží českých po dlouhých zápasech, vedlo k tomu, že **8. ledna 1920 prohlášena byla církev československá**, která chce jíti cestou za novými náboženskými ideály.',
    ],
    aside: {
      label: 'Bez násilí',
      text: 'Dílna duše lidské je příliš jemného složení než aby se v ní bez hrozných následků řádilo násilím. **Třeba stavěti na tom, co tu je.** Žijeme za svítání. Není již noc, ale také ne ještě jasný den.',
    },
    box: {
      title: 'Závěr – vznik církve',
      text: '8. ledna 1920 prohlášena byla **církev československá**, která chce jíti cestou za novými náboženskými ideály a volá všecky lidi dobré vůle k spolupráci.',
      note: 'Kovář píše o 8. lednu 1920, kdy se schůze reformních kněží usnesla církev založit. Veřejně byla vyhlášena o tři dny později, 11. ledna, v chrámu sv. Mikuláše – proto se na úvodní stránce uvádí toto datum.',
    },
    reflection: 'Odkládati nelze, třeba jednati brzy a rychle, život je krátký, potřeba vnitřní rovnováhy a bezpečnosti vůči záhadám a různostem života je naléhavá.',
  },
];

export default function KralovstviClient() {
  return (
    <Ctenar
      casti={kapitoly}
      dilo="Království boží na zemi"
      autorRole="třetí patriarcha CČSH"
      uvod="Profesor novozákonní vědy na Husově bohoslovecké fakultě a překladatel Nového zákona z řečtiny do češtiny. Tento programový text o ideových základech Církve československé napsal v roce 1920, v samotném roce vzniku církve."
      dalsiCteni={{ href: '/otcenas', label: 'Výklad Otčenáše podle patriarchy Kováře' }}
      vyzva="Takhle to začalo před sto lety. Chcete vidět, jak to vypadá dnes?"
      zdroj="Podle díla Dr. Františka Kováře „Království boží na zemi – K ideovým základům Církve československé“ (1920)"
    />
  );
}
