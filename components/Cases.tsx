"use client";
import { useState } from "react";
import Image from "next/image";
import { Eye } from "lucide-react";
import { cases } from "@/lib/data";
import { Arrow, Heading, Modal, Reveal } from "./ui";

// Desktop: 13-column mosaic, two rows of four.
const spans = ["lg:col-span-3", "lg:col-span-4", "lg:col-span-3", "lg:col-span-3", "lg:col-span-3", "lg:col-span-3", "lg:col-span-4", "lg:col-span-3"];

export default function Cases() {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const go = (d: number) => setI((i + d + cases.length) % cases.length);
  const c = cases[i];

  return (
    <section id="cases" className="section overflow-clip">
      <div className="wrap">
        <Heading center eyebrow="Case Study" title="Attorney Legal Excellence In Action" />
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-13 lg:gap-6">
          {cases.map((k, n) => (
            <li key={k.title} className={spans[n]}>
              <Reveal from="zoom" delay={(n % 4) * 0.1}>
                <button
                  type="button"
                  onClick={() => { setI(n); setOpen(true); }}
                  className="group relative block h-44 w-full overflow-hidden rounded-2xl text-left sm:h-60 sm:rounded-3xl lg:h-66"
                >
                  <Image src={k.image} alt="" fill sizes="(min-width: 1024px) 430px, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <span aria-hidden className="absolute inset-0 bg-linear-to-t from-night via-night/70 via-35% to-transparent to-80% [@media(hover:hover)]:hidden" />
                  <span aria-hidden className="absolute inset-0 bg-night/85 opacity-0 transition-opacity duration-500 group-focus-visible:opacity-100 group-hover:opacity-100" />
                  <span className="absolute inset-0 flex flex-col items-center justify-end gap-1 p-4 text-center text-white transition duration-500 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 sm:p-7 [@media(hover:hover)]:translate-y-5 [@media(hover:hover)]:opacity-0">
                    <Eye aria-hidden className="mb-auto mt-[22%] size-6 opacity-0 transition-opacity group-hover:opacity-100 max-sm:hidden" />
                    <span className="font-display font-semibold leading-tight sm:text-xl">{k.title}</span>
                    <span className="text-xs sm:text-[0.9375rem]">{k.area}</span>
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} label="Case study photo" className="m-auto w-[min(57.5rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] rounded-3xl">
        <Image src={c.image} alt={c.title} width={1000} height={700} sizes="920px" className="aspect-[10/7] max-h-[70dvh] w-full bg-teal/20 object-cover" />
        <div className="flex items-center justify-between gap-4 p-5 sm:px-8">
          <div aria-live="polite">
            <h3 className="text-xl sm:text-2xl">{c.title}</h3>
            <p className="text-[0.9375rem]">{c.area}</p>
          </div>
          <div className="flex gap-3">
            <Arrow dir={-1} label="Previous case" onClick={() => go(-1)} className="bg-gold text-white" />
            <Arrow dir={1} label="Next case" onClick={() => go(1)} className="bg-teal text-white" />
          </div>
        </div>
      </Modal>
    </section>
  );
}
