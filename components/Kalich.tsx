/**
 * Kalich složený z půlkruhů. Je to vlastní kresba, ne logo církve –
 * web je soukromý projekt a nesmí se tvářit jako oficiální.
 */
export default function Kalich({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 560" className={className} aria-hidden="true">
      {/* Chléb je pod číší, aby při načtení vystoupal zpoza jejího okraje. */}
      <circle className="chleb" cx="200" cy="82" r="78" fill="var(--ruzova)" />
      <path d="M0 176a200 200 0 0 0 400 0Z" fill="var(--bila)" />
      <path d="M48 176a152 152 0 0 0 304 0Z" fill="var(--vinova)" />
      <path d="M100 176a100 100 0 0 0 200 0Z" fill="var(--ruzova)" />
      <path d="M150 176a50 50 0 0 0 100 0Z" fill="var(--cervena)" />
      <rect x="172" y="376" width="56" height="60" fill="var(--bila)" />
      <path d="M60 560a140 140 0 0 1 280 0Z" fill="var(--bila)" />
      <path d="M108 560a92 92 0 0 1 184 0Z" fill="var(--vinova)" />
      <path d="M154 560a46 46 0 0 1 92 0Z" fill="var(--ruzova)" />
    </svg>
  );
}

/** Zjednodušený kalich pro malé velikosti (logo v liště). */
export function KalichZnak({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M0 4a12 12 0 0 0 24 0ZM10 15h4v9h-4ZM4 32a8 8 0 0 1 16 0Z" />
    </svg>
  );
}
