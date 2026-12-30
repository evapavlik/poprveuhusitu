'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FindCongregationLink } from './FindCongregation';
import { NapisteMiOdkaz } from './NapisteMi';

/** Jedna část díla: prosba Otčenáše nebo kapitola. */
export type Cast = {
  id: number;
  label: string;
  title: string;
  deck: string;
  calmContent: string[];
  magCol1: string[];
  magCol2: string[];
  quote?: { text: string; author: string };
  aside?: { label: string; text: string };
  box?: { title: string; text: string; note?: string };
  reflection: string;
};

type Rezim = 'vyber' | 'souvisly';

const rezimy: { id: Rezim; label: string }[] = [
  { id: 'vyber', label: 'Zkrácené' },
  { id: 'souvisly', label: 'Souvislý text' },
];

/**
 * Jost sráží mezeru za ď a ť („Buď vůle“ vypadá jako jedno slovo), proto před ni
 * přidáváme úzkou. Znak místo <span>, aby to fungovalo i v <option>.
 */
const nazev = (cast: Cast) => cast.title.replace(/([ďť]) /g, '$1\u202f ');

/** **tučně** a *kurzíva* z datových souborů. */
function renderText(text: string) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

/** Společná čtečka pro Kovářovy texty (/otcenas a /kralovstvi-bozi). */
export default function Ctenar({
  casti,
  dilo,
  autorRole,
  uvod,
  dalsiCteni,
  vyzva,
  zdroj,
}: {
  casti: Cast[];
  dilo: string;
  autorRole: string;
  uvod: string;
  dalsiCteni: { href: string; label: string };
  vyzva: string;
  zdroj: string;
}) {
  const [rezim, setRezim] = useState<Rezim>('vyber');
  const [aktualni, setAktualni] = useState(0);

  const jdiNa = (index: number) => {
    setAktualni(index);
    requestAnimationFrame(() => window.scrollTo(0, 0));
  };

  const cast = casti[aktualni];
  const predchozi = casti[aktualni - 1];
  const dalsi = casti[aktualni + 1];
  const odstavce =
    rezim === 'souvisly' ? cast.calmContent : [...cast.magCol1, ...cast.magCol2];

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 bg-bila">
        <div className="obsah min-h-[68px] py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <Link href="/" className="odkaz">
            Zpět na úvod
          </Link>
          <div className="flex gap-5" role="group" aria-label="Délka textu">
            {rezimy.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRezim(r.id)}
                aria-pressed={rezim === r.id}
                className="font-nadpis font-medium cursor-pointer py-1 border-b-[3px] border-transparent aria-pressed:border-cervena aria-pressed:text-cervena"
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="bg-cervena text-bila">
        <div className="obsah py-10 lg:py-14">
          <p className="font-nadpis text-[20px] font-medium mb-3">
            {dilo}, {cast.label.toLowerCase().replace(/ i+$/, (m) => m.toUpperCase())}
          </p>
          <h1 className="text-[clamp(38px,6.4vw,84px)] font-semibold leading-[1] tracking-[-0.02em] max-w-[13em]">
            {nazev(cast)}
          </h1>
        </div>
      </div>

      <div className="obsah grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-x-20 gap-y-10 py-10 lg:py-16 items-start">
        {/* Názvy částí jsou samy obsahem: u Otčenáše tvoří celou modlitbu. */}
        <nav aria-label="Části textu" className="lg:sticky lg:top-[100px]">
          <label className="lg:hidden block font-nadpis font-medium">
            Přejít na část
            <select
              value={aktualni}
              onChange={(e) => jdiNa(Number(e.target.value))}
              className="mt-2 block w-full rounded-full border-2 border-vinova bg-bila px-5 py-3"
            >
              {casti.map((c, i) => (
                <option key={c.id} value={i}>
                  {nazev(c)}
                </option>
              ))}
            </select>
          </label>
          <ol className="hidden lg:block space-y-3">
            {casti.map((c, i) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => jdiNa(i)}
                  aria-current={i === aktualni ? 'true' : undefined}
                  className="font-nadpis text-[19px] leading-[1.3] text-left cursor-pointer text-tlumena hover:text-cervena aria-[current=true]:text-cervena aria-[current=true]:font-semibold"
                >
                  {nazev(c)}
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <article className="max-w-[640px]">
          <p className="text-[22px] leading-[1.5] mb-9">{cast.deck}</p>

          <div className="space-y-5 text-[18px] leading-[1.7]">
            {odstavce.map((odstavec, i) => (
              <p key={i}>{renderText(odstavec)}</p>
            ))}
          </div>

          {cast.quote && (
            <figure className="my-12">
              <blockquote className="text-[clamp(24px,2.8vw,32px)] leading-[1.35] text-cervena">
                {cast.quote.text}
              </blockquote>
              <figcaption className="font-nadpis mt-3">{cast.quote.author}</figcaption>
            </figure>
          )}

          {rezim === 'vyber' && (cast.aside || cast.box) && (
            <div className="my-12 space-y-8 bg-ruzova p-7 sm:p-9">
              {cast.aside && (
                <div>
                  <h2 className="podnadpis mb-2">{cast.aside.label}</h2>
                  <p>{renderText(cast.aside.text)}</p>
                </div>
              )}
              {cast.box && (
                <div>
                  <h2 className="podnadpis mb-2">{cast.box.title}</h2>
                  <p>{renderText(cast.box.text)}</p>
                  {cast.box.note && (
                    <p className="mt-3 text-[16px] text-tlumena">{cast.box.note}</p>
                  )}
                </div>
              )}
            </div>
          )}

          <h2 className="podnadpis mt-12 mb-2">Kovářova myšlenka</h2>
          <p className="text-[20px] leading-[1.6]">{cast.reflection}</p>

          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-5">
            {dalsi && (
              <button type="button" className="tlacitko" onClick={() => jdiNa(aktualni + 1)}>
                Další: {nazev(dalsi)}
              </button>
            )}
            {predchozi && (
              <button
                type="button"
                className="odkaz cursor-pointer text-left"
                onClick={() => jdiNa(aktualni - 1)}
              >
                Předchozí: {nazev(predchozi)}
              </button>
            )}
          </div>
        </article>
      </div>

      <footer className="bg-vinova text-bila">
        <div className="obsah py-14 grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-12">
          <div className="flex items-start gap-6">
            <div className="w-[104px] h-[136px] shrink-0 overflow-hidden rounded-t-full bg-ruzova">
              <Image
                src="/frantisek-kovar.jpg"
                alt="Portrét Františka Kováře"
                width={400}
                height={587}
                className="w-full h-full object-cover object-top grayscale mix-blend-multiply"
              />
            </div>
            <div>
              <p className="podnadpis">Dr. František Kovář</p>
              <p className="font-nadpis mb-3">1888–1969, {autorRole}</p>
              <p className="text-[16px]">{uvod}</p>
            </div>
          </div>
          <div className="space-y-4">
            <p>{vyzva}</p>
            <p>
              <FindCongregationLink />
            </p>
            <p>
              <Link href={dalsiCteni.href} className="odkaz">
                {dalsiCteni.label}
              </Link>
            </p>
            <p>
              <NapisteMiOdkaz />
            </p>
            <p className="text-[15px] text-ruzova pt-3">{zdroj}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
