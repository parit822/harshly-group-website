import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { BusinessVertical } from "@/data/businessVerticals";

interface BusinessCardProps {
  business: BusinessVertical;
}

export function BusinessCard({
  business,
}: BusinessCardProps) {
  return (
    <Link
      href={business.href}
      aria-label={`Explore ${business.title}`}
      className="group relative isolate block h-[340px] w-full overflow-hidden bg-primary-deep sm:h-[370px] lg:h-[390px]"
    >
      <Image
        src={business.image}
        alt={business.title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 20vw"
        className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-110"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,27,42,0.08)_8%,rgba(2,27,42,0.45)_48%,rgba(2,27,42,0.96)_100%)]"
      />

      <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 lg:p-7">
        <span className="text-xs font-bold tracking-[0.18em] text-accent sm:text-sm">
          {business.number}
        </span>

        <h3 className="mt-2.5 max-w-[16rem] text-xl font-bold leading-tight text-white sm:mt-3 sm:text-2xl">
          {business.title}
        </h3>

        <div
          aria-hidden="true"
          className="mt-4 h-1 w-12 bg-accent transition-all duration-300 motion-safe:group-hover:w-20 sm:mt-5"
        />

        <div className="mt-4 flex items-end justify-between gap-3 sm:mt-5 sm:gap-4">
          <p className="line-clamp-2 min-w-0 max-w-[16rem] text-[13px] leading-5 text-white/80 sm:text-sm sm:leading-6">
            {business.shortDescription}
          </p>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/35 text-white transition-all duration-300 motion-safe:group-hover:border-accent motion-safe:group-hover:bg-accent sm:h-11 sm:w-11">
            <ArrowUpRight
              aria-hidden="true"
              className="h-5 w-5 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              strokeWidth={1.8}
            />
          </span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 border border-white/10 transition-colors duration-300 motion-safe:group-hover:border-accent/70"
      />
    </Link>
  );
}