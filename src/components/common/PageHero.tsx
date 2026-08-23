import Image from "next/image";
import type { ReactNode } from "react";

import { Container } from "@/components/common/Container";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: string;
  description?: string;
  eyebrow?: string;
  imageSrc: string;
  imageAlt: string;
  children?: ReactNode;
  className?: string;
  contentClassName?: string;
  priority?: boolean;
}

export function PageHero({
  title,
  description,
  eyebrow,
  imageSrc,
  imageAlt,
  children,
  className,
  contentClassName,
  priority = false,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative isolate min-h-[360px] overflow-hidden bg-primary-deep",
        "sm:min-h-[420px] lg:min-h-[500px]",
        className,
      )}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,27,42,0.92)_0%,rgba(2,27,42,0.78)_48%,rgba(2,27,42,0.4)_100%)]"
      />

      <Container
        className={cn(
          "relative z-10 flex min-h-[360px] items-center py-16",
          "sm:min-h-[420px] sm:py-20 lg:min-h-[500px] lg:py-24",
        )}
      >
        <div
          className={cn(
            "max-w-3xl text-white",
            contentClassName,
          )}
        >
          {eyebrow ? (
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-accent">
              {eyebrow}
            </p>
          ) : null}

          <h1 className="text-balance text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>

          {description ? (
            <p className="text-pretty mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
              {description}
            </p>
          ) : null}

          {children ? (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {children}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}