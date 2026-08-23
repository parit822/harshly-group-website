import { CheckCircle2 } from "lucide-react";

import type { BusinessCapability } from "@/types/business";

interface BusinessCapabilitiesSectionProps {
  capabilities: BusinessCapability[];
  industriesServed: string[];
}

const BusinessCapabilitiesSection = ({
  capabilities,
  industriesServed,
}: BusinessCapabilitiesSectionProps) => {
  return (
    <section className="bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1800px] px-5 sm:px-8 lg:px-12">

        <div className="grid gap-16 lg:grid-cols-2">

          {/* Left */}

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.28em] text-orange-500">
              Capabilities
            </p>

            <h2 className="mt-4 text-4xl font-bold text-slate-900">
              What we deliver.
            </h2>

            <div className="mt-10 space-y-5">

              {capabilities.map((capability) => (

                <div
                  key={capability.id}
                  className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-lg"
                >
                  <CheckCircle2
                    className="mt-1 text-orange-500"
                    size={24}
                  />

                  <h3 className="text-lg font-semibold text-slate-900">
                    {capability.title}
                  </h3>

                </div>

              ))}

            </div>

          </div>

          {/* Right */}

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.28em] text-orange-500">
              Industries Served
            </p>

            <h2 className="mt-4 text-4xl font-bold text-slate-900">
              Trusted across industries.
            </h2>

            <div className="mt-10 flex flex-wrap gap-4">

              {industriesServed.map((industry) => (

                <span
                  key={industry}
                  className="rounded-full border border-orange-200 bg-orange-50 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-orange-500 hover:text-white"
                >
                  {industry}
                </span>

              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default BusinessCapabilitiesSection;