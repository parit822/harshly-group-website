import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { BUSINESSES } from "@/data/businesses";

const BusinessVerticalsSection = () => {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1800px] px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            Business Verticals
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Explore Our Businesses
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            Discover Harshly Group&apos;s diverse portfolio spanning
            engineering, infrastructure, manufacturing, healthcare, finance,
            education, technology and sustainable solutions.
          </p>
        </div>

        {/* Business Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {BUSINESSES.map((business) => (
            <article
              key={business.id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Business Image */}
              <Link
                href={`/businesses/${business.slug}`}
                className="relative block h-60 overflow-hidden"
                aria-label={`Explore ${business.name}`}
              >
                <Image
                  src={business.cardImage}
                  alt={business.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-transparent" />

                <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-slate-950/50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                  {business.category}
                </span>
              </Link>

              {/* Business Content */}
              <div className="flex min-h-[250px] flex-col p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-blue-600">
                  {business.shortName}
                </p>

                <h3 className="mt-3 text-xl font-bold leading-snug text-slate-900">
                  <Link
                    href={`/businesses/${business.slug}`}
                    className="transition-colors hover:text-blue-600"
                  >
                    {business.name}
                  </Link>
                </h3>

                <p className="mt-4 line-clamp-3 text-sm leading-7 text-slate-600">
                  {business.shortDescription}
                </p>

                <div className="mt-auto pt-6">
                  <Link
                    href={`/businesses/${business.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 transition-colors hover:text-blue-600"
                  >
                    Explore Business

                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessVerticalsSection;