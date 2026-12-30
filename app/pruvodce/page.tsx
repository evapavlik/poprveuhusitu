import type { Metadata } from "next";
import { NapisteMiOdkaz } from "@/components/NapisteMi";
import Link from "next/link";
import {
  FindCongregationButton,
  FindCongregationSteps,
} from "@/components/FindCongregation";

export const metadata: Metadata = {
  title: "Průvodce bohoslužbou – Husitská církev",
  description:
    "Krok za krokem celou bohoslužbou CČSH. Otevřete si na mobilu přímo v lavici.",
};

const sections: {
  name: string;
  desc: string;
  steps: { title: string; text: string; note?: string; tip?: string; link?: { href: string; label: string } }[];
}[] = [
  {
    name: "Úvod k bohoslužbě",
    desc: "Příprava a soustředění",
    steps: [
      {
        title: "Příchod kněze",
        text: "Lidé povstanou na znamení pozdravu. Nemusíte – nikdo si toho nevšimne.",
        note: "vstává se",
      },
      {
        title: "Doznání hříchů a vin",
        text: "Kněz vyzve ke chvíli ticha a pohledu do vlastního svědomí. Pak společné doznání vin. Pokud přiznáváme své chyby a litujeme jich, můžeme prožít milost Božího odpuštění.",
      },
    ],
  },
  {
    name: "Modlitby",
    desc: "Prosby za svět i za nás",
    steps: [
      {
        title: "První čtení z Bible",
        text: "Kněz nebo lektor přečte úryvek z Bible – většinou ze Starého zákona.",
      },
      {
        title: "Přímluvné modlitby",
        text: 'Zaznívají díky, chvály a prosby. Lidé odpovídají krátkými zvoláními – česky, řecky nebo staroslověnsky. Slovo AMEN znamená „staň se".',
        tip: 'Kyrie eleison = Pane, smiluj se (řecky). Gospodi pomiluj = totéž staroslověnsky. Smiluj se, Hospodine = česky.',
      },
    ],
  },
  {
    name: "Zvěstování",
    desc: "Čtení z Bible a kázání",
    steps: [
      {
        title: "Druhé čtení z Bible",
        text: "Další úryvek z Bible – většinou z Nového zákona (epištoly).",
        tip: "Epištoly jsou dopisy apoštolů prvním křesťanským obcím. Nejznámější jsou listy apoštola Pavla.",
      },
      {
        title: "Blahoslavenství",
        text: "Připomínka toho, jak bychom měli žít. Zpívá se nebo recituje. Mění se podle období liturgického roku.",
        tip: 'Blahoslavenství pochází z Ježíšova Kázání na hoře. Začíná slovy „Blahoslavení chudí duchem…" – tedy ti, kdo nespoléhají jen na sebe.',
      },
      {
        title: "Evangelium",
        text: "Lidé povstanou. Kněz čte z evangelia podle Matouše, Marka, Lukáše nebo Jana. Po čtení se usedá.",
        note: "vstává se",
        tip: "Slovo evangelium pochází z řeckého euangelion = dobrá zpráva. Povstání je projevem úcty k Ježíšovým slovům.",
      },
      {
        title: "Kázání",
        text: "Výklad právě přečteného textu – co říká do našeho života dnes. Konkrétní, osobní, srozumitelné.",
      },
      {
        title: "Vyznání víry",
        text: "Společná odpověď – vyjadřuje, v koho věříme a ke komu upínáme svou naději.",
        tip: "CČSH má vlastní Velké vyznání víry, které formuloval Karel Farský. Příležitostně se používá i Apoštolské nebo Nicejsko-cařihradské vyznání.",
      },
    ],
  },
  {
    name: "Obětování",
    desc: "Oběť Ježíše Krista",
    steps: [
      {
        title: "Obětování a chvalozpěv",
        text: 'Kněz připraví chléb a víno. Připomínáme si oběť Ježíše Krista za nás. Vděčnost vyjadřujeme chvalozpěvem „Svatý, svatý, svatý".',
        tip: "Kněz smísí víno s vodou – tento zvyk sahá až k nejstarším křesťanům. Už ve 2. století se při bohoslužbě používal chléb a víno smíšené s vodou.",
      },
    ],
  },
  {
    name: "Zpřítomnění",
    desc: "Poslední večeře Ježíše Krista",
    steps: [
      {
        title: "Modlitba díků",
        text: "Lidé povstanou. Velká modlitba díků za zjevení Boží milosti. Následuje zpřítomnění poslední večeře Ježíše s učedníky – kněz pozvedá chléb a víno. Po zpřítomnění se usedá.",
        note: "vstává se",
        tip: 'Uslyšíte možná slovo eucharistie – řecky doslova „díkůvzdání". Je to jen jiný název pro přijímání. Jde o zpřítomnění, ne opakování poslední večeře.',
      },
    ],
  },
  {
    name: "Sjednocení",
    desc: "Vzývání Ducha svatého a modlitba Páně",
    steps: [
      {
        title: "Otčenáš",
        text: "Lidé povstanou. Modlitba, kterou naučil své učedníky Ježíš Kristus. Sjednocuje křesťany po celém světě.",
        note: "vstává se",
        tip: 'Otčenáš = Modlitba Páně. Začíná slovy „Otče náš, který jsi v nebesích…" Text najdete ve zpěvníku.',
        link: { href: "/otcenas", label: "Prozkoumat výklad Otčenáše" },
      },
    ],
  },
  {
    name: "Přijímání",
    desc: "Kdo může přistoupit",
    steps: [
      {
        title: "Přijímání",
        text: "K přijímání může přistoupit každý pokřtěný křesťan, bez ohledu na církev. Kněz podává kousek chleba namočený ve víně. Děti a ti, kdo nepřijímají, mohou jít dopředu pro požehnání – křížek na čelo. Stačí přiložit prst na rty a kněz pozná, že nepřijímáte. Pokud pokřtění nejste, můžete jít pro požehnání, nebo klidně zůstat sedět.",
        note: "otevřené všem pokřtěným",
        tip: 'Přijímání „pod obojí" (chléb i víno) je základní znak husitské tradice – od dob Jana Husa. Chlebu se říká hostie; je nekvašený, tenký jako oplatka.',
      },
    ],
  },
  {
    name: "Požehnání",
    desc: "Přání dobra, pokoje a milosti",
    steps: [
      {
        title: "Požehnání",
        text: "Lidé povstanou. Závěrečné požehnání do každodenního života – s přáním Boží ochrany a pomoci. Po požehnání se usedá.",
        note: "vstává se",
      },
      {
        title: "Oznámení",
        text: "Co se děje ve sboru v nejbližší době. Se závěrečnou písní kněz odchází, lidé povstanou na znamení pozdravu. Součástí je i dobrovolná sbírka na provoz kostela nebo na charitativní účely.",
      },
    ],
  },
];

