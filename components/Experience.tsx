"use client";
import { useRef } from "react";
import { ChevronLeft, ChevronRight, MessagesSquare, PenLine, Scale, Users } from "lucide-react";
import { Heading, Section } from "./Section";
import { Reveal } from "./Reveal";

const CARDS = [
  { i: MessagesSquare, h: "Debate and deliberation", p: "Delegates take the floor, answer each other and test ideas in structured discussion." },
  { i: Users, h: "Many perspectives", p: "Each delegate speaks for an assigned position, so the room hears viewpoints a single person would rarely argue." },
  { i: Scale, h: "Policy discussions", p: "Participants weigh trade-offs on real-world issues and look for approaches that could work in practice." },
  { i: PenLine, h: "Collaboration and drafting", p: "Groups merge their ideas into a written resolution, line by line." },
];

export function Experience() {
  const track = useRef<HTMLUListElement>(null);
  const go = (d: number) => track.current?.scrollBy({ left: d * 360, behavior: "smooth" });
  return (
    <Section id="experience" className="bg-gradient-to-b from-transparent via-navy/60 to-transparent">
      <div className="flex items-end justify-between gap-6">
        <Reveal><Heading sub="What delegates can expect when the conference runs online.">The conference experience</Heading></Reveal>
        <div className="hidden gap-2 sm:flex">
          <button onClick={() => go(-1)} aria-label="Previous cards" className="grid h-12 w-12 place-items-center rounded-full border border-white/20 transition hover:border-gold hover:text-gold"><ChevronLeft /></button>
          <button onClick={() => go(1)} aria-label="Next cards" className="grid h-12 w-12 place-items-center rounded-full border border-white/20 transition hover:border-gold hover:text-gold"><ChevronRight /></button>
        </div>
      </div>
      <ul ref={track} tabIndex={0} aria-label="Conference experience cards" className="-mx-6 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {CARDS.map(({ i: Icon, h, p }) => (
          <li key={h} className="group relative w-[82vw] max-w-[22rem] shrink-0 snap-start overflow-hidden rounded-3xl border border-white/10 bg-deep/60 p-8 transition duration-500 hover:-translate-y-2 hover:border-gold/50 sm:w-[22rem]">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/0 blur-3xl transition duration-700 group-hover:bg-gold/25" />
            <Icon size={30} className="text-gold transition duration-500 group-hover:scale-110" aria-hidden />
            <h3 className="mt-16 font-serif text-3xl">{h}</h3>
            <p className="mt-3 leading-relaxed text-ivory/75">{p}</p>
          </li>
        ))}
        <li className="w-[82vw] max-w-[22rem] shrink-0 snap-start rounded-3xl border border-dashed border-gold/40 p-8 sm:w-[22rem]">
          <p className="text-sm text-gold">Placeholder: to be announced</p>
          <h3 className="mt-16 font-serif text-3xl">Committees, agendas and country allocations</h3>
          <p className="mt-3 leading-relaxed text-ivory/70">These have not been finalised. [Replace this card once they are confirmed.]</p>
        </li>
      </ul>
    </Section>
  );
}
