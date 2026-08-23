import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

export default function ProjectCTA() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-28">

      {/* Background Glow */}

      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6">

        <div className="rounded-[40px] border border-white/10 bg-white/5 p-14 backdrop-blur">

          <div className="mx-auto max-w-4xl text-center">

            <span className="inline-flex rounded-full bg-orange-500/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
              Let's Work Together
            </span>

            <h2 className="mt-8 text-5xl font-bold leading-tight text-white">

              Have A Project

              <span className="block text-orange-400">

                In Mind?

              </span>

            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-300">

              Partner with Harshly Group for innovative engineering,
              infrastructure, automation and industrial solutions that
              drive sustainable growth.

            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-6">

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-orange-500 px-8 py-4 font-semibold text-white transition hover:bg-orange-600"
              >
                Contact Us

                <ArrowRight size={20} />

              </Link>

              <Link
                href="/downloads"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                <Download size={20} />

                Company Profile

              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}