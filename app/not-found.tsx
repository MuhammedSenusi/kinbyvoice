import Link from "next/link";
import { Waveform } from "@/components/Waveform";
import { Arrow } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[80svh] items-center overflow-hidden bg-ink pt-32 pb-20 text-paper">
      <div className="container-x">
        <p className="eyebrow">404</p>
        <h1 className="mt-6 max-w-3xl font-display text-5xl leading-tight font-light md:text-7xl">
          This page is <em className="text-gold-light">still becoming.</em>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-paper/70">We couldn’t find what you were looking for.</p>
        <div className="my-12 opacity-50">
          <Waveform bars={40} className="h-12" />
        </div>
        <Link href="/" className="btn btn-gold">
          Back home <Arrow />
        </Link>
      </div>
    </section>
  );
}
