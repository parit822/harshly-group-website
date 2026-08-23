import { ArrowUpRight, Quote } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { MotionReveal } from "@/components/animations";
import { Container } from "@/components/common";

export function LeadershipMessageSection() {
  return (
    <section className="overflow-hidden bg-primary-deep py-14 text-white sm:py-16 lg:py-24">
      <Container className="max-w-none px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid items-stretch gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <MotionReveal
            variant="slide-left"
            className="relative"
          >
            <div className="relative min-h-[380px] overflow-hidden sm:min-h-[500px] lg:h-full lg:min-h-[620px]">
              <Image
                src="/images/about/about-leadership.webp"
                alt="Harshly Group leadership and business professionals"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,27,42,0.05)_30%,rgba(2,27,42,0.78)_100%)]"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 lg:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent sm:text-sm">
                  Leadership With Purpose
                </p>

                <h3 className="mt-3 max-w-xl text-xl font-bold leading-tight text-white sm:text-3xl">
                  Guiding growth through responsibility, collaboration, and
                  long-term thinking.
                </h3>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="absolute -bottom-5 -right-5 -z-10 hidden h-32 w-32 border-2 border-accent lg:block"
            />
          </MotionReveal>

          <MotionReveal
            variant="slide-right"
            className="flex flex-col justify-center"
          >
            <div className="flex h-12 w-12 items-center justify-center bg-accent text-white sm:h-14 sm:w-14">
              <Quote
                aria-hidden="true"
                className="h-6 w-6 sm:h-7 sm:w-7"
                strokeWidth={1.8}
              />
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-accent sm:text-sm">
              Leadership Message
            </p>

            <blockquote className="mt-4 max-w-3xl text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl lg:leading-[1.2]">
              “Sustainable growth is built not only through ambition, but
              through responsibility, trust, disciplined execution, and a
              commitment to creating value for future generations.”
            </blockquote>

            <div className="mt-6 h-1 w-16 bg-accent" />

            <div className="mt-6">
              <p className="text-lg font-bold text-white">
                Leadership Team
              </p>

              <p className="mt-1 text-sm leading-6 text-white/60 sm:text-base">
                Harshly Group
              </p>
            </div>

            <p className="mt-7 max-w-2xl text-[15px] leading-7 text-white/70 sm:text-base sm:leading-8">
              Our leadership approach is centred on ethical decision-making,
              operational excellence, employee development, customer trust,
              innovation, and meaningful contribution to the industries and
              communities in which we operate.
            </p>

            <Link
              href="/group-companies"
              className="group mt-8 inline-flex w-full min-h-12 items-center justify-center gap-3 border border-white/30 px-5 py-3 text-sm font-bold text-white transition-all duration-300 motion-safe:hover:border-accent motion-safe:hover:bg-accent sm:w-fit"
            >
              Explore Group Companies

              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              />
            </Link>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
