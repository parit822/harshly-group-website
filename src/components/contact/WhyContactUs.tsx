import {
  Clock3,
  Users,
  MapPinned,
  ShieldCheck,
  Factory,
  Handshake,
} from "lucide-react";

const features = [
  {
    icon: Clock3,
    title: "24 Hours Response",
    description:
      "Every inquiry is reviewed by our experts and responded to within one business day.",
  },
  {
    icon: Users,
    title: "Expert Engineering Team",
    description:
      "Experienced consultants delivering reliable engineering and industrial solutions.",
  },
  {
    icon: MapPinned,
    title: "PAN India Service",
    description:
      "Supporting projects across India with professional on-site and remote assistance.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Partner",
    description:
      "Transparent communication and dependable project execution.",
  },
  {
    icon: Factory,
    title: "Multi Industry Expertise",
    description:
      "Engineering, Fire Safety, Industrial, Water, EV and Automation solutions.",
  },
  {
    icon: Handshake,
    title: "Long-Term Support",
    description:
      "Our relationship continues even after successful project delivery.",
  },
];

export default function WhyContactUs() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-orange-500/20 bg-orange-100 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
            Why Choose Harshly
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900">
            Why Companies Trust Us
          </h2>

          <p className="mt-5 text-lg text-slate-600">
            Trusted engineering, industrial and sustainable solutions backed by
            innovation, quality and long-term commitment.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-orange-500 hover:shadow-xl"
              >
                <div className="mb-6 inline-flex rounded-2xl bg-orange-100 p-4 text-orange-600 transition group-hover:bg-orange-500 group-hover:text-white">
                  <Icon size={30} />
                </div>

                <h3 className="mb-3 text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="leading-7 text-slate-600">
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