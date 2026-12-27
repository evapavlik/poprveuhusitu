import Link from "next/link";

const themes = [
  {
    title: "Pravda jako odvaha",
    text: "Hus odmítl lhát, i když ho to stálo život. CČSH z toho dělá základ: říkat pravdu je duchovní čin, ne jen morální povinnost.",
  },
  {
    title: "Odpuštění ve třech krocích",
    text: "Farský to rozdělil do tří kroků: odpustit druhému, smířit se s ním, a pak smířit se se sebou. Psychologie, která předběhla dobu.",
  },
  {
    title: "Víra a věda společně",
    text: "CČSH nikdy nestavěla vědu proti Bohu. Ptát se, zkoumat, pochybovat – to je projev vážného vztahu s pravdou.",
  },
  {
    title: "Bez okázalosti",
    text: "Farský trval na církvi bez okázalého bohatství. Skromnost, pomoc druhým, být nablízku, když je zle.",
  },
];

export default function Contemporary() {
  return (
    <section className="sekce bg-ruzova" id="dnes">
      <div className="obsah">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-8 items-start mb-14 lg:mb-20">
          <h2 className="nadpis">Farského slova platí i po sto letech.</h2>
          <div className="space-y-5 max-w-[38em]">
            <p>
              Farský psal o korupci, která rozkládá společnost. O stranickém
              kompromisnictví. O odpuštění jako radikálním činu. O solidaritě, která nesmí
              být jen rétorika. Čteme ho dnes – a je to jako číst dnešní noviny, jen s
              nadějí navíc.
            </p>
            <p>
              Husitská církev vždy věřila, že křesťanství není útočiště před světem. Je to
              výzva žít ve světě jinak.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-5 pt-3">
              <a href="#kontakt" className="tlacitko">
                Přij<span className="tracking-[0.07em]">ď</span>te se podívat
              </a>
              <Link href="/kralovstvi-bozi" className="odkaz">
                Jak a proč církev vznikla
              </Link>
            </div>
          </div>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-20 gap-y-10">
          {themes.map((theme) => (
            <li key={theme.title}>
              <h3 className="podnadpis mb-2">{theme.title}</h3>
              <p className="max-w-[38em]">{theme.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
