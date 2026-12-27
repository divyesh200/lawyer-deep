"use client";
import { useState } from "react";
import { ArrowRight, Bandage, BriefcaseBusiness, CircleCheck, Gavel, House, ShieldPlus, UsersRound } from "lucide-react";
import { services } from "@/lib/data";
import { Button, Heading, Modal, Reveal, cardModal } from "./ui";

const icons = { gavel: Gavel, briefcase: BriefcaseBusiness, users: UsersRound, house: House, bandage: Bandage, shield: ShieldPlus };

// Highlighted while no other card is hovered or focused.
const FEATURED = 1;

export default function Services() {
  const [shown, setShown] = useState(0);
  const [open, setOpen] = useState(false);
  const [lit, setLit] = useState(FEATURED);
  const detail = services[shown];

  return (
    <section id="services" className="section overflow-clip">
      <div className="wrap">
        <Heading center eyebrow="What We Do" title="Legal Services We Offer" />
        <ul onPointerLeave={() => setLit(FEATURED)} className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((s, n) => {
            const Icon = icons[s.icon];
            return (
              <li key={s.title}>
                <Reveal delay={(n % 3) * 0.12} className="h-full">
                  <article
                    data-on={n === lit}
                    onPointerEnter={() => setLit(n)}
                    onFocus={() => setLit(n)}
                    className="edge group relative flex h-full flex-col items-start overflow-hidden rounded-3xl bg-mist p-6 sm:p-7 transition duration-500 hover:-translate-y-2 hover:shadow-2xl data-[on=true]:bg-teal lg:p-9">
                    <Icon aria-hidden strokeWidth={0.7} className="absolute -right-5 -top-5 size-40 text-ink/8 max-sm:hidden transition duration-700 group-data-[on=true]:-rotate-8 group-data-[on=true]:scale-110 group-data-[on=true]:text-white/12" />
                    <div className="flex items-center gap-4 sm:block">
                      <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white text-gold transition duration-500 group-data-[on=true]:bg-gold group-data-[on=true]:text-white sm:size-18">
                        <Icon aria-hidden strokeWidth={1.3} className="size-7 sm:size-8" />
                      </span>
                      <h3 className="text-[1.35rem] transition-colors duration-500 group-data-[on=true]:text-white sm:mt-6 sm:text-2xl">{s.title}</h3>
                    </div>
                    <p className="mb-5 mt-4 sm:mb-6 sm:mt-3 leading-relaxed transition-colors duration-500 group-data-[on=true]:text-white/90">{s.text}</p>
                    <button
                      type="button"
                      aria-label={`Read more about ${s.title}`}
                      onClick={() => { setShown(n); setOpen(true); }}
                      className="mt-auto inline-flex items-center gap-2 font-medium text-ink transition-colors duration-500 after:absolute after:inset-0 group-data-[on=true]:text-white"
                    >
                      Read More <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-data-[on=true]:translate-x-1.5" />
                    </button>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} label={detail.title} className={cardModal}>
        <div className="p-7 sm:p-10">
          <h3 className="pr-14 text-3xl">{detail.title}</h3>
          <p className="mt-4 leading-relaxed">{detail.text}</p>
          <ul className="mb-8 mt-6 space-y-3">
            {detail.points.map((p) => (
              <li key={p} className="flex gap-3 text-ink"><CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0 fill-gold text-white" />{p}</li>
            ))}
          </ul>
          <Button href="#contact" onClick={() => setOpen(false)}>Free Consultation</Button>
        </div>
      </Modal>
    </section>
  );
}
