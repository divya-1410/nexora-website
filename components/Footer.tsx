import { Instagram, Mail } from "lucide-react";
import { NAV, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-4xl tracking-[0.15em]">NEXORA</p>
          <p className="gold-text mt-2 font-serif text-xl italic">{SITE.tagline}</p>
        </div>
        <nav aria-label="Footer"><ul className="space-y-2 text-ivory/75">
          {NAV.map((n) => <li key={n.id}><a className="hover:text-gold" href={`#${n.id}`}>{n.label}</a></li>)}
        </ul></nav>
        <ul className="space-y-2 text-ivory/75">
          <li><a className="inline-flex items-center gap-2 hover:text-gold" href={`mailto:${SITE.email}`}><Mail size={16} aria-hidden />Email</a></li>
          <li><a className="inline-flex items-center gap-2 hover:text-gold" href={SITE.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={16} aria-hidden />Instagram</a></li>
        </ul>
      </div>
      <p className="mx-auto mt-12 max-w-6xl text-sm text-ivory/50">© {new Date().getFullYear()} NEXORA. An online MUN conference independently organised by six members.</p>
    </footer>
  );
}
