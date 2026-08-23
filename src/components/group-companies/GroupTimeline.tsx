import { Calendar } from "lucide-react";

const timeline = [
  {
    year: "2017",
    title: "Foundation",
    description:
      "Harshly Group was established with a vision to deliver engineering excellence.",
  },
  {
    year: "2020",
    title: "Business Expansion",
    description:
      "Expanded into infrastructure, fire safety and industrial engineering solutions.",
  },
  {
    year: "2023",
    title: "Diversified Growth",
    description:
      "Introduced technology, finance, EV and environmental business verticals.",
  },
  {
    year: "2026",
    title: "Future Vision",
    description:
      "Building sustainable, innovative and technology-driven businesses for global impact.",
  },
];

export default function GroupTimeline() {
  return (
    <section className="bg-gradient-to-b from-white to-slate-50 py-24">
      <div className="mx-auto max-w-[1450px] px-6">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-orange-100 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-orange-600">
            Our Journey
          </span>

          <h2 className="mt-5 text-4xl font-bold leading-tight text-slate-900 lg:text-5xl">
            Growing With Innovation
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 lg:text-lg">
            Every milestone represents our commitment to engineering
            excellence, sustainable growth and innovation across multiple
            industries.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Line */}
          <div className="absolute left-0 right-0 top-10 hidden h-[3px] rounded-full bg-orange-200 lg:block"></div>

          <div className="grid gap-8 lg:grid-cols-4">
            {timeline.map((item) => (
              <div
                key={item.year}
                className="relative rounded-3xl border border-slate-200 bg-white px-7 pb-8 pt-12 text-center shadow-md transition-all duration-300 hover:-translate-y-3 hover:border-orange-300 hover:shadow-2xl"
              >
                {/* Icon */}
                <div className="absolute -top-9 left-1/2 flex h-[72px] w-[72px] -translate-x-1/2 items-center justify-center rounded-full bg-orange-500 text-white shadow-xl">
                  <Calendar size={30} />
                </div>

                {/* Year */}
                <h3 className="mt-4 text-5xl font-extrabold text-orange-500">
                  {item.year}
                </h3>

                {/* Title */}
                <h4 className="mt-3 text-2xl font-bold text-slate-900">
                  {item.title}
                </h4>

                {/* Description */}
                <p className="mt-5 text-[15px] leading-8 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}