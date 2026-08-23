import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, BriefcaseBusiness } from "lucide-react";

export default function ProjectHero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">

      {/* Background */}
      <Image
         src="/images/businesses/consultant/hero.webp"
        alt="Harshly Projects"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/80 to-slate-950/60" />

      {/* Orange Glow */}
      <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-orange-500/20 blur-[140px]" />
      <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-blue-500/20 blur-[150px]" />

      <div className="relative mx-auto flex w-full max-w-[1450px] items-center px-6 lg:px-12">

        <div className="w-full max-w-5xl">

          <span className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-400">
            Our Projects
          </span>

          <h1 className="mt-8 text-5xl font-bold leading-tight text-white md:text-6xl xl:text-7xl">
            Engineering Excellence
            <span className="block text-orange-400">
              Through Landmark Projects
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
            Harshly Group delivers engineering, infrastructure,
            automation, industrial and sustainable development
            projects that empower businesses and communities
            across India.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            <Link
              href="#featured-projects"
              className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Explore Projects
              <ArrowRight size={20} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Contact Us
            </Link>

          </div>

          {/* Stats */}

          <div className="mt-16 grid w-full grid-cols-2 gap-8 md:grid-cols-4">

            <div>
              <h3 className="text-4xl font-bold text-orange-400">1000+</h3>
              <p className="mt-2 text-sm text-slate-300">
                Projects Completed
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-orange-400">250+</h3>
              <p className="mt-2 text-sm text-slate-300">
                Happy Clients
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-orange-400">20+</h3>
              <p className="mt-2 text-sm text-slate-300">
                States Served
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-orange-400">15+</h3>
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
