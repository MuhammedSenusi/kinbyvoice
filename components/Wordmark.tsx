type Props = { className?: string; tone?: "light" | "dark" };

/** Monogram: three voice bars forming a "K"-like rhythm inside a circle, plus the wordmark. */
export function Mark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#b07b3b" />
      <rect x="11" y="11" width="3.2" height="18" rx="1.6" fill="#142a31" />
      <rect x="17.4" y="15" width="3.2" height="10" rx="1.6" fill="#142a31" />
      <rect x="23.8" y="9" width="3.2" height="22" rx="1.6" fill="#142a31" />
      <rect x="30.2" y="16.5" width="2.2" height="7" rx="1.1" fill="#142a31" opacity="0.55" />
    </svg>
  );
}

export function Wordmark({ className = "", tone = "dark" }: Props) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Mark />
      <span
        className={`text-[0.95rem] font-extrabold tracking-[0.18em] uppercase ${
          tone === "light" ? "text-paper" : "text-ink"
        }`}
      >
        Kin <span className="font-medium text-gold">by</span> Voice
      </span>
    </span>
  );
}
