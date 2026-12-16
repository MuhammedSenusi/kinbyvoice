import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { Field, Form } from "@/components/Form";
import { PageHero, SectionHeading } from "@/components/ui";
import { roadmap } from "@/lib/content";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Kin by Voice is more than a podcast. Join the community and follow the road to Kin Community, Kin Academy, Kin Connect, Kin Summit and Kin Foundation.",
  alternates: { canonical: "/community" },
};

export default function CommunityPage() {
  return (
    <>
      <PageHero
        eyebrow="The kin"
        title="More than a conversation."
        accent="A community."
        intro="The podcast is where it starts. Over time, we want Kin by Voice to become a place to learn, connect, find mentors and open doors for the next generation."
      />

      {/* ROADMAP */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Where we’re headed"
            title="Built one step at a time."
            intro="These are the plans we’re working towards. First, a credible podcast and a community that trusts it. Everything else is earned."
          />

          <ol className="relative mt-16 space-y-4 before:absolute before:top-4 before:bottom-4 before:left-[1.65rem] before:w-px before:bg-line md:before:left-[2.15rem]">
            {roadmap.map((r, i) => {
              const now = r.status === "Now";
              return (
                <Reveal as="li" key={r.n} delay={i * 60} className="relative flex gap-6 md:gap-10">
                  <span
                    className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-mono text-sm md:h-[4.3rem] md:w-[4.3rem] ${
                      now ? "bg-gold text-white" : "border border-line bg-paper text-ink/60"
                    }`}
                  >
                    {r.n}
                  </span>
                  <div
                    className={`spotlight flex-1 rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5 md:p-8 ${now ? "bg-ink text-paper" : "border border-line bg-white"}`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-display text-2xl md:text-3xl">{r.title}</h2>
                      <span
                        className={`rounded-full px-3 py-1 text-[0.7rem] font-semibold tracking-wider uppercase ${
                          now ? "bg-gold text-white" : r.status === "Next" ? "bg-gold-pale text-gold" : "bg-mist text-ink/50"
                        }`}
                      >
                        {r.status}
                      </span>
                    </div>
                    <p className={`mt-3 text-lg ${now ? "text-paper/75" : "text-ink/70"}`}>{r.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </ol>

          <Reveal className="mt-12 max-w-3xl rounded-2xl border border-gold/30 bg-gold-pale/40 p-6 text-ink/75">
            <p>
              <strong className="text-ink">Our commitment on financial education.</strong> Especially for young
              people, we’ll put qualified experts, age-appropriate content and practical education ahead of
              investment promises. Every time.
            </p>
          </Reveal>
        </div>
      </section>

      {/* JOIN */}
      <section id="join" className="grain relative scroll-mt-20 overflow-hidden bg-ink py-24 text-paper md:py-32">
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-[30rem] w-[30rem] rounded-full bg-gold/20 blur-[140px]" />
        <div className="container-x relative grid gap-16 lg:grid-cols-2">
          <SectionHeading
            tone="light"
            eyebrow="Join the kin"
            title="Be part of it from the start."
            intro="Get new episodes, early access to community events and first word when Kin Academy and Kin Connect open. No spam, and you can leave whenever you like."
          />
          <Reveal className="rounded-3xl border border-paper/10 bg-paper/5 p-7 backdrop-blur md:p-10">
            <Form
              subject="Community sign-up"
              submitLabel="Join the community"
              successTitle="Welcome to the kin."
              successBody="You’re on the list. We’ll be in touch when there’s something worth sharing."
              tone="light"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field tone="light" label="First name" name="name" required />
                <Field tone="light" label="Email" name="email" type="email" required />
              </div>
              <Field
                tone="light"
                label="Which best describes you?"
                name="stage"
                options={[
                  "Student / under 18",
                  "Young adult (18–25)",
                  "Working professional",
                  "Building a business",
                  "Parent or mentor",
                  "Other",
                ]}
              />
              <Field
                tone="light"
                label="What do you most want to learn about?"
                name="interest"
                options={[
                  "Budgeting, debt & credit",
                  "Building a side business",
                  "Investing & generational wealth",
                  "Career direction",
                  "Mentorship",
                ]}
              />
              <p className="text-xs leading-relaxed text-paper/50">
                Under 16? Please ask a parent or guardian before signing up. We only use your details to send Kin by
                Voice updates.
              </p>
            </Form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
