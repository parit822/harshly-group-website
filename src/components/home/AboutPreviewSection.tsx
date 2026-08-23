import {
  Building2,
  Leaf,
  Lightbulb,
  UsersRound,
} from "lucide-react";
import Image from "next/image";

import { MotionReveal } from "@/components/animations";
import {
  Container,
  PrimaryButton,
  SectionHeading,
} from "@/components/common";
import { COMPANY_DATA } from "@/data/company";

const ABOUT_PILLARS = [
  {
    id: 1,
    title: "Engineering Excellence",
    icon: Building2,
  },
  {
    id: 2,
    title: "Innovative Thinking",
    icon: Lightbulb,
  },
  {
    id: 3,
    title: "Collaborative Growth",
    icon: UsersRound,
  },
  {
    id: 4,
    title: "Sustainable Approach",
    icon: Leaf,
  },
] as const;

export function AboutPreviewSection() {
  return (
    <section className="overflow-hidden bg-background py-14 sm:py-16 lg:py-24">
      <Container className="max-w-none px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <MotionReveal
            variant="slide-left"
            className="relative"
          >
            <div className="relative min-h-[320px] overflow-hidden sm:min-h-[420px] lg:min-h-[680px]">
              <Image
                src="/images/about/about-engineering-team-new.webp"
                alt="Harshly Group engineering team reviewing a project"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(2,27,42,0.62)_100%)]"
              />

              <div className="absolute bottom-0 left-0 max-w-[90%] bg-accent px-5 py-4 text-white sm:px-7 sm:py-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] sm:text-sm">
                  Multidisciplinary Expertise
                </p>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="absolute -bottom-5 -right-5 -z-10 hidden h-32 w-32 border-2 border-accent lg:block"
            />
          </MotionReveal>

          <MotionReveal variant="slide-right">
            <SectionHeading
              eyebrow="About Harshly Group"
              title="Building long-term value through"
              highlightedText="responsible solutions"
              description={COMPANY_DATA.introduction}
            />

            <p className="mt-5 text-[15px] leading-7 text-muted sm:mt-6 sm:text-lg sm:leading-8">
              {COMPANY_DATA.multidisciplinaryApproach}
            </p>

            <div className="mt-7 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4">
              {ABOUT_PILLARS.map((pillar) => {
                const Icon = pillar.icon;

                return (
                  <article
                    key={pillar.id}
                    className="flex min-h-[86px] items-center gap-4 border border-border bg-white px-4 py-4 transition-all duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-accent/60 motion-safe:hover:shadow-[var(--shadow-soft)] sm:min-h-[92px] sm:px-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-accent/10 text-accent sm:h-11 sm:w-11">
                      <Icon
                        aria-hidden="true"
                        className="h-5 w-5 sm:h-6 sm:w-6"
                        strokeWidth={1.8}
                      />
                    </div>

                    <h3 className="text-[15px] font-bold leading-snug text-primary-deep sm:text-base">
                      {pillar.title}
                    </h3>
                  </article>
                );
              })}
            </div>

            <div className="mt-8 sm:mt-9">
              <PrimaryButton
                href="/about"
                className="w-full sm:w-auto"
              >
                Know More About Us
              </PrimaryButton>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
