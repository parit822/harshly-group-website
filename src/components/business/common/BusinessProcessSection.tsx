"use client";

import { motion } from "framer-motion";
import type { Business } from "@/types/business";

interface BusinessProcessSectionProps {
  business: Business;
}

const BusinessProcessSection = ({
  business,
}: BusinessProcessSectionProps) => {
  return (
    <section className="bg-slate-900 py-20">
      <div className="mx-auto max-w-[1700px] px-6 lg:px-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="text-sm font-bold uppercase tracking-[0.3em] text-orange-500">
            Our Process
          </span>

          <h2 className="mt-5 text-4xl font-bold text-white lg:text-5xl">
  {business.processTitle}
</h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
  {business.processDescription}
</p>
        </motion.div>

        {/* Timeline */}

        <div className="mt-20 relative">

          <div className="absolute left-0 right-0 top-12 hidden h-1 bg-slate-700 lg:block" />

          <div className="grid gap-10 lg:grid-cols-5">

            {business.process.map((step) => (

              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative"
              >

                <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border-4 border-orange-500 bg-slate-950 text-3xl font-bold text-white">
                  {String(step.id).padStart(2, "0")}
                </div>

                <h3 className="mt-8 text-2xl font-bold text-white">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {step.description}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default BusinessProcessSection;