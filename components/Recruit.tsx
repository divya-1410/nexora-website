"use client";
import type { MouseEvent } from "react";
import { ArrowUpRight, Check, Megaphone, Palette, CalendarCheck } from "lucide-react";
import { Heading, Section } from "./Section";
import { Reveal } from "./Reveal";
import { SITE } from "@/lib/site";

const NOTES = [
  "Students from colleges across India can apply.",
  "Beginners and experienced MUN enthusiasts are welcome.",
  "You are applying to help organise the conference, not registering as a delegate.",
  "Applying does not guarantee selection. Selection is subject to the organising team’s review and an interview, where applicable.",
];

function spot(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

const card = "group relative overflow-hidden rounded-3xl border border-white/10 bg-deep/60 p-8 transition duration-500 hover:border-gold/50";

export function Recruit() {
  return (
    <Section id="recruit">
      <Reveal>
        <Heading sub="We are recruiting students to organise and run the NEXORA online MUN. Choose the department that fits you.">
          Help us build NEXORA.
        </Heading>
      </Reveal>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {/* Public Relations: signal rings radiate */}
        <Reveal><article className={card}>
          <div className="relative grid h-24 w-24 place-items-center">
            {[0, 1, 2].map((i) => (
              <span key={i} className="absolute inset-0 rounded-full border border-gold/60 opacity-0 group-hover:[animation:ring_1.8s_ease-out_infinite]" style={{ animationDelay: `${i * 0.5}s` }} />
            ))}
            <Megaphone className="relative text-gold" size={32} aria-hidden />
          </div>
          <h3 className="mt-6 font-serif text-3xl">Public Relations</h3>
          <ul className="mt-4 space-y-2 text-ivory/75">
            <li>Outreach and communication</li><li>Connecting with college communities and MUN participants</li>
            <li>Promotion and coordination</li><li>Staying in touch with interested applicants and participants</li>
          </ul>
        </article></Reveal>

        {/* Operations: schedule bars fill */}
        <Reveal delay={0.1}><article className={card}>
          <div className="flex h-24 w-24 flex-col justify-center gap-2">
            <CalendarCheck className="text-gold" size={32} aria-hidden />
            {[["w-1/3", "group-hover:w-full"], ["w-2/3", "group-hover:w-5/6"], ["w-1/2", "group-hover:w-full"]].map(([a, b], i) => (
              <span key={i} className="block h-1 rounded bg-white/10"><span className={`block h-1 rounded bg-gold transition-all duration-700 ${a} ${b}`} style={{ transitionDelay: `${i * 120}ms` }} /></span>
            ))}
          </div>
          <h3 className="mt-6 font-serif text-3xl">Operations</h3>
          <ul className="mt-4 space-y-2 text-ivory/75">
            <li>Conference coordination</li><li>Scheduling and logistical planning</li>
            <li>Managing operational requirements</li><li>Supporting smooth execution of the online conference</li>
          </ul>
        </article></Reveal>

        {/* Media & Design: cursor spotlight */}
        <Reveal delay={0.2}><article className={card} onMouseMove={spot}>
          <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(260px circle at var(--x,50%) var(--y,50%), rgba(201,169,106,0.2), transparent 70%)" }} />
          <div className="relative grid h-24 w-24 place-items-center">
            <Palette className="text-gold transition duration-700 group-hover:rotate-[24deg] group-hover:scale-110" size={32} aria-hidden />
          </div>
          <h3 className="relative mt-6 font-serif text-3xl">Media &amp; Design</h3>
          <ul className="relative mt-4 space-y-2 text-ivory/75">
            <li>Social media creatives</li><li>Posters and promotional graphics</li>
            <li>Visual identity and branding</li><li>Digital content and media support</li>
          </ul>
        </article></Reveal>
      </div>

      <Reveal className="mt-10 grid gap-8 rounded-3xl border border-gold/30 bg-gradient-to-br from-deep to-navy p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <ul className="space-y-3">
          {NOTES.map((t) => (
            <li key={t} className="flex gap-3 text-ivory/85"><Check size={20} className="mt-0.5 shrink-0 text-gold" aria-hidden />{t}</li>
          ))}
        </ul>
        <div>
          <a href={SITE.formUrl} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-5 text-center font-semibold tracking-wide text-ink transition hover:-translate-y-0.5 hover:bg-ivory">
            APPLY TO THE ORGANISING TEAM <ArrowUpRight size={18} aria-hidden />
          </a>
          <p className="mt-3 text-center text-sm text-ivory/60">Opens our Google Form in a new tab.</p>
        </div>
      </Reveal>
    </Section>
  );
}
