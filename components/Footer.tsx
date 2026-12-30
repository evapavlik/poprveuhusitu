import Link from "next/link";
import { NapisteMiOdkaz } from "./NapisteMi";

const cteni = [
  { href: "/pruvodce", label: "Průvodce bohoslužbou" },
  { href: "/otcenas", label: "Výklad Otčenáše" },
  { href: "/kralovstvi-bozi", label: "Království boží na zemi" },
];

export default function Footer() {
  const linkClass = "underline underline-offset-4 hover:text-bila";

  return (
    <footer className="bg-cervena text-ruzova">
      <div className="oblouky" />
      <div className="bg-vinova">
        <div className="obsah py-14 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-x-20 gap-y-10">
          <div className="max-w-[38em] text-[16px] space-y-3">
            <p className="font-nadpis text-[23px] font-semibold text-bila">
              Poprvé u husitů
            </p>
            <p>
              Soukromý projekt Evy Debory Pavlíkové. Není to oficiální stránka{" "}
              <a href="https://www.ccsh.cz" className={linkClass} target="_blank" rel="noopener noreferrer">
                Církve československé husitské
              </a>
              .
            </p>
            <p>
              Obsah čerpá z webů{" "}
              <a href="https://www.ccsh.cz" className={linkClass} target="_blank" rel="noopener noreferrer">
                ccsh.cz
              </a>{" "}
              a{" "}
              <a href="https://www.ccshpraha.cz/karel-farsky.html" className={linkClass} target="_blank" rel="noopener noreferrer">
                ccshpraha.cz
              </a>
              , citát Karla Farského z Postily (1922).
            </p>
          </div>
          <nav aria-label="Další čtení">
            <ul className="space-y-3">
              {cteni.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="odkaz text-bila">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="text-bila">
                <NapisteMiOdkaz />
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
