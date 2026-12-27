/**
 * Pět oblouků pro pět částí bohoslužby. Kresby jsou složené jen z kruhů
 * a půlkruhů, stejně jako kalich v úvodu.
 */
const oblouk = "M0 260V100a100 100 0 0 1 200 0v160Z";

const kresby = [
  // Než to začne: portál kostela
  <>
    <path d={oblouk} fill="var(--ruzova)" />
    <path d="M32 260V112a68 68 0 0 1 136 0v148Z" fill="var(--cervena)" />
    <path d="M58 260V120a42 42 0 0 1 84 0v140Z" fill="var(--vinova)" />
    <path d="M82 260V130a18 18 0 0 1 36 0v130Z" fill="var(--bila)" />
  </>,
  // Příchod kněze: postava v taláru s kalichem na prsou
  <>
    <path d={oblouk} fill="var(--cervena)" />
    <circle cx="100" cy="92" r="30" fill="var(--ruzova)" />
    <path d="M36 260v-64a64 64 0 0 1 128 0v64Z" fill="var(--vinova)" />
    <path d="M80 176a20 20 0 0 0 40 0ZM97 194h6v18h-6ZM86 224a14 14 0 0 1 28 0Z" fill="var(--bila)" />
  </>,
  // Čtení a kázání: otevřená kniha
  <>
    <path d={oblouk} fill="var(--ruzova)" />
    <path d="M12 214V120a44 30 0 0 1 88 0 44 30 0 0 1 88 0v94Z" fill="var(--vinova)" />
    <path d="M22 200v-84a39 26 0 0 1 78 0v84a39 26 0 0 0-78 0ZM100 200v-84a39 26 0 0 1 78 0v84a39 26 0 0 0-78 0Z" fill="var(--bila)" />
    <path d="M36 130a25 16 0 0 1 50 0M36 152a25 16 0 0 1 50 0M114 130a25 16 0 0 1 50 0M114 152a25 16 0 0 1 50 0" fill="none" stroke="var(--cervena)" strokeWidth="6" />
  </>,
  // Přijímání: chléb a víno
  <>
    <path d={oblouk} fill="var(--vinova)" />
    <circle cx="100" cy="68" r="28" fill="var(--ruzova)" />
    <path d="M36 106a64 64 0 0 0 128 0Z" fill="var(--bila)" />
    <path d="M62 106a38 38 0 0 0 76 0Z" fill="var(--cervena)" />
    <path d="M91 168h18v48H91ZM52 260a48 48 0 0 1 96 0Z" fill="var(--bila)" />
  </>,
  // Závěr a oznámení: dva lidé v rozhovoru
  <>
    <path d={oblouk} fill="var(--ruzova)" />
    <circle cx="58" cy="136" r="25" fill="var(--vinova)" />
    <path d="M6 260v-36a52 52 0 0 1 104 0v36Z" fill="var(--vinova)" />
    <circle cx="142" cy="122" r="25" fill="var(--cervena)" />
    <path d="M90 260v-50a52 52 0 0 1 104 0v50Z" fill="var(--cervena)" />
  </>,
];

export default function Arkada({ krok, className = "" }: { krok: number; className?: string }) {
  return (
    <svg viewBox="0 0 200 260" className={className} aria-hidden="true">
      {kresby[krok]}
    </svg>
  );
}
