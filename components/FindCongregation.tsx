/**
 * Sdílený odkaz a návod na hledání sboru.
 *
 * Adresář na ccsh.cz obsahuje u každého sboru adresu, čas nedělní bohoslužby
 * a telefon na faráře — jenže cesta k němu vede přes pojmy („diecéze", „vikariát"),
 * kterým člověk zvenčí nerozumí. Tenhle návod ty pojmy sundá.
 *
 * Dřív obě tlačítka mířila na ccsh.cz/mapka.html — mapa s 332 špendlíky naráz,
 * bez filtru a bez jediného času bohoslužby.
 */

export const SBORY_URL = "https://www.ccsh.cz/nabozenske-obce.html";

/** Tlačítko „Najít sbor blízko vás“. */
export function FindCongregationButton() {
  return (
    <a href={SBORY_URL} className="tlacitko" target="_blank" rel="noopener noreferrer">
      Najít sbor blízko vás
    </a>
  );
}

/** Tři kroky, které vysvětlí, co uživatele po kliknutí čeká. */
export function FindCongregationSteps({ className = "" }: { className?: string }) {
  return (
    <div className={`text-left ${className}`}>
      <p className="font-nadpis text-[19px] font-semibold mb-3">Jak v seznamu hledat</p>
      <ol className="list-decimal pl-5 space-y-2 text-[16px]">
        <li>
          Otevře se seznam sborů na oficiálním webu církve. Nahoře vyberte{" "}
          <em>diecézi</em> – je to jen velká oblast podle nejbližšího z měst:
          Praha, Hradec Králové, Brno, Olomouc, Plzeň.
        </li>
        <li>Klikněte na název sboru u vás.</li>
        <li>
          Na jeho stránce najdete adresu, čas nedělní bohoslužby a telefon na
          faráře nebo farářku.
        </li>
      </ol>
    </div>
  );
}

/** Nenápadný textový odkaz do adresáře – pro sekce, kde by tlačítko rušilo. */
export function FindCongregationLink({
  children = "Najít sbor blízko vás",
}: {
  children?: React.ReactNode;
}) {
  return (
    <a href={SBORY_URL} className="odkaz" target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
