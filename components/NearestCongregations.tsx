"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { vzdalenostKm, type Sbor } from "@/lib/sbory";
import type { SborDetail } from "@/lib/sborDetail";
import { FindCongregationLink, FindCongregationSteps } from "./FindCongregation";

type Nalezeny = Sbor & { km: number; detail?: SborDetail };
type Stav =
  | { typ: "vychozi" }
  | { typ: "hledam" }
  | { typ: "hotovo"; odkud: string; sbory: Nalezeny[] }
  | { typ: "chyba"; zprava: string };

const POCET = 3;

/**
 * Některé sbory mají v adresáři celý odstavec — nedělní bohoslužba, biblické
 * hodiny, návštěvní hodiny. Do karty patří jen ta první věta, kde je nedělní
 * čas; zbytek si člověk přečte po rozkliknutí.
 */
const ZKRATKY = new Set([
  "sv", "hod", "nám", "ul", "tj", "tzv", "č", "st", "mj", "apod", "atd",
  "cca", "resp", "popř", "mgr", "dr", "ing", "bc", "th", "phdr", "rndr",
]);

function zkratBohosluzby(text: string): string {
  // Naivní dělení na tečce useklo „v kapli sv. Anny“ i „večerní spol. modlitba“.
  // Věta končí, jen když slovo před tečkou není zkratka a za ní začíná velké
  // písmeno — obojí musí platit zároveň.
  for (let i = text.indexOf(". "); i > 0; i = text.indexOf(". ", i + 1)) {
    const slovo = (text.slice(0, i).match(/([\p{L}]+)$/u)?.[1] ?? "").toLowerCase();
    const dalsi = text[i + 2] ?? "";
    if (!ZKRATKY.has(slovo) && dalsi && dalsi === dalsi.toUpperCase() && /\p{L}/u.test(dalsi)) {
      return text.slice(0, i + 1);
    }
  }
  return text.length > 150 ? text.slice(0, 150).trimEnd() + "…" : text;
}

function formatVzdalenost(km: number): string {
  // Pod 100 m by zaokrouhlování na desítky metrů dávalo „0 m“.
  if (km < 0.1) return "méně než 100 m";
  if (km < 1) return `${Math.round(km * 100) * 10} m`;
  if (km < 10) return `${km.toFixed(1).replace(".", ",")} km`;
  return `${Math.round(km)} km`;
}

export default function NearestCongregations() {
  const [stav, setStav] = useState<Stav>({ typ: "vychozi" });
  const [mesto, setMesto] = useState("");
  const sboryCache = useRef<Sbor[] | null>(null);
  const detailyCache = useRef<Promise<Record<string, SborDetail>> | null>(null);
  const vysledkyRef = useRef<HTMLDivElement>(null);

  // Výsledky leží až pod formulářem, často mimo obrazovku — po hledání k nim
  // stránku posunout. Závislost na typu stavu: dotečení detailů už neposouvá.
  useEffect(() => {
    if (stav.typ !== "hotovo") return;
    const klid = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    vysledkyRef.current?.scrollIntoView({ behavior: klid ? "auto" : "smooth", block: "start" });
  }, [stav.typ]);

  // Seznam se stahuje až při první interakci — stránka je jinak čistě textová
  // a nemá důvod tahat 280 záznamů někomu, kdo si jen čte.
  async function ziskejSbory(): Promise<Sbor[]> {
    if (sboryCache.current) return sboryCache.current;
    const res = await fetch("/api/sbory");
    if (!res.ok) throw new Error("seznam");
    const { sbory } = (await res.json()) as { sbory: Sbor[] };
    if (!sbory?.length) throw new Error("seznam");
    sboryCache.current = sbory;
    return sbory;
  }

  // Duchovní a časy bohoslužeb všech sborů. Když se nenačtou, vrátí se prázdno
  // a jednotlivé sbory se dotáhnou zvlášť.
  function ziskejDetaily(): Promise<Record<string, SborDetail>> {
    detailyCache.current ??= fetch("/api/detaily")
      .then((res) => {
        if (!res.ok) throw new Error("detaily");
        return res.json();
      })
      .then((data: { detaily: Record<string, SborDetail> }) => data.detaily)
      .catch(() => {
        detailyCache.current = null;
        return {};
      });
    return detailyCache.current;
  }

  /** Jakmile člověk s formulářem začne, stáhnout data dřív, než hledání odešle. */
  function pripravData() {
    ziskejSbory().catch(() => {});
    ziskejDetaily();
  }

  async function najdi(pozice: { lat: number; lng: number }, odkud: string) {
    try {
      const [sbory, detaily] = await Promise.all([
        ziskejSbory(),
        // Na pomalé spojení nečekat, detaily se pak dotáhnou zálohou níže.
        Promise.race([
          ziskejDetaily(),
          new Promise<Record<string, SborDetail>>((r) => setTimeout(() => r({}), 1500)),
        ]),
      ]);
      const nejblizsi: Nalezeny[] = sbory
        .map((s) => ({ ...s, km: vzdalenostKm(pozice, s), detail: detaily[s.oid] }))
        .sort((a, b) => a.km - b.km)
        .slice(0, POCET);

      setStav({ typ: "hotovo", odkud, sbory: nejblizsi });
      if (nejblizsi.every((s) => s.detail)) return;

      // Záloha: komu detail v připravených datech chybí, tomu se dotáhne zvlášť.

      const sDetaily = await Promise.all(
        nejblizsi.map(async (s) => {
          if (s.detail) return s;
          try {
            const res = await fetch(`/api/sbor?oid=${encodeURIComponent(s.oid)}`);
            return res.ok ? { ...s, detail: (await res.json()) as SborDetail } : s;
          } catch {
            return s;
          }
        })
      );
      setStav({ typ: "hotovo", odkud, sbory: sDetaily });
    } catch {
      setStav({
        typ: "chyba",
        zprava: "Seznam sborů se teď nepodařilo načíst. Zkuste to za chvíli, nebo použijte adresář níže.",
      });
    }
  }

  function pouzijPolohu() {
    if (!navigator.geolocation) {
      setStav({ typ: "chyba", zprava: "Váš prohlížeč neumí zjistit polohu. Napište prosím město." });
      return;
    }
    setStav({ typ: "hledam" });
    navigator.geolocation.getCurrentPosition(
      (p) => najdi({ lat: p.coords.latitude, lng: p.coords.longitude }, "podle vaší polohy"),
      () =>
        setStav({
          typ: "chyba",
          zprava: "Polohu se nepodařilo zjistit – možná ji máte zakázanou. Napište prosím město.",
        }),
      { timeout: 10000, maximumAge: 300000 }
    );
  }

  async function hledejMesto(e: React.FormEvent) {
    e.preventDefault();
    const dotaz = mesto.trim();
    if (dotaz.length < 2) return;

    setStav({ typ: "hledam" });
    try {
      const res = await fetch(`/api/geokod?mesto=${encodeURIComponent(dotaz)}`);
      if (res.status === 404) {
        setStav({ typ: "chyba", zprava: `Město „${dotaz}“ jsme nenašli. Zkuste ho napsat jinak.` });
        return;
      }
      if (!res.ok) throw new Error("geokod");
      const { lat, lng, nazev } = (await res.json()) as { lat: number; lng: number; nazev: string };
      // „podle města X“ drží nominativ, takže odpadá skloňování názvu.
      await najdi({ lat, lng }, `podle města ${nazev}`);
    } catch {
      setStav({
        typ: "chyba",
        zprava: "Vyhledávání se teď nepodařilo. Zkuste to za chvíli, nebo použijte adresář níže.",
      });
    }
  }

  return (
    <>
      <div
        className="bg-bila text-vinova rounded-[28px] p-6 sm:p-9"
        onFocus={pripravData}
        onPointerEnter={pripravData}
      >
        <div>
          <h3 className="text-[28px] font-semibold leading-[1.15] mb-3">
            Kde je to k vám nejblíž?
          </h3>
          <p className="text-[16px] text-tlumena mb-6">
            Najdeme tři nejbližší sbory. U každého pak uvidíte adresu, čas nedělní
            bohoslužby a telefon na faráře nebo farářku.
          </p>

          <button
            type="button"
            onClick={pouzijPolohu}
            disabled={stav.typ === "hledam"}
            className="tlacitko w-full"
          >
            {stav.typ === "hledam" ? "Hledám…" : "Použít moji polohu"}
          </button>

          <form onSubmit={hledejMesto} className="mt-6">
            <label
              htmlFor="mesto"
              className="block font-nadpis text-[17px] font-medium mb-2"
            >
              Nebo napište město
            </label>
            <div className="flex gap-2">
              <input
                id="mesto"
                type="text"
                value={mesto}
                onChange={(e) => setMesto(e.target.value)}
                placeholder="např. Kolín"
                autoComplete="address-level2"
                className="flex-1 min-w-0 rounded-full border-2 border-vinova px-5 py-2.5 text-[17px] placeholder:text-tlumena"
              />
              <button
                type="submit"
                disabled={stav.typ === "hledam" || mesto.trim().length < 2}
                className="tlacitko shrink-0 bg-vinova!"
              >
                Najít
              </button>
            </div>
          </form>

          {/* Chyby ohlašuje čtečka, aniž by se na ně muselo přejít. */}
          <div aria-live="polite">
            {stav.typ === "chyba" && (
              <p className="mt-5 text-[16px] text-cervena">{stav.zprava}</p>
            )}
          </div>
        </div>

        {/* Ruční cesta zůstává — pro toho, komu hledání nevyjde nebo mu nevěří. */}
        <details className="mt-7">
          <summary className="cursor-pointer font-nadpis text-[17px] font-medium">
            Raději si projdu celý seznam sám
          </summary>
          <FindCongregationSteps className="mt-4" />
          <div className="mt-4">
            <FindCongregationLink>Otevřít adresář sborů</FindCongregationLink>
          </div>
        </details>
      </div>

      {/* Výsledky jdou přes oba sloupce mřížky v CtaSection. Obal zůstává
          v DOM i prázdný, aby čtečka změnu ohlásila; sr-only ho vyjme z mřížky. */}
      <div
        ref={vysledkyRef}
        aria-live="polite"
        className={stav.typ === "hotovo" ? "lg:col-span-2 scroll-mt-24" : "sr-only"}
      >
        {stav.typ === "hotovo" && stav.sbory.length > 0 && (
          <div className="bg-bila text-vinova rounded-[28px] p-6 sm:p-9">
            <p className="podnadpis mb-5">
              Nejbližší sbory {stav.odkud}
            </p>
            <ol className="grid grid-cols-1 lg:grid-cols-3 gap-x-10 gap-y-7">
              {stav.sbory.map((s) => (
                <li
                  key={s.detailUrl}
                  className="border-t-2 border-ruzova pt-5"
                >
                  <div className="flex items-baseline justify-between gap-3 mb-1">
                    <span className="font-nadpis text-[20px] font-semibold leading-tight">
                      {s.nazev}
                    </span>
                    <span className="shrink-0 font-nadpis text-[17px] font-medium text-cervena">
                      {formatVzdalenost(s.km)}
                    </span>
                  </div>
                  <p className="text-[16px] text-tlumena">
                    {s.ulice}
                    {s.ulice && s.mesto ? ", " : ""}
                    {s.mesto}
                  </p>

                  {s.detail?.bohosluzby && (
                    <p className="mt-2 text-[16px]">
                      <span className="font-semibold">Bohoslužby: </span>
                      {zkratBohosluzby(s.detail.bohosluzby)}
                    </p>
                  )}

                  {s.detail?.duchovni && (
                    <div className="mt-3 flex items-center gap-2.5">
                      {s.detail.duchovni.fotoUrl && (
                        /* Bez ořezu. Předlohy mají různý poměr stran (0,62 až
                           0,78) a každý výřez některé z nich usekl bradu nebo
                           temeno — pevná výška a volná šířka je nechá být. */
                        <Image
                          src={s.detail.duchovni.fotoUrl}
                          alt=""
                          width={600}
                          height={867}
                          /* Zobrazuje se jen asi 45 px široká. */
                          sizes="64px"
                          /* aspectRatio: auto — jinak by prohlížeč držel poměr
                             z atributů výše a všechny fotky by srovnal na jeden. */
                          style={{ aspectRatio: "auto" }}
                          className="h-16 w-auto shrink-0"
                        />
                      )}
                      <span className="text-[16px] leading-[1.4] text-tlumena">
                        <span className="font-semibold text-vinova">
                          {s.detail.duchovni.jmeno}
                        </span>
                        <span className="block text-[15px]">
                          {s.detail.duchovni.role}
                        </span>
                      </span>
                    </div>
                  )}

                  <a
                    href={s.detailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="odkaz mt-3 inline-block text-cervena"
                  >
                    Kontakt a mapa
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-7 text-[15px] text-tlumena">
              Vzdálenost je vzdušnou čarou. Uvedená adresa je kontaktní –
              bohoslužba někdy bývá jinde ve městě. Údaje i fotografie
              pocházejí z oficiálního adresáře CČSH.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
