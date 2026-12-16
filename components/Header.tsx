"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { Wordmark } from "./Wordmark";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Tuck the header away while reading downwards; bring it back on any upward scroll.
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 320);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        solid ? "bg-ink/90 shadow-lg shadow-black/10 backdrop-blur-md" : "bg-transparent"
      } ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
    >
      <div className="container-x flex h-18 items-center justify-between py-4">
        <Link href="/" aria-label="Kin by Voice — home">
          <Wordmark tone="light" />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`link-underline text-sm font-medium ${
                  active ? "text-gold-light" : "text-paper/80 hover:text-paper"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link href="/episodes" className="btn btn-gold !py-2.5 !px-5">
            Listen
          </Link>
        </nav>

        <button
          type="button"
          className="relative h-10 w-10 text-paper lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span
            className={`absolute left-2 right-2 h-0.5 bg-current transition-transform duration-300 ${
              open ? "top-1/2 rotate-45" : "top-[14px]"
            }`}
          />
          <span
            className={`absolute left-2 right-2 h-0.5 bg-current transition-transform duration-300 ${
              open ? "top-1/2 -rotate-45" : "top-[24px]"
            }`}
          />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden bg-ink transition-[max-height] duration-500 lg:hidden ${
          open ? "max-h-[100dvh]" : "max-h-0"
        }`}
      >
        <nav className="container-x flex h-[calc(100dvh-4.5rem)] flex-col gap-1 pt-6 pb-10" aria-label="Mobile">
          {[{ href: "/", label: "Home" }, ...nav, { href: "/contact", label: "Contact" }].map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              style={{ transitionDelay: open ? `${120 + i * 55}ms` : "0ms" }}
              className={`border-b border-paper/10 py-4 font-display text-3xl text-paper transition-[opacity,transform,color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-gold-light ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/episodes" className="btn btn-gold mt-8 self-start">
            Listen now
          </Link>
        </nav>
      </div>
    </header>
  );
}
