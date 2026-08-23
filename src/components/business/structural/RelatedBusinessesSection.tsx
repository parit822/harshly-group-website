import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { BUSINESSES } from "@/data/businesses";

interface Props {
  currentSlug: string;
}

export default function RelatedBusinessesSection({
  currentSlug,
}: Props) {
  const relatedBusinesses = BUSINESSES.filter(
    (business) => business.slug !== currentSlug
  ).slice(0, 3);

  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">

        <div className="flex items-end justify-between gap-10">

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.32em] text-orange-500">
              Explore More
            </p>

            <h2 className="mt-4 text-4xl font-bold text-slate-900 lg:text-5xl">
              Related Businesses
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Discover more engineering and infrastructure services offered by
              Harshly Group.
            </p>
          </div>

        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">

          {relatedBusinesses.map((business) => (

            <Link
              key={business.slug}
              href={`/businesses/${business.slug}`}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
            >

              <div className="relative h-64 overflow-hidden">

                <Image
                  src={business.heroImage}
                  alt={business.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />

              </div>

              <div className="p-8">

                <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-500">
                  {business.category}
                </p>

                <h3 className="mt-3 text-2xl font-bold text-slate-900">
                  {business.name}
                </h3>

                <p className="mt-4 line-clamp-3 leading-7 text-slate-600">
                  {business.shortDescription}
                </p>

                <div className="mt-8 inline-flex items-center gap-2 font-semibold text-orange-500">
                  Explore Business
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}