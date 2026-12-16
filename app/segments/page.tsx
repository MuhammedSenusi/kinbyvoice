import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Arrow, CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { segments } from "@/lib/content";

export const metadata: Metadata = {
  title: "Segments",
  description:
    "The signature segments of Kin by Voice, from The Unspoken Ledger to Dear Younger Me and Pass It Forward.",
  alternates: { canonical: "/segments" },
};

export default function SegmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Signature segments"
        title="Ten ways in to"
        accent="one conversation."
        intro="Recurring formats that give every guest, and every listener, a way to tell the part of the story that usually goes unsaid."
      />

      <section className="bg-paper py-20 md:py-28">
        <div className="container-x">
          <ol className="border-t border-line">
            {segments.map((s, i) => {
              const featured = s.title === "Still Becoming";
              return (
                <Reveal as="li" key={s.title} delay={(i % 4) * 50}>
                  <div
                    className={`group relative isolate grid items-baseline gap-4 overflow-hidden border-b border-line py-8 md:grid-cols-12 md:gap-8 md:py-10 ${
                      featured ? "-mx-5 rounded-2xl border-transparent bg-ink px-5 text-paper md:-mx-8 md:px-8" : ""
                    }`}
                  >
                    {!featured && (
                      <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-gold-pale/50 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                    )}
                    <span className={`font-mono text-sm md:col-span-1 ${featured ? "text-gold-light" : "text-gold"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-display text-3xl font-light transition-transform duration-500 group-hover:translate-x-3 md:col-span-5 md:text-5xl">
                      {s.title}
                    </h2>
                    <p className={`text-lg md:col-span-5 ${featured ? "text-paper/75" : "text-ink/70"}`}>
                      {s.body}
                      {featured && (
                        <span className="mt-3 block text-sm font-semibold tracking-wider text-gold-light uppercase">
                          Signature series
                        </span>
                      )}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="bg-mist py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-end">
          <SectionHeading
            eyebrow="Spotlight: Still Becoming"
            title="An archive of journeys, recorded as they happen."
            intro="We meet people while they’re still building, before the success story is written, and invite them back every year. Over time, you’ll hear the whole arc: the doubts, the detours and the progress."
          />
          <Reveal className="lg:justify-self-end">
            <Link href="/guest" className="btn btn-ink">
              Nominate someone, or yourself <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
