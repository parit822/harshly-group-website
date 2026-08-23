import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-slate-900 py-24">
      {/* Background Blur */}
      <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-md lg:p-16">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            {/* Left */}
            <div>
              <span className="inline-flex rounded-full bg-orange-500/15 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-orange-400">
                Let's Work Together
              </span>

              <h2 className="mt-6 text-4xl font-bold leading-tight text-white lg:text-5xl">
                Ready to Build Your
                <span className="block text-orange-400">
                  Next Engineering Project?
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                Whether you need engineering consultancy, industrial
                solutions, fire & safety systems, automation, or sustainable
                infrastructure, our experts are ready to help you transform
                your ideas into successful projects.
              </p>
            </div>

            {/* Right */}
            <div className="flex flex-col items-start gap-5 lg:items-end">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-orange-500 px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:bg-orange-600 hover:shadow-xl"
              >
                Contact Our Experts
                <ArrowRight size={20} />
              </Link>

              <Link
                href="/brochure.pdf"
                target="_blank"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:border-orange-400 hover:bg-white/10"
              >
                <Download size={20} />
                Download Company Profile
              </Link>

              <p className="text-sm text-slate-400">
                Response within 24 business hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}