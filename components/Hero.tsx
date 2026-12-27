import Kalich from "./Kalich";

/**
 * Web se typicky posílá lidem, kteří o CČSH nikdy neslyšeli a nevědí, co vyznává.
 * Hero proto musí hned odpovědět „co je to za církev a čím se liší“ – ne lákat
 * na návštěvu. Ta je až na konci stránky, jako možnost.
 */
const odlisnosti = [
  {
    co: "Svoboda svědomí",
    detail:
      "Víra je osobní cesta, ne soubor pravidel, která musíte přijmout celá. Pochybnosti nepotlačujeme.",
  },
  {
    co: "Víra a věda si neodporují",
    detail: "Farský to napsal ve dvacátých letech. Platí to dodnes.",
  },
  {
    co: "Farářky i faráři",
    detail:
      "Ženy u nás slouží od roku 1947. Naši duchovní mají rodiny, celibát není podmínkou.",
  },
  {
    co: "Přijímání napříč církvemi",
    // Pro člověka zvenčí je „přijímání“ prázdné slovo, proto hned chléb a víno.
    detail: "Chléb a víno může přijmout každý pokřtěný křesťan, bez ohledu na církev.",
  },
];

export default function Hero() {
  return (
    <section className="pt-[68px]">
      <div className="bg-cervena text-bila overflow-hidden">
        <div className="obsah grid grid-cols-1 md:grid-cols-[1fr_auto] gap-x-10 lg:gap-x-20">
          <div className="pt-12 pb-12 lg:pt-16 lg:pb-16">
            {/* Název církve stojí na první obrazovce jen tady: lišta pojmenovává
                web a perex už mluví ke čtenáři. */}
            <div className="mb-7">
              <p className="podnadpis">Církev československá husitská</p>
              <p className="text-[16px]">
                založena 11. ledna 1920 v chrámu sv.&nbsp;Mikuláše v Praze
              </p>
            </div>
            <h1 className="text-[clamp(50px,8.4vw,112px)] font-semibold leading-[0.96] tracking-[-0.025em] mb-8">
              Víra, která
              <br />
              se nebojí
              <br />
              otázek.
            </h1>
            <p className="text-[19px] leading-[1.6] max-w-[34em] mb-9">
              Jsme otevření všem – těm, kdo hledají společenství, kdo si kladou
              otázky, i těm, kdo si zatím nejsou jistí vůbec ničím.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
              <a href="#bohosluzba" className="tlacitko tlacitko-bile">
                Jak vypadá bohoslužba
              </a>
              <a href="#otazky" className="odkaz">
                Časté otázky
              </a>
            </div>
          </div>
          {/* Kalich stojí na spodní hraně červené plochy jako na stole. */}
          <Kalich className="self-end justify-self-center w-[210px] md:w-[270px] lg:w-[372px] h-auto" />
        </div>
      </div>

      <div className="obsah py-12 lg:py-16">
        <h2 className="sr-only">Čím se lišíme</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-9">
          {odlisnosti.map((o) => (
            <li key={o.co}>
              <h3 className="podnadpis text-cervena mb-2">{o.co}</h3>
              <p className="text-[16px] text-tlumena">{o.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
