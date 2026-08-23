"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import type { Business } from "@/types/business";

interface BusinessAboutSectionProps {
  business: Business;
}

const BusinessAboutSection = ({
  business,
}: BusinessAboutSectionProps) => {
  // const points = [
  //   "Structural Assessment",
  //   "Seismic Retrofitting",
  //   "Foundation Strengthening",
  //   "Rehabilitation & Restoration",
  // ];
  const points = business.aboutPoints;

  return (
    <section
      id="about"
      className="bg-white py-10 lg:py-14"
    >
      <div className="mx-auto max-w-[1700px] px-6 lg:px-10">

        {/* Yahan agle step me layout banega */}
        <motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.7 }}
  className="grid items-center gap-8 lg:grid-cols-2"
>
  {/* Left Image */}
  <div className="group relative h-[580px] overflow-hidden rounded-3xl shadow-2xl">
    <Image
  src={business.images?.about || business.heroImage}
  alt={business.name}
  fill
  sizes="(max-width:768px) 100vw, 50vw"
  className="object-cover transition duration-700 group-hover:scale-105"
/>
  </div>

  {/* Right Content */}
  <div>
    <span className="text-sm font-bold uppercase tracking-[0.3em] text-orange-500">
      About Us
    </span>

    <h2 className="mt-5 max-w-xl text-4xl font-bold leading-tight text-slate-900 lg:text-5xl">
  {business.aboutTitle}
</h2>

    <p className="mt-4 max-w-lg text-base leading-7 text-slate-600">
      {business.fullDescription}
    </p>

    <motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ delay: 0.2 }}
  className="mt-6 grid gap-3"
>
  {points.map((point) => (
    <div
      key={point}
      className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm transition-all duration-300 hover:border-orange-300 hover:shadow-lg"
    >
      <CheckCircle2 className="h-5 w-5 text-orange-500" />

      <span className="font-medium text-slate-700">
        {point}
      </span>
    </div>
  ))}
</motion.div>

<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ delay: 0.3 }}
  className="mt-10"
>
  <button className="inline-flex items-center gap-3 rounded-xl bg-orange-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-orange-600 hover:shadow-xl">
    Explore Our Services
    <ArrowRight size={20} />
  </button>
</motion.div>
  </div>
</motion.div>

      </div>
    </section>
  );
};

export default BusinessAboutSection;