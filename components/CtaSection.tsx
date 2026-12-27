import NearestCongregations from "./NearestCongregations";

export default function CtaSection() {
  return (
    <section className="sekce bg-cervena text-bila" id="kontakt">
      <div className="obsah grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-12 items-start">
        <div>
          <h2 className="text-[clamp(46px,6.6vw,88px)] font-semibold leading-[0.98] tracking-[-0.02em] mb-8">
            {/* Jost sráží háček u ď s následujícím t, proto ruční prostrkání. */}
            Přij<span className="tracking-[0.07em]">ď</span>te.
            <br />
            Otázky jsou vítány.
          </h2>
          <p className="text-[19px] max-w-[30em] mb-8">
            Nenabízíme odpovědi na vše. Nabízíme společenství lidí, kteří hledají poctivě – a
            víru, která to unese.
          </p>
          {/* Tišší cesta pro toho, kdo se zatím nechce ukázat mezi lidmi. */}
          <p className="max-w-[34em]">
            Nechcete přijít rovnou?{" "}
            <a
              href="mailto:eva.pavlik+husiti@gmail.com?subject=Dotaz%20z%20webu%20Poprv%C3%A9%20u%20husit%C5%AF"
              className="underline underline-offset-4 decoration-2 hover:decoration-4"
            >
              Napište mi
            </a>{" "}
            a zeptejte se na cokoli. Nejsem farářka – jsem člověk, který tenhle web
            udělal, protože sám hledal.
          </p>
        </div>

        <NearestCongregations />
      </div>
    </section>
  );
}
