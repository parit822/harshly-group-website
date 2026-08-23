import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function GroupHero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-visible">
      {/* Background Image */}
      <Image
        src="/images/businesses/consultant/hero.webp"
        alt="Harshly Group Companies"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-slate-950/75" />

      {/* Orange Glow */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="relative flex min-h-screen items-center px-6 sm:px-8 lg:px-16 xl:px-24">
  <div className="w-full max-w-2xl lg:max-w-3xl lg:ml-0">

          <span className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-orange-400">
            Our Group Companies
          </span>

          <h1 className="mt-8 text-5xl font-bold leading-tight text-white md:text-6xl lg:text-7xl">
            Building Strong Businesses,
            <span className="block text-orange-400">
              Creating Greater Impact
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
            Harshly Group is a diversified organization delivering engineering,
            infrastructure, environmental, industrial, technology and financial
            solutions through specialized companies committed to innovation,
            quality and sustainability.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">
            <Link
              href="#companies"
              className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Explore Companies
              <ArrowRight size={20} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      {/* Premium Scroll Indicator */}
<div className="absolute -bottom-12 left-1/2 z-30 -translate-x-1/2">
  <div className="flex h-36 w-14 items-start justify-center rounded-full border-2 border-white/70 bg-slate-900/80 p-3 backdrop-blur-xl shadow-2xl">
  <div className="mt-2 h-6 w-6 animate-bounce rounded-full bg-orange-500 shadow-[0_0_25px_rgba(249,115,22,0.9)]" />
</div>
</div>
    </section>
  );
}
