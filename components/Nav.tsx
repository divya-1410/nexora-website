"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV, SITE } from "@/lib/site";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [hover, setHover] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", esc); io.disconnect(); };
  }, []);

  const glass = `border border-white/15 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_10px_40px_-12px_rgba(0,0,0,0.6)] transition-colors duration-500 ${scrolled ? "bg-navy/70" : "bg-white/[0.06]"}`;

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav aria-label="Primary" className="w-full max-w-4xl">
        <div className={`flex items-center justify-between rounded-full py-2 pl-5 pr-2 ${glass}`}>
          <a href="#top" className="font-serif text-xl tracking-[0.18em]" aria-label="NEXORA home">NEXORA</a>
          <ul className="hidden items-center md:flex" onMouseLeave={() => setHover("")}>
            {NAV.map((n) => (
              <li key={n.id} className="relative">
                <a href={`#${n.id}`} onMouseEnter={() => setHover(n.id)} onFocus={() => setHover(n.id)} onBlur={() => setHover("")}
                  aria-current={active === n.id ? "true" : undefined}
                  className={`relative z-10 block px-3.5 py-2 text-sm transition-colors ${active === n.id ? "text-gold" : "text-ivory/75 hover:text-ivory"}`}>
                  {n.label}
                </a>
                {hover === n.id && (
                  <motion.span layoutId="navhover" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                )}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a href={SITE.formUrl} target="_blank" rel="noopener noreferrer"
              className="hidden items-center gap-1 rounded-full bg-gold px-4 py-2 text-sm font-medium text-ink transition hover:bg-ivory sm:inline-flex">
              Apply <ArrowUpRight size={15} aria-hidden />
            </a>
            <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 md:hidden">
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div id="mobile-menu" initial={{ opacity: 0, y: -8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8 }}
              className={`mt-2 rounded-3xl p-3 md:hidden ${glass} bg-navy/85`}>
              <ul>
                {NAV.map((n) => (
                  <li key={n.id}>
                    <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 font-serif text-2xl hover:bg-white/10">{n.label}</a>
                  </li>
                ))}
                <li className="p-2">
                  <a href={SITE.formUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1 rounded-full bg-gold py-3 font-medium text-ink">
                    Apply to the organising team <ArrowUpRight size={16} aria-hidden />
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
