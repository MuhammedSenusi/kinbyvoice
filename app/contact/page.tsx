import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Field, Form } from "@/components/Form";
import { Arrow, PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Kin by Voice about partnerships, press, speaking or anything else.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let’s <em className="text-gold-light">talk.</em>
          </>
        }
        intro="Partnerships, press, speaking, topic ideas, or just to say an episode helped. We’d love to hear from you."
      />

      <section className="bg-paper py-24 md:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <Reveal className="space-y-10 lg:col-span-4">
            <div>
              <p className="eyebrow mb-3">Email</p>
              <a href={`mailto:${site.email}`} className="font-display text-2xl hover:text-gold">
                {site.email}
              </a>
            </div>
            <div className="border-t border-line pt-10">
              <p className="eyebrow mb-3">Want to be on the show?</p>
              <p className="text-ink/70">Guest applications and nominations have their own form.</p>
              <Link href="/guest#apply" className="mt-4 inline-flex items-center gap-2 font-semibold text-gold">
                Apply to be a guest <Arrow />
              </Link>
            </div>
            <div className="border-t border-line pt-10">
              <p className="eyebrow mb-3">Join the community</p>
              <p className="text-ink/70">Get new episodes and community news first.</p>
              <Link href="/community#join" className="mt-4 inline-flex items-center gap-2 font-semibold text-gold">
                Sign up <Arrow />
              </Link>
            </div>
          </Reveal>

          <Reveal className="rounded-3xl border border-line bg-white p-7 md:p-10 lg:col-span-7 lg:col-start-6">
            <Form subject="Contact" submitLabel="Send message">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" name="name" required />
                <Field label="Email" name="email" type="email" required />
              </div>
              <Field
                label="Reason"
                name="reason"
                options={["Partnership or sponsorship", "Press or media", "Speaking or events", "Topic suggestion", "Other"]}
              />
              <Field label="Message" name="message" required textarea />
            </Form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
