"use client";
import { useEffect, useState } from "react";
import { ChevronDown, Mail, MapPin, Menu, Phone, Search } from "lucide-react";
import { contact, nav, posts, services } from "@/lib/data";
import { Logo, Socials } from "./Brand";
import { Button, Modal } from "./ui";

const targets = [
  ...nav.flatMap((n) => [{ label: n.label, href: n.href, kind: "Section" }, ...(n.items ?? []).map((i) => ({ ...i, kind: "Section" }))]),
  ...services.map((s) => ({ label: s.title, href: "#services", kind: "Practice area" })),
  ...posts.map((p) => ({ label: p.title, href: "#blog", kind: "Article" })),
].filter((t) => t.label !== "Pages");

const iconButton =
  "grid size-11 shrink-0 place-items-center rounded-full border border-black/10 text-ink transition duration-300 hover:border-gold hover:bg-gold hover:text-white xl:size-14";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });

    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => seen.observe(s));

    return () => {
      removeEventListener("scroll", onScroll);
      seen.disconnect();
    };
  }, []);

  const isActive = (n: (typeof nav)[number]) =>
    n.href === active || !!n.items?.some((i) => i.href === active);
  const results = targets.filter((t) => t.label.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <header className={`sticky top-0 z-50 bg-white transition-shadow duration-300 xl:-top-[3.125rem] ${scrolled ? "shadow-[0_0.5rem_1.875rem_rgb(0_27_24/0.12)]" : ""}`}>
      <div className="flex">
        <div className="hidden w-[15.625rem] shrink-0 place-items-center bg-cream xl:grid 2xl:w-[18.75rem]">
          <div className={`transition-transform duration-300 ${scrolled ? "translate-y-[1.5625rem]" : ""}`}>
            <Logo />
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="hidden h-[3.125rem] items-center justify-between bg-teal px-10 text-sm text-white xl:flex">
            <ul className="flex items-center divide-x divide-white/40 [&>li]:px-6 [&>li:first-child]:pl-0">
              <li><a href={contact.tel} className="flex items-center gap-2 transition-colors hover:text-gold"><Phone aria-hidden className="size-4" />{contact.phone}</a></li>
              <li><a href={contact.mailto} className="flex items-center gap-2 transition-colors hover:text-gold"><Mail aria-hidden className="size-4" />{contact.email}</a></li>
              <li><a href={contact.map} target="_blank" rel="noreferrer" className="flex items-center gap-2 transition-colors hover:text-gold"><MapPin aria-hidden className="size-4" />{contact.address}</a></li>
            </ul>
            <Socials className="gap-2" item="size-8 hover:text-gold" />
          </div>

          <div className="flex h-[4.75rem] items-center [@media(max-height:480px)]:h-[3.75rem] justify-between gap-4 px-5 sm:px-8 xl:h-[6.25rem] xl:px-10">
            <div className="xl:hidden"><Logo /></div>

            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex gap-7 2xl:gap-9">
                {nav.map((n) => (
                  <li key={n.label} className="group relative">
                    <a
                      href={n.href}
                      aria-current={isActive(n) ? "true" : undefined}
                      className={`flex items-center gap-1 py-4 font-medium transition-colors hover:text-gold-deep ${isActive(n) ? "text-gold-deep" : "text-ink"}`}
                    >
                      {n.label}
                      {n.items && <ChevronDown aria-hidden className="size-4 transition-transform duration-300 group-hover:rotate-180" />}
                    </a>
                    {n.items && (
                      <ul className="invisible absolute left-0 top-full w-56 translate-y-3 rounded-2xl bg-white p-2 opacity-0 shadow-xl transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                        {n.items.map((i) => (
                          <li key={i.label}>
                            <a href={i.href} className="block rounded-xl px-4 py-2.5 text-ink transition hover:bg-teal hover:pl-6 hover:text-white">{i.label}</a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2.5 sm:gap-4 xl:gap-5">
              <button type="button" aria-label="Search" onClick={() => setSearch(true)} className={iconButton}><Search aria-hidden className="size-5" /></button>
              <Button href="#contact" className="max-md:hidden">Free Consultation</Button>
              <button type="button" aria-label="Open menu" onClick={() => setMenu(true)} className={iconButton}><Menu aria-hidden className="size-5" /></button>
            </div>
          </div>
        </div>
      </div>

      <Modal
        open={menu}
        onClose={() => setMenu(false)}
        label="Menu"
        className="ml-auto mr-0 h-dvh max-h-none w-[min(25rem,88vw)] [--from:translateX(100%)]"
      >
        <div className="flex min-h-full flex-col gap-8 p-7 sm:p-9">
          <Logo />
          <nav aria-label="Menu">
            <ul className="divide-y divide-black/10 border-y border-black/10">
              {nav.flatMap((n) => n.items ?? [n]).map((n) => (
                <li key={n.label}>
                  <a href={n.href} onClick={() => setMenu(false)} className="block py-3 font-medium text-ink transition-all hover:pl-2 hover:text-gold-deep">{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <Button href="#contact" onClick={() => setMenu(false)}>Free Consultation</Button>
          <ul className="space-y-3 text-[0.9375rem]">
            <li><a href={contact.tel} className="flex gap-3"><Phone aria-hidden className="size-5 shrink-0 text-gold" />{contact.phone}</a></li>
            <li><a href={contact.mailto} className="flex gap-3"><Mail aria-hidden className="size-5 shrink-0 text-gold" />{contact.email}</a></li>
            <li><a href={contact.map} target="_blank" rel="noreferrer" className="flex gap-3"><MapPin aria-hidden className="size-5 shrink-0 text-gold" />{contact.address}</a></li>
          </ul>
          <Socials className="mt-auto gap-3" item="size-11 rounded-full bg-teal text-white hover:bg-gold" />
        </div>
      </Modal>

      <Modal
        open={search}
        onClose={() => setSearch(false)}
        label="Search"
        className="mx-auto mb-auto mt-[12vh] max-h-[76dvh] w-[min(38.75rem,calc(100vw-2rem))] rounded-3xl"
      >
        <div className="p-6 pt-5 sm:p-8 sm:pt-6">
          <label htmlFor="q" className="font-display text-2xl font-semibold text-ink">Search</label>
          <input
            id="q"
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try “family” or “pricing”"
            className="mt-5 w-full rounded-full bg-mist px-6 py-4 text-ink outline-gold placeholder:text-body"
          />
          <ul className="mt-4">
            {results.map((r) => (
              <li key={r.kind + r.label}>
                <a href={r.href} onClick={() => setSearch(false)} className="flex items-center justify-between gap-4 rounded-xl px-4 py-2.5 text-ink transition hover:bg-mist">
                  <span>{r.label}</span><span className="shrink-0 text-sm text-body">{r.kind}</span>
                </a>
              </li>
            ))}
          </ul>
          {!results.length && <p className="px-4 py-3">Nothing matches “{query}”. Try a practice area.</p>}
        </div>
      </Modal>
    </header>
  );
}
