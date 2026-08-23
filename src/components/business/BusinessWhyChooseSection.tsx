import Image from "next/image";
import {
  Award,
  ShieldCheck,
  Users,
  Clock3,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Engineering Excellence",
    description:
      "Delivering innovative engineering solutions backed by technical expertise and industry standards.",
  },
  {
    icon: ShieldCheck,
    title: "Quality & Safety",
    description:
      "Every project follows strict quality assurance, compliance and safety procedures.",
  },
  {
    icon: Users,
    title: "Experienced Professionals",
    description:
      "A multidisciplinary team committed to delivering reliable and scalable solutions.",
  },
  {
    icon: Clock3,
    title: "On-Time Delivery",
    description:
      "Structured execution methodology ensures projects are delivered on schedule.",
  },
];

export default function BusinessWhyChooseSection() {
  return (
    <section className="bg-slate-950 py-20 lg:py-28">
      <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">

        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* Left Side */}

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.32em] text-orange-500">
              Why Choose Harshly
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight text-white lg:text-5xl">
              Engineering expertise you can trust.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Harshly Group combines engineering excellence,
              operational efficiency and quality execution
              to deliver reliable solutions across industries.
            </p>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">

              {features.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group rounded-xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:border-orange-500 hover:bg-white/10"
                  >
                    <div className="flex items-center justify-between">

                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500">
                        <Icon className="text-white" size={22} />
                      </div>

                      <ArrowUpRight className="text-slate-500 transition group-hover:text-orange-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-300">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Right Side */}

          <div className="relative overflow-hidden rounded-3xl">

            <Image
              src="/images/why-choose/engineering-team.webp"
              alt="Engineering Team"
              width={900}
              height={1100}
              className="h-full w-full object-cover"
            />

          </div>

        </div>

      </div>
    </section>
  );
}
