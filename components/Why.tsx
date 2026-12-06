import { Section } from "./Section";
import { Reveal } from "./Reveal";

const V = [
  ["Dialogue", "Listening first, then speaking with purpose."],
  ["Leadership", "Taking the floor, and knowing when to let others take it."],
  ["Collaboration", "Reaching outcomes no single delegate could write alone."],
  ["Perspective", "Understanding positions that are not your own."],
  ["Initiative", "Starting things, including conferences like this one."],
  ["Impact", "Turning discussion into proposals worth acting on."],
];

export function Why() {
  return (
    <Section id="why">
      <Reveal><h2 className="font-serif text-4xl sm:text-6xl">Why NEXORA?</h2></Reveal>
      <ul className="group/list mt-12 divide-y divide-white/10 border-y border-white/10">
        {V.map(([w, d]) => (
          <li key={w} className="group/row grid items-baseline gap-2 py-6 transition-opacity duration-500 group-hover/list:opacity-35 hover:!opacity-100 focus-within:!opacity-100 sm:grid-cols-[1.4fr_1fr] sm:gap-10">
            <h3 tabIndex={0} className="font-serif text-[clamp(2.6rem,9vw,6.5rem)] leading-none transition-all duration-500 group-hover/row:translate-x-4 group-hover/row:text-gold group-focus-within/row:translate-x-4 group-focus-within/row:text-gold">{w}</h3>
            <p className="max-w-sm text-lg text-ivory/75">{d}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
