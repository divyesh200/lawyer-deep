"use client";
import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

export const ease = [0.22, 1, 0.36, 1] as const;

const offsets = {
  up: { y: 44 },
  left: { x: -56 },
  right: { x: 56 },
  zoom: { scale: 0.92 },
};

/** Fades content in once, the first time it scrolls into view. */
export function Reveal({
  from = "up",
  delay = 0,
  className,
  children,
}: {
  from?: keyof typeof offsets;
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      data-reveal=""
      className={className}
      initial={{ opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

const tones = {
  gold: "bg-gold text-white before:bg-teal",
  teal: "bg-teal text-white before:bg-gold",
};

const buttonClass =
  "group relative isolate inline-flex min-h-13 items-center justify-center gap-2.5 overflow-hidden rounded-full px-8 py-3 text-[0.9375rem] font-medium transition-transform duration-300 active:scale-[0.97] disabled:opacity-60 " +
  "before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:rounded-full before:transition-transform before:duration-500 before:ease-out hover:before:scale-x-100";

type ButtonProps = {
  href?: string;
  tone?: keyof typeof tones;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
};

/** Link when given `href`, submit button otherwise. */
export function Button({ href, tone = "gold", className = "", onClick, disabled, children }: ButtonProps) {
  const cls = `${buttonClass} ${tones[tone]} ${className}`;
  const inner = (
    <>
      {children}
      <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </>
  );
  return href ? (
    <a href={href} onClick={onClick} className={cls}>{inner}</a>
  ) : (
    <button type="submit" disabled={disabled} onClick={onClick} className={cls}>{inner}</button>
  );
}

export function Heading({
  eyebrow,
  title,
  light,
  center,
}: {
  eyebrow: string;
  title: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "mx-auto text-center" : ""}>
      <p className={`eyebrow ${light ? "text-gold" : ""}`}>{eyebrow}</p>
      <h2 className={`title mt-2 ${light ? "text-white" : ""}`}>{title}</h2>
    </Reveal>
  );
}

/** Horizontal scroll-snap track. Swipe on touch; arrows wrap at the ends. */
export function useTrack() {
  const ref = useRef<HTMLUListElement>(null);
  const move = (dir: 1 | -1) => {
    const el = ref.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const step = first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    const max = el.scrollWidth - el.clientWidth;
    const atEnd = dir === 1 ? el.scrollLeft >= max - 4 : el.scrollLeft <= 4;
    const left = atEnd ? (dir === 1 ? 0 : max) : el.scrollLeft + dir * step;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left, behavior: still ? "auto" : "smooth" });
  };
  return { ref, move };
}

export function Arrow({
  dir,
  label,
  onClick,
  className = "",
}: {
  dir: 1 | -1;
  label: string;
  onClick: () => void;
  className?: string;
}) {
  const Icon = dir === 1 ? ArrowRight : ArrowLeft;
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`grid size-12 shrink-0 place-items-center rounded-full transition duration-300 hover:scale-110 active:scale-95 lg:size-14 ${className}`}
    >
      <Icon aria-hidden className="size-4.5" />
    </button>
  );
}

/** Native modal dialog: focus trap, Escape and backdrop click included. */
export function Modal({
  open,
  onClose,
  label,
  className = "",
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`overflow-y-auto overscroll-contain bg-white p-0 text-body ${className}`}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-white text-ink shadow-md transition hover:rotate-90 hover:bg-gold hover:text-white"
      >
        <X aria-hidden className="size-5" />
      </button>
      {children}
    </dialog>
  );
}

export const cardModal = "m-auto w-[min(40rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] rounded-3xl";
