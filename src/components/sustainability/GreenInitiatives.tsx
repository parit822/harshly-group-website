import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { initiatives } from "@/data/sustainability";

export default function GreenInitiatives() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1450px] px-6 lg:px-12">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">
            Green Initiatives
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
            Innovation Driving
            <span className="block text-orange-500">
              Sustainable Impact
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Through innovative engineering and environmental stewardship,
            Harshly Group delivers sustainable initiatives that create lasting
            value for industries, communities and the environment.
          </p>
        </div>

        {/* Initiatives */}
        <div className="mt-24 space-y-28">
          {initiatives.map((item, index) => (
            <div
              key={item.title}
              className={`grid items-center gap-16 lg:grid-cols-2 ${
                index % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Image */}
              <div className="overflow-hidden rounded-3xl shadow-xl">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={700}
                  height={500}
                  className="h-[450px] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Content */}
              <div>
                <h3 className="text-3xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-6 text-lg leading-8 text-slate-600">
                  {item.description}
                </p>

                <div className="mt-8 space-y-4">
                  {item.benefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle2 className="h-6 w-6 text-orange-500" />

                      <span className="text-slate-700">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}