import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  HeartHandshake,
  Lightbulb,
  Users,
} from "lucide-react";

const values = [
  {
    icon: Users,
    title: "People First",
    description:
      "We create an environment where talented people can learn, contribute, and grow together.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We encourage new ideas, practical innovation, and technology-driven solutions.",
  },
  {
    icon: HeartHandshake,
    title: "Collaboration",
    description:
      "Our teams work together across disciplines to solve meaningful business and engineering challenges.",
  },
  {
    icon: CheckCircle2,
    title: "Excellence",
    description:
      "We believe in delivering high-quality work with responsibility, consistency, and integrity.",
  },
];

const benefits = [
  "Learning and professional development",
  "Collaborative work environment",
  "Exposure to multiple business verticals",
  "Opportunity to work on real-world projects",
  "Innovation-driven culture",
  "Long-term career growth",
];

export default function CareersPage() {
  return (
    <main className="bg-white">

      {/* =====================================================
          HERO
      ====================================================== */}
      <section className="relative flex min-h-[78vh] items-center overflow-hidden bg-slate-950">

        <Image
          src="/images/businesses/consultant/hero.webp"
          alt="Careers at Harshly Group"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-slate-950/55" />

        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-orange-500/20 blur-[140px]" />

        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[140px]" />

        <div className="relative z-10 mx-auto w-full max-w-[1450px] px-6 py-28 lg:px-12">

          <div className="max-w-4xl">

            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-400">
              <BriefcaseBusiness size={16} />
              Careers
            </span>

            <h1 className="mt-8 text-5xl font-bold leading-[1.05] text-white md:text-6xl xl:text-7xl">
              Build Your Career
              <span className="block text-orange-400">
                With Harshly Group
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
              Join a growing organization working across engineering,
              infrastructure, technology, finance, healthcare,
              manufacturing, education, and sustainable development.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                href="#opportunities"
                className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-semibold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-400"
              >
                Explore Opportunities
                <ArrowRight size={20} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border border-white/25 px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-white/10"
              >
                Contact Us
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          INTRO
      ====================================================== */}
      <section className="bg-white py-24 lg:py-32">

        <div className="mx-auto grid max-w-[1450px] items-center gap-16 px-6 lg:grid-cols-2 lg:px-12">

          <div>

            <span className="text-sm font-bold uppercase tracking-[0.3em] text-orange-500">
              Life at Harshly
            </span>

            <h2 className="mt-5 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
              Grow With
              <span className="block text-orange-500">
                Purpose & Opportunity
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
              At Harshly Group, we believe that strong organizations are
              built by talented people. We aim to create an environment
              where individuals can develop their skills, take ownership,
              collaborate with others, and contribute to meaningful work.
            </p>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              With diverse businesses and multidisciplinary teams, our
              people get opportunities to learn from different industries
              and work on challenging real-world projects.
            </p>

          </div>

          <div className="relative">

            <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full bg-orange-500/10 blur-3xl" />

            <div className="relative h-[520px] overflow-hidden rounded-[32px] shadow-2xl">

              <Image
                src="/images/businesses/consultant/team.webp"
                alt="Harshly Group Team"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition duration-700 hover:scale-105"
              />

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          WHY JOIN US
      ====================================================== */}
      <section className="bg-slate-50 py-24 lg:py-32">

        <div className="mx-auto max-w-[1450px] px-6 lg:px-12">

          <div className="mx-auto max-w-3xl text-center">

            <span className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">
              Why Join Us
            </span>

            <h2 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
              More Than Just
              <span className="text-orange-500">
                {" "}a Job
              </span>
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Become part of a team where ideas, collaboration, learning,
              and excellence come together.
            </p>

          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="group rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl"
                >

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-500 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {value.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </section>

      {/* =====================================================
          BENEFITS
      ====================================================== */}
      <section className="bg-white py-24 lg:py-32">

        <div className="mx-auto grid max-w-[1200px] items-center gap-16 px-6 lg:grid-cols-2">

          <div>

            <span className="text-sm font-bold uppercase tracking-[0.3em] text-orange-500">
              Employee Experience
            </span>

            <h2 className="mt-5 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
              A Place to
              <span className="block text-orange-500">
                Learn & Grow
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              We focus on creating opportunities that help our people
              develop professionally while contributing to real projects
              and meaningful business outcomes.
            </p>

          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            {benefits.map((benefit) => (

              <div
                key={benefit}
                className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:border-orange-300 hover:bg-orange-50"
              >

                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />

                <span className="text-sm font-semibold leading-6 text-slate-700">
                  {benefit}
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          OPPORTUNITIES
      ====================================================== */}
      <section
        id="opportunities"
        className="bg-slate-950 py-24 lg:py-32"
      >

        <div className="mx-auto max-w-[1200px] px-6 text-center">

          <span className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-400">
            Opportunities
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            Start Your Journey
            <span className="block text-orange-400">
              With Us
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            We are continuously looking for talented, passionate, and
            motivated people who want to create meaningful impact.
          </p>

          <div className="mx-auto mt-12 max-w-3xl rounded-[32px] border border-white/10 bg-white/[0.04] p-10 backdrop-blur">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-400">
              <BriefcaseBusiness size={30} />
            </div>

            <h3 className="mt-6 text-2xl font-bold text-white">
              Interested in Joining Harshly Group?
            </h3>

            <p className="mt-4 text-slate-400">
              Send us your profile and let us know how you can contribute
              to our growing team.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-semibold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-400"
            >
              Send Your Profile
              <ArrowRight size={20} />
            </Link>

          </div>

        </div>

      </section>

      {/* =====================================================
          CTA
      ====================================================== */}
      <section className="relative overflow-hidden bg-orange-500">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-slate-950/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1200px] px-6 py-24 text-center">

          <span className="text-sm font-bold uppercase tracking-[0.25em] text-slate-950/70">
            Your Next Chapter
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-950 md:text-5xl">
            Let&apos;s Build the Future Together
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-950/75">
            Bring your skills, ideas, and ambition to a team building
            solutions across multiple industries.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-slate-950 px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-slate-900"
          >
            Get in Touch
            <ArrowRight size={20} />
          </Link>

        </div>

      </section>

    </main>
  );
}
