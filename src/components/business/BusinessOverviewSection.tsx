"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Globe2,
  Layers3,
  Network,
} from "lucide-react";

const overviewStats = [
  {
    icon: Building2,
    value: "15",
    label: "Business Verticals",
  },
  {
    icon: Layers3,
    value: "8+",
    label: "Major Industry Sectors",
  },
  {
    icon: Network,
    value: "One",
    label: "Integrated Ecosystem",
  },
  {
    icon: Globe2,
    value: "Multi-Market",
    label: "Growth Vision",
  },
];

export function BusinessOverviewSection() {
  return (
    <section className="overflow-hidden bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1920px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent sm:text-sm">
              Business Overview
            </p>

            <h2 className="mt-4 max-w-xl text-3xl font-bold leading-tight text-primary-deep sm:text-4xl lg:text-5xl">
              Built across industries.
              <span className="block text-accent">
                Connected by one purpose.
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 text-base leading-7 text-muted sm:text-lg sm:leading-8"
          >
            <p>
              Harshly Group brings together a diverse portfolio of businesses
              operating across engineering, infrastructure, electric mobility,
              industrial automation, defence, finance, healthcare, food,
              education, technology and environmental solutions.
            </p>

            <p>
              Each vertical operates with specialized expertise while
              benefiting from the shared strength, strategic direction and
              multidisciplinary capabilities of the wider Group.
            </p>
          </motion.div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {overviewStats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <p className="mt-6 text-3xl font-bold text-primary-deep">
                  {item.value}
                </p>

                <p className="mt-2 text-sm font-semibold text-muted">
                  {item.label}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}