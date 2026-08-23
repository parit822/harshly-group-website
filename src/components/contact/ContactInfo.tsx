"use client";

import { motion } from "framer-motion";
import {
  Clock3,
  Mail,
  MapPin,
  Phone,
  ExternalLink,
} from "lucide-react";

import { CONTACT_DATA } from "@/data/contact";

const icons = {
  MapPin,
  Phone,
  Mail,
  Clock3,
};

export default function ContactInfo() {
  const cards = Object.values(CONTACT_DATA.contactCards);

  return (
    <section className="py-20 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid gap-8 md:grid-cols-2 xl:grid-cols-4"
        >
          {cards.map((card) => {
            const Icon = icons[card.icon as keyof typeof icons];

            return (
              <motion.div
                key={card.title}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm hover:border-orange-500 hover:shadow-2xl"
              >
                {/* Icon */}

                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-orange-500">
                  <Icon size={30} />
                </div>

                {/* Title */}

                <h3 className="text-xl font-bold text-slate-900">
                  {card.title}
                </h3>

                {/* Value */}

                <div className="mt-4">
                  {card.link?.startsWith("tel:") ? (
                    <a
                      href={card.link}
                      className="font-semibold text-slate-700 transition hover:text-orange-500"
                    >
                      {card.value}
                    </a>
                  ) : card.link?.startsWith("mailto:") ? (
                    <a
                      href={card.link}
                      className="font-semibold text-slate-700 transition hover:text-orange-500 break-all"
                    >
                      {card.value}
                    </a>
                  ) : (
                    <p className="font-semibold text-slate-700">
                      {card.value}
                    </p>
                  )}
                </div>

                {/* Description */}

                <p className="mt-2 text-sm leading-7 text-slate-500">
                  {card.description}
                </p>

                {/* Google Map Button */}

                {card.icon === "MapPin" && card.link && (
                  <a
                    href={card.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange-500 transition hover:text-orange-600"
                  >
                    View on Google Maps
                    <ExternalLink size={16} />
                  </a>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}