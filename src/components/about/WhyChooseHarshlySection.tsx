import {
  BadgeCheck,
  Handshake,
  Lightbulb,
  ShieldCheck,
  Target,
  UsersRound,
} from "lucide-react";
import Image from "next/image";

import { MotionReveal } from "@/components/animations";
import {
  Container,
  SectionHeading,
} from "@/components/common";

const STRENGTHS = [
  {
    id: 1,
    title: "Multidisciplinary Expertise",
    description:
      "Integrated capabilities across engineering, infrastructure, technology, finance, healthcare, and emerging industries.",
    icon: UsersRound,
  },
  {
    id: 2,
    title: "Quality-Focused Execution",
    description:
      "Structured planning, disciplined delivery, and a strong focus on quality at every stage.",
    icon: BadgeCheck,
  },
  {
    id: 3,
    title: "Responsible Operations",
    description:
      "Transparent, accountable, and sustainable practices that support long-term value creation.",
    icon: ShieldCheck,
  },
  {
    id: 4,
    title: "Innovation-Driven Thinking",
    description:
      "Practical innovation, continuous improvement, and adoption of future-ready technologies.",
    icon: Lightbulb,
  },
  {
    id: 5,
    title: "Client-Centric Approach",
    description:
      "Solutions shaped around client requirements, measurable outcomes, and lasting relationships.",
    icon: Target,
  },
  {
    id: 6,
    title: "Strong Partnerships",
    description:
      "Collaborative relationships with customers, employees, partners, and communities.",
    icon: Handshake,
  },
] as const;

export function WhyChooseHarshlySection() {
  return (
    <section className="overflow-hidden bg-white py-14 sm:py-16 lg:py-24">
      <Container className="max-w-none px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <MotionReveal
            variant="slide-left"
            className="relative"
          >
            <div className="relative min-h-[360px] overflow-hidden sm:min-h-[480px] lg:min-h-[680px]">
              <Image
                src="/images/about/about-why-choose.webp"
                alt="Harshly Group professionals inspecting an industrial project"
                fill
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover object-center"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,27,42,0.04)_25%,rgba(2,27,42,0.76)_100%)]"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7 lg:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent sm:text-sm">
                  Trusted Capabilities
                </p>

                <h3 className="mt-3 max-w-xl text-xl font-bold leading-tight sm:text-3xl">
                  Combining expertise, accountability, and innovation in every
                  initiative.
                </h3>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="absolute -bottom-5 -right-5 -z-10 hidden h-32 w-32 border-2 border-accent lg:block"
            />
          </MotionReveal>

          <MotionReveal variant="slide-right">
            <SectionHeading
              eyebrow="Why Choose Harshly"
              title="Capabilities that support"
              highlightedText="consistent long-term value"
              description="Harshly Group combines multidisciplinary experience, responsible practices, collaboration, and innovation to deliver dependable and future-ready solutions."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {STRENGTHS.map((strength) => {
                const Icon = strength.icon;

                return (
                  <article
                    key={strength.id}
                    className="h-full border border-border bg-background p-5 transition-all duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-accent/60 motion-safe:hover:bg-white motion-safe:hover:shadow-[var(--shadow-soft)] sm:p-6"
                  >
                    <div className="flex h-11 w-11 items-center justify-center bg-accent/10 text-accent">
                      <Icon
                        aria-hidden="true"
                        className="h-5 w-5"
                        strokeWidth={1.8}
                      />
                    </div>

                    <h3 className="mt-4 text-lg font-bold leading-snug text-primary-deep">
                      {strength.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-muted">
                      {strength.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
