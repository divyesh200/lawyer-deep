"use client";
import { useState } from "react";
import Image from "next/image";
import { CalendarDays, Landmark, MessageCircle, Quote, Scale, Star, User } from "lucide-react";
import { attorneys, posts, testimonials } from "@/lib/data";
import { Socials } from "./Brand";
import { Arrow, Button, Heading, Modal, Reveal, cardModal, useTrack } from "./ui";

const track = "no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto lg:gap-6";
/** Lets a track inside .wrap run to the screen edge until lg. */
const bleed = "-mx-5 px-5 scroll-px-5 sm:-mx-8 sm:px-8 sm:scroll-px-8 lg:mx-0 lg:scroll-px-0 lg:px-0";

function Arrows({ move, what }: { move: (d: 1 | -1) => void; what: string }) {
  return (
    <div className="flex gap-3 sm:gap-5">
      <Arrow dir={-1} label={`Previous ${what}`} onClick={() => move(-1)} className="bg-gold text-white" />
      <Arrow dir={1} label={`Next ${what}`} onClick={() => move(1)} className="bg-teal text-white" />
    </div>
  );
}

export function Attorneys() {
  const { ref, move } = useTrack();
  return (
    <section id="attorneys" className="section relative overflow-clip bg-night">
      <Image src="/images/team-bg.jpg" alt="" fill sizes="100vw" className="object-cover opacity-45" />
      <div aria-hidden className="absolute inset-0 bg-linear-to-r from-night/70 to-night/85" />
      {/* Left edge lines up with .wrap; the track runs off the right side */}
      <div className="relative flex flex-col gap-12 pl-5 sm:pl-[max(2rem,calc((100vw-86.5rem)/2+2rem))] lg:flex-row lg:items-center lg:gap-16">
        <div className="shrink-0 pr-5 lg:w-[21.25rem] xl:w-[24.375rem]">
          <Heading light eyebrow="Our Attorneys" title="Dedicated Lawyers, Proven Results" />
          <Reveal delay={0.15} className="mt-8"><Button href="#contact">Meet An Attorney</Button></Reveal>
        </div>
        <Reveal from="right" className="relative min-w-0 flex-1">
          <ul ref={ref} tabIndex={0} aria-label="Attorneys" className={track}>
            {attorneys.map((a) => (
              <li key={a.name} className="edge group relative w-[min(76vw,19.5rem)] shrink-0 snap-start overflow-hidden rounded-3xl bg-teal last:mr-5">
                <div className="relative aspect-[312/288] overflow-hidden rounded-b-3xl">
                  <Image src={a.image} alt={`Portrait of ${a.name}`} fill sizes="312px" className="object-cover object-top transition-transform duration-700 group-hover:scale-108" />
                </div>
                <div className="px-4 py-5 text-center text-white">
                  <h3 className="text-xl text-white">{a.name}</h3>
                  <p className="mt-1 text-[0.9375rem]">{a.role}</p>
                </div>
                <div className="absolute inset-0 hidden translate-y-full flex-col items-center justify-center rounded-3xl bg-gold/90 text-white opacity-0 transition duration-500 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:hover)]:flex">
                  <p aria-hidden className="font-display text-xl font-semibold">{a.name}</p>
                  <p aria-hidden className="mt-1 text-[0.9375rem]">{a.role}</p>
                  <Socials className="mt-2 gap-1" item="size-9 rounded-full hover:bg-white hover:text-gold-deep" />
                </div>
              </li>
            ))}
          </ul>
          <Arrow dir={-1} label="Previous attorney" onClick={() => move(-1)} className="absolute! -left-3 top-1/2 -mt-7 bg-gold text-white lg:-left-7" />
          <Arrow dir={1} label="Next attorney" onClick={() => move(1)} className="absolute! right-4 top-1/2 -mt-7 bg-white text-ink lg:right-6" />
        </Reveal>
      </div>
    </section>
  );
}

