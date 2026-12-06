import { Instagram, Mail, Phone } from "lucide-react";
import { Heading, Section } from "./Section";
import { Reveal } from "./Reveal";
import { SITE } from "@/lib/site";

export function Contact() {
  const cls = "group flex items-center gap-4 rounded-2xl border border-white/10 bg-deep/50 p-6 transition hover:-translate-y-1 hover:border-gold/50";
  return (
    <Section id="contact">
      <Reveal><Heading sub="Questions about the conference or the organising team? Reach us on our official channels.">Get in touch</Heading></Reveal>
      <Reveal delay={0.1} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <a className={cls} href={`mailto:${SITE.email}`}>
          <Mail className="text-gold" aria-hidden /><span><span className="block text-sm text-ivory/60">Email</span><span className="break-all text-lg">{SITE.email}</span></span>
        </a>
        <a className={cls} href={SITE.instagram} target="_blank" rel="noopener noreferrer">
          <Instagram className="text-gold" aria-hidden /><span><span className="block text-sm text-ivory/60">Instagram</span><span className="text-lg">@nexora_global_13</span></span>
        </a>
        <a className={cls} href={SITE.phoneHref}>
          <Phone className="text-gold" aria-hidden /><span><span className="block text-sm text-ivory/60">Phone</span><span className="text-lg">{SITE.phone}</span></span>
        </a>
      </Reveal>
    </Section>
  );
}
