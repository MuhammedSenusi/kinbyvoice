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

/** Circular rotating text badge. */
export function SpinBadge({ className = "h-32 w-32" }: { className?: string }) {
  const text = "KNOWLEDGE IS OUR INHERITANCE · KINBYVOICE · ";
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
      <span className="absolute top-1/2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
    </div>
  );
}
