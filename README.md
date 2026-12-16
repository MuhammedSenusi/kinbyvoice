# Kin by Voice — website

*Knowledge is our inheritance.*

The official website for **Kin by Voice**, a community-driven podcast exploring financial literacy, employment, entrepreneurship and generational wealth.

Built with [Next.js](https://nextjs.org) (App Router), React, TypeScript and Tailwind CSS. Every page is statically generated, so it's fast and cheap to host.

## Pages

| Route        | What's on it                                                          |
| ------------ | --------------------------------------------------------------------- |
| `/`          | Hero, why we exist, content pillars, season one, Still Becoming, promise |
| `/about`     | Meaning of the name, story, vision & mission, audience, values        |
| `/episodes`  | Season one, *The Cost of Becoming*, filterable by pillar              |
| `/segments`  | The ten signature segments                                            |
| `/community` | Roadmap (Community → Academy → Connect → Summit → Foundation) + sign-up |
| `/guest`     | Who we invite, signature questions, guest application / nomination form |
| `/contact`   | General enquiries form                                                |

Also included: SEO metadata, Open Graph share image, `sitemap.xml`, `robots.txt`, web manifest, favicon, a custom 404 page, accessible navigation and reduced-motion support.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy (Vercel, recommended)

1. Go to [vercel.com/new](https://vercel.com/new) and import this GitHub repo.
2. Leave the defaults (Vercel detects Next.js automatically).
3. Add the environment variables below, then click **Deploy**.
4. Add your custom domain under **Project → Settings → Domains**.

Netlify, Cloudflare Pages and other Next.js-compatible hosts work too: build command `npm run build`.

### Environment variables

See `.env.example`.

| Variable                    | Purpose                                                                                               |
| --------------------------- | ----------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`      | Your live URL, e.g. `https://kinbyvoice.com`. Used for SEO, the sitemap and social previews.           |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Where the sign-up, guest and contact forms are sent. Create a free form at [formspree.io](https://formspree.io) and paste its URL. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | The public contact email shown on the site.                                                           |

If `NEXT_PUBLIC_FORM_ENDPOINT` isn't set, forms open the visitor's email app addressed to the contact email instead.

## Updating content

- **Episodes, segments, pillars, values, roadmap:** `lib/content.ts`. When an episode goes live, paste its link into the `url` field and the site switches it from "Coming soon" to "Listen now".
- **Spotify / Apple Podcasts / YouTube links and social profiles:** `lib/site.ts`. Empty entries show as "coming soon" or are hidden.
- **Colours and fonts:** `app/globals.css` (the `@theme` block).
