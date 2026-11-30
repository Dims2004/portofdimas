// Garis hias "— ∿∿∿ —" yang dipakai di desain
export default function Divider({ light = false }) {
  return (
    <div className={`divider ${light ? "light" : ""}`} aria-hidden="true">
      <span />
      <svg viewBox="0 0 40 10" width="40" height="10" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 8 5 2 8 8 11 2 14 8 17 2 20 8 25 2 28 8 31 2 34 8 38 2" />
      </svg>
      <span />
    </div>
  );
}
