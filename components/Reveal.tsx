"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/**
 * Fades content in as it scrolls into view. Anything already scrolled past is revealed
 * immediately (so fast scrolling or jumping to an anchor never leaves blank sections),
 * and content stays visible when JavaScript is unavailable (see the `.js` gate in globals.css).
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
  group = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
  /** When true the wrapper itself doesn't fade; only animated children (.rv, .split, .grow) do. */
  group?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const check = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        el.classList.add("is-visible");
        cleanup();
        return true;
      }
      return false;
    };

    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) check() || el.classList.add("is-visible");
    });
    const onScroll = () => check();
    const cleanup = () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };

    if (check()) return;
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return cleanup;
  }, []);

  return (
    <Tag ref={ref} className={`${group ? "reveal-group" : "reveal"} ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Tag>
  );
}
