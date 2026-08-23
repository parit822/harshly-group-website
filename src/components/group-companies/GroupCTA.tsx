import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function GroupCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 py-24">
      {/* Background Glow */}
      <div className="absolute -left-32 top-0 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-[1450px] px-6">
        <div className="rounded-[32px] border border-white/10 bg-white/5 px-10 py-20 backdrop-blur-md lg:px-20">

          <div className="mx-auto max-w-4xl text-center">

            <span className="inline-flex rounded-full bg-orange-500/20 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
              Let's Work Together
            </span>

            <h2 className="mt-6 text-4xl font-bold leading-tight text-white lg:text-6xl">
              Ready To Build The
              <span className="block text-orange-500">
                Future Together?
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              Harshly Group delivers innovative engineering, infrastructure,
              industrial and technology solutions that empower businesses to
              grow with confidence.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-orange-500 px-8 py-4 text-lg font-semibold text-white transition hover:bg-orange-600"
              >
                Contact Us
                <ArrowRight size={20} />
              </Link>

              <Link
                href="/businesses"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 text-lg font-semibold text-white transition hover:border-orange-400 hover:text-orange-400"
              >
                Explore Businesses
              </Link>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}