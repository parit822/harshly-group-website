"use client";

import { ArrowRight, Download } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

import { CONTACT_DATA } from "@/data/contact";

export default function ContactHero() {
  const { hero } = CONTACT_DATA;

  return (
    <section className="relative overflow-hidden bg-slate-950">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={hero.image}
          alt={hero.title}
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-slate-950/40" />
      </div>

      <div className="relative mx-auto flex min-h-screen items-center max-w-7xl px-6 py-32 lg:px-8">
        <div className="max-w-3xl">

          {/* Badge */}

          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-400"
          >
            {hero.badge}
          </motion.span>

          {/* Title */}

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-8 text-5xl font-bold leading-tight text-white md:text-7xl"
          >
            {hero.title}
          </motion.h1>

          {/* Description */}

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 max-w-2xl text-lg leading-8 text-slate-300"
          >
            {hero.description}
          </motion.p>

          {/* Buttons */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-5"
          >
            <button className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-7 py-4 font-semibold text-white transition hover:bg-orange-600">
              {hero.primaryButton}
              <ArrowRight size={20} />
            </button>

            <button className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-slate-900">
              {hero.secondaryButton}
              <Download size={20} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}