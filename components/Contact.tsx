"use client";
import { useState } from "react";
import Image from "next/image";
import { Gavel, GraduationCap, Mail, MapPin, Pencil, Phone, Scale, User } from "lucide-react";
import { ContactLines } from "./Brand";
import { Button, Reveal } from "./ui";

type Status = { state: "idle" | "sending" | "ok" | "error"; message?: string };

function useSubmit(kind: "contact" | "newsletter", thanks: string) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, kind }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.error);
      form.reset();
      setStatus({ state: "ok", message: thanks });
    } catch (err) {
      const message = err instanceof Error && err.message && !(err instanceof TypeError) ? err.message : "Something went wrong. Please try again.";
      setStatus({ state: "error", message });
    }
  };
  return { status, onSubmit };
}

const field = "w-full rounded-[1.75rem] border-2 border-transparent bg-mist py-3.5 pl-6 pr-12 text-ink outline-none transition placeholder:text-body focus:border-gold focus:bg-white";

function Field({ icon: Icon, label, area, ...rest }: { icon: typeof User; label: string; area?: boolean; name: string; type?: string; autoComplete?: string; required?: boolean; maxLength?: number }) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      {area ? <textarea rows={5} placeholder={label} className={`${field} block resize-none`} {...rest} /> : <input placeholder={label} className={field} {...rest} />}
      <Icon aria-hidden className="pointer-events-none absolute right-5 top-4.5 size-5 text-gold" />
    </label>
  );
}

const details = [
  { icon: MapPin, title: "Location", field: "address" },
  { icon: Phone, title: "Phone", field: "phone" },
  { icon: Mail, title: "Email", field: "email" },
] as const;

export function Contact() {
  const { status, onSubmit } = useSubmit("contact", "Thank you. We received your message and will be in touch.");
  return (
    <section id="contact" className="section relative overflow-clip">
      <GraduationCap aria-hidden strokeWidth={0.5} className="absolute left-10 top-1/2 hidden size-36 animate-float text-teal/60 min-[1700px]:block" />
      <Scale aria-hidden strokeWidth={0.5} className="absolute right-10 top-28 hidden size-36 animate-float text-teal/60 [animation-delay:-3s] min-[1700px]:block" />
      <div className="wrap">
        <div className="grid gap-10 rounded-3xl bg-mist p-4 sm:p-8 lg:grid-cols-2 lg:gap-14 lg:p-10">
          <Reveal from="left">
            <form onSubmit={onSubmit} className="flex h-full flex-col gap-5 rounded-2xl bg-teal px-5 py-9 sm:p-10">
              <div className="text-center">
                <p className="font-display text-lg text-white">Have Any Questions?</p>
                <h2 className="mb-3 mt-1 text-3xl text-white lg:text-4xl">Get In Touch With Us</h2>
              </div>
              <Field icon={User} label="Name" name="name" autoComplete="name" required maxLength={120} />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field icon={Mail} label="Email" name="email" type="email" autoComplete="email" required maxLength={200} />
                <Field icon={Phone} label="Phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
              </div>
              <Field icon={Pencil} label="Message" name="message" area required maxLength={4000} />
              <Button disabled={status.state === "sending"} className="mt-auto w-full before:bg-ink">
                {status.state === "sending" ? "Sending…" : "Send Now"}
              </Button>
              <p role="status" className={`text-center text-white ${status.message ? "" : "sr-only"}`}>{status.message}</p>
            </form>
          </Reveal>

          <Reveal from="right" delay={0.1} className="flex flex-col gap-8">
            <ul className="grid gap-5 sm:grid-cols-[auto_auto]">
              {details.map(({ icon: Icon, title, field: f }) => (
                <li key={title} className="group flex gap-4 first:sm:col-span-2">
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-teal text-white transition duration-500 group-hover:rotate-[360deg] group-hover:bg-gold"><Icon aria-hidden className="size-6" /></span>
                  <div>
                    <h3 className="text-xl text-gold-deep">{title}</h3>
                    <ContactLines field={f} />
                  </div>
                </li>
              ))}
            </ul>
            <div className="group relative min-h-[20rem] flex-1 overflow-hidden rounded-3xl sm:min-h-[26.25rem]">
              <Image src="/images/contact.jpg" alt="Smiling attorney in a dark blazer" fill sizes="(min-width: 1024px) 600px, 95vw" className="object-cover object-[50%_60%] transition-transform duration-1000 group-hover:scale-105" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Newsletter() {
  const { status, onSubmit } = useSubmit("newsletter", "Thank you for subscribing.");
  return (
    <section aria-labelledby="news-title" className="relative overflow-clip bg-teal text-white">
      <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[51%] bg-night lg:block">
        <Image src="/images/hero-3.jpg" alt="" fill sizes="51vw" className="object-cover opacity-30" />
      </div>
      <Gavel aria-hidden strokeWidth={0.5} className="absolute -left-4 top-6 hidden size-40 text-white/20 min-[1700px]:block" />
      <div className="wrap relative grid items-center gap-8 py-14 lg:grid-cols-2 lg:gap-24 lg:py-18">
        <Reveal from="left">
          <p className="font-display text-lg">Newsletter</p>
          <h2 id="news-title" className="mt-1 text-[clamp(1.7rem,2.9vw,2.75rem)] leading-tight text-white">Sign Up To Get Latest Updates</h2>
        </Reveal>
        <Reveal from="right">
          <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row sm:gap-0 sm:rounded-full sm:border sm:border-white/40 sm:bg-white/15 sm:backdrop-blur-sm sm:focus-within:border-gold">
            <label className="min-w-0 flex-1">
              <span className="sr-only">Email address</span>
              <input name="email" type="email" required autoComplete="email" placeholder="Enter your email" className="h-14 w-full rounded-full px-6 outline-none placeholder:text-white/85 max-sm:border max-sm:border-white/40 max-sm:bg-white/15 max-sm:focus:border-gold" />
            </label>
            <Button disabled={status.state === "sending"} className="before:bg-ink">Subscribe Now</Button>
          </form>
          <p role="status" className={status.message ? "mt-3 px-2" : "sr-only"}>{status.message}</p>
        </Reveal>
      </div>
    </section>
  );
}
