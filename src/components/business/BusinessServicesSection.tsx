import { ArrowUpRight } from "lucide-react";
import type { BusinessService } from "@/types/business";

interface BusinessServicesSectionProps {
  businessName: string;
  services: BusinessService[];
}

const BusinessServicesSection = ({
  businessName,
  services,
}: BusinessServicesSectionProps) => {
  return (
    <section className="bg-slate-950 py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1800px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-orange-500">
              Core Services
            </p>

            <h2 className="mt-4 max-w-xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Specialized solutions for evolving industry needs.
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-slate-300 sm:text-lg">
              Explore the core services offered by {businessName}, designed to
              support performance, reliability and long-term business value.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <article
                key={service.id}
                className="group flex min-h-[290px] flex-col border border-white/15 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-500/70 hover:bg-white/[0.07] sm:p-7"
              >
                <div className="flex items-start justify-between">
                  <span className="text-sm font-bold tracking-[0.2em] text-orange-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <ArrowUpRight
                    size={22}
                    className="text-slate-400 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-orange-500"
                  />
                </div>

                <div className="mt-auto pt-14">
                  <h3 className="text-xl font-bold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-300">
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessServicesSection;