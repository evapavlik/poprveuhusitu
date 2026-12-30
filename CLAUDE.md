# CČSH — Projekt: Landing page pro hledající

Tento projekt je veřejná landing page Církve československé husitské, určená primárně **hledajícím a laikům** — lidem, kteří církev neznají nebo teprve zvažují první návštěvu. Nejde o interní web pro věřící, ale o vstupní bránu pro zvědavé.

---

## Kontext a cíl

- **Organizace:** Církev československá husitská (CČSH)
- **Web organizace:** https://www.ccsh.cz
- **Cílová skupina:** hledající, lidé bez vyznání, laici zvažující první návštěvu, lidé zajímající se o českou historii a spiritualitu
- **Tón:** otevřený, přívětivý, intelektuálně upřímný — bez zbytečného církevního žargonu, bez přehnaného evangelizačního tlaku, ale s teologickým ukotvením (nejde o volnomyšlenkářský spolek)
- **Jazyk:** čeština
- **GitHub:** https://github.com/evapavlik/poprveuhusitu
- **Vercel:** https://poprveuhusitu.vercel.app
- **Stav:** v1 nasazená na Vercel, auto-deploy z main větve
- **Git workflow:** Nikdy nepushovat přímo do main. Vždy vytvořit feature větev a PR přes `gh pr create`.

---

## Zdroje obsahu — VŽDY použít před psaním textů

Před psaním jakéhokoli textu na stránce Claude MUSÍ projít tyto zdroje a vytěžit relevantní obsah:

### 1. Průvodce bohoslužbou (PDF)
- **URL ke stažení:** `https://www.ccsh.cz/index.php?preview=1&option=com_dropfiles&format=&task=frontfile.download&catid=154&id=4347&Itemid=1000000000000`
- Obsahuje: strukturu bohoslužby CČSH krok po kroku, vysvětlení pro nováčky, přijímání, modlitby
- Použít pro sekce: **Bohoslužba**, **Průvodce první návštěvou**

### 2. Web CČSH — klíčové stránky ke zpracování
```
https://www.ccsh.cz/kdo-jsme.html          # identita církve
https://www.ccsh.cz/historie.html           # vznik, Farský, první republika
https://www.ccsh.cz/cirkev.html             # struktura, hodnoty
https://www.ccsh.cz/aktualne.html           # aktuální dění (pro sekci Dnes)
```

### 3. Karel Farský — zdroje
```
https://www.ccshpraha.cz/karel-farsky.html  # biografie, teologie, citáty
```

### 4. Karel Farský — brožura 1925 (PDF, skenovaný)
- **Lokální soubor:** `/Users/evapavlikova/Documents/Husitská teologie/Hotové předměty/Dějiny teologie a teologické filozofie CČSH/Karel Farský/FARSKÝ. CČS.pdf`
- Plný název: *CČS — Stručné informace o náboženských názorech, úkolech a organisaci církve československé* (K. Farský, 1925)
- 34 stran, skenovaný dokument (nutno číst jako obrázky přes pdftoppm)
- Obsahuje: Farského vlastní formulace víry, pohled na vědu, ekumenismus, sociální službu
- **Klíčové citáty vytěžené pro budoucí použití:**
  - „Dokazovati Boha nelze. Pojem Boha vymyká se lidskému pomyslu." (s. 3)
  - „V CČS směřuje naprosto a bez jakýchkoliv výhrad k svobodě vědy." (s. 30)
  - Husův citát, který Farský přejímá: „Poznej pravdu, hledej pravdu…" (s. 33)

**Workflow pro psaní obsahu:**
1. Načti příslušnou stránku/dokument
2. Vytěž klíčové informace, citáty, fakta
3. Přepiš vlastními slovy, zachovej věcnou přesnost
4. Nepoužívej fráze, které znějí jako propagandistický leták

---

## Design systém

Vizuál vychází z **obloučkového stylu (rondokubismu)** kolem roku 1920, kdy církev vznikla: půlkruhy, pásy, velké plochy barvy. Záměrně se vyhýbá šablonovitému „AI“ vzhledu.

### Barvy
```css
--bila:          #ffffff;  /* základní pozadí */
--cervena:       #c41e1e;  /* přesná červená z loga CČSH – neměnit */
--cervena-tmava: #a01616;  /* hover */
--vinova:        #4a0e1b;  /* text a tmavé plochy */
--ruzova:        #f6d9d3;  /* světlé plochy, text na vínové */
--tlumena:       #6d434c;  /* vedlejší text */
```
Na růžové smí být červený jen velký text (kontrast 4,4 : 1).

### Typografie
```
Nadpisy, navigace, tlačítka:  Jost – geometrické, meziválečný charakter
Běžný text a citáty:          Literata – knižní, dobrá diakritika
```
Text má 16 px a víc, řez normal (ne light).

