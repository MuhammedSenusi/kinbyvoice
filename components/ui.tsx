import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Reveal } from "./Reveal";
import { Waveform } from "./Waveform";
import { SplitText } from "./motion";

function Title({ title, accent, accentClass }: { title: string; accent?: string; accentClass: string }) {
  const n = title.split(" ").length;
  return (
    <>
      <SplitText text={title} />
      {accent && (
        <>
          {" "}
          <em className={accentClass}>
            <SplitText text={accent} start={n} />
          </em>
        </>
      )}
    </>
  );
}

export function PageHero({
  eyebrow,
  title,
  accent,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  /** Optional closing phrase, set in gold italics. */
  accent?: string;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="grain relative overflow-hidden bg-ink pt-40 pb-20 text-paper md:pt-52 md:pb-28">
      <div className="pointer-events-none absolute -top-32 -right-24 h-[30rem] w-[30rem] animate-drift rounded-full bg-gold/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 left-1/4 h-[22rem] w-[22rem] animate-drift-slow rounded-full bg-ink-3/80 blur-[110px]" />
      <div className="pointer-events-none absolute right-0 bottom-0 hidden w-1/2 opacity-25 md:block">
        <Waveform bars={56} className="h-24 justify-end" />
      </div>
      <Reveal group className="container-x relative">
        <p className="eyebrow rv mb-6 flex items-center gap-3">
          <span className="rule inline-block h-px w-10 bg-gold" />
          {eyebrow}
        </p>
        <h1 className="max-w-5xl font-display text-5xl leading-[1.02] font-light tracking-tight md:text-7xl lg:text-[5.5rem]">
          <Title title={title} accent={accent} accentClass="text-gold-light" />
        </h1>
        {intro && (
          <div className="rv mt-8 max-w-2xl text-lg leading-relaxed text-paper/75" style={{ "--d": 4 } as CSSProperties}>
            {intro}
          </div>
        )}
        {children && (
          <div className="rv" style={{ "--d": 5 } as CSSProperties}>
            {children}
          </div>
        )}
      </Reveal>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  intro,
  tone = "dark",
  className = "",
}: {
  eyebrow: string;
  title: string;
  /** Optional closing phrase, set in gold italics. */
  accent?: string;
  intro?: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Reveal group className={`max-w-3xl ${className}`}>
      <p className="eyebrow rv mb-5 flex items-center gap-3">
        <span className="rule inline-block h-px w-8 bg-gold" />
        {eyebrow}
      </p>
      <h2
        className={`font-display text-4xl leading-[1.08] font-light tracking-tight md:text-5xl ${
          tone === "light" ? "text-paper" : "text-ink"
        }`}
      >
        <Title title={title} accent={accent} accentClass={tone === "light" ? "text-gold-light" : "text-gold"} />
      </h2>
      {intro && (
        <p
          className={`rv mt-6 text-lg leading-relaxed ${tone === "light" ? "text-paper/70" : "text-ink/70"}`}
          style={{ "--d": 3 } as CSSProperties}
        >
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
        <Reveal className="grain spotlight relative overflow-hidden rounded-3xl bg-gold px-8 py-16 text-ink md:px-16 md:py-20">
          <div className="pointer-events-none absolute right-8 -bottom-8 w-1/2 opacity-25">
            <Waveform bars={40} className="h-40 justify-end" color="bg-ink" />
          </div>
          <div className="relative max-w-2xl">
            <h2 className="font-display text-4xl leading-tight font-light md:text-6xl">
              <SplitText text={title} />
            </h2>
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
