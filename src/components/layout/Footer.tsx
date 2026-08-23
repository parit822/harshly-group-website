import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Download,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { MotionReveal } from "@/components/animations";
import { Container } from "@/components/common";
import { SITE_CONFIG } from "@/constants/site";
import { FOOTER_LINK_GROUPS } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-primary-deep text-white">
      <div className="border-b border-white/10">
        <Container className="max-w-none px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14 xl:px-10">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_2fr] lg:gap-14 xl:gap-16">
            <MotionReveal
              variant="fade-up"
              className="max-w-lg"
            >
              <Link
                href={SITE_CONFIG.routes.home}
                aria-label="Harshly Group homepage"
                className="inline-flex items-center"
              >
                <Image
                  src={SITE_CONFIG.logo.src}
                  alt={SITE_CONFIG.logo.alt}
                  width={SITE_CONFIG.logo.width}
                  height={SITE_CONFIG.logo.height}
                  className="h-auto w-[210px] object-contain brightness-150 contrast-125 sm:w-[250px] lg:w-[280px]"
                  sizes="(max-width: 640px) 210px, (max-width: 1024px) 250px, 280px"
                />
              </Link>

              <p className="mt-5 max-w-md text-[15px] leading-7 text-white/70 sm:text-base">
                {SITE_CONFIG.description}
              </p>

              <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
                <Link
                  href={SITE_CONFIG.routes.careers}
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-3 border border-white/25 px-5 py-3 text-sm font-bold transition-all duration-300 motion-safe:hover:border-accent motion-safe:hover:bg-accent sm:w-auto sm:min-w-[150px]"
                >
                  <BriefcaseBusiness
                    aria-hidden="true"
                    className="h-5 w-5"
                    strokeWidth={1.8}
                  />

                  <span>Careers</span>

                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                  />
                </Link>

                <Link
                  href={SITE_CONFIG.routes.downloads}
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-3 border border-white/25 px-5 py-3 text-sm font-bold transition-all duration-300 motion-safe:hover:border-accent motion-safe:hover:bg-accent sm:w-auto sm:min-w-[150px]"
                >
                  <Download
                    aria-hidden="true"
                    className="h-5 w-5"
                    strokeWidth={1.8}
                  />

                  <span>Downloads</span>

                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </MotionReveal>

            <div className="grid gap-9 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3 lg:gap-8">
              {FOOTER_LINK_GROUPS.map((group, groupIndex) => (
                <MotionReveal
                  key={group.title}
                  variant="fade-up"
                  delay={0.1 + groupIndex * 0.1}
                >
                  <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-accent sm:text-sm">
                    {group.title}
                  </h2>

                  <div
                    aria-hidden="true"
                    className="mt-3 h-0.5 w-10 bg-accent sm:mt-4 sm:w-11"
                  />

                  <ul className="mt-4 space-y-3 sm:mt-5 sm:space-y-3.5">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="group flex min-h-7 items-center justify-between gap-4 text-[15px] font-medium text-white/80 transition-colors duration-200 motion-safe:hover:text-accent sm:text-base"
                        >
                          <span className="min-w-0">
                            {link.label}
                          </span>

                          <ArrowRight
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                            strokeWidth={1.8}
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </MotionReveal>
              ))}
            </div>
          </div>
        </Container>
      </div>

      <Container className="max-w-none px-4 py-5 sm:px-6 lg:px-8 xl:px-10">
        <MotionReveal
          variant="fade-up"
          delay={0.15}
          className="flex flex-col gap-3 text-center text-[13px] leading-6 text-white/55 sm:flex-row sm:items-center sm:justify-between sm:text-left sm:text-sm"
        >
          <p>
            © {SITE_CONFIG.copyright.year}{" "}
            {SITE_CONFIG.copyright.companyName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:justify-end sm:gap-x-5">
            <Link
              href={SITE_CONFIG.routes.privacyPolicy}
              className="transition-colors duration-200 motion-safe:hover:text-accent"
            >
              Privacy Policy
            </Link>

            <span
              aria-hidden="true"
              className="h-3.5 w-px bg-white/25"
            />

            <Link
              href={SITE_CONFIG.routes.terms}
              className="transition-colors duration-200 motion-safe:hover:text-accent"
            >
              Terms and Conditions
            </Link>
          </div>
        </MotionReveal>
      </Container>
    </footer>
  );
}