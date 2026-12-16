import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Waveform } from "@/components/Waveform";
import { ListenLinks } from "@/components/ListenLinks";
import { Arrow, CtaBand, SectionHeading } from "@/components/ui";
import { closingQuestion, episodes, pillars, promise, realities, season, taglines } from "@/lib/content";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="grain relative overflow-hidden bg-ink text-paper">
        <div className="pointer-events-none absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-gold/25 blur-[140px]" />
        <div className="pointer-events-none absolute right-0 bottom-0 h-[24rem] w-[24rem] rounded-full bg-ink-3 blur-[120px]" />

        <div className="container-x relative grid min-h-[100svh] items-center gap-16 pt-32 pb-20 lg:grid-cols-12 lg:pt-28">
          <div className="lg:col-span-7">
            <p className="mb-8 inline-flex items-center gap-3 rounded-full border border-paper/15 bg-paper/5 px-4 py-2 text-xs font-medium tracking-wide text-paper/80">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-light opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-light" />
              </span>
              Season {season.number}: {season.title} — coming soon
            </p>

            <h1 className="font-display text-[clamp(3rem,7.5vw,6.5rem)] leading-[0.98] font-light tracking-tight">
              The conversations we wish we <em className="text-gold-light">grew up hearing.</em>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper/75 md:text-xl">
              A community-driven podcast about money, work, entrepreneurship and generational wealth. Honest
              conversations about the sacrifices, failures and decisions behind the journey, not just the destination.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/episodes" className="btn btn-gold">
                Explore season one <Arrow />
              </Link>
              <Link href="/about" className="btn btn-ghost-light">
                Our story
              </Link>
            </div>

            <div className="mt-14">
              <ListenLinks tone="light" />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-paper/10 bg-ink-2/80 p-7 shadow-2xl shadow-black/30 backdrop-blur md:p-9">
              <div className="flex items-center justify-between">
                <p className="eyebrow">Season one</p>
                <p className="text-xs text-paper/50">S{season.number} · {episodes.length} episodes</p>
              </div>
              <p className="mt-5 font-display text-3xl leading-tight font-light">{season.title}</p>

              <div className="my-8">
                <Waveform bars={36} className="h-16" />
              </div>

              <ol className="space-y-1">
                {episodes.slice(0, 4).map((ep) => (
                  <li
                    key={ep.n}
                    className="flex items-baseline gap-4 border-t border-paper/10 py-3 text-sm text-paper/80"
                  >
                    <span className="font-mono text-xs text-gold-light">{String(ep.n).padStart(2, "0")}</span>
                    {ep.title}
                  </li>
                ))}
              </ol>
              <Link
                href="/episodes"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-light hover:text-paper"
              >
                See all {episodes.length} episodes <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="overflow-hidden border-y border-line bg-paper py-6" aria-label="Taglines">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {[...taglines, ...taglines].map((t, i) => (
            <span key={i} className="flex items-center gap-12 font-display text-2xl font-light text-ink/80 italic">
              {t}
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
            </span>
          ))}
        </div>
      </section>

      {/* DIFFERENCE */}
      <section className="bg-paper py-24 md:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Why we exist"
              title={
                <>
                  Most podcasts sell the destination. <em className="text-gold">We document the journey.</em>
                </>
              }
              intro="Luxury, financial freedom and overnight success make good clips. They rarely help anyone make their next decision. Kin by Voice talks about what it actually costs to build a better future, and what you can do about it this week."
            />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal>
              <p className="eyebrow mb-6">The people we speak for</p>
              <ul className="divide-y divide-line border-y border-line">
                {realities.map((r) => (
                  <li key={r} className="flex gap-4 py-5 text-lg leading-snug text-ink/85">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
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
            <SectionHeading
              eyebrow="Content pillars"
              title="Six conversations we keep coming back to."
              className="max-w-2xl"
            />
            <Reveal>
              <Link href="/episodes" className="btn btn-ghost-dark">
                Browse episodes <Arrow />
              </Link>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 90} className="group bg-paper p-8 transition-colors hover:bg-white md:p-10">
                <span className="font-mono text-sm text-gold">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-10 font-display text-2xl font-normal md:text-3xl">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-ink/70">{p.body}</p>
                <Link
                  href={`/episodes?pillar=${p.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink/60 transition-colors group-hover:text-gold"
                >
                  Related episodes <Arrow />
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
                <Reveal as="li" key={ep.n} delay={i * 40}>
                  <div className="group flex items-baseline gap-6 border-b border-line py-6 md:gap-10">
                    <span className="font-display text-3xl font-light text-gold md:text-4xl">
                      {String(ep.n).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-lg font-medium transition-transform group-hover:translate-x-1 md:text-xl">
                      {ep.title}
                    </span>
                    <span className="hidden shrink-0 text-xs tracking-wider text-ink/40 uppercase sm:inline">
                      {ep.url ? "Listen" : "Soon"}
                    </span>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* STILL BECOMING */}
      <section className="grain relative overflow-hidden bg-ink py-24 text-paper md:py-36">
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-[160px]" />
        <div className="container-x relative grid gap-16 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            tone="light"
            eyebrow="Signature series"
            title={
              <>
                Still <em className="text-gold-light">Becoming.</em>
              </>
            }
            intro="We interview people before they’ve made it, then invite them back every year to document their progress. Over time, Kin by Voice becomes an archive of real entrepreneurial journeys: the setbacks, the pivots and the wins, as they happen."
          />
          <Reveal className="grid grid-cols-3 gap-3 md:gap-5">
            {["Year one", "Year two", "Year three"].map((y, i) => (
              <div key={y} className="rounded-2xl border border-paper/10 bg-paper/5 p-5 md:p-6">
                <p className="text-xs tracking-wider text-paper/50 uppercase">{y}</p>
                <div className="mt-6 flex h-40 items-end gap-1">
                  {Array.from({ length: 6 }, (_, j) => (
                    <span
                      key={j}
                      className="flex-1 rounded-sm bg-gold-light"
                      style={{ height: `${18 + (i * 6 + j) * 3.4}%`, opacity: 0.35 + j * 0.11 }}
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
              <Reveal key={p.title} delay={i * 100} className="rounded-3xl border border-line bg-white p-8 md:p-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-pale font-display text-xl text-gold">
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
      <section className="border-y border-line bg-gold-pale/50 py-24 md:py-32">
        <div className="container-x">
          <Reveal className="mx-auto max-w-5xl text-center">
            <p className="eyebrow">The question every guest answers</p>
            <blockquote className="mt-8 font-display text-4xl leading-[1.15] font-light text-ink md:text-6xl">
              “{closingQuestion}”
            </blockquote>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
