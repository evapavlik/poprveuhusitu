"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AUTORKA, EMAIL, MAILTO } from "@/lib/autorka";

const OTEVRIT = "husiti:napiste-mi";
const otevritPanel = () => window.dispatchEvent(new Event(OTEVRIT));

/** Odkaz do patičky – na mobilu jediná cesta, boční záložka by tam kryla text. */
export function NapisteMiOdkaz() {
  return (
    <button type="button" className="odkaz cursor-pointer" onClick={otevritPanel}>
      Napište mi
    </button>
  );
}

/**
 * Záložka u pravého okraje a panel s e-mailem. Adresa je v panelu i vypsaná:
 * bez poštovního programu tlačítko „Napsat e-mail“ nic neudělá.
 */
export default function NapisteMi() {
  const [otevreno, setOtevreno] = useState(false);
  const [zkopirovano, setZkopirovano] = useState(false);
  const odkud = useRef<HTMLElement | null>(null);
  const napsat = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const otevri = () => {
      odkud.current = document.activeElement as HTMLElement | null;
      setZkopirovano(false);
      setOtevreno(true);
    };
    window.addEventListener(OTEVRIT, otevri);
    return () => window.removeEventListener(OTEVRIT, otevri);
  }, []);

  function zavrit() {
    setOtevreno(false);
    // Záložka je při otevřeném panelu skrytá; fokus vrátit, až se objeví.
    requestAnimationFrame(() => odkud.current?.focus());
  }

  useEffect(() => {
    if (!otevreno) return;
    napsat.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") zavrit();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [otevreno]);

  function kopirovat() {
    navigator.clipboard?.writeText(EMAIL).then(
      () => setZkopirovano(true),
      () => {} // Adresa zůstává na obrazovce, dá se označit ručně.
    );
  }

  const odkazTrida =
    "font-nadpis text-[16px] font-medium underline underline-offset-4 cursor-pointer";

  return (
    <>
      {/* Do šířky 1280 px je záložka široká jako okraj stránky (24 px),
          aby nikdy neležela přes text. */}
      <button
        type="button"
        onClick={otevritPanel}
        className={`${otevreno ? "hidden" : "hidden md:flex"} fixed right-0 top-1/2 -translate-y-1/2 z-40 w-6 xl:w-9 pt-5 pb-5 items-center justify-center [writing-mode:vertical-rl] rounded-l-[12px] border-2 border-r-0 border-vinova bg-bila text-vinova hover:bg-ruzova font-nadpis text-[16px] leading-none font-semibold cursor-pointer`}
      >
        Napište mi
      </button>

      {otevreno && (
        <section
          role="dialog"
          aria-label="Napište mi"
          className="fixed z-110 inset-x-0 bottom-0 max-h-[92dvh] rounded-t-[28px] md:inset-x-auto md:bottom-auto md:right-5 md:top-1/2 md:-translate-y-1/2 md:w-[400px] md:max-h-[calc(100dvh-160px)] md:rounded-[28px] overflow-auto overscroll-contain border-2 border-vinova bg-bila text-vinova p-6 sm:p-7"
        >
          <div className="flex items-center gap-4">
            <Image src="/eva-debora.webp" alt="" width={64} height={64} className="rounded-full border-2 border-vinova" />
            <p className="flex-1 font-nadpis text-[17px] font-semibold leading-tight">
              {AUTORKA}
            </p>
            <button type="button" onClick={zavrit} className={`${odkazTrida} py-2`}>
              Zavřít
            </button>
          </div>
          <h2 className="mt-5 text-[28px] font-semibold leading-[1.15]">
            Na co byste se chtěli zeptat?
          </h2>
          <p className="mt-3 mb-5">
            Napište mi e-mail, i když vám na webu něco chybí. Čtu všechno, co přijde.
          </p>
          <a ref={napsat} href={MAILTO} className="tlacitko">
            Napsat e-mail
          </a>
          <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-[16px]">
            <span className="select-all">{EMAIL}</span>
            <button type="button" onClick={kopirovat} className={odkazTrida} aria-live="polite">
              {zkopirovano ? "Zkopírováno" : "Kopírovat adresu"}
            </button>
          </p>
        </section>
      )}
    </>
  );
}
