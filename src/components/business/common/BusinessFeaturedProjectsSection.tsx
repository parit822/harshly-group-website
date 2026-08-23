"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Business } from "@/types/business";

interface BusinessFeaturedProjectsSectionProps {
  business: Business;
}

const BusinessFeaturedProjectsSection = ({
  business,
}: BusinessFeaturedProjectsSectionProps) => {
  return (
    <section className="bg-slate-950 py-20">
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
            Featured Projects
          </span>

          <h2 className="mt-5 text-4xl font-bold text-white lg:text-5xl">
            Engineering Excellence Delivered Across Projects
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Discover some of our completed structural engineering and
            rehabilitation projects demonstrating quality, innovation
            and long-term performance.
          </p>
        </motion.div>

        {/* Projects */}

        <div className="mt-16 grid gap-8 lg:grid-cols-3">

          {business.projects.map((project) => (

            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 transition-all duration-500 hover:-translate-y-3 hover:border-orange-500 hover:shadow-2xl hover:shadow-orange-500/20"
            >

              <div className="relative h-72 overflow-hidden">

                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />

                <span className="absolute left-5 top-5 rounded-full bg-orange-500 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
                  {project.category}
                </span>

              </div>

              <div className="p-8">

                <div className="flex items-start justify-between">

                  <h3 className="text-2xl font-bold text-white">
                    {project.title}
                  </h3>

                  <ArrowUpRight
                    size={22}
                    className="text-orange-500 transition group-hover:rotate-45"
                  />

                </div>

                <p className="mt-5 leading-7 text-slate-400">
                  {project.description}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default BusinessFeaturedProjectsSection;