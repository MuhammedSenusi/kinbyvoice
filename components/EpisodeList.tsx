"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { episodes, pillars, type PillarSlug } from "@/lib/content";
import { Arrow } from "./ui";

export function EpisodeList() {
  const params = useSearchParams();
  const router = useRouter();
  const raw = params.get("pillar");
  const active = pillars.some((p) => p.slug === raw) ? (raw as PillarSlug) : null;
  const list = active ? episodes.filter((e) => e.pillar === active) : episodes;
  const pillarTitle = (slug: PillarSlug) => pillars.find((p) => p.slug === slug)!.title;

  function select(slug: PillarSlug | null) {
    router.replace(slug ? `/episodes?pillar=${slug}` : "/episodes", { scroll: false });
  }

  const chip = (on: boolean) =>
    `rounded-full border px-4 py-2 text-sm transition-colors ${
      on ? "border-ink bg-ink text-paper" : "border-line bg-white text-ink/70 hover:border-gold hover:text-gold"
    }`;

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by pillar">
        <button type="button" className={chip(!active)} aria-pressed={!active} onClick={() => select(null)}>
          All episodes
        </button>
        {pillars.map((p) => (
          <button
            key={p.slug}
            type="button"
            className={chip(active === p.slug)}
            aria-pressed={active === p.slug}
            onClick={() => select(p.slug)}
          >
            {p.title}
          </button>
        ))}
      </div>

      {active && (
        <p className="mt-6 max-w-2xl text-ink/70">{pillars.find((p) => p.slug === active)!.body}</p>
      )}

      <ol className="mt-12 grid gap-4 md:grid-cols-2" aria-live="polite">
        {list.map((ep) => {
          const inner = (
            <>
              <div className="flex items-start justify-between gap-6">
                <span className="font-display text-5xl font-light text-gold transition-transform duration-500 group-hover:-translate-y-1">{String(ep.n).padStart(2, "0")}</span>
                <span
                  className={`rounded-full px-3 py-1 text-[0.7rem] font-semibold tracking-wider uppercase ${
                    ep.url ? "bg-gold text-white" : "bg-mist text-ink/50"
                  }`}
                >
                  {ep.url ? "Listen now" : "Coming soon"}
                </span>
              </div>
              <h2 className="mt-8 font-display text-2xl leading-snug md:text-[1.7rem]">{ep.title}</h2>
              <div className="mt-6 flex items-center justify-between text-sm">
                <span className="text-ink/50">{pillarTitle(ep.pillar)}</span>
                {ep.url && (
                  <span className="inline-flex items-center gap-2 font-semibold text-gold">
                    Play <Arrow />
                  </span>
                )}
              </div>
            </>
          );
          const cls =
            "spotlight group block h-full rounded-3xl border border-line bg-white p-8 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-gold/50 hover:shadow-2xl hover:shadow-ink/10 animate-page-in";
          return (
            <li key={ep.n}>
              {ep.url ? (
                <a href={ep.url} target="_blank" rel="noopener noreferrer" className={cls}>
                  {inner}
                </a>
              ) : (
                <div className={cls}>{inner}</div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
