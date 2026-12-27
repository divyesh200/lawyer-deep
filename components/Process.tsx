"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ClipboardCheck, Handshake, Pause, Play, Scale, Waypoints } from "lucide-react";
import { steps } from "@/lib/data";
import { Heading, Reveal, ease } from "./ui";

const icons = [Handshake, ClipboardCheck, Waypoints];
const SECONDS = 4;

export default function Process() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);

  // The play button walks through the three steps once, then stops.
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => (i < steps.length - 1 ? setI(i + 1) : setPlaying(false)), SECONDS * 1000);
    return () => clearTimeout(t);
  }, [playing, i]);

  const toggle = () => {
    if (!playing && i === steps.length - 1) setI(0);
    setPlaying(!playing);
  };

  return (
    <section id="process" className="section relative overflow-clip bg-mist">
      <Scale aria-hidden strokeWidth={0.35} className="absolute -right-44 bottom-0 hidden size-[30rem] text-ink/10 xl:block" />
      <div className="relative mx-auto grid max-w-[112.5rem] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-10 xl:gap-20">
        <Reveal from="left" className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-night lg:aspect-[1.3]">
          {steps.map((s, n) => (
            <motion.div
              key={s.image}
              aria-hidden={n !== i}
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: n === i ? 1 : 0, scale: n === i ? 1 : 1.1 }}
              transition={{ duration: 1, ease }}
            >
              <Image src={s.image} alt={s.title} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </motion.div>
          ))}
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-night/80 via-night/10 to-night/20" />
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause the walkthrough" : "Play a walkthrough of our process"}
            className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white bg-night/25 text-white transition hover:border-gold hover:bg-gold sm:size-28"
          >
            {!playing && <span aria-hidden className="absolute inset-0 animate-ring rounded-full border border-white" />}
            {playing ? <Pause aria-hidden className="size-8 fill-current" /> : <Play aria-hidden className="ml-1 size-8 fill-current sm:size-10" />}
          </button>
          <div className="absolute inset-x-5 bottom-5 sm:inset-x-8 sm:bottom-7">
            <p className="font-display text-lg lining-nums text-white sm:text-2xl">{i + 1}. {steps[i].title}</p>
            <div aria-hidden className="mt-3 flex gap-2">
              {steps.map((s, n) => (
                <span key={s.title} className="h-1 flex-1 overflow-hidden rounded-full bg-white/35">
                  <motion.span
                    key={`${playing}-${i}`}
                    className="block h-full origin-left bg-gold"
                    initial={{ scaleX: n < i || (n === i && !playing) ? 1 : 0 }}
                    animate={{ scaleX: n <= i ? 1 : 0 }}
                    transition={{ duration: playing && n === i ? SECONDS : 0, ease: "linear" }}
                  />
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="max-w-[40rem]">
          <Heading eyebrow="Work Process" title="Navigating The Law: Your Assurance Of Peace" />
          <ol className="mt-9">
            {steps.map((s, n) => {
              const Icon = icons[n];
              const on = n === i;
              return (
                <li key={s.title} className="relative pb-7 last:pb-0">
                  {n < steps.length - 1 && (
                    <motion.span
                      aria-hidden
                      className="absolute bottom-0 left-7 top-14 origin-top border-l border-dashed border-gold"
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.4 + n * 0.3 }}
                    />
                  )}
                  <Reveal from="right" delay={n * 0.15} className="group relative flex gap-5 sm:gap-6">
                    <span className={`grid size-14 shrink-0 place-items-center rounded-full text-white transition duration-500 ${on ? "scale-110 bg-teal" : "bg-gold"}`}>
                      <Icon aria-hidden strokeWidth={1.4} className="size-7" />
                    </span>
                    <div>
                      <h3 className="text-2xl lg:text-[1.75rem]">
                        <button type="button" aria-pressed={on} onClick={() => { setPlaying(false); setI(n); }} className="text-left transition-colors after:absolute after:inset-0 hover:text-gold-deep">{s.title}</button>
                      </h3>
                      <p className="mt-1.5 leading-relaxed">{s.text}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
