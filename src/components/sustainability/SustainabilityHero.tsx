import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";

export default function SustainabilityHero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">

      {/* Background */}
      <Image
        src="/images/businesses/water/hero.webp"
        alt="Harshly Sustainability"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-slate-950/65" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-slate-950/60" />

      {/* Glow Effects */}
      <div className="absolute -left-24 top-20 h-96 w-96 rounded-full bg-orange-500/15 blur-[150px]" />
      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-green-500/10 blur-[180px]" />

      <div className="relative mx-auto w-full max-w-[1450px] px-6 lg:px-12">
        <div className="max-w-5xl">

          {/* Badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-400">
            <Leaf size={16} className="text-green-400" />
            Sustainability
          </span>

          {/* Heading */}
          <h1 className="mt-8 text-6xl lg:text-7xl font-bold leading-tight text-white md:text-6xl xl:text-7xl">
            Building a
            <span className="block text-orange-400">
              Sustainable Future
            </span>
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
            At Harshly Group, sustainability is embedded into every
            engineering solution. We strive to create environmentally
            responsible, innovative, and future-ready infrastructure
            that delivers lasting value to industries, communities,
            and the planet.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-5">

            <Link
              href="#vision"
              className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-4 text-lg rounded-full font-semibold text-white transition-all duration-300 hover:bg-orange-600"
            >
              Explore Our Vision
              <ArrowRight size={20} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-white/10"
            >
              Contact Us
            </Link>

          </div>

          {/* Stats */}
          <div className="mt-16 grid w-full grid-cols-2 gap-8 md:grid-cols-4">

            <div className="text-center">
              <h3 className="text-4xl font-bold text-orange-400">
                100%
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Environmental Commitment
              </p>
            </div>

            <div className="text-center">
              <h3 className="text-4xl font-bold text-orange-400">
                50+
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Sustainable Projects
              </p>
            </div>

            <div className="text-center">
              <h3 className="text-4xl font-bold text-orange-400">
                20+
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Green Initiatives
              </p>
            </div>

            <div className="text-center">
              <h3 className="text-4xl font-bold text-orange-400">
                15+
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Business Verticals
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute -bottom-14 left-1/2 z-30 -translate-x-1/2">
        <div className="flex h-28 w-14 items-start justify-center rounded-full border-2 border-white/60 bg-slate-900/90 p-3 shadow-2xl backdrop-blur-xl">
          <div className="mt-2 h-5 w-5 animate-bounce rounded-full bg-orange-500 shadow-[0_0_25px_rgba(249,115,22,0.9)]" />
        </div>
      </div>

    </section>
  );
}
