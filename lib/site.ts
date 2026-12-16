/**
 * Site-wide settings. Edit these values before (or after) deploying.
 * Anything left as an empty string is hidden or shown as "coming soon" on the site.
 */
export const site = {
  name: "Kin by Voice",
  tagline: "Knowledge is our inheritance.",
  description:
    "Kin by Voice is a community-driven podcast exploring financial literacy, employment, entrepreneurship and generational wealth — with a particular focus on Black youth and working adults.",

  // Production URL, used for SEO, sitemap and social previews.
  // Set NEXT_PUBLIC_SITE_URL in your hosting provider, or edit the fallback.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://kinbyvoice.com",

  // Where form submissions go. Create a free form at https://formspree.io
  // and set NEXT_PUBLIC_FORM_ENDPOINT to its URL (e.g. https://formspree.io/f/abcdwxyz).
  // Without it, forms fall back to opening the visitor's email app addressed to `email` below.
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@kinbyvoice.com",

  // Listening platforms. Paste each show URL once the podcast is live.
  platforms: {
    spotify: "",
    apple: "",
    youtube: "",
  },

  // Social profiles. Empty entries are hidden.
  socials: {
    instagram: "",
    tiktok: "",
    youtube: "",
    x: "",
    linkedin: "",
  },
} as const;

export const nav = [
  { href: "/about", label: "About" },
  { href: "/episodes", label: "Episodes" },
  { href: "/segments", label: "Segments" },
  { href: "/community", label: "Community" },
  { href: "/guest", label: "Be a Guest" },
] as const;
