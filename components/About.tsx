"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Globe2, Handshake, Landmark, Mic, ScrollText, Search } from "lucide-react";
import { Heading, Section } from "./Section";
import { Reveal } from "./Reveal";

const ITEMS = [
  { k: "Diplomacy", i: Landmark, t: "Delegates represent a country or stakeholder and speak for it with tact, building relationships across the room instead of arguing past each other." },
  { k: "Research", i: Search, t: "Before any debate, delegates study their assigned position, the agenda and the facts, so every argument rests on evidence." },
  { k: "Public speaking", i: Mic, t: "Speeches and short interventions teach delegates to make a clear point, hold attention and respond under time pressure." },
  { k: "Negotiation", i: Handshake, t: "Delegates find common ground with people whose interests differ, trading ideas and compromising to move a group forward." },
  { k: "Resolution building", i: ScrollText, t: "Ideas become a formal written resolution that delegates draft, amend and put to a vote." },
  { k: "Global perspectives", i: Globe2, t: "Arguing from another country’s point of view shows how the same issue looks from many places." },
];

export function About() {
  const [n, setN] = useState(0);
  const Cur = ITEMS[n].i;
  return (
    <Section id="about">
      <Reveal>
        <Heading sub="NEXORA is an online Model United Nations conference designed to bring students together through diplomacy, discussion, research, negotiation and collaborative problem-solving.">
          A conference built on conversation.
        </Heading>
      </Reveal>
      <Reveal delay={0.1} className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h3 className="font-serif text-3xl">What Model UN involves</h3>
          <div role="tablist" aria-label="What MUN involves" className="mt-6 flex flex-wrap gap-2">
            {ITEMS.map((it, i) => (
              <button key={it.k} role="tab" aria-selected={n === i} id={`tab-${i}`} aria-controls="mun-panel" onClick={() => setN(i)}
                className={`rounded-full border px-4 py-2 text-sm transition ${n === i ? "border-gold bg-gold text-ink" : "border-white/15 text-ivory/80 hover:border-gold/60"}`}>
                {it.k}
              </button>
            ))}
          </div>
        </div>
        <div id="mun-panel" role="tabpanel" aria-labelledby={`tab-${n}`} className="relative min-h-[15rem] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-deep/80 to-navy p-8">
          <AnimatePresence mode="wait">
            <motion.div key={n} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }}>
              <Cur size={34} className="text-gold" aria-hidden />
              <h4 className="mt-5 font-serif text-4xl">{ITEMS[n].k}</h4>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-ivory/80">{ITEMS[n].t}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </Section>
  );
}
