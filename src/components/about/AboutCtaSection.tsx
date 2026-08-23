import { ArrowUpRight, Mail, Phone } from "lucide-react";

import { MotionReveal } from "@/components/animations";
import { PrimaryButton } from "@/components/common";
import { SITE_CONFIG } from "@/constants/site";

export function AboutCtaSection() {
  return (
    <section className="overflow-hidden bg-background pb-6 pt-0 sm:pb-8 lg:pb-10">
      <div className="mx-auto w-full max-w-[1920px] px-2 sm:px-3 lg:px-4">
        <MotionReveal variant="fade-up">
          <div className="relative min-h-[440px] overflow-hidden bg-primary-deep px-5 py-10 text-white sm:min-h-[460px] sm:px-8 sm:py-12 lg:min-h-[500px] lg:px-14 lg:py-14 xl:px-16">
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10"
            />

            <div
              aria-hidden="true"
              className="absolute -bottom-28 right-10 h-72 w-72 rounded-full border border-accent/30 lg:right-20"
            />

            <div className="relative z-10 grid h-full items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 xl:gap-20">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent sm:text-sm">
                  Let&apos;s Build What&apos;s Next
                </p>

                <h2 className="mt-4 max-w-4xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl xl:text-[56px] xl:leading-[1.12]">
                  Partner with Harshly Group for reliable, future-ready
                  solutions
                </h2>

                <p className="mt-5 max-w-3xl text-[15px] leading-7 text-white/70 sm:text-base sm:leading-8 lg:text-lg">
                  Connect with our team to discuss your project requirements,
                  strategic opportunities, business partnerships, or
                  multidisciplinary engineering needs.
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                  <PrimaryButton
                    href={SITE_CONFIG.routes.contact}
                    ariaLabel="Contact Harshly Group"
                    className="min-h-12 w-full justify-center px-6 py-3 sm:w-auto"
                  >
                    Contact Our Team

                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4"
                    />
                  </PrimaryButton>

                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-3 border border-white/30 px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-primary-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary-deep sm:w-auto"
                  >
                    <Mail aria-hidden="true" className="h-4 w-4" />
                    Email Us
                  </a>
                </div>
              </div>

              <div className="border-t border-white/15 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 xl:pl-14">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-white/50">
                  Start a Conversation
                </p>

                <div className="mt-6 space-y-6">
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="group flex items-start gap-4"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/20 text-accent transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                      <Mail aria-hidden="true" className="h-5 w-5" />
                    </span>

                    <span>
                      <span className="block text-xs font-bold uppercase tracking-[0.15em] text-white/50">
                        Email
                      </span>

                      <span className="mt-1 block break-all text-sm font-semibold text-white sm:text-base">
                        {SITE_CONFIG.contact.email}
                      </span>
                    </span>
                  </a>

                  <a
                    href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`}
                    className="group flex items-start gap-4"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/20 text-accent transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                      <Phone aria-hidden="true" className="h-5 w-5" />
                    </span>

                    <span>
                      <span className="block text-xs font-bold uppercase tracking-[0.15em] text-white/50">
                        Phone
                      </span>

                      <span className="mt-1 block text-sm font-semibold text-white sm:text-base">
                        {SITE_CONFIG.contact.phone}
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}