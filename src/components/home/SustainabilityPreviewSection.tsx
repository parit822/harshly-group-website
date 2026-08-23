import {
  Earth,
  Leaf,
  Recycle,
} from "lucide-react";
import Image from "next/image";

import { MotionReveal } from "@/components/animations";
import {
  Container,
  PrimaryButton,
  SectionHeading,
} from "@/components/common";

const SUSTAINABILITY_PILLARS = [
  {
    id: 1,
    title: "Environmental Responsibility",
    description:
      "Promoting responsible resource use and lower-impact operations.",
    icon: Leaf,
  },
  {
    id: 2,
    title: "Sustainable Development",
    description:
      "Supporting long-term growth through practical and future-ready thinking.",
    icon: Earth,
  },
  {
    id: 3,
    title: "Efficient Operations",
    description:
      "Encouraging efficiency, reuse, and continuous improvement.",
    icon: Recycle,
  },
] as const;

export function SustainabilityPreviewSection() {
  return (
    <section className="overflow-hidden bg-white py-14 sm:py-16 lg:py-24">
      <Container className="max-w-none px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid items-stretch gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <MotionReveal variant="slide-left">
            <div className="relative min-h-[340px] overflow-hidden sm:min-h-[430px] lg:h-full lg:min-h-[640px]">
              <Image
                src="/images/home/sustainability-renewable-energy.webp"
                alt="Renewable energy infrastructure with solar panels and wind turbines"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,27,42,0.05)_20%,rgba(2,27,42,0.72)_100%)]"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7 lg:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent sm:text-sm">
                  Responsible Growth
                </p>

                <h3 className="mt-2.5 max-w-xl text-xl font-bold leading-tight sm:mt-3 sm:text-3xl">
                  Creating value while protecting the future.
                </h3>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal
            variant="slide-right"
            className="flex flex-col justify-center"
          >
            <SectionHeading
              eyebrow="Sustainability"
              title="Building a better future through"
              highlightedText="responsible growth"
              description="Harshly Group aims to integrate responsible thinking, operational efficiency, innovation, and long-term value creation into its multidisciplinary activities."
            />

            <div className="mt-7 space-y-3 sm:mt-8 sm:space-y-4">
              {SUSTAINABILITY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;

                return (
                  <article
                    key={pillar.id}
                    className="flex gap-4 border border-border bg-background px-4 py-4 transition-all duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-accent/60 motion-safe:hover:bg-white motion-safe:hover:shadow-[var(--shadow-soft)] sm:gap-5 sm:px-5 sm:py-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-accent/10 text-accent sm:h-12 sm:w-12">
                      <Icon
                        aria-hidden="true"
                        className="h-5 w-5 sm:h-6 sm:w-6"
                        strokeWidth={1.8}
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-base font-bold leading-snug text-primary-deep sm:text-lg">
                        {pillar.title}
                      </h3>

                      <p className="mt-1 text-[13px] leading-5 text-muted sm:text-sm sm:leading-6">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-8 sm:mt-9">
              <PrimaryButton
                href="/sustainability"
                className="w-full sm:w-auto"
              >
                Explore Sustainability
              </PrimaryButton>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
