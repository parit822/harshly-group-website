"use client";

import { Building2, BriefcaseBusiness, Users, Award } from "lucide-react";

const stats = [
  {
    icon: Building2,
    value: "15+",
    title: "Business Verticals",
  },
  {
    icon: BriefcaseBusiness,
    value: "500+",
    title: "Projects Completed",
  },
  {
    icon: Users,
    value: "250+",
    title: "Happy Clients",
  },
  {
    icon: Award,
    value: "100+",
    title: "Expert Professionals",
  },
];

export default function GroupStats() {
  return (
    <section className="bg-slate-900 py-24">
      <div className="mx-auto max-w-[1450px] px-6">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-orange-500/20 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
            Our Impact
          </span>

          <h2 className="mt-5 text-4xl font-bold text-white lg:text-5xl">
            Trusted by Industries Worldwide
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            Delivering excellence across engineering, infrastructure,
            technology and industrial solutions with measurable success.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:border-orange-400 hover:bg-white/10"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-white">
                  <Icon size={30} />
                </div>

                <h3 className="mt-6 text-5xl font-extrabold text-white">
                  {item.value}
                </h3>

                <p className="mt-3 text-lg font-medium text-slate-300">
                  {item.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}