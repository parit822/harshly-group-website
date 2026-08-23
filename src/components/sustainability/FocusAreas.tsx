import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  Leaf,
  Zap,
  Recycle,
  Factory,
  Users,
} from "lucide-react";

const focusAreas = [
  {
    icon: Droplets,
    title: "Water Management",
    description:
      "Delivering advanced water treatment, purification and conservation solutions.",
  },
  {
    icon: Leaf,
    title: "Green Innovation",
    description:
      "Developing environmentally responsible technologies for sustainable growth.",
  },
  {
    icon: Zap,
    title: "Energy Efficiency",
    description:
      "Optimizing industrial systems to reduce energy consumption and emissions.",
  },
  {
    icon: Recycle,
    title: "Circular Economy",
    description:
      "Encouraging resource recovery, recycling and responsible waste management.",
  },
  {
    icon: Factory,
    title: "Sustainable Infrastructure",
    description:
      "Building resilient industrial infrastructure with long-term environmental value.",
  },
  {
    icon: Users,
    title: "Community Development",
    description:
      "Creating engineering solutions that positively impact society and future generations.",
  },
];

export default function FocusAreas() {
  return (
    <section className="bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-[1450px] px-6 lg:px-12">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">
            Focus Areas
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
            Sustainability
            <span className="block text-orange-500">
              Priorities
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Our sustainability initiatives are focused on responsible
            engineering, environmental stewardship and creating lasting value
            for industries, communities and future generations.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {focusAreas.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-md transition-all duration-500 hover:-translate-y-3 hover:border-orange-400 hover:shadow-2xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500/10 transition-all duration-500 group-hover:bg-orange-500">
                  <Icon className="h-8 w-8 text-orange-500 transition-all duration-500 group-hover:scale-110 group-hover:text-white" />
                </div>

                <h3 className="mt-8 text-2xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  {item.description}
                </p>

                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-orange-500 transition-all duration-300 hover:gap-3"
                >
                  Learn More
                  <ArrowRight size={18} />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}