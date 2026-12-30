import Link from "next/link";
import Arkada from "./Arkada";

const steps = [
  {
    title: "Než to začne",
    text: "Přijďte klidně o pár minut dřív. Sednout si můžete kamkoli – žádná místa nejsou rezervovaná a zadní lavice jsou úplně v pořádku. Zpěvník bývá v lavici nebo u vchodu.",
  },
  {
    title: "Příchod kněze",
    text: "Lidé povstanou na pozdrav. Nemusíte – nikdo vás nebude kárat. Kostel je místo úcty, ne disciplíny.",
  },
  {
    title: "Čtení a kázání",
    text: "Čtení z Bible, poslední z evangelia. Pak kázání – výklad toho, co se právě četlo.",
  },
  {
    title: "Přijímání",
    text: "Lidé postupně jdou dopředu. Kněz podává kousek chleba namočený ve víně. Zůstat sedět je úplně v pořádku.",
  },
  {
    title: "Závěr a oznámení",
    text: "Závěrečné požehnání a oznámení, co se ve sboru chystá. Potom si lidé často ještě povídají. Můžete se přidat, nebo v klidu odejít.",
  },
];

export default function ServiceGuide() {
  return (
    <section className="sekce" id="pruvodce">
      <div className="obsah">
        <h2 className="nadpis mb-5">Jak to chodí na bohoslužbě.</h2>
        <p className="max-w-[34em] mb-12">
          Nemusíte nic vědět předem. Ale pokud chcete vědět, co vás čeká – tady je to
          jednoduše.
        </p>

        {/* Oblouky na sebe navazují jako arkáda v chrámové lodi: jde se zleva doprava. */}
        <ol className="grid grid-cols-1 gap-y-8 lg:grid-cols-5">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-[92px_1fr] gap-x-5 lg:block items-start"
            >
              <Arkada krok={i} className="block w-full h-auto" />
              <div className="lg:pt-6 lg:pr-6">
                <h3 className="podnadpis mb-2">{step.title}</h3>
                <p className="text-[16px] leading-[1.6] text-tlumena">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 lg:mt-20 grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-6 items-start">
          <h3 className="text-[clamp(26px,3vw,38px)] font-semibold leading-[1.12]">
            Vezměte si průvodce s sebou
          </h3>
          <div>
            <p className="max-w-[36em] mb-7">
              Celá bohoslužba krok za krokem – u každého kroku je napsané, co se
              právě děje a kdy se vstává. Otevřete si ji v mobilu přímo v lavici.
              Nikdo si toho nevšimne.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link href="/pruvodce" className="tlacitko">
                Otevřít průvodce bohoslužbou
              </Link>
              <Link href="/otcenas" className="odkaz">
                Přečíst výklad Otčenáše
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
