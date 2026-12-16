import Link from "next/link";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/Reveal";
import { Waveform } from "@/components/Waveform";
import { ListenLinks } from "@/components/ListenLinks";
import { ScrollHighlight } from "@/components/ScrollHighlight";
import { SpinBadge, SplitText } from "@/components/motion";
import { Arrow, CtaBand, SectionHeading } from "@/components/ui";
import { closingQuestion, episodes, pillars, promise, realities, season, taglines } from "@/lib/content";

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="grain relative overflow-hidden bg-ink text-paper">
        <div className="pointer-events-none absolute -top-48 -left-40 h-[40rem] w-[40rem] animate-drift rounded-full bg-gold/25 blur-[150px]" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-[28rem] w-[28rem] animate-drift-slow rounded-full bg-ink-3 blur-[120px]" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgb(248 245 239) 1px, transparent 1px), linear-gradient(90deg, rgb(248 245 239) 1px, transparent 1px)",
            backgroundSize: "88px 88px",
            maskImage: "radial-gradient(ellipse at 30% 40%, black, transparent 70%)",
          }}
        />

        <div className="container-x relative grid min-h-[100svh] items-center gap-16 pt-32 pb-24 lg:grid-cols-12 lg:pt-28">
          <Reveal group className="lg:col-span-7">
            <p className="rv mb-8 inline-flex items-center gap-3 rounded-full border border-paper/15 bg-paper/5 px-4 py-2 text-xs font-medium tracking-wide text-paper/80 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-light opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-light" />
              </span>
              Season {season.number}: {season.title} — coming soon
            </p>

            <h1 className="font-display text-[clamp(3rem,7.5vw,6.75rem)] leading-[0.98] font-light tracking-tight">
              <SplitText text="The conversations we wish we" base={150} />{" "}
              <em className="text-gold-light">
                <SplitText text="grew up hearing." start={6} base={150} />
              </em>
            </h1>

            <p className="rv mt-8 max-w-xl text-lg leading-relaxed text-paper/75 md:text-xl" style={d(5)}>
              A community-driven podcast about money, work, entrepreneurship and generational wealth. Honest
              conversations about the sacrifices, failures and decisions behind the journey, not just the destination.
            </p>

            <div className="rv mt-10 flex flex-wrap gap-3" style={d(6)}>
              <Link href="/episodes" className="btn btn-gold">
                Explore season one <Arrow />
              </Link>
              <Link href="/about" className="btn btn-ghost-light">
                Our story
              </Link>
            </div>

            <div className="rv mt-14" style={d(7)}>
              <ListenLinks tone="light" />
            </div>
          </Reveal>

          <Reveal className="relative lg:col-span-5" delay={500}>
            <div className="absolute -bottom-14 -left-12 z-10 hidden text-paper/70 md:block">
              <SpinBadge className="h-28 w-28" />
            </div>
            <div className="animate-float">
              <div className="spotlight relative rounded-3xl border border-paper/10 bg-ink-2/70 p-7 shadow-2xl shadow-black/40 backdrop-blur-xl md:p-9">
                <div className="flex items-center justify-between">
                  <p className="eyebrow">Season one</p>
                  <p className="text-xs text-paper/50">
                    S{season.number} · {episodes.length} episodes
                  </p>
                </div>
                <p className="mt-5 font-display text-3xl leading-tight font-light">{season.title}</p>

                <div className="my-8 rounded-2xl bg-ink/60 px-5 py-4">
                  <Waveform bars={34} className="h-14" />
                </div>

                <ol>
                  {episodes.slice(0, 4).map((ep) => (
                    <li
                      key={ep.n}
                      className="group flex items-baseline gap-4 border-t border-paper/10 py-3 text-sm text-paper/80 transition-colors hover:text-paper"
                    >
                      <span className="font-mono text-xs text-gold-light">{String(ep.n).padStart(2, "0")}</span>
                      <span className="transition-transform duration-500 group-hover:translate-x-1">{ep.title}</span>
                    </li>
                  ))}
                </ol>
                <Link
                  href="/episodes"
                  className="btn mt-4 !px-0 !py-2 text-sm font-semibold text-gold-light hover:text-paper"
                >
                  See all {episodes.length} episodes <Arrow />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        <a
          href="#why"
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.65rem] tracking-[0.3em] text-paper/40 uppercase transition-colors hover:text-gold-light md:flex"
        >
          Scroll
          <span className="relative h-10 w-px overflow-hidden bg-paper/15">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2s_ease-in-out_infinite] bg-gold-light" />
          </span>
        </a>
      </section>

      {/* MARQUEE */}
      <section className="marquee overflow-hidden border-b border-line bg-paper py-8" aria-label="Taglines">
        <div className="marquee-track flex w-max animate-marquee gap-12 whitespace-nowrap">
          {[...taglines, ...taglines].map((t, i) => (
            <span key={i} className="flex items-center gap-12 font-display text-3xl font-light text-ink/85 italic md:text-4xl">
              {t}
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
            </span>
          ))}
        </div>
        <div className="marquee-track mt-5 flex w-max animate-marquee-reverse gap-10 whitespace-nowrap" aria-hidden="true">
          {[...pillars, ...pillars, ...pillars].map((p, i) => (
            <span key={i} className="flex items-center gap-10 text-xs font-semibold tracking-[0.3em] text-ink/40 uppercase">
              {p.title}
              <span className="text-gold">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* DIFFERENCE */}
      <section id="why" className="scroll-mt-10 bg-paper py-24 md:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Why we exist"
              title="Most podcasts sell the destination."
              accent="We document the journey."
              intro="Luxury, financial freedom and overnight success make good clips. They rarely help anyone make their next decision. Kin by Voice talks about what it actually costs to build a better future, and what you can do about it this week."
            />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal group>
              <p className="eyebrow rv mb-6">The people we speak for</p>
              <ul className="border-t border-line">
                {realities.map((r, i) => (
                  <li
                    key={r}
                    className="rv group relative flex gap-4 border-b border-line py-5 text-lg leading-snug text-ink/85"
                    style={d(i + 1)}
                  >
                    <span className="absolute bottom-[-1px] left-0 h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" />
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold transition-transform duration-500 group-hover:scale-150"
                      aria-hidden="true"
                    />
                    {r}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="bg-mist py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="Content pillars" title="Six conversations we keep coming back to." className="max-w-2xl" />
            <Reveal>
              <Link href="/episodes" className="btn btn-ghost-dark">
                Browse episodes <Arrow />
              </Link>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal
                key={p.slug}
                delay={(i % 3) * 110}
                className="spotlight group relative bg-paper p-8 transition-colors duration-500 hover:bg-white md:p-10"
              >
                <span className="absolute top-0 left-0 h-[3px] w-0 bg-gold transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink/40 transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-gold group-hover:bg-gold group-hover:text-white">
                    <Arrow className="h-3.5 w-3.5" />
                  </span>
                </div>
                <h3 className="mt-10 font-display text-2xl font-normal md:text-3xl">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-ink/70">{p.body}</p>
                <Link
                  href={`/episodes?pillar=${p.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink/60 transition-colors group-hover:text-gold after:absolute after:inset-0"
                >
                  Related episodes
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SEASON ONE */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                eyebrow={`Season ${season.number}`}
                title={season.title}
                intro="Fifteen honest conversations, from working full-time and still struggling, to breaking the cycle for the next generation."
              />
              <Reveal className="mt-8">
                <Link href="/episodes" className="btn btn-ink">
                  Full episode list <Arrow />
                </Link>
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ol className="border-t border-line">
              {episodes.slice(0, 8).map((ep, i) => (
                <Reveal as="li" key={ep.n} delay={i * 50}>
                  <Link
                    href={`/episodes?pillar=${ep.pillar}`}
                    className="group relative isolate flex items-baseline gap-6 overflow-hidden border-b border-line py-6 md:gap-10"
                  >
                    <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-gold-pale/50 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
                    <span className="font-display text-3xl font-light text-gold transition-transform duration-500 group-hover:translate-x-3 md:text-4xl">
                      {String(ep.n).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-lg font-medium transition-transform duration-500 group-hover:translate-x-3 md:text-xl">
                      {ep.title}
                    </span>
                    <span className="hidden shrink-0 pr-3 text-xs tracking-wider text-ink/40 uppercase transition-colors group-hover:text-gold sm:inline">
                      {ep.url ? "Listen" : "Soon"}
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* STILL BECOMING */}
      <section className="grain relative overflow-hidden bg-ink py-24 text-paper md:py-36">
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 animate-drift rounded-full bg-gold/15 blur-[160px]" />
        <p
          className="text-outline pointer-events-none absolute -bottom-6 left-0 font-display text-[18vw] leading-none whitespace-nowrap italic select-none"
          aria-hidden="true"
        >
          Still becoming
        </p>
        <div className="container-x relative grid gap-16 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            tone="light"
            eyebrow="Signature series"
            title="Still"
            accent="Becoming."
            intro="We interview people before they’ve made it, then invite them back every year to document their progress. Over time, Kin by Voice becomes an archive of real entrepreneurial journeys: the setbacks, the pivots and the wins, as they happen."
          />
          <Reveal group className="grid grid-cols-3 gap-3 md:gap-5">
            {["Year one", "Year two", "Year three"].map((y, i) => (
              <div
                key={y}
                className="rv spotlight rounded-2xl border border-paper/10 bg-paper/5 p-5 backdrop-blur md:p-6"
                style={d(i)}
              >
                <p className="text-xs tracking-wider text-paper/50 uppercase">{y}</p>
                <div className="mt-6 flex h-40 items-end gap-1">
                  {Array.from({ length: 6 }, (_, j) => (
                    <span
                      key={j}
                      className="bar-grow flex-1 rounded-sm bg-gold-light"
                      style={{ height: `${18 + (i * 6 + j) * 3.4}%`, opacity: 0.35 + j * 0.11, ...d(i * 6 + j) }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
        <div className="container-x relative mt-16">
          <Reveal>
            <Link href="/guest" className="btn btn-gold">
              Building something? Apply to feature <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* PROMISE */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our promise"
            title="Every episode leaves you with three things."
            intro="Not another motivational podcast that inspires you for an hour and gives you nothing to apply."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {promise.map((p, i) => (
              <Reveal
                key={p.title}
                delay={i * 120}
                className="spotlight group rounded-3xl border border-line bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-2xl hover:shadow-ink/10 md:p-10"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-pale font-display text-xl text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-white">
                  {i + 1}
                </span>
                <h3 className="mt-8 font-display text-2xl">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING QUESTION */}
      <section className="border-y border-line bg-gold-pale/50 py-28 md:py-40">
        <div className="container-x">
          <div className="mx-auto max-w-5xl text-center">
            <Reveal>
              <p className="eyebrow">The question every guest answers</p>
            </Reveal>
            <ScrollHighlight
              text={`“${closingQuestion}”`}
              className="mt-8 font-display text-4xl leading-[1.15] font-light md:text-6xl"
            />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
