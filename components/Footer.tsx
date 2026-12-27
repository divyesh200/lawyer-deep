import { Mail, MapPin, Phone, Scale } from "lucide-react";
import { services } from "@/lib/data";
import { ContactLines, Logo, Socials } from "./Brand";
import { Reveal } from "./ui";

const pages = [
  ["About Us", "#about"],
  ["Our Blog", "#blog"],
  ["Our Team", "#attorneys"],
  ["Contact Us", "#contact"],
  ["Pricing Plans", "#pricing"],
  ["Testimonials", "#testimonials"],
];

function Links({ title, items }: { title: string; items: string[][] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-xl text-white">{title}</h2>
      <ul className="mt-3">
        {items.map(([label, href]) => (
          <li key={label}><a href={href} className="inline-block py-1.5 transition-all duration-300 hover:translate-x-1.5 hover:text-gold">{label}</a></li>
        ))}
      </ul>
    </nav>
  );
}

const details = [
  { icon: MapPin, title: "Location", field: "address" },
  { icon: Phone, title: "Phone", field: "phone" },
  { icon: Mail, title: "Email", field: "email" },
] as const;

export default function Footer() {
  return (
    <footer className="relative overflow-clip bg-night text-white/75">
      <Scale aria-hidden strokeWidth={0.35} className="absolute -left-20 bottom-10 hidden size-80 text-white/12 xl:block" />
      <Reveal className="wrap relative grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-3 lg:py-28 xl:grid-cols-[0.8fr_1.1fr_2fr_1.2fr] xl:gap-x-0 xl:divide-x xl:divide-white/10 xl:[&>*]:px-10 xl:[&>*:first-child]:pl-0 xl:[&>*:last-child]:pr-0">
        <Links title="Pages" items={pages} />
        <Links title="Services" items={services.map((s) => [s.title, "#services"])} />
        <div className="col-span-2 flex flex-col items-center text-center max-xl:order-first md:col-span-3 xl:col-span-1">
          <Logo light stacked />
          <p className="mt-6 max-w-[26.25rem] leading-relaxed">
            Ensaf is a Saudi Arabian law firm founded in 1982. They offer a wide range of legal services, including
            corporate law and commercial law.
          </p>
          <Socials className="mt-7 gap-3" item="size-11 rounded-full bg-white/15 text-white hover:-translate-y-1 hover:bg-gold" />
        </div>
        <ul className="col-span-2 grid gap-6 sm:max-md:grid-cols-2 md:col-span-1">
          {details.map(({ icon: Icon, title, field }) => (
            <li key={title} className="flex gap-4">
              <span className="grid size-13 shrink-0 place-items-center rounded-full bg-white/10 text-gold"><Icon aria-hidden className="size-5.5" /></span>
              <div>
                <h2 className="text-xl text-white">{title}</h2>
                <ContactLines field={field} />
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
      <p className="relative bg-teal px-5 py-5 text-center text-[0.9375rem] text-white">
        Copyright © {new Date().getFullYear()} <span className="text-[#e3bd8c]">Ensaf.</span> All Rights Reserved.
      </p>
    </footer>
  );
}
