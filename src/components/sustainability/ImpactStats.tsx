import {
  Droplets,
  Leaf,
  Factory,
  Globe,
} from "lucide-react";

const stats = [
  {
    icon: Droplets,
    value: "500M+",
    label: "Litres of Water Treated",
    description:
      "Supporting industries with efficient water treatment solutions.",
  },
  {
    icon: Leaf,
    value: "50+",
    label: "Sustainable Projects",
    description:
      "Delivering environmentally responsible engineering projects.",
  },
  {
    icon: Factory,
    value: "100+",
    label: "Industrial Clients",
    description:
      "Trusted by organizations across multiple industries.",
  },
  {
    icon: Globe,
    value: "20+",
    label: "Cities Served",
    description:
      "Providing sustainable infrastructure solutions across India.",
  },
];

export default function ImpactStats() {
  return (
    <section className="relative overflow-hidden bg-slate-900 py-24 lg:py-32">

      {/* Background Glow */}
      <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-orange-500/10 blur-[140px]" />
      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[140px]" />

      <div className="relative mx-auto max-w-[1450px] px-6 lg:px-12">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-400">
            Our Impact
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            Sustainability in
            <span className="block text-orange-400">
              Numbers
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Every project reflects our commitment to responsible engineering,
            environmental protection, and long-term sustainable growth.
          </p>
        </div>

        {/* Stats */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-3 hover:border-orange-400 hover:bg-white/10"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500/10">
                  <Icon className="h-8 w-8 text-orange-400 transition-transform duration-500 group-hover:scale-110" />
                </div>

                <h3 className="mt-8 text-5xl font-bold text-orange-400">
                  {item.value}
                </h3>

                <h4 className="mt-3 text-xl font-semibold text-white">
                  {item.label}
                </h4>

                <p className="mt-4 leading-7 text-slate-300">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}