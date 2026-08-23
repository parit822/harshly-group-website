"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Business } from "@/types/business";

interface BusinessServicesSectionProps {
  business: Business;
}

const BusinessServicesSection = ({
  business,
}: BusinessServicesSectionProps) => {
  return (
    <section
      id="services"
      className="bg-slate-950 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1700px] px-6 lg:px-10">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="text-sm font-bold uppercase tracking-[0.3em] text-orange-500">
            Our Services
          </span>

          <h2 className="mt-5 text-4xl font-bold text-white lg:text-5xl">
  {business.servicesTitle}
</h2>

<p className="mt-6 text-lg leading-8 text-slate-300">
  {business.servicesDescription}
</p>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
  {business.services.map((service) => (
    <motion.div
      key={service.id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 transition-all duration-300 hover:-translate-y-2 hover:border-orange-500 hover:shadow-2xl"
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width:768px) 100vw, (max-width:1280px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent opacity-80 transition duration-500 group-hover:opacity-60" />
      </div>

      <div className="flex flex-1 flex-col p-8">
        <h3 className="text-2xl font-bold text-white">
          {service.title}
        </h3>

        <p className="mt-4 text-base leading-7 text-slate-300">
          {service.description}
        </p>

        <Link
  href="#"
  className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-orange-500 px-5 py-3 font-semibold text-white transition-all duration-300 hover:bg-orange-600 hover:gap-3"
>
  Learn More
  <ArrowRight size={18} />
</Link>
      </div>
    </motion.div>
  ))}
</div>
      </div>
    </section>
  );
};

export default BusinessServicesSection;