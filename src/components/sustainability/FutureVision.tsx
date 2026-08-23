import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const goals = [
  "Expand sustainable engineering solutions across industries.",
  "Accelerate smart water and environmental technologies.",
  "Reduce environmental impact through innovation.",
  "Build resilient infrastructure for future generations.",
];

export default function FutureVision() {
  return (
    <section className="bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1450px] items-center gap-20 px-6 lg:grid-cols-2 lg:px-12">

        {/* Left Image */}
        <div className="group overflow-hidden rounded-[32px] shadow-2xl">
          <Image
            src="/images/businesses/water/background.webp"
            alt="Future Vision"
            width={700}
            height={800}
            className="h-[650px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        {/* Right Content */}
        <div>

          <span className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">
            Future Vision
          </span>

          <h2 className="mt-6 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
            Engineering
            <span className="block text-orange-500">
              Tomorrow Responsibly
            </span>
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Harshly Group is committed to creating smarter, cleaner and
            more sustainable engineering solutions. Our future vision is
            focused on innovation, digital transformation and responsible
            infrastructure development that benefits both industry and society.
          </p>

          <div className="mt-10 space-y-5">
            {goals.map((goal) => (
              <div
                key={goal}
                className="flex items-start gap-4"
              >
                <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-orange-500" />

                <p className="text-slate-700">
                  {goal}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/contact"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-semibold text-white transition hover:bg-orange-600"
          >
            Partner With Us
            <ArrowRight size={20} />
          </Link>

        </div>

      </div>
    </section>
  );
}
