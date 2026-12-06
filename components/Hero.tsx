"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { Globe } from "./Globe";
import { Ripple } from "./Ripple";
import { SITE } from "@/lib/site";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const globeY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);
  const D = reduce ? 0 : 1.05;

  return (
    <section id="top" ref={ref} className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,#14275a_0%,#0b1530_45%,#060b1c_80%)]" />
      <div className="absolute -left-1/4 top-0 -z-10 h-[70%] w-[70%] rounded-full bg-mist/10 blur-[120px] [animation:drift_18s_ease-in-out_infinite]" />
      <motion.div style={{ y: globeY }} className="absolute inset-0 -z-10 opacity-80"><Globe /></motion.div>
      <Ripple />
      <div className="absolute inset-x-0 bottom-0 -z-0 h-48 bg-gradient-to-t from-ink to-transparent" />

      <motion.div style={{ y: textY }} className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 pt-24 text-center">
        <h1 aria-label="NEXORA" className="font-serif text-[clamp(4.2rem,19vw,14rem)] leading-[0.9] tracking-[0.04em]">
          {"NEXORA".split("").map((l, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom" aria-hidden>
              <motion.span className="inline-block" initial={reduce ? false : { y: "105%" }} animate={{ y: 0 }}
                transition={{ duration: 1, delay: D + i * 0.07, ease: [0.22, 1, 0.36, 1] }}>{l}</motion.span>
            </span>
          ))}
        </h1>
        <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: D + 0.6, duration: 1 }}
          className="gold-text mt-5 font-serif text-2xl italic sm:text-3xl">
          {SITE.tagline}
        </motion.p>
        <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.8, duration: 0.9 }} className="flex flex-col items-center">
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">
            An online Model United Nations conference, organised by six members, where students practise diplomacy, research and negotiation together.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#about" className="rounded-full bg-gold px-7 py-3.5 font-medium text-ink transition hover:-translate-y-0.5 hover:bg-ivory">Explore NEXORA</a>
            <a href="#recruit" className="rounded-full border border-gold/60 px-7 py-3.5 font-medium text-ivory transition hover:-translate-y-0.5 hover:bg-gold/10">Join the Organising Team</a>
          </div>
          <p className="mt-6 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-ivory/70">{SITE.conferenceDate}</p>
        </motion.div>
      </motion.div>

      <a href="#about" aria-label="Scroll to About" className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-ivory/60 hover:text-gold">
        <span className="relative block h-10 w-px overflow-hidden bg-white/20">
          <span className="absolute inset-x-0 top-0 h-4 bg-gold [animation:drip_2.2s_ease-in-out_infinite]" />
        </span>
        <ArrowDown size={14} aria-hidden />
      </a>
    </section>
  );
}
