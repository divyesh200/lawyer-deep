"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, Pause, Play, Star } from "lucide-react";
import { slides } from "@/lib/data";
import { Seal } from "./Brand";
import { Button, ease } from "./ui";

export default function Hero() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const artY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const running = playing && !hover && !reduce;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), 6000);
    return () => clearTimeout(t);
  }, [running, i]);

  return (
    <section
      id="home"
      ref={ref}
      aria-label="Introduction"
      className="relative bg-night"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        <motion.div className="absolute inset-0" style={reduce ? undefined : { y: bgY }}>
          <Image src="/images/hero-bg.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-45" />
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-r from-night via-night/80 to-night/60" />
      </div>

      <div className="wrap relative grid items-center gap-x-10 gap-y-14 pb-24 pt-12 md:grid-cols-[1.15fr_1fr] md:pt-14 [@media(max-height:480px)]:pt-8 lg:pb-20 xl:gap-x-24 2xl:pb-28 2xl:pt-20">
        {/* Slides share one grid cell, so the height never jumps */}
        <div>
          <div className="grid">
            {slides.map((s, n) => {
              const on = n === i;
              const Title = n === 0 ? "h1" : "h2";
              return (
                <div key={s.title} inert={!on} className="col-start-1 row-start-1 self-end">
                  <motion.p
                    initial={false}
                    animate={{ opacity: on ? 1 : 0, y: on ? 0 : 16 }}
                    transition={{ duration: on ? 0.6 : 0.25, ease }}
                    className="eyebrow text-gold"
                  >
                    {s.eyebrow}
                  </motion.p>
                  <Title className="mt-3 text-[clamp(2.6rem,5.6vw,5.25rem)] leading-[1.13] text-white">
                    {s.title.split(" ").map((w, k) => (
                      <span key={k}>
                        <span className="inline-block overflow-hidden pb-[0.16em] align-bottom -mb-[0.16em]">
                          <motion.span
                            className="inline-block"
                            initial={false}
                            animate={{ y: on ? "0%" : "115%", opacity: on ? 1 : 0 }}
                            transition={{ duration: on ? 0.8 : 0.3, delay: on ? 0.15 + k * 0.08 : 0, ease }}
                          >
                            {w}
                          </motion.span>
                        </span>{" "}
                      </span>
                    ))}
                  </Title>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-6">
            <Button href="#contact">Contact Us</Button>
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex shrink-0 -space-x-4">
                {[1, 2, 3].map((n) => (
                  <Image key={n} src={`/images/client-${n}.jpg`} alt="" width={52} height={52} className="size-11 rounded-full lg:size-13 border-2 border-white object-cover" />
                ))}
              </div>
              <div className="text-white">
                <p className="text-[0.9375rem] lg:text-base">We have 2k+ Happy Clients</p>
                <p className="mt-0.5 flex items-center gap-0.5 text-xs text-white/75 lg:gap-1 lg:text-sm">
                  {[1, 2, 3, 4, 5].map((n) => <Star key={n} aria-hidden className="size-3 shrink-0 fill-amber-300 lg:size-3.5 text-amber-300" />)}
                  <span className="ml-1">4.5/5 (35k Reviews)</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <motion.div style={reduce ? undefined : { y: artY }} className="relative mx-auto w-full max-w-[26.25rem] pr-4 md:max-w-[min(31.25rem,max(17rem,58svh))]">
          <div aria-hidden className="absolute -top-4 bottom-8 left-8 right-0 rounded-tr-[6.875rem] border-2 border-gold" />
          <div className="relative aspect-[500/566] overflow-hidden rounded-bl-[6.875rem] rounded-tr-[6.875rem] border border-white/60">
            {slides.map((s, n) => (
              <motion.div
                key={s.image}
                className="absolute inset-0"
                aria-hidden={n !== i}
                initial={false}
                animate={{ opacity: n === i ? 1 : 0, scale: n === i ? 1 : 1.12 }}
                transition={{ duration: 1.1, ease }}
              >
                <Image src={s.image} alt={s.alt} fill priority={n === 0} sizes="(min-width: 1024px) 500px, 90vw" className="object-cover" />
              </motion.div>
            ))}
          </div>
          <Seal id="seal-hero" className="absolute! -left-3 top-1/2 -translate-y-1/2 sm:-left-10 lg:-left-14" />
        </motion.div>
      </div>

      <div className="absolute bottom-5 left-5 flex items-center gap-1 sm:left-8 xl:bottom-auto xl:left-auto xl:right-6 xl:top-1/2 xl:-translate-y-1/2 xl:flex-col 2xl:right-16">
        {slides.map((s, n) => (
          <button key={s.title} type="button" aria-label={`Show slide ${n + 1}`} aria-current={n === i} onClick={() => setI(n)} className="grid size-8 place-items-center">
            <span className={`rounded-full transition-all duration-300 ${n === i ? "size-3 bg-gold ring-2 ring-gold ring-offset-3 ring-offset-night" : "size-2.5 bg-white"}`} />
          </button>
        ))}
        {!reduce && (
          <button type="button" aria-label={playing ? "Pause slides" : "Play slides"} onClick={() => setPlaying(!playing)} className="grid size-8 place-items-center text-white/80 hover:text-gold">
            {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
          </button>
        )}
      </div>

      <a href="#about" aria-label="Scroll to About Us" className="group absolute -bottom-7 right-5 z-10 grid size-14 place-items-center rounded-full bg-mist sm:right-8 2xl:right-14">
        <span className="grid size-10 place-items-center rounded-full bg-gold text-white transition group-hover:bg-teal">
          <ArrowDown aria-hidden className="size-4.5 animate-bounce" />
        </span>
      </a>
    </section>
  );
}
