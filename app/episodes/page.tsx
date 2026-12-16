import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero, CtaBand } from "@/components/ui";
import { ListenLinks } from "@/components/ListenLinks";
import { EpisodeList } from "@/components/EpisodeList";
import { episodes, season } from "@/lib/content";

export const metadata: Metadata = {
  title: "Episodes",
  description: `Season ${season.number} of Kin by Voice: ${season.title}. ${episodes.length} honest conversations about money, work and building a future.`,
  alternates: { canonical: "/episodes" },
};

export default function EpisodesPage() {
  return (
    <>
      <PageHero
        eyebrow={`Season ${season.number}`}
        title={
          <>
            The Cost of <em className="text-gold-light">Becoming.</em>
          </>
        }
        intro={`${episodes.length} episodes on what it really takes: the money, the pressure, the sacrifices and the lessons. Every episode leaves you with a new perspective, a practical lesson and a next step.`}
      >
        <div className="mt-10">
          <ListenLinks tone="light" />
        </div>
      </PageHero>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-x">
          <Suspense>
            <EpisodeList />
          </Suspense>
        </div>
      </section>

      <CtaBand title="Got a topic we should cover?" body="Tell us what you were never taught. The best episodes start with your questions." />
    </>
  );
}
