"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, useInView, useReducedMotion } from "motion/react";
import { Award, CircleCheck, GraduationCap, Scale, UserRoundCheck, UsersRound } from "lucide-react";
import { Seal } from "./Brand";
import { Button, Heading, Reveal, ease } from "./ui";

const points = [
  "Committed to excellence in legal practice.",
  "Act with honesty and uphold ethical principles.",
  "Meeting clients’ needs is our priority.",
];

const zoom = "object-cover transition-transform duration-1000 hover:scale-108";

export function About() {
  return (
    <section id="about" className="section relative overflow-clip bg-mist pb-44! lg:pb-56!">
      <Scale aria-hidden strokeWidth={0.35} className="absolute -left-20 bottom-10 hidden size-96 text-ink/15 xl:block" />
      <GraduationCap aria-hidden strokeWidth={0.4} className="absolute right-6 top-16 hidden size-40 animate-float text-ink/30 xl:block 2xl:right-14" />

      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.35fr_1fr] xl:gap-20">
        <div className="relative grid grid-cols-[0.88fr_1fr] gap-3 sm:gap-6">
          <Reveal from="left" className="relative row-span-2">
            <div aria-hidden className="absolute -left-3 -top-3 bottom-16 right-8 rounded-tl-[5.625rem] border border-b-0 border-gold sm:-left-6 sm:-top-6" />
            <div className="relative h-full min-h-[21.25rem] overflow-hidden rounded-b-[3.75rem] rounded-tl-[3.75rem] sm:min-h-[33.75rem] sm:rounded-b-[6rem] sm:rounded-tl-[6rem]">
              <Image src="/images/about-1.jpg" alt="Lady Justice statue with raised scales" fill sizes="(min-width: 1024px) 330px, 45vw" className={zoom} />
            </div>
          </Reveal>
          <Reveal from="right" delay={0.12} className="relative overflow-hidden rounded-[3rem] sm:rounded-[5.625rem]">
            <Image src="/images/about-2.jpg" alt="Attorney smiling beside an office window" fill sizes="(min-width: 1024px) 370px, 50vw" className={zoom} />
          </Reveal>
          <Reveal from="right" delay={0.24} className="relative overflow-hidden rounded-[3rem] sm:rounded-[5.625rem]">
            <Image src="/images/about-3.jpg" alt="Stack of leather-bound books on a desk" fill sizes="(min-width: 1024px) 370px, 50vw" className={zoom} />
          </Reveal>
          <Seal id="seal-about" className="absolute! left-[47%] top-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>

        <div>
          <Heading eyebrow="About Us" title="A Legacy Of Legal Excellence" />
          <Reveal delay={0.1}>
            <p className="mt-5 leading-relaxed">
              Our team of experienced attorneys has a diverse range of expertise, covering a wide spectrum of
              legal areas. We specialize in corporate law and family law.
            </p>
          </Reveal>
          <ul className="mt-7 space-y-3.5">
            {points.map((p, n) => (
              <li key={p}>
                <Reveal from="right" delay={0.15 + n * 0.1} className="flex gap-3">
                  <CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0 fill-gold text-mist" />
                  {p}
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal delay={0.4} className="mt-9">
            <Button href="#attorneys">More About</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const stats = [
  { icon: Scale, value: 10, label: "Cases Done" },
  { icon: UserRoundCheck, value: 10, label: "Expert Attorneys" },
  { icon: UsersRound, value: 10, label: "Happy Clients" },
  { icon: Award, value: 10, label: "Awards Won" },
];

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!seen || reduce) return;
    const run = animate(0, to, {
      duration: 1.8,
      ease,
      onUpdate: (v) => { if (ref.current) ref.current.textContent = String(Math.round(v)); },
    });
    return () => run.stop();
  }, [seen, reduce, to]);
  return <span ref={ref} className="tabular-nums lining-nums">{to}</span>;
}

export function Stats() {
  return (
    <div className="wrap relative z-10 -mt-24 lg:-mt-28">
      <Reveal from="right" delay={0.2} className="pointer-events-none absolute bottom-24 right-0 hidden w-[23.75rem] xl:block 2xl:-right-36 2xl:w-[27.5rem]">
        <Image src="/images/gavel.webp" alt="" width={683} height={402} className="h-auto w-full drop-shadow-2xl" />
      </Reveal>
      <Reveal className="relative">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-10 rounded-3xl bg-gold px-5 py-10 text-white sm:px-10 lg:grid-cols-4 lg:divide-x lg:divide-white/20 lg:py-18">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="group flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-4 sm:text-left">
              <Icon aria-hidden strokeWidth={1.1} className="size-12 shrink-0 transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-110 lg:size-15" />
              <div className="flex flex-col-reverse">
                <dt className="text-sm sm:text-base">{label}</dt>
                <dd className="font-display text-3xl font-semibold lg:text-[2.4rem]"><Count to={value} />k+</dd>
              </div>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  );
}
