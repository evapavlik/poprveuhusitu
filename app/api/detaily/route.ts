import { nactiVsechnyDetaily } from "@/lib/sborDetail";
import { nactiSbory } from "@/lib/sbory";

// Detaily všech sborů naráz, připravené už při buildu. Jeden detail znamená dva
// dotazy na ccsh.cz po sobě (2–2,5 s) a na ty by čekal první návštěvník.
// Obnova běží na pozadí, lidé mezitím dostávají předchozí verzi.
// Jednotlivé stránky adresáře drží v cache týden (lib/sborDetail.ts).
export const revalidate = 86400; // 24 h — musí být literál, Next to čte staticky
export const maxDuration = 300;

export async function GET() {
  const sbory = await nactiSbory();
  const detaily = await nactiVsechnyDetaily(sbory.map((s) => s.oid));

  // Výpadek ccsh.cz při obnově: chybou zůstane v platnosti předchozí verze.
  // Build ale shodit nesmí — chybějící sbory si stránka dotáhne přes /api/sbor.
  const kompletni = sbory.length > 0 && Object.keys(detaily).length >= sbory.length / 2;
  if (!kompletni && process.env.NEXT_PHASE !== "phase-production-build") {
    throw new Error("Detaily sborů se nepodařilo načíst");
  }

  return Response.json({ detaily });
}
