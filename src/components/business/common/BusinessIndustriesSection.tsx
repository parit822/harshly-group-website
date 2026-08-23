"use client";

import { motion } from "framer-motion";
import { Building2 } from "lucide-react";
import type { Business } from "@/types/business";

interface Props {
  business: Business;
}

export default function BusinessIndustriesSection({ business }: Props) {
  return (
    <section className="bg-slate-900 py-20">
      <div className="mx-auto max-w-[1700px] px-6 lg:px-10">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <span className="text-sm font-bold uppercase tracking-[0.3em] text-orange-500">
            Industries We Serve
          </span>

          <h2 className="mt-5 text-4xl font-bold text-white lg:text-5xl">
  {business.industriesTitle}
</h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
  {business.industriesDescription}
</p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {business.industriesServed.map((industry, index) => (

            <motion.div
              key={industry}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group flex items-center gap-4 rounded-2xl border border-slate-700 bg-slate-950 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-orange-500"
            >
              <Building2 className="text-orange-500" size={26} />

              <span className="font-semibold text-white">
                {industry}
              </span>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}