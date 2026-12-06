import { ArrowUpRight } from "lucide-react";
import { Heading, Section } from "./Section";
import { Reveal } from "./Reveal";
import { SITE } from "@/lib/site";

const HEADS = [
  ["Secretary General", "Unnati Makwana"],
  ["Deputy Secretary General", "Divya Gupta"],
  ["Director General", "Muskan"],
];
const DEPTS: [string, string | null][] = [
  ["Academic", "Neha Gahlot"],
  ["Delegate Affairs", "Hansika Seal"],
  ["Finance", "Diksha Sharma"],
  ["Public Relations", null],
  ["Media & Design", null],
  ["Operations", null],
];
const initials = (n: string) => n.split(" ").map((w) => w[0]).join("").slice(0, 2);

export function Team() {
  return (
    <Section id="team">
      <Reveal><Heading sub="Six members are organising NEXORA. Three department head roles are still open.">The people behind NEXORA</Heading></Reveal>

      <Reveal delay={0.05} className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-3">
        {HEADS.map(([role, name]) => (
          <div key={role} className="group bg-navy p-8 transition duration-500 hover:bg-deep">
            <span className="grid h-14 w-14 place-items-center rounded-full border border-gold/50 font-serif text-xl text-gold transition duration-500 group-hover:bg-gold group-hover:text-ink">{initials(name)}</span>
            <h3 className="mt-10 font-serif text-4xl">{name}</h3>
            <p className="mt-1 text-ivory/70">{role}</p>
          </div>
        ))}
      </Reveal>

      <h3 className="mt-16 font-serif text-3xl">Department heads</h3>
      <Reveal className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DEPTS.map(([dept, name]) =>
          name ? (
            <div key={dept} className="rounded-2xl border border-white/10 bg-deep/50 p-6 transition hover:-translate-y-1 hover:border-gold/50">
              <p className="text-ivory/60">{dept}</p>
              <p className="mt-2 font-serif text-3xl">{name}</p>
            </div>
          ) : (
            <a key={dept} href={SITE.formUrl} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-dashed border-gold/40 p-6 transition hover:-translate-y-1 hover:bg-gold/10">
              <p className="text-ivory/60">{dept}</p>
              <p className="mt-2 flex items-center gap-2 font-serif text-3xl text-gold">Open role <ArrowUpRight size={22} aria-hidden className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></p>
            </a>
          )
        )}
      </Reveal>
    </Section>
  );
}