export function Testimonials() {
  const { ref, move } = useTrack();
  return (
    <section id="testimonials" className="section relative overflow-clip bg-mist">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle,rgb(182_140_90/0.32)_1.5px,transparent_2px)] bg-size-[0.875rem_0.875rem] mask-[radial-gradient(ellipse_30%_45%_at_18%_30%,black,transparent),radial-gradient(ellipse_32%_50%_at_72%_32%,black,transparent),radial-gradient(ellipse_14%_30%_at_34%_85%,black,transparent)]" />
      <div className="wrap relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading eyebrow="Client Testimonials" title="What Our Clients Say" />
          <Arrows move={move} what="testimonial" />
        </div>
        <Reveal className="mt-10">
          <ul ref={ref} tabIndex={0} aria-label="Testimonials" className={`${track} ${bleed}`}>
            {testimonials.map((t, n) => (
              <li key={t.name} className="edge relative w-[92%] shrink-0 snap-start overflow-hidden rounded-3xl bg-white md:w-[78%] p-6 sm:p-9 lg:w-[calc(50%-0.75rem)]">
                <span aria-hidden className={`absolute right-0 top-0 grid h-13 w-14 place-items-center rounded-bl-[1.75rem] sm:h-22 sm:w-27 sm:rounded-bl-[3rem] ${n % 2 ? "bg-teal/20 text-teal" : "bg-teal text-white"}`}>
                  <Quote className="size-7 fill-current sm:size-10" strokeWidth={0} />
                </span>
                <figure>
                  <figcaption className="flex items-center gap-3 pr-10 sm:gap-5 sm:pr-24">
                    <Image src={t.image} alt="" width={80} height={80} className="size-14 rounded-full object-cover sm:size-20" />
                    <div>
                      <p className="font-display text-lg font-semibold text-ink sm:text-2xl">{t.name}</p>
                      <p className="text-[0.9375rem]">{t.role}</p>
                      <p role="img" aria-label="5 out of 5 stars" className="mt-1 flex gap-1">
                        {[1, 2, 3, 4, 5].map((s) => <Star key={s} aria-hidden className="size-4 fill-amber-400 text-amber-400" />)}
                      </p>
                    </div>
                  </figcaption>
                  <blockquote className="mt-6 leading-relaxed">“{t.text}”</blockquote>
                </figure>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function News() {
  const { ref, move } = useTrack();
  const [shown, setShown] = useState(0);
  const [open, setOpen] = useState(false);
  const post = posts[shown];
  return (
    <section id="blog" className="section relative overflow-clip bg-mist">
      <Landmark aria-hidden strokeWidth={0.35} className="absolute -bottom-8 -left-24 hidden size-80 text-ink/20 xl:block" />
      <Scale aria-hidden strokeWidth={0.35} className="absolute -bottom-8 -right-16 hidden size-80 text-ink/20 xl:block" />
      <div className="wrap relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading eyebrow="News & Blog" title="Our News & Updates" />
          <Arrows move={move} what="article" />
        </div>
        <Reveal className="mt-8">
          <ul ref={ref} tabIndex={0} aria-label="Articles" className={`${track} ${bleed} py-3`}>
            {posts.map((p, n) => (
              <li key={p.title} className="w-[86%] shrink-0 snap-start sm:w-[calc(50%-0.625rem)] lg:w-[calc((100%-3rem)/3)]">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-b-4 border-gold bg-white transition duration-500 hover:-translate-y-2 hover:border-teal">
                  <div className="relative aspect-[424/325] overflow-hidden rounded-b-3xl">
                    <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 430px, (min-width: 640px) 50vw, 86vw" className="object-cover transition-transform duration-700 group-hover:scale-108" />
                  </div>
                  <div className="p-6 lg:p-7">
                    <p className="mb-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                      <span className="flex items-center gap-1.5"><User aria-hidden className="size-4 text-gold" />By {p.author}</span>
                      <span className="flex items-center gap-1.5"><CalendarDays aria-hidden className="size-4 text-gold" />{p.date}</span>
                      <span className="flex items-center gap-1.5"><MessageCircle aria-hidden className="size-4 text-gold" />{p.comments} Comments</span>
                    </p>
                    <h3 className="text-xl leading-snug transition-colors duration-300 group-hover:text-gold-deep lg:text-2xl">
                      <button type="button" onClick={() => { setShown(n); setOpen(true); }} className="text-left after:absolute after:inset-0">{p.title}</button>
                    </h3>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} label={post.title} className={cardModal}>
        <Image src={post.image} alt="" width={900} height={690} sizes="640px" className="aspect-[2/1] w-full object-cover" />
        <div className="space-y-4 p-7 leading-relaxed sm:p-10">
          <h3 className="text-2xl leading-snug sm:text-3xl">{post.title}</h3>
          {post.body.map((b) => <p key={b}>{b}</p>)}
        </div>
      </Modal>
    </section>
  );
}
