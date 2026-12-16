import { site } from "@/lib/site";

const platforms = [
  { key: "spotify", label: "Spotify" },
  { key: "apple", label: "Apple Podcasts" },
  { key: "youtube", label: "YouTube" },
] as const;

function Icon({ name }: { name: (typeof platforms)[number]["key"] }) {
  if (name === "spotify")
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm5.5 17.3a.75.75 0 0 1-1 .25c-2.85-1.74-6.45-2.14-10.68-1.17a.75.75 0 1 1-.33-1.46c4.63-1.06 8.6-.6 11.77 1.34.36.22.47.68.25 1.04Zm1.47-3.26a.94.94 0 0 1-1.29.31c-3.27-2-8.24-2.59-12.1-1.42a.94.94 0 1 1-.54-1.8c4.4-1.33 9.88-.68 13.62 1.62.44.27.58.85.31 1.29Zm.13-3.4C15.18 8.32 8.72 8.1 4.98 9.24a1.12 1.12 0 1 1-.65-2.15c4.29-1.3 11.43-1.05 15.94 1.63a1.12 1.12 0 0 1-1.17 1.92Z" />
      </svg>
    );
  if (name === "apple")
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="9" r="3" />
        <path d="M12 14v8M6.3 15.5a8 8 0 1 1 11.4 0" strokeLinecap="round" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
    </svg>
  );
}

export function ListenLinks({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const live = platforms.some((p) => site.platforms[p.key]);
  const base =
    tone === "light"
      ? "border-paper/20 text-paper hover:border-gold-light hover:text-gold-light"
      : "border-ink/20 text-ink hover:border-gold hover:text-gold";

  return (
    <div>
      <ul className="flex flex-wrap gap-2">
        {platforms.map((p) => {
          const href = site.platforms[p.key];
          const cls = `inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${base}`;
          return (
            <li key={p.key}>
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
                  <Icon name={p.key} /> {p.label}
                </a>
              ) : (
                <span className={`${cls} cursor-default opacity-60 hover:border-current`} title="Coming soon">
                  <Icon name={p.key} /> {p.label}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      {!live && (
        <p className={`mt-3 text-xs ${tone === "light" ? "text-paper/50" : "text-ink/50"}`}>
          Season one is launching soon on all major platforms.
        </p>
      )}
    </div>
  );
}
