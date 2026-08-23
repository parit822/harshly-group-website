import Image from "next/image";

import { MotionReveal } from "@/components/animations";
import { Container } from "@/components/common";

export function AboutHero() {
  return (
    <section className="relative isolate min-h-[520px] overflow-hidden bg-primary-deep sm:min-h-[600px] lg:min-h-[680px]">
      <Image
        src="/images/about/about-engineering-team-new.webp"
        alt="Harshly Group engineering professionals working together"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,27,42,0.96)_0%,rgba(2,27,42,0.82)_45%,rgba(2,27,42,0.28)_100%)]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,27,42,0.08)_35%,rgba(2,27,42,0.62)_100%)]"
      />

      <Container className="relative z-10 flex min-h-[520px] items-end px-4 pb-14 pt-28 sm:min-h-[600px] sm:px-6 sm:pb-16 lg:min-h-[680px] lg:px-8 lg:pb-20 xl:px-10">
        <MotionReveal
          variant="fade-up"
          className="max-w-4xl"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent sm:text-sm">
            About Harshly Group
          </p>

          <h1 className="mt-4 text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            Building responsible businesses for{" "}
            <span className="text-accent">long-term growth</span>
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
            Harshly Group brings together multidisciplinary capabilities,
            responsible thinking, innovation, and engineering excellence to
            create meaningful and sustainable value.
          </p>
        </MotionReveal>
      </Container>

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-1.5 w-full bg-accent"
      />
    </section>
  );
}
