import type { ReactNode } from "react";
export function Section({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return <section id={id} className={`relative px-6 py-24 sm:py-32 ${className}`}><div className="mx-auto max-w-6xl">{children}</div></section>;
}
export function Heading({ children, sub }: { children: ReactNode; sub?: ReactNode }) {
  return (
    <div className="max-w-3xl">
      <h2 className="font-serif text-4xl leading-[1.05] sm:text-6xl">{children}</h2>
      {sub && <p className="mt-5 text-lg leading-relaxed text-ivory/75">{sub}</p>}
    </div>
  );
}
