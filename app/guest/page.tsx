import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { Field, Form } from "@/components/Form";
import { PageHero, SectionHeading } from "@/components/ui";
import { closingQuestion, guestTypes, interviewQuestions, segments } from "@/lib/content";

export const metadata: Metadata = {
  title: "Be a Guest",
  description:
    "You don’t need to be a millionaire to be on Kin by Voice. Ordinary people with extraordinary experiences make the most meaningful conversations. Apply or nominate someone.",
  alternates: { canonical: "/guest" },
};

export default function GuestPage() {
  return (
    <>
      <PageHero
        eyebrow="Be a guest"
        title="You don’t need to have made it."
        accent="You need a story worth passing on."
        intro="We don’t limit guests to millionaires, CEOs or celebrities. Ordinary people with extraordinary experiences often make the most meaningful conversations."
      />

      {/* WHO */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Who we talk to"
              title="People building, surviving and learning."
              intro="If you’ve learned something the hard way and you’re willing to talk honestly about it, we’d like to hear from you."
            />
          </div>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <ul className="flex flex-wrap gap-3">
              {guestTypes.map((g) => (
                <li key={g} className="cursor-default rounded-full border border-line bg-white px-5 py-3 text-ink/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold">
                  {g}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* QUESTIONS */}
      <section className="bg-mist py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we’ll ask"
            title="Questions you won’t get anywhere else."
            intro="No rehearsed answers, no highlight reels. Here’s a taste of what our conversations explore."
          />
          <div className="mt-16 grid gap-4 sm:grid-cols-2">
            {interviewQuestions.map((q, i) => (
              <Reveal key={q} delay={(i % 2) * 80} className="spotlight group flex gap-5 rounded-2xl bg-paper p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5 md:p-8">
                <span className="font-mono text-sm text-gold">{String(i + 1).padStart(2, "0")}</span>
                <p className="font-display text-xl leading-snug md:text-2xl">{q}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6 rounded-2xl bg-ink p-8 text-paper md:p-12">
            <p className="eyebrow">And we always close with</p>
            <p className="mt-5 font-display text-3xl leading-snug font-light md:text-4xl">“{closingQuestion}”</p>
          </Reveal>
        </div>
      </section>

      {/* APPLY */}
      <section id="apply" className="scroll-mt-20 bg-paper py-24 md:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Apply or nominate"
              title="Tell us your story."
              intro="Apply to be a guest, or nominate someone whose journey should be heard. We read every submission."
            />
            <Reveal className="mt-10 space-y-3 text-ink/70">
              <p className="flex gap-3">
                <span className="text-gold">—</span> A short call to get to know you first
              </p>
              <p className="flex gap-3">
                <span className="text-gold">—</span> Questions shared ahead of recording
              </p>
              <p className="flex gap-3">
                <span className="text-gold">—</span> You choose what you’re comfortable sharing
              </p>
            </Reveal>
          </div>

          <Reveal className="rounded-3xl border border-line bg-white p-7 shadow-xl shadow-ink/5 md:p-10 lg:col-span-7">
            <Form
              subject="Guest application"
              submitLabel="Submit application"
              successTitle="Thank you for sharing."
              successBody="We read every application and will reach out if there’s a fit for an upcoming episode."
            >
              <Field
                label="I’m…"
                name="type"
                required
                options={["Applying to be a guest", "Nominating someone else"]}
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name" name="name" required />
                <Field label="Email" name="email" type="email" required />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Guest’s name (if nominating)" name="nominee" />
                <Field label="What do they / you do?" name="role" placeholder="e.g. Electrician & side-business owner" />
              </div>
              <Field label="Which segment fits best?" name="segment" options={[...segments.map((s) => s.title), "Not sure"]} />
              <Field
                label="The story in a few sentences"
                name="story"
                required
                textarea
                placeholder="What part of the journey does nobody see?"
              />
              <Field label="Link (website, socials, LinkedIn)" name="link" type="url" placeholder="https://" />
            </Form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
