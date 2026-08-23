import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const features = [
  {
    title: "Environmental Responsibility",
    description:
      "Integrating environmentally responsible practices across every engineering solution.",
  },
  {
    title: "Sustainable Innovation",
    description:
      "Developing smart, efficient, and future-ready infrastructure through innovation.",
  },
  {
    title: "Community Development",
    description:
      "Creating projects that improve quality of life and support long-term community growth.",
  },
  {
    title: "Long-Term Value",
    description:
      "Delivering sustainable solutions that generate lasting value for businesses and society.",
  },
];

export default function SustainabilityVision() {
  return (
    <section
      id="vision"
      className="bg-white py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1450px] items-center gap-20 px-6 lg:grid-cols-2 lg:px-12">

        {/* Left */}
        <div>

          <span className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">
            Our Vision
          </span>

          <h2 className="mt-6 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
            Driving Sustainable Engineering
            <span className="block text-orange-500">
              for a Better Tomorrow
            </span>
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Sustainability is at the core of Harshly Group's engineering philosophy.
            Every project is designed to balance innovation, operational excellence,
            and environmental responsibility while creating long-term value for clients,
            communities, and future generations.
          </p>

          <div className="mt-10 space-y-6">
            {features.map((item) => (
              <div
                key={item.title}
                className="flex gap-4"
              >
                <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-orange-500" />

                <div>
                  <h3 className="font-semibold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Right */}

       {/* Right */}
<div className="relative">

  {/* Background Glow */}
  <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full bg-orange-500/10 blur-3xl" />

  {/* Image */}
  <div className="overflow-hidden rounded-[32px] shadow-2xl">
    <Image
      src="/images/businesses/water/team.webp"
      alt="Sustainability Vision"
      width={720}
      height={900}
      className="h-[880px] w-full rounded-[32px] object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
    />
  </div>

</div>

      </div>
    </section>
  );
}
