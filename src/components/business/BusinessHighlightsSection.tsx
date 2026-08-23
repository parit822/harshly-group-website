import { ArrowUpRight } from "lucide-react";

import type { BusinessHighlight } from "@/types/business";

interface Props {
  highlights: BusinessHighlight[];
}

export default function BusinessHighlightsSection({
  highlights,
}: Props) {
  return (
    <section className="bg-slate-950 py-20">
      <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">

        <div className="mb-14">

          <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-500">
            BUSINESS HIGHLIGHTS
          </p>

          <h2 className="mt-4 text-4xl font-bold text-white">
            Engineering Excellence That Sets Us Apart
          </h2>

          <p className="mt-5 max-w-2xl text-slate-300">
            From structural assessment to long-term rehabilitation, 
            our engineering expertise delivers reliable, safe and future-ready infrastructure solutions.
          </p>

        </div>

        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">

          {highlights.map((item) => (

            <div
              key={item.id}
              className="group rounded-2xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:-translate-y-2 hover:border-orange-500"
            >

              <div className="flex items-center justify-between">

                <span className="text-sm font-bold text-orange-500">
                  {String(item.id).padStart(2, "0")}
                </span>

                <ArrowUpRight className="text-slate-400 transition group-hover:text-orange-500 group-hover:translate-x-1 group-hover:-translate-y-1" />

              </div>

              <h3 className="mt-10 text-2xl font-bold text-white">
                {item.title}
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                {item.description}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}