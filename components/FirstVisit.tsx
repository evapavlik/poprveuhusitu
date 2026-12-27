
const cards = [
  {
    title: "Neformální atmosféra",
    text: "Nemusíte nic umět, nic znát. Zpěvník je k dispozici. Bohoslužba má svůj řád, ale atmosféra je vřelá a lidská.",
  },
  {
    title: "Kázání v živém jazyce",
    text: "Kázání není přednáška z minulého století. Je to rozhovor textu Bible s tím, co prožíváme dnes. Konkrétní, osobní, hledající.",
  },
  {
    title: "Přijímání napříč církvemi",
    text: "K přijímání může přistoupit každý pokřtěný křesťan, bez ohledu na církev – v mnoha jiných církvích to možné není. Pokud pokřtění nejste, můžete zůstat sedět, nebo přijít pro požehnání.",
  },
  {
    title: "Nemusíte se aktivně zapojovat",
    text: "Stačí přijít, sednout, být. Nechte se oslovit. Bohoslužba je tu pro vás – ne vy pro ni.",
  },
];

export default function FirstVisit() {
  return (
    <section className="sekce" id="bohosluzba">
      <div className="obsah grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-12 lg:gap-20 items-start">
        <h2 className="nadpis">Co vás čeká, když přijdete poprvé.</h2>
        <ul className="space-y-10">
          {cards.map((card) => (
            <li key={card.title}>
              <h3 className="text-[clamp(25px,2.6vw,32px)] font-semibold leading-[1.15] text-cervena mb-2.5">
                {card.title}
              </h3>
              <p className="max-w-[38em]">{card.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
