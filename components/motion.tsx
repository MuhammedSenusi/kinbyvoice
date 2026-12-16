import { Fragment, type CSSProperties } from "react";

/**
 * Splits text into words that slide up out of a mask when an ancestor gets `.is-visible`
 * (any <Reveal>). `start` offsets the stagger so several pieces can chain.
 */
export function SplitText({
  text,
  start = 0,
  base = 0,
  className = "",
}: {
  text: string;
  start?: number;
  /** Extra delay in ms before the first word. */
  base?: number;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={`split ${className}`} style={{ "--base": `${base}ms` } as CSSProperties}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="w">
              <span style={{ "--i": start + i } as CSSProperties}>{w}</span>
            </span>
            {i < words.length - 1 && " "}
          </Fragment>
        ))}
      </span>
    </span>
  );
}

/** Circular rotating text badge with the brand mark in the middle. */
export function SpinBadge({ className = "h-32 w-32" }: { className?: string }) {
  const text = "KNOWLEDGE IS OUR INHERITANCE · KIN BY VOICE · ";
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-spin-slow">
        <defs>
          <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text fill="currentColor" fontSize="8.6" letterSpacing="2.4" fontWeight="600">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <svg viewBox="0 0 40 40" className="absolute inset-[30%]">
        <circle cx="20" cy="20" r="20" fill="#b07b3b" />
        <rect x="11" y="11" width="3.2" height="18" rx="1.6" fill="#142a31" />
        <rect x="17.4" y="15" width="3.2" height="10" rx="1.6" fill="#142a31" />
        <rect x="23.8" y="9" width="3.2" height="22" rx="1.6" fill="#142a31" />
        <rect x="30.2" y="16.5" width="2.2" height="7" rx="1.1" fill="#142a31" opacity="0.55" />
      </svg>
    </div>
  );
}
