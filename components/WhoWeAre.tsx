import CirkevDnes from "./CirkevDnes";

export default function WhoWeAre() {
  return (
    <section className="sekce pt-0!" id="co-jsme">
      <div className="obsah">
        <h2 className="nadpis max-w-[16em] mb-10 lg:mb-14 pt-8">
          Církev, která vznikla spolu s první republikou.
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div className="space-y-5 max-w-[36em]">
            <p>
              Církev československá husitská je křesťanská církev, vyhlášená 11. ledna 1920
              v chrámu sv. Mikuláše na Staroměstském náměstí v Praze. Hlásíme se k odkazu
              mistra Jana Husa a k tradici české reformace. Od počátku klademe důraz
              na svobodu svědomí a vědecké poznání.
            </p>
            <p>
              Nejsme uzavřená komunita. Sedí tu vedle sebe lidé, kteří věří,
              kteří pochybují, i ti, kdo přišli jen ze zvědavosti.
            </p>
          </div>
          <CirkevDnes />
        </div>
      </div>
    </section>
  );
}
