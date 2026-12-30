"use client";

import { useState, type ReactNode } from "react";
import { FindCongregationLink } from "./FindCongregation";

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "Musím věřit v Boha, abych mohl/a přijít?",
    a: "Ne. Vůbec. Můžete být zcela nevěřící, můžete mít pochybnosti, můžete si jen chtít poslechnout, jak taková bohoslužba vypadá. Nikdo se vás nebude ptát, co věříte. Jste vítáni tak, jak jste.",
  },
  {
    q: "Nejsem pokřtěný/á. Můžu vůbec přijít?",
    a: "Ano. Křest není podmínkou návštěvy – týká se jen přijímání.",
  },
  {
    q: "Co mám dělat při přijímání?",
    a: "Přijímání je chvíle, kdy lidé jdou dopředu pro kousek chleba namočený ve víně. Přistoupit může každý pokřtěný křesťan, bez ohledu na církev, ale nikdo nemusí. Pokud pokřtění nejste, nebo si vírou nejste jistí, můžete v klidu zůstat sedět, nebo jít dopředu jen pro požehnání. Obojí je v pořádku. Když chcete požehnání, stačí přiložit prst na rty: kněz pozná, že nepřijímáte, a udělá vám křížek na čelo.",
  },
  {
    q: "Co si mám obléct?",
    a: "Cokoliv, v čem se cítíte dobře. Žádný dress code neexistuje. Přijďte tak, jak jste.",
  },
  {
    q: "Bude se po mně chtít, abych přispěl/a?",
    a: "Během bohoslužby se koná sbírka. Přispět ale nemusíte a nikdo nekontroluje, jestli jste přispěli – není to vstupné. Když košíček prostě podáte dál, nikdo se nepozastaví.",
  },
  {
    q: "Bude mě někdo oslovovat, když nikoho neznám?",
    a: "Nejspíš vás někdo pozdraví, ale nikdo vás nebude vyslýchat ani nutit se představit. Když budete chtít po bohoslužbě odejít rovnou, je to úplně v pořádku. A když si naopak budete chtít popovídat, je na to prostor.",
  },
  {
    q: "Mohu přijít s dětmi?",
    a: "Ano, děti jsou vítány. V mnoha sborech probíhá nedělní škola nebo program pro děti a mládež.",
  },
  {
    q: "Kdy se bohoslužba koná?",
    a: (
      <>
        Většinou v neděli dopoledne, ale záleží na konkrétním sboru. Některé
        sbory mají bohoslužby i ve všední den. Trvá přibližně 45–60 minut.
        Konkrétní čas najdete na stránce svého sboru.
        <span className="block mt-3">
          <FindCongregationLink>Najít sbor blízko vás</FindCongregationLink>
        </span>
      </>
    ),
  },
  {
    q: "Děje se něco i mimo bohoslužbu?",
    a: "Ano. Mnoho sborů pořádá setkání, přednášky, koncerty, programy pro děti nebo dobrovolnické aktivity. Lidé ze sboru se tak potkávají i mimo neděli.",
  },
  {
    q: "Musím se nějak zapojovat?",
    a: "Ne. Stačí přijít, sednout si a nechat se oslovit. Nikdo vás nebude nutit vstávat, zpívat ani odpovídat. Bohoslužba je tu pro vás.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="sekce bg-ruzova" id="otazky">
      <div className="obsah grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-x-20 gap-y-8 items-start">
        <h2 className="nadpis lg:sticky lg:top-[108px]">Časté otázky</h2>

        <div>
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.q} className="border-b-2 border-bila">
                <h3>
                  <button
                    id={`faq-tlacitko-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-odpoved-${i}`}
                    className="podnadpis w-full flex items-center justify-between gap-6 py-5 text-left cursor-pointer hover:text-cervena"
                  >
                    {faq.q}
                    {/* Půlkruh, který se otevřením překlopí. */}
                    <svg
                      viewBox="0 0 24 12"
                      aria-hidden="true"
                      className={`w-6 shrink-0 fill-cervena transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      <path d="M0 0a12 12 0 0 0 24 0Z" />
                    </svg>
                  </button>
                </h3>
                {/* grid-rows 0fr→1fr místo pevného max-h: neořízne ani delší odpověď.
                    inert drží odkaz v zavřené odpovědi mimo dosah klávesnice. */}
                <div
                  id={`faq-odpoved-${i}`}
                  role="region"
                  aria-labelledby={`faq-tlacitko-${i}`}
                  inert={!isOpen}
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="max-w-[38em]">{faq.a}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