### Vizuální principy
- **Hlavní motiv:** kalich z půlkruhů v hero (`Kalich.tsx`) a arkáda pěti oblouků (`Arkada.tsx`). Ostatní sekce zůstávají klidné.
- Kalich je **vlastní kresba, ne logo církve** – web není oficiální
- Sekce odlišuje **plná barva pozadí**, ne karty a rámečky
- Jediný samovolný pohyb: chléb v hero při načtení. Respektuje `prefers-reduced-motion`.

### Čemu se vyhnout
- krémové pozadí, šalvějová, přechody, stíny
- jedno slovo v nadpisu kurzívou nebo jinou barvou
- verzálkové štítky nad nadpisy, tečky „·“ mezi údaji, šipky „→“ v odkazech
- mřížky stejných zaoblených karet s ikonkou, číslování 01/02/03
- animace sekcí při scrollování, běžící pás

---

## Struktura stránky — sekce v pořadí

### 1. `<nav>` — Navigace
- Fixní, bílá
- Logo: malý kalich + **„Poprvé u husitů"** — lišta pojmenuje **web**, ne církev
- Odkazy: Kdo jsme / Karel Farský / Bohoslužba / Dnes / Kontakt

### 2. `<hero>` — Hero sekce
- Datace nad nadpisem: „Církev československá husitská" + „založena 11. ledna 1920 v chrámu sv. Mikuláše v Praze"
- H1: „Víra, která se nebojí otázek."
- Perex: krátký, přívětivý, pro hledající
- CTA: **jedno** tlačítko „Jak vypadá bohoslužba" (→ `#bohosluzba`) + textový odkaz „Časté otázky" (→ `#otazky`)
- ⚠️ Žádný badge s tečkou ani dvojice „plné + obrysové tlačítko". Odkaz v hero nesmí mířit na sekci hned pod hero.
- Červená plocha s velkým kalichem, pod ní na bílé čtyři odlišnosti

### 3. (zrušeno – běžící pás)

### 4. `#co-jsme` — Kdo jsme (2 sloupce)
- **Vlevo:** H2 + 2 odstavce o identitě církve
- **Vpravo:** 4 pilíře číslované (01–04)
  - Svoboda svědomí
  - Otevřené přijímání
  - Živé kázání
  - Farářky i faráři

### 5. `#farsky` — Karel Farský (příběh vzniku)
- Velký nadpis, subtitle s daty
- Intro odstavec o Farském (duchovní linie Hus → Chelčický → Komenský → Farský)
- **Timeline:** Velikonoce 1919 / Vánoce 1919 / 1920 / 1922 / 1924

### 6. Citátová sekce
- Vínové pozadí
- Velký citát Farského v Literatě
- Aktuální citát: „Člověk není na světě, aby páchal zlo, nýbrž aby žil dobru, a tak naplnil věčný zákon Boží, vládnoucí vesmírem."
- ✅ **Zdroj ověřen:** Karel Farský, *Postila* (1922), s. 70

### 7. `#bohosluzba` — Co vás čeká poprvé (4 položky)
- 4 položky: neformální atmosféra / kázání v živém jazyce / přijímání otevřené všem / nemusíte se zapojovat

### 8. `#dnes` — Proč dnes (2 sloupce)
- **Vlevo:** text o současnosti Farského myšlenek
- **Vpravo:** 4 témata:
  - Pravda jako odvaha
  - Odpuštění ve třech krocích
  - Víra a věda společně
  - Bez okázalosti

### 9. Průvodce první návštěvou (4 kroky)
- Krok 01–04: příchod kněze / čtení a kázání / přijímání / závěr a oznámení

### 10. FAQ — Časté otázky (accordion)
- 6 otázek pro hledající (víra, oblečení, děti, čas, komunita, zapojení)
- Růžové pozadí, accordion

### 11. Životní události (4 položky)
- Vínové pozadí
- 4 položky: křest / svatba / pohřeb / rozhovor s duchovním

