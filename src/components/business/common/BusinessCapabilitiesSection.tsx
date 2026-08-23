"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import type { Business } from "@/types/business";

interface BusinessCapabilitiesSectionProps {
  business: Business;
}

const BusinessCapabilitiesSection = ({
  business,
}: BusinessCapabilitiesSectionProps) => {
  return (
    <section className="bg-slate-900 py-20">
      <div className="mx-auto max-w-[1700px] px-6 lg:px-10">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="text-sm font-bold uppercase tracking-[0.3em] text-orange-500">
            Core Capabilities
          </span>

          <h2 className="mt-5 text-4xl font-bold text-white lg:text-5xl">
  {business.capabilitiesTitle}
</h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
  {business.capabilitiesDescription}
</p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {business.capabilities.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-950 p-6 hover:border-orange-500 transition-all duration-300"
            >
              <CheckCircle2
                className="text-orange-500"
                size={24}
              />

              <span className="font-semibold text-white">
                {item.title}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BusinessCapabilitiesSection;