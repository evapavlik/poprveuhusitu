"use client";

import { useEffect, useState } from "react";
import type { Sbor } from "@/lib/sbory";

/**
 * Fakta o dnešku pro sekci „Kdo jsme“.
 *
 * Počet sborů se čte z /api/sbory, takže se nikdy nerozejde se skutečností
 * a nikdo ho nemusí hlídat. Když se načtení nepovede, řádek se prostě
 * nezobrazí a zbydou ostatní tři údaje.
 */
const fakta = [
  { hodnota: "5", popis: "diecézí v Česku, šestá na Slovensku" },
  { hodnota: "1920", popis: "vyhlášena 11. ledna v chrámu sv. Mikuláše" },
  { hodnota: "Tomáš Butta", popis: "patriarcha, v čele církve od roku 2006" },
];

export default function CirkevDnes() {
  const [pocetSboru, setPocetSboru] = useState<number | null>(null);

  useEffect(() => {
    let zruseno = false;
    fetch("/api/sbory")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { sbory?: Sbor[] } | null) => {
        if (!zruseno && d?.sbory?.length) setPocetSboru(d.sbory.length);
      })
      .catch(() => {});
    return () => {
      zruseno = true;
    };
  }, []);

  const polozky = [
    ...(pocetSboru
      ? [{ hodnota: String(pocetSboru), popis: "sborů po celé republice" }]
      : []),
    ...fakta,
  ];

  return (
    <div>
      <h3 className="podnadpis mb-5">Církev dnes</h3>
      <dl className="space-y-4">
        {polozky.map((p) => (
          <div key={p.popis} className="grid grid-cols-[132px_1fr] gap-5 items-baseline">
            <dt className="font-nadpis text-[22px] font-semibold leading-tight text-cervena">
              {p.hodnota}
            </dt>
            <dd>{p.popis}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
