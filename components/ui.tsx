import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { Waveform } from "./Waveform";

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="grain relative overflow-hidden bg-ink pt-40 pb-20 text-paper md:pt-48 md:pb-28">
      <div className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-gold/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 hidden w-1/2 opacity-30 md:block">
        <Waveform bars={48} className="h-24" />
      </div>
      <div className="container-x relative">
        <p className="eyebrow mb-6">{eyebrow}</p>
        <h1 className="max-w-4xl font-display text-5xl leading-[1.02] font-light tracking-tight md:text-7xl">
          {title}
        </h1>
        {intro && <div className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/75">{intro}</div>}
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "dark",
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Reveal className={`max-w-3xl ${className}`}>
      <p className="eyebrow mb-5">{eyebrow}</p>
      <h2
        className={`font-display text-4xl leading-[1.08] font-light tracking-tight md:text-5xl ${
          tone === "light" ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-6 text-lg leading-relaxed ${tone === "light" ? "text-paper/70" : "text-ink/70"}`}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M4 10h12m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CtaBand({
  title = "Join the kin.",
  body = "Be first to hear new episodes, and help shape the conversations we have next.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="container-x">
        <Reveal className="grain relative overflow-hidden rounded-3xl bg-gold px-8 py-16 text-ink md:px-16 md:py-20">
          <div className="pointer-events-none absolute right-8 -bottom-8 w-1/2 opacity-25">
            <Waveform bars={40} className="h-40 justify-end" color="bg-ink" />
          </div>
          <div className="relative max-w-2xl">
            <h2 className="font-display text-4xl leading-tight font-light md:text-6xl">{title}</h2>
            <p className="mt-5 text-lg text-ink/80">{body}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/community#join" className="btn btn-ink">
                Join the community <Arrow />
              </Link>
              <Link href="/guest" className="btn btn-ghost-dark">
                Share your story
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
