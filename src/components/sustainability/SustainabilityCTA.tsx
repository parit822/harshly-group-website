import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";

export default function SustainabilityCTA() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/businesses/water/hero.webp"
          alt="Sustainability CTA"
          fill
          className="object-cover"
          priority={false}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-slate-900/80" />

        {/* Orange Glow */}
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/15 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6 py-28 text-center lg:py-36">
        <span className="inline-flex rounded-full border border-orange-400/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-400">
          Let's Build a Sustainable Future
        </span>

        <h2 className="mt-8 text-4xl font-bold leading-tight text-white md:text-6xl">
          Together We Can Create
          <span className="block text-orange-400">
            Smarter & Greener Industries
          </span>
        </h2>

        <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-300">
          Whether you're planning a sustainable infrastructure project,
          advanced water treatment solution, or environmental engineering
          initiative, our experts are ready to help transform your vision into
          reality.
        </p>

        {/* Buttons */}
        <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-orange-600"
          >
            Start Your Project
            <ArrowRight size={20} />
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-orange-400 hover:bg-white/20"
          >
            <PhoneCall size={20} />
            Contact Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}
