import { contact } from "@/lib/data";

export function Emblem({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M32 4c6 5 13 7 21 7v9M11 20v-9c8 0 15-2 21-7M11 44c2 8 11 13 21 17 10-4 19-9 21-17" />
      <path d="M32 14v32M24 50h16M27 46h10M12 24c8 0 14-4 20-4s12 4 20 4" />
      <path d="M12 24 5 38h14zM52 24l-7 14h14zM5 38c1 5 13 5 14 0M45 38c1 5 13 5 14 0" />
    </svg>
  );
}

export function Logo({ light, stacked }: { light?: boolean; stacked?: boolean }) {
  return (
    <a
      href="#home"
      aria-label="Ensaf Justice Law, home"
      className={`inline-flex items-center gap-2.5 ${stacked ? "flex-col" : ""} ${light ? "text-white" : "text-ink"}`}
    >
      <Emblem className={stacked ? "size-16 text-gold" : `size-11 xl:size-14 ${light ? "text-gold" : "text-teal"}`} />
      <span className={`flex flex-col leading-none ${stacked ? "items-center" : ""}`}>
        <span className="font-display text-[1.625rem] font-semibold xl:text-[2rem]">ENSAF</span>
        <span className="mt-1 text-[0.625rem] tracking-[0.24em] opacity-80">JUSTICE LAW</span>
      </span>
    </a>
  );
}

/** Round seal with text that slowly rotates around the emblem. */
export function Seal({ id, className = "" }: { id: string; className?: string }) {
  return (
    <div aria-hidden className={`relative grid size-24 place-items-center rounded-full border border-white/50 bg-teal text-white shadow-xl lg:size-30 ${className}`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow">
        <path id={id} d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" fill="none" />
        <text fill="currentColor" fontSize="10.5">
          <textPath href={`#${id}`} textLength="228">Best Lawyer For You • Since 1982 •</textPath>
        </text>
      </svg>
      <span className="grid size-[56%] place-items-center rounded-full border border-white/25">
        <Emblem className="size-3/5 text-gold" />
      </span>
    </div>
  );
}

const networks = [
  { name: "Facebook", href: "https://www.facebook.com", d: "M14 8.5V6.6c0-.9.6-1.1 1-1.1h2.6V1.2L14 1.1c-4 0-4.9 3-4.9 4.9v2.5H6.5V13h2.6v10H14V13h3.4l.5-4.5z" },
  { name: "Twitter", href: "https://twitter.com", d: "M23 5.1c-.8.4-1.7.6-2.6.7.9-.6 1.6-1.4 2-2.5-.9.5-1.9.9-2.9 1.1a4.5 4.5 0 0 0-7.7 4.1A12.8 12.8 0 0 1 2.5 3.8a4.5 4.5 0 0 0 1.4 6c-.7 0-1.4-.2-2-.6 0 2.2 1.5 4.1 3.6 4.5-.7.2-1.3.2-2 .1.6 1.8 2.2 3.1 4.2 3.1A9.1 9.1 0 0 1 1 18.8a12.8 12.8 0 0 0 19.7-11.4c.9-.6 1.7-1.4 2.3-2.3z" },
  { name: "YouTube", href: "https://www.youtube.com", d: "M22.5 6.7a2.8 2.8 0 0 0-2-2C18.8 4.2 12 4.2 12 4.2s-6.8 0-8.5.5a2.8 2.8 0 0 0-2 2C1 8.4 1 12 1 12s0 3.6.5 5.3a2.8 2.8 0 0 0 2 2c1.7.5 8.5.5 8.5.5s6.8 0 8.5-.5a2.8 2.8 0 0 0 2-2c.5-1.7.5-5.3.5-5.3s0-3.6-.5-5.3zM9.8 15.3V8.7l5.7 3.3z" },
  { name: "LinkedIn", href: "https://www.linkedin.com", d: "M2.5 8.5h4V22h-4zM4.5 2a2.3 2.3 0 1 1 0 4.7 2.3 2.3 0 0 1 0-4.7zM9 8.5h3.8v1.9c.6-1.1 1.9-2.2 3.9-2.2 4.1 0 4.9 2.7 4.9 6.2V22h-4v-6.7c0-1.6 0-3.6-2.2-3.6s-2.5 1.7-2.5 3.5V22H9z" },
];

export function Socials({ className = "", item }: { className?: string; item: string }) {
  return (
    <ul className={`flex ${className}`}>
      {networks.map((n) => (
        <li key={n.name}>
          <a href={n.href} target="_blank" rel="noreferrer" aria-label={n.name} className={`grid place-items-center transition duration-300 ${item}`}>
            <svg viewBox="0 0 24 24" aria-hidden className="size-4" fill="currentColor"><path d={n.d} /></svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ContactLines({ field }: { field: "address" | "phone" | "email" }) {
  const href = { address: contact.map, phone: contact.tel, email: contact.mailto }[field];
  return (
    <a href={href} className={`inline-block py-1 transition-colors hover:text-gold ${field === "address" ? "" : "whitespace-nowrap"}`} {...(field === "address" ? { target: "_blank", rel: "noreferrer" } : {})}>
      {contact[field]}
    </a>
  );
}
