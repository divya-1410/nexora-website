"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { Heading, Section } from "./Section";
import { Reveal } from "./Reveal";

const Q = [
  ["What is NEXORA?", "NEXORA is the name of our online Model United Nations conference. It is independently organised by six members and aims to bring students together through diplomacy, discussion, research, negotiation and collaborative problem-solving."],
  ["Is NEXORA an online MUN?", "Yes. NEXORA is an online Model United Nations conference. Dates, committees and other details have not been finalised yet and will be announced on our official channels."],
  ["Can beginners apply to the organising team?", "Yes. Beginners and experienced MUN enthusiasts are both welcome to apply."],
  ["Can students from any college in India apply?", "Yes. We are recruiting students from colleges across India."],
  ["What departments are recruiting?", "Three departments: Public Relations, Operations, and Media & Design. See the Organising Team section for what each one does."],
  ["Does applying guarantee selection?", "No. Applications do not guarantee selection. Selection is subject to the organising team’s review and an interview, where applicable."],
  ["Is the organising-team application the same as delegate registration?", "No. The form on this site is only for people who want to help organise the conference. It is not delegate registration."],
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <Reveal><Heading>Questions, answered.</Heading></Reveal>
        <Reveal delay={0.1} className="divide-y divide-white/10 border-y border-white/10">
          {Q.map(([q, a], i) => (
            <div key={q}>
              <h3>
                <button id={`faq-b${i}`} aria-expanded={open === i} aria-controls={`faq-p${i}`} onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left font-serif text-2xl transition hover:text-gold">
                  {q}
                  <Plus size={22} className={`shrink-0 text-gold transition-transform duration-300 ${open === i ? "rotate-45" : ""}`} aria-hidden />
                </button>
              </h3>
              <div id={`faq-p${i}`} role="region" aria-labelledby={`faq-b${i}`} className={`grid transition-all duration-500 ${open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden"><p className="max-w-xl pb-6 leading-relaxed text-ivory/75">{a}</p></div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