### 12. `#kontakt` — CTA sekce
- Červené pozadí, vyhledávač nejbližších sborů
- H2 + perex + tlačítko → ccsh.cz („Najít sbor blízko vás")

### 13. Footer
- Vínový, s řadou obloučků na horní hraně
- Logo text „Poprvé u husitů" — stejné jméno jako v liště
- Disclaimer: „Soukromý projekt · Není oficiální stránkou CČSH" (odkaz na ccsh.cz)
- ⚠️ **Žádné ®, ©, ani adresa sídla** — tohle je soukromá iniciativa, ne oficiální web

---

## Technický stack

```
Framework:    Next.js 14+ (App Router)
Styling:      Tailwind CSS + CSS proměnné pro barvy
Fonty:        next/font s Google Fonts (Jost, Literata)
Deployment:   Vercel
CMS:          (volitelně v další fázi) Sanity.io nebo Contentful
```

### Struktura souborů
```
app/
  page.tsx              # hlavní landing page — řadí všechny sekce
  layout.tsx            # fonty, metadata
  globals.css           # CSS proměnné, sdílené třídy (.obsah, .sekce, .nadpis, .tlacitko)
components/
  Nav.tsx               # fixní navigace
  Hero.tsx              # hero sekce s CTA
  Kalich.tsx            # kalich z půlkruhů (hero, logo)
  Arkada.tsx            # pět ilustrovaných oblouků pro průběh bohoslužby
  Ctenar.tsx            # společná čtečka pro /otcenas a /kralovstvi-bozi
  WhoWeAre.tsx          # identita církve (2 sloupce + pilíře)
  KarelFarsky.tsx       # příběh vzniku + timeline
  Quote.tsx             # citátová sekce (vínové pozadí)
  FirstVisit.tsx        # co vás čeká poprvé (4 položky)
  Contemporary.tsx      # proč dnes (2 sloupce + témata)
  ServiceGuide.tsx      # průvodce bohoslužbou (4 kroky)
  FAQ.tsx               # časté otázky (accordion)
  LifeEvents.tsx        # životní události (4 položky)
  CtaSection.tsx        # závěrečné CTA
  Footer.tsx            # patička
  NapisteMi.tsx         # záložka „Napište mi“ vpravo a panel s e-mailem (všechny stránky)
public/
  eva.webp              # fotka autorky do panelu „Napište mi“
  farsky-portrait.webp  # portrét Karla Farského (stylizovaný CSS filtry)
CLAUDE.md               # tento soubor
```

---

## Pravidla pro texty a terminologii

### Terminologie — ZÁVAZNÁ
| ❌ Nepoužívat | ✅ Správně |
|---|---|
| Eucharistie | Přijímání |
| náboženská obec | sbor |
| kalich (v kontextu přijímání) | víno |
| pastorační rozhovor | osobní rozhovor |
| souputníci | spojenci / společně |
| nekáře | nebude kárat |
| blahoslavenství (bez kontextu) | konkrétní popis čtení |

### Název církve na první obrazovce — ZÁVAZNÉ

Plný název církve stojí na úvodní obrazovce **právě jednou**, a to v dataci
nad nadpisem. Dřív byl třikrát: v liště, v dataci a potřetí v perexu
(„Husitská církev je otevřená všem…"). Každý slot má jinou práci:

| Slot | Text | Co dělá |
|---|---|---|
| Lišta | Poprvé u husitů | říká, na jakém webu jsem |
| Datace | Církev československá husitská | říká, o jaké církvi je řeč |
| Perex | „Jsme otevření všem…" | mluví ke čtenáři, nepředstavuje se znovu |

Web se jmenuje **Poprvé u husitů** (podle domény). Není to církev a v liště se
za ni nevydává — patička říká, že oficiální stránkou CČSH není. `siteName`
v OG metadatech je „Poprvé u husitů", `<title>` úvodní stránky je
„Poprvé u husitů – Církev československá husitská" — obsahuje obě jména,
takže záložka prohlížeče i výsledek ve vyhledávání říkají totéž, co je
vidět v liště. Podstránky si drží vlastní titulky podle tématu.

### Jazyková pravidla
- **Žádné archaismy** — text musí být srozumitelný pro člověka, který nikdy nebyl v kostele
- **Žádné církevní klišé** jako „přijďte k nám domů", „Boží rodina", „služebníci Páně"
- **Žádný evangelizační tlak** — tón je zvoucí, ne přesvědčovací
- **Citáty Farského** — vždy ověřit zdroj, nepafrázovat jako přímou řeč
- **Přijímání** — správná formulace: „může přistoupit každý pokřtěný křesťan, bez ohledu na církev"
- **Farářky** — zmínit, je to důležitý rozlišovací prvek CČSH
- **Název církve** — malé „č" a „h": Církev **č**eskoslovenská **h**usitská

### Faktické kontroly
- **Datum vzniku:** vyhlášena 11. ledna 1920 v chrámu sv. Mikuláše
- **Karel Farský:** první biskup-patriarcha (ne jen „patriarcha")
- Červená `#c41e1e` je přesná barva z loga na ccsh.cz — neměnit

---

## Otevřené úkoly

- [x] **Ověřit zdroj citátu v Quote.tsx** — ✅ dohledáno: Karel Farský, *Postila* (1922), s. 70. Znění na webu bylo parafráze; opraveno na doložené „Člověk není na světě, aby páchal zlo, nýbrž aby žil dobru, a tak naplnil věčný zákon Boží, vládnoucí vesmírem."
- [x] **Nasazení na Vercel** — ✅ poprveuhusitu.vercel.app
- [ ] **Fotografie** — zvážit přidání fotografií sborů / bohoslužeb do sekcí (nyní je stránka čistě textová + ikony)
