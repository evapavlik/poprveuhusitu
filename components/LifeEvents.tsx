import { FindCongregationLink } from "./FindCongregation";

const events = [
  {
    title: "Křest",
    text: "Vstup do křesťanského společenství. Křtíme děti i dospělé – po přípravě a rozhovoru s duchovním.",
  },
  {
    title: "Svatba",
    text: "Církevní sňatek v CČSH je platný i občansky – nemusíte pak na radnici podruhé. Jen si předem vyzvednete na matrice osvědčení. Oddávat mohou i farářky.",
  },
  {
    title: "Pohřeb",
    text: "Rozloučení s důstojností a nadějí. Provázíme pozůstalé v nejtěžších chvílích.",
  },
  {
    title: "Rozhovor s duchovním",
    text: "Potřebujete si promluvit? Faráři a farářky CČSH jsou tu pro osobní rozhovor – bez závazků.",
  },
];

export default function LifeEvents() {
  return (
    <section className="sekce bg-vinova text-bila">
      <div className="obsah">
        <h2 className="nadpis mb-12 lg:mb-16">Provázíme vás důležitými chvílemi.</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-20 gap-y-11">
          {events.map((event) => (
            <li key={event.title}>
              <h3 className="text-[clamp(30px,3.4vw,44px)] font-semibold leading-[1.1] text-ruzova mb-3">
                {event.title}
              </h3>
              <p className="max-w-[36em]">{event.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-14 max-w-[40em]">
          Cokoliv z toho se dá domluvit napřímo. V seznamu sborů najdete svoje
          město – na stránce sboru je telefon na faráře nebo farářku.
        </p>
        <p className="mt-5">
          <FindCongregationLink />
        </p>
      </div>
    </section>
  );
}
