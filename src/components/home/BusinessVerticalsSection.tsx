import { MotionReveal } from "@/components/animations";
import { BusinessCard } from "@/components/business/BusinessCard";
import {
  Container,
  PrimaryButton,
  SectionHeading,
} from "@/components/common";
import { BUSINESS_VERTICALS } from "@/data/businessVerticals";

export function BusinessVerticalsSection() {
  return (
    <section className="overflow-hidden bg-white py-14 sm:py-16 lg:py-20">
      <Container className="max-w-[1880px] px-4 sm:px-5 lg:px-6">
        <div className="grid items-end gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <MotionReveal variant="fade-up">
            <SectionHeading
              eyebrow="What We Do"
              title="Our Business"
              highlightedText="Verticals"
              description="Harshly Group brings together multidisciplinary capabilities across engineering, infrastructure, technology, electric mobility, safety, education, finance, and sustainable development."
            />
          </MotionReveal>

          <MotionReveal
            variant="fade-up"
            delay={0.1}
            className="lg:pb-1"
          >
            <div className="flex flex-col items-start gap-5 lg:items-end">
              <p className="max-w-xl text-pretty text-[15px] leading-7 text-muted sm:text-base lg:text-right">
                Explore our diversified business verticals designed to address
                evolving industry needs through responsible thinking,
                collaboration, practical engineering, and future-ready
                solutions.
              </p>

              <PrimaryButton
                href="/businesses"
                className="w-full sm:w-auto"
              >
                View All Businesses
              </PrimaryButton>
            </div>
          </MotionReveal>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-5 xl:grid-cols-5 xl:gap-4">
          {BUSINESS_VERTICALS.map((business, index) => (
            <MotionReveal
              key={business.id}
              variant="fade-up"
              delay={index * 0.08}
              className={
                BUSINESS_VERTICALS.length % 2 !== 0 &&
                index === BUSINESS_VERTICALS.length - 1
                  ? "sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[420px] lg:col-span-1 lg:mx-0 lg:max-w-none"
                  : ""
              }
            >
              <BusinessCard business={business} />
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}