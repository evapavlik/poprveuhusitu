import Image from "next/image";

const timeline = [
  {
    year: "Velikonoce 1919",
    title: "První mše v mateřském jazyce",
    text: "Farský překládá texty mše do češtiny – po večerech, při petrolejové lampě. O Velikonocích slouží jako jeden z prvních mši v jazyce, kterému lidé v lavicích rozumějí.",
  },
  {
    year: "Vánoce 1919",
    title: "Půlnoční česky po celé zemi",
    text: "O Vánocích už slouží česky kněží v celé zemi. Poprvé od husitských dob zní o půlnoční mše jazykem, kterým se mluví doma.",
  },
  {
    year: "1920",
    title: "Vyhlášení nové církve – chrám sv. Mikuláše",
    text: "11. ledna 1920 zazní v chrámu sv. Mikuláše na Staroměstském náměstí prohlášení nové, nezávislé Církve československé.",
  },
  {
    year: "1922",
    title: "Farský jako teolog a myslitel",
    text: "Společně s Františkem Kalousem vydává Československý katechismus – knihu o tom, čemu církev věří: věda a víra jsou spojenci, ne protivníci.",
  },
  {
    year: "1924",
    title: "První biskup-patriarcha",
    text: "Farský se stává hlavou církve – prvním biskupem-patriarchou. Zasvětil jí celý život. Za necelé tři roky umírá ve 46 letech – vyčerpán prací, které se nevzdal.",
  },
];

export default function KarelFarsky() {
  return (
    <section className="sekce bg-ruzova" id="farsky">
      <div className="obsah grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-14 lg:gap-20 items-start">
        <div className="lg:sticky lg:top-[108px]">
          <h2 className="nadpis mb-8">Muž, který řekl ne – ale jinak.</h2>
          <div className="flex items-end gap-6 mb-8">
            {/* Předloha má jen 125×176 px, proto portrét zůstává malý. */}
            <div className="w-[132px] h-[172px] shrink-0 overflow-hidden rounded-t-full bg-cervena">
              <Image
                src="/karel-farsky.png"
                alt="Portrét Karla Farského"
                width={125}
                height={176}
                className="w-full h-full object-cover object-top grayscale contrast-125 brightness-125 mix-blend-multiply"
              />
            </div>
            <p className="font-nadpis text-[18px] leading-[1.4]">
              <span className="block font-semibold">Dr. Karel Farský</span>
              1880–1927
              <br />
              první biskup-patriarcha
            </p>
          </div>
          <p className="max-w-[34em]">
            Karel Farský nebyl rebelant bez vize. Byl to kněz, učitel a člověk,
            který viděl, že církev ztratila kontakt s lidmi. Nechtěl ji zrušit –
            chtěl ji vrátit lidem.
          </p>
        </div>

        <ol className="space-y-11">
          {timeline.map((item) => (
            <li key={item.year} className="grid grid-cols-1 sm:grid-cols-[176px_1fr] gap-x-8 gap-y-1">
              <p className="font-nadpis text-[23px] font-semibold leading-[1.25] text-cervena">
                {item.year}
              </p>
              <div>
                <h3 className="podnadpis mb-2">{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
