import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Wordmark } from "./Wordmark";
import { ListenLinks } from "./ListenLinks";
import { Reveal } from "./Reveal";

const socialLabels: Record<keyof typeof site.socials, string> = {
  instagram: "Instagram",
  tiktok: "TikTok",
  youtube: "YouTube",
  x: "X",
  linkedin: "LinkedIn",
};

export function Footer() {
  const socials = (Object.keys(site.socials) as (keyof typeof site.socials)[]).filter((k) => site.socials[k]);

  return (
    <footer className="grain relative overflow-hidden bg-ink text-paper">
      <div className="container-x py-20">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark tone="light" />
            <p className="mt-8 max-w-sm font-display text-3xl leading-snug font-light">
              Knowledge is our <em className="text-gold-light">inheritance.</em>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/60">
              Different journeys. Shared struggles. Collective growth.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-5">Explore</p>
            <ul className="space-y-3 text-sm">
              {[{ href: "/", label: "Home" }, ...nav, { href: "/contact", label: "Contact" }].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-underline text-paper/70 hover:text-gold-light">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="eyebrow mb-5">Listen</p>
            <ListenLinks tone="light" />
            {socials.length > 0 && (
              <>
                <p className="eyebrow mt-10 mb-5">Follow</p>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  {socials.map((k) => (
                    <li key={k}>
                      <a
                        href={site.socials[k]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-paper/70 hover:text-gold-light"
                      >
                        {socialLabels[k]}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p className="eyebrow mt-10 mb-3">Say hello</p>
            <a href={`mailto:${site.email}`} className="text-sm text-paper/70 hover:text-gold-light">
              {site.email}
            </a>
          </div>
        </div>

        <Reveal className="mt-20 select-none" >
          <p
            aria-hidden="true"
            className="font-display text-[15.5vw] leading-[0.85] font-light tracking-tight text-paper/[0.06] xl:text-[12.5rem]"
          >
            Kin <em className="text-gold/25">by</em> Voice
          </p>
        </Reveal>

        <div className="mt-10 flex flex-col gap-3 border-t border-paper/10 pt-8 text-xs text-paper/45 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Kin by Voice. All rights reserved.</p>
          <p>
            Conversations on Kin by Voice are for education, not financial advice. Speak to a qualified professional
            about your situation.
          </p>
        </div>
      </div>
    </footer>
  );
}
