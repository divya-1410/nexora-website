export function Loader() {
  return (
    <div className="loader pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-ink" aria-hidden="true">
      <svg width="72" height="72" viewBox="0 0 64 64" fill="none">
        <path d="M20 46V18l24 28V18" stroke="#c9a96a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