export default function PruvodcePage() {
  return (
    <main>
      <header className="bg-cervena text-bila">
        <div className="px-6 pt-8 pb-12 max-w-[640px] mx-auto">
          <Link href="/" className="odkaz">
            Zpět na úvod
          </Link>
          <h1 className="text-[clamp(44px,11vw,76px)] font-semibold leading-[0.98] tracking-[-0.02em] mt-10 mb-6">
            Průvodce bohoslužbou
          </h1>
          <p className="text-[18px] mb-5">
            Bohoslužba má svůj vnitřní příběh. Začíná ztišením
            a pohledem do sebe, pokračuje nasloucháním textům z Bible
            a kázání, a vrcholí společným přijímáním.
          </p>
          <p className="text-[18px]">
            Zpěvník máte k dispozici v lavici nebo u vchodu. Text celé bohoslužby
            s odpověďmi najdete od strany 633. Nemusíte se aktivně zapojovat – stačí být.
          </p>
        </div>
      </header>

      {sections.map((section, i) => (
        <section key={section.name} className={i % 2 ? "bg-ruzova" : "bg-bila"}>
          <div className="px-6 py-12 max-w-[640px] mx-auto">
            <h2 className="text-[34px] font-semibold leading-[1.1] text-cervena">
              {section.name}
            </h2>
            <p className="font-nadpis text-[18px] mb-8">{section.desc}</p>

            <ol className="space-y-9">
              {section.steps.map((step) => (
                <li key={step.title}>
                  {/* Kdy vstát je v lavici ta nejhledanější věc, proto plný štítek. */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-2">
                    <h3 className="podnadpis">{step.title}</h3>
                    {step.note && (
                      <span className="font-nadpis text-[15px] font-medium leading-none bg-vinova text-bila px-3 pt-1.5 pb-2 rounded-full">
                        {step.note}
                      </span>
                    )}
                  </div>
                  <p>{step.text}</p>
                  {step.tip && (
                    <p className="mt-3 text-[16px] text-tlumena">{step.tip}</p>
                  )}
                  {step.link && (
                    <p className="mt-3">
                      <Link href={step.link.href} className="odkaz">
                        {step.link.label}
                      </Link>
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>
      ))}

      <footer className="bg-vinova text-bila">
        <div className="px-6 py-14 max-w-[640px] mx-auto space-y-10">
          <FindCongregationButton />
          <FindCongregationSteps />
          <p className="text-[15px] text-ruzova">
            Podle letáku <em>Poprvé na bohoslužbě</em> (pastorační komise ÚR CČSH)
            a <em>Liturgie CČSH podle patriarchy Karla Farského</em>.
          </p>
          <p>
            <NapisteMiOdkaz />
          </p>
          <p>
            <Link href="/" className="odkaz">
              Zpět na úvod
            </Link>
          </p>
        </div>
      </footer>
    </main>
  );
}
