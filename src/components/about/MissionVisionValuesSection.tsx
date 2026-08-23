import {
  Eye,
  Flag,
  Gem,
  Handshake,
  Leaf,
  Lightbulb,
  ShieldCheck,
  UsersRound,
} from "lucide-react";

import { MotionReveal } from "@/components/animations";
import {
  Container,
  SectionHeading,
} from "@/components/common";

const CORE_VALUES = [
  {
    id: 1,
    title: "Integrity",
    description:
      "We act with honesty, transparency, and accountability in every relationship.",
    icon: ShieldCheck,
  },
  {
    id: 2,
    title: "Innovation",
    description:
      "We encourage practical ideas, technology adoption, and continuous improvement.",
    icon: Lightbulb,
  },
  {
    id: 3,
    title: "Collaboration",
    description:
      "We grow through teamwork, mutual respect, and strong partnerships.",
    icon: Handshake,
  },
  {
    id: 4,
    title: "Excellence",
    description:
      "We pursue high standards in planning, execution, quality, and service.",
    icon: Gem,
  },
  {
    id: 5,
    title: "People First",
    description:
      "We value our employees, customers, partners, and the communities we serve.",
    icon: UsersRound,
  },
  {
    id: 6,
    title: "Sustainability",
    description:
      "We support responsible growth and long-term environmental and social value.",
    icon: Leaf,
  },
] as const;

export function MissionVisionValuesSection() {
  return (
    <section className="overflow-hidden bg-background py-14 sm:py-16 lg:py-24">
      <Container className="max-w-none px-4 sm:px-6 lg:px-8 xl:px-10">
        <MotionReveal
          variant="fade-up"
          className="mx-auto max-w-4xl text-center"
        >
          <SectionHeading
            eyebrow="Our Foundation"
            title="Guided by a clear"
            highlightedText="mission, vision and values"
            description="Our direction is shaped by responsible ambition, disciplined execution, innovation, and a commitment to creating long-term value."
            align="center"
          />
        </MotionReveal>

        <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-6">
          <MotionReveal variant="slide-left">
            <article className="h-full border border-border bg-white p-6 shadow-[var(--shadow-soft)] sm:p-8 lg:p-10">
              <div className="flex h-12 w-12 items-center justify-center bg-accent/10 text-accent sm:h-14 sm:w-14">
                <Flag
                  aria-hidden="true"
                  className="h-6 w-6 sm:h-7 sm:w-7"
                  strokeWidth={1.8}
                />
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-accent sm:text-sm">
                Our Mission
              </p>

              <h3 className="mt-3 text-2xl font-bold leading-tight text-primary-deep sm:text-3xl">
                To build responsible businesses that deliver meaningful and
                sustainable value.
              </h3>

              <p className="mt-5 text-[15px] leading-7 text-muted sm:text-base sm:leading-8">
                We aim to combine multidisciplinary expertise, innovation,
                operational discipline, and strong partnerships to serve
                customers, employees, communities, and stakeholders with
                integrity and excellence.
              </p>
            </article>
          </MotionReveal>

          <MotionReveal
            variant="slide-right"
            delay={0.1}
          >
            <article className="h-full border border-border bg-primary-deep p-6 text-white shadow-[var(--shadow-soft)] sm:p-8 lg:p-10">
              <div className="flex h-12 w-12 items-center justify-center bg-accent text-white sm:h-14 sm:w-14">
                <Eye
                  aria-hidden="true"
                  className="h-6 w-6 sm:h-7 sm:w-7"
                  strokeWidth={1.8}
                />
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-accent sm:text-sm">
                Our Vision
              </p>

              <h3 className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl">
                To become a trusted multidisciplinary group known for
                responsible growth and long-term impact.
              </h3>

              <p className="mt-5 text-[15px] leading-7 text-white/70 sm:text-base sm:leading-8">
                We aspire to create future-ready enterprises, strengthen
                capabilities across industries, and contribute positively to
                economic development, communities, and the environment.
              </p>
            </article>
          </MotionReveal>
        </div>

        <div className="mt-12 lg:mt-16">
          <MotionReveal
            variant="fade-up"
            className="max-w-3xl"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent sm:text-sm">
              Our Core Values
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-primary-deep sm:text-4xl">
              Principles that shape the way we work
            </h2>
          </MotionReveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value, index) => {
              const Icon = value.icon;

              return (
                <MotionReveal
                  key={value.id}
                  variant="fade-up"
                  delay={index * 0.06}
                >
                  <article className="h-full border border-border bg-white p-5 transition-all duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-accent/60 motion-safe:hover:shadow-[var(--shadow-soft)] sm:p-6">
                    <div className="flex h-11 w-11 items-center justify-center bg-accent/10 text-accent">
                      <Icon
                        aria-hidden="true"
                        className="h-5 w-5"
                        strokeWidth={1.8}
                      />
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-primary-deep sm:text-xl">
                      {value.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-muted sm:text-[15px] sm:leading-7">
                      {value.description}
                    </p>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}