import {
  Award,
  Building2,
  Globe2,
  ShieldCheck,
  Users,
  Lightbulb,
} from "lucide-react";

const features = [
  {
    icon: Building2,
    title: "15+ Business Verticals",
    description:
      "Diversified expertise across engineering, infrastructure, technology, finance and industrial sectors.",
  },
  {
    icon: Users,
    title: "Experienced Professionals",
    description:
      "A multidisciplinary team delivering innovative, high-quality engineering and consulting solutions.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted & Reliable",
    description:
      "Committed to safety, quality assurance and long-term client relationships.",
  },
  {
    icon: Globe2,
    title: "PAN India Presence",
    description:
      "Serving industries and organizations across India with scalable engineering solutions.",
  },
  {
    icon: Lightbulb,
    title: "Innovation Driven",
    description:
      "Leveraging modern technologies, automation and sustainable engineering practices.",
  },
  {
    icon: Award,
    title: "Commitment to Excellence",
    description:
      "Delivering value through precision, quality and continuous improvement.",
  },
];

export default function WhyGroup() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-[1500px] px-6">

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-orange-100 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
            Why Choose Us
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Why Companies Trust Harshly Group
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Combining engineering excellence, innovation and diversified
            expertise to deliver sustainable business solutions across
            multiple industries.
          </p>

        </div>

        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">

          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-orange-500 hover:shadow-2xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-orange-500 transition group-hover:bg-orange-500 group-hover:text-white">
                  <Icon size={30} />
                </div>

                <h3 className="text-2xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}