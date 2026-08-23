"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";
import type { Business } from "@/types/business";

interface BusinessHeroSectionProps {
  business: Business;
}

const BusinessHeroSection = ({
  business,
}: BusinessHeroSectionProps) => {

//     const features = [
//   "Structural Assessment",
//   "Seismic Strengthening",
//   "Foundation Repair",
//   "Structural Rehabilitation",
// ];
const features = business.heroFeatures;
console.log("Business:", business);
console.log("Hero Features:", business.heroFeatures);
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-slate-950">
      {/* Background Image */}
      <Image
        src={business.images?.hero || business.heroImage}
        alt={business.imageAlt}
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-orange-400"
          >
            Harshly Group
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-6 text-5xl font-extrabold leading-tight text-white lg:text-7xl"
          >
            {business.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg leading-8 text-slate-300"
          >
            {business.shortDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <button className="flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-4 font-semibold text-white transition hover:bg-orange-600">
              Explore Services
              <ArrowRight size={20} />
            </button>

            <button className="rounded-xl border border-white/30 px-6 py-4 font-semibold text-white transition hover:bg-white hover:text-slate-900">
              Contact Experts
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-10 grid gap-4 sm:grid-cols-2"
            >
            {features.map((feature) => (
                <div
                key={feature}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-md"
                >
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />

                <span className="text-sm font-medium text-white">
                    {feature}
                </span>
                </div>
            ))}
            </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{
          repeat: Infinity,
          duration: 1.8,
        }}
        className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2 text-white"
      >
        <ChevronDown size={34} />
      </motion.div>
    </section>
  );
};

export default BusinessHeroSection;