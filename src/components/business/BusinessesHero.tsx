"use client";

import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

export function BusinessesHero() {
  return (
    <section className="relative overflow-hidden bg-primary-deep text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.2),transparent_35%)]" />

      <div className="relative mx-auto grid min-h-[520px] w-full max-w-[1920px] items-end px-5 py-16 sm:px-8 sm:py-20 lg:min-h-[620px] lg:grid-cols-[1.1fr_0.9fr] lg:px-12 lg:py-24 xl:px-16">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-accent sm:text-sm"
          >
            Our Business Verticals
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="max-w-4xl text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Diverse capabilities.
            <span className="block text-accent">
              One unified vision.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="mt-6 max-w-2xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8"
          >
            Harshly Group operates across engineering, infrastructure,
            mobility, healthcare, technology, finance, education and
            environmental solutions—delivering multidisciplinary value through
            one integrated ecosystem.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-10 flex justify-start lg:mt-0 lg:justify-end"
        >
          <a
            href="#business-verticals"
            className="group flex h-28 w-28 items-center justify-center rounded-full border border-white/30 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-accent hover:bg-accent sm:h-32 sm:w-32"
          >
            <span className="flex flex-col items-center gap-2 text-center text-xs font-bold uppercase tracking-[0.12em]">
              Explore
              <ArrowDownRight
                className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
                aria-hidden="true"
              />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}