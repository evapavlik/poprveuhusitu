export default function AboutProject() {
  return (
    <section className="sekce">
      <div className="obsah grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-x-20 gap-y-8 items-start">
        <h2 className="nadpis">Proč tato stránka vznikla.</h2>
        <div className="space-y-5 max-w-[38em]">
          <p>
            Slovo <em>církev</em> nese nánosy, které mnoha
            lidem brání se vůbec podívat blíž. Často si pod ním představí
            jen katolickou církev – a tím to pro ně končí.
          </p>
          <p>
            Přitom naše husitská církev je svobodné místo k víře. Místo,
            kde je vítán opravdu každý – věřící, hledající i ten, kdo si
            zatím není jistý vůbec ničím. Místo, kde mohou sloužit ženy.
            Místo, kde se mluví česky, srozumitelně a bez okázalosti.
          </p>
          <p>
            Jenže kdo u nás nikdy nebyl, to nemá jak zjistit. Církevní weby
            mluví k těm, kdo už věří. Tato stránka se snaží mluvit k těm,
            kdo teprve zvažují, jestli se přijít podívat.
          </p>
          <p className="font-nadpis font-semibold text-[19px]">Eva Debora Pavlíková</p>
        </div>
      </div>
    </section>
  );
}
