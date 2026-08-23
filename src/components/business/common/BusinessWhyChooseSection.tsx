"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import type { Business } from "@/types/business";

interface BusinessWhyChooseSectionProps {
  business: Business;
}

const BusinessWhyChooseSection = ({
  business,
}: BusinessWhyChooseSectionProps) => {
  return (
    <section className="bg-slate-950 py-20">
      <div className="mx-auto max-w-[1700px] px-6 lg:px-10">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left Image */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl"
          >
            <Image
              src={business.images?.team || ""}
              alt={`${business.name} Team`}
              width={900}
              height={700}
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* Right Content */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-bold uppercase tracking-[0.3em] text-orange-500">
              Why Choose Us
            </span>

            <h2 className="mt-5 text-4xl font-bold text-white lg:text-5xl">
  {business.whyChooseTitle}
</h2>

            <p className="mt-6 text-lg leading-8 text-slate-300">
  {business.whyChooseDescription}
</p>

            <div className="mt-10 space-y-6">
              {business.whyChoose.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4"
                >
                  <CheckCircle2
                    className="mt-1 text-orange-500"
                    size={22}
                  />

                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-slate-400 leading-7">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default BusinessWhyChooseSection;