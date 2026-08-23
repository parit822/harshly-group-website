import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { Business } from "@/types/business";

interface Props {
  business: Business;
}

export default function BusinessCtaSection({
  business,
}: Props) {
  return (
    <section className="bg-slate-950 py-20 lg:py-28">
      <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
        <div className="overflow-hidden rounded-3xl border border-orange-500/20 bg-gradient-to-r from-slate-900 via-slate-900 to-orange-950 p-10 lg:p-16">

          <div className="mx-auto max-w-4xl text-center">

            <p className="text-sm font-bold uppercase tracking-[0.32em] text-orange-500">
              Let's Build Together
            </p>

            <h2 className="mt-5 text-4xl font-bold text-white lg:text-6xl">
  {business.ctaTitle}
</h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
  {business.ctaDescription}
</p>

            <div className="mt-10 flex flex-wrap justify-center gap-5">

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-orange-500 px-8 py-4 font-semibold text-white transition hover:bg-orange-600"
              >
                {business.ctaPrimaryButton}
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition hover:border-orange-500 hover:text-orange-500"
              >
                {business.ctaSecondaryButton}
              </Link>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}