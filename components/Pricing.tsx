import { CircleCheck, Gavel, Landmark, Scale, ScrollText, Shield, University } from "lucide-react";
import { plans } from "@/lib/data";
import { Button, Heading, Reveal } from "./ui";

const partners = [
  { icon: Scale, name: "Law Office", note: "Est. 1987" },
  { icon: Landmark, name: "Legal Service", note: "Est. 1987" },
  { icon: University, name: "Lawyer & Friends", note: "Attorneys" },
  { icon: Shield, name: "Crown Counsel", note: "Since 1990" },
  { icon: Gavel, name: "Verdict Group", note: "Legal Service" },
  { icon: ScrollText, name: "Charter Law", note: "Notary" },
];

export function Partners() {
  return (
    <section aria-label="Partners" className="group overflow-hidden bg-teal py-10 text-white lg:py-14">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex min-w-[100vw] shrink-0 items-center justify-around">
            {partners.map(({ icon: Icon, name, note }) => (
              <li key={name} className="flex items-center gap-4 px-8 opacity-85 transition-opacity hover:opacity-100 lg:px-12">
                <Icon aria-hidden strokeWidth={1.2} className="size-12 lg:size-14" />
                <span className="flex flex-col whitespace-nowrap">
                  <span className="font-display text-xl font-semibold uppercase">{name}</span>
                  <span className="border-t border-white/50 pt-1 text-xs tracking-[0.18em]">{note}</span>
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="section overflow-clip bg-night">
      <div className="wrap">
        <Heading light center eyebrow="Pricing Plan" title="Customized Plans Just For You" />
        <ul className="mx-auto mt-12 grid gap-5 lg:grid-cols-3 lg:gap-6">
          {plans.map((p, n) => (
            <li key={p.name}>
              <Reveal delay={n * 0.14} className="h-full">
                <article className={`edge h-full items-center gap-10 rounded-3xl p-6 sm:max-lg:grid sm:max-lg:grid-cols-2 transition-transform duration-500 hover:-translate-y-3 sm:p-9 lg:p-7 xl:p-10 ${p.featured ? "bg-teal text-white" : "bg-white"}`}>
                  <div>
                    <h3 className={`text-[1.75rem] xl:text-4xl ${p.featured ? "text-white" : ""}`}>{p.name}</h3>
                    <p className="mt-3 leading-relaxed">{p.text}</p>
                    <p className="my-6 flex items-start font-display">
                      <span className={`flex items-start font-semibold ${p.featured ? "" : "text-gold-deep"}`}>
                        <span className="mr-2 text-3xl">$</span><span className="text-6xl leading-none">{p.price}</span>
                      </span>
                      <span className={`ml-3 self-end font-sans ${p.featured ? "" : "text-ink"}`}>/month</span>
                    </p>
                    <Button href="#contact" tone={p.featured ? "gold" : "teal"} className="w-full">Get Started</Button>
                  </div>
                  <ul className="mt-6 divide-y sm:max-lg:mt-0 divide-current/15">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3 py-3.5">
                        <CircleCheck aria-hidden className={`mt-0.5 size-5 shrink-0 fill-gold ${p.featured ? "text-teal" : "text-white"}`} />{f}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
