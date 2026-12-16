import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { audience, values } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Kin by Voice was founded by two people learning alongside their audience. Our story, vision, mission and values.",
  alternates: { canonical: "/about" },
};

const nameParts = [
  { word: "Kin", meaning: "Family, community, connection and belonging." },
  { word: "By", meaning: "The medium through which people connect." },
  { word: "Voice", meaning: "Expression, knowledge, experience and storytelling." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Kin by Voice"
        title="We haven’t figured life out."
        accent="That’s the point."
        intro="We are two people navigating the realities of employment, financial struggle, entrepreneurship and the pursuit of a better future. We started Kin by Voice because no one should have to figure it out alone."
      />

      {/* NAME */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="The name" title="Different backgrounds. Through our voices, we become kin." />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {nameParts.map((p, i) => (
              <Reveal key={p.word} delay={i * 140} className="group relative pt-8">
                <span className="rule absolute top-0 left-0 h-0.5 w-full bg-gold" />
                <p className="font-display text-6xl font-light transition-colors duration-500 group-hover:text-gold md:text-7xl">{p.word}</p>
                <p className="mt-5 text-lg leading-relaxed text-ink/70">{p.meaning}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STORY / INTRO */}
      <section className="bg-mist py-24 md:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Our story" title="Learning out loud." />
          </div>
          <Reveal className="space-y-6 text-lg leading-relaxed text-ink/80 lg:col-span-7 lg:col-start-6">
            <p className="font-display text-2xl leading-snug font-light text-ink md:text-3xl">
              Welcome to Kin by Voice, where different journeys become shared lessons.
            </p>
            <p>
              Kin by Voice is a community-driven podcast exploring the financial, professional and entrepreneurial
              realities of everyday people, with a particular focus on Black youth, working professionals and aspiring
              entrepreneurs.
            </p>
            <p>
              As founders, we’re participants in the journey, not just interviewers. We bring our own experiences of
              balancing work, education and business to every conversation, alongside established professionals,
              business owners and industry experts who’ve walked the path before us.
            </p>
            <p>
              We believe knowledge shouldn’t be limited to those who’ve already achieved success. By sharing
              experiences, challenges, failures and lessons, we want to help people make informed decisions, overcome
              financial barriers and build sustainable futures.
            </p>
            <p className="border-l-2 border-gold pl-6 text-ink">
              Kin by Voice is not about having all the answers. It’s about asking the right questions, learning from
              one another and growing together.
            </p>
          </Reveal>
        </div>
      </section>

      {/* VISION / MISSION */}
      <section className="grain relative overflow-hidden bg-ink py-24 text-paper md:py-32">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            {
              label: "Vision",
              body: "To build a globally recognized community that empowers individuals, particularly within Black communities, to overcome financial barriers, develop entrepreneurial confidence and create lasting generational opportunities through knowledge, storytelling and meaningful conversations.",
            },
            {
              label: "Mission",
              body: "To educate, connect and empower individuals through authentic conversations around financial literacy, employment, entrepreneurship and personal development, while making practical knowledge and experienced mentorship accessible to everyday people.",
            },
          ].map((b, i) => (
            <Reveal key={b.label} delay={i * 120} className="spotlight rounded-3xl border border-paper/10 bg-paper/5 p-8 md:p-12">
              <p className="eyebrow">{b.label}</p>
              <p className="mt-6 font-display text-2xl leading-snug font-light md:text-[1.75rem]">{b.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* AUDIENCE */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Who it’s for"
            title="Cultural identity is the foundation of our perspective, not the boundary of our audience."
          />
          <div className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {audience.map((a, i) => (
              <Reveal key={a.title} delay={(i % 3) * 80} className="border-t border-line py-8">
                <h3 className="font-display text-2xl">{a.title}</h3>
                <p className="mt-2 text-ink/70">{a.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-mist py-24 md:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Core values" title="What we hold ourselves to." />
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 2) * 100} className="spotlight group flex gap-6 rounded-3xl bg-paper p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5 md:p-10">
                <span className="font-display text-4xl font-light text-gold">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-2xl">{v.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink/70">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-16 max-w-3xl">
            <p className="text-lg leading-relaxed text-ink/75">
              Our measure of success isn’t views or subscribers. It’s the number of people whose financial decisions,
              opportunities and futures improve because of these conversations.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
