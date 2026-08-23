import Image from "next/image";
import {
  Building2,
  Factory,
  Globe2,
  Leaf,
  Network,
} from "lucide-react";

import { MotionReveal } from "@/components/animations";
import { Container } from "@/components/common";

const TIMELINE_ITEMS = [
  {
    step: "01",
    title: "Strong Foundation",
    description:
      "The journey began with a commitment to dependable engineering, disciplined execution, and customer-focused solutions.",
    icon: Building2,
  },
  {
    step: "02",
    title: "Capability Expansion",
    description:
      "Technical capabilities expanded across engineering, infrastructure, safety, automation, and industrial solutions.",
    icon: Factory,
  },
  {
    step: "03",
    title: "Business Diversification",
    description:
      "New business verticals and group companies were developed to serve a broader range of industries and customers.",
    icon: Network,
  },
  {
    step: "04",
    title: "Growing Market Presence",
    description:
      "The organization strengthened its presence through strategic partnerships, skilled professionals, and project delivery.",
    icon: Globe2,
  },
  {
    step: "05",
    title: "Future-Ready Growth",
    description:
      "Harshly Group continues to move forward with innovation, sustainability, responsible growth, and long-term value creation.",
    icon: Leaf,
  },
];

export function GrowthTimelineSection() {
  return (
    <section className="overflow-hidden bg-white py-14 sm:py-16 lg:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <MotionReveal variant="slide-left">
            <div className="relative">
              <div className="relative min-h-[430px] overflow-hidden sm:min-h-[560px] lg:min-h-[760px] xl:min-h-[820px]">
                <Image
                  src="/images/about/about-growth-timeline.webp"
                  alt="Harshly Group growth and development journey"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-[center_45%]"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,27,42,0.05)_20%,rgba(2,27,42,0.82)_100%)]"
                />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 lg:p-9">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent sm:text-sm">
                    Building for the Future
                  </p>

                  <h3 className="mt-3 max-w-xl text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                    A journey shaped by capability, responsibility, and
                    continuous progress.
                  </h3>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="absolute -bottom-5 -left-5 -z-10 hidden h-36 w-36 border-2 border-accent lg:block"
              />
            </div>
          </MotionReveal>

          <MotionReveal variant="slide-right">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent sm:text-sm">
                Our Growth Journey
              </p>

              <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight text-primary-deep sm:text-4xl lg:text-5xl">
                Progressing with purpose at every stage
              </h2>

              <p className="mt-5 max-w-2xl text-[15px] leading-7 text-muted sm:text-base sm:leading-8">
                Harshly Group&apos;s journey reflects continuous capability
                development, business diversification, operational excellence,
                and a long-term commitment to responsible growth.
              </p>

              <div className="relative mt-10">
                <div
                  aria-hidden="true"
                  className="absolute bottom-6 left-6 top-6 w-px bg-border sm:left-7"
                />

                <div className="space-y-7">
                  {TIMELINE_ITEMS.map((item) => {
                    const Icon = item.icon;

                    return (
                      <article
                        key={item.step}
                        className="group relative grid grid-cols-[48px_1fr] gap-4 sm:grid-cols-[56px_1fr] sm:gap-5"
                      >
                        <div className="relative z-10 flex h-12 w-12 items-center justify-center border border-border bg-white text-primary-deep transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white sm:h-14 sm:w-14">
                          <Icon
                            aria-hidden="true"
                            className="h-5 w-5 sm:h-6 sm:w-6"
                            strokeWidth={1.8}
                          />
                        </div>

                        <div className="border-b border-border pb-7">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="text-xs font-bold tracking-[0.18em] text-accent">
                              STEP {item.step}
                            </span>

                            <span
                              aria-hidden="true"
                              className="h-px w-8 bg-accent"
                            />
                          </div>

                          <h3 className="mt-2 text-xl font-bold text-primary-deep sm:text-2xl">
                            {item.title}
                          </h3>

                          <p className="mt-2 max-w-xl text-sm leading-7 text-muted sm:text-[15px]">
                            {item.description}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
