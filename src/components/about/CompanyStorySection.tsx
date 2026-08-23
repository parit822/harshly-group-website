import {
  Building2,
  Lightbulb,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import Image from "next/image";

import { MotionReveal } from "@/components/animations";
import {
  Container,
  SectionHeading,
} from "@/components/common";

const COMPANY_STRENGTHS = [
  {
    id: 1,
    title: "Multidisciplinary Capabilities",
    icon: Building2,
  },
  {
    id: 2,
    title: "Innovation-Led Thinking",
    icon: Lightbulb,
  },
  {
    id: 3,
    title: "Responsible Operations",
    icon: ShieldCheck,
  },
  {
    id: 4,
    title: "Collaborative Growth",
    icon: UsersRound,
  },
] as const;

export function CompanyStorySection() {
  return (
    <section className="overflow-hidden bg-white py-14 sm:py-16 lg:py-24">
      <Container className="max-w-none px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <MotionReveal variant="slide-left">
            <SectionHeading
              eyebrow="Our Story"
              title="A multidisciplinary group built around"
              highlightedText="purpose and progress"
              description="Harshly Group is focused on building responsible businesses that combine engineering excellence, innovation, strategic thinking, and sustainable value creation."
            />

            <div className="mt-6 space-y-5 text-[15px] leading-7 text-muted sm:text-base sm:leading-8">
              <p>
                The group brings together diverse capabilities across
                engineering, infrastructure, technology, financial services,
                healthcare, food, and other emerging sectors.
              </p>

              <p>
                Our approach is based on disciplined execution, meaningful
                collaboration, responsible growth, and long-term relationships
                with customers, partners, employees, and communities.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4">
              {COMPANY_STRENGTHS.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.id}
                    className="flex min-h-[82px] items-center gap-4 border border-border bg-background px-4 py-4 transition-all duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-accent/60 motion-safe:hover:bg-white motion-safe:hover:shadow-[var(--shadow-soft)] sm:min-h-[90px] sm:px-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-accent/10 text-accent sm:h-11 sm:w-11">
                      <Icon
                        aria-hidden="true"
                        className="h-5 w-5 sm:h-6 sm:w-6"
                        strokeWidth={1.8}
                      />
                    </div>

                    <h3 className="text-[15px] font-bold leading-snug text-primary-deep sm:text-base">
                      {item.title}
                    </h3>
                  </article>
                );
              })}
            </div>
          </MotionReveal>

          <MotionReveal
            variant="slide-right"
            className="relative"
          >
            <div className="relative min-h-[360px] overflow-hidden sm:min-h-[460px] lg:min-h-[620px]">
              <Image
                src="/images/about/about-engineering-team-new.webp"
                alt="Harshly Group professionals collaborating on a project"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(2,27,42,0.7)_100%)]"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7 lg:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent sm:text-sm">
                  Growing With Responsibility
                </p>

                <h3 className="mt-3 max-w-xl text-xl font-bold leading-tight sm:text-3xl">
                  Creating long-term value across industries and communities.
                </h3>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-5 -z-10 hidden h-32 w-32 border-2 border-accent lg:block"
            />
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
