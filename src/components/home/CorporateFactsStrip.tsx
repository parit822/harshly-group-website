import {
  Award,
  Building2,
  Globe2,
  HardHat,
  UserRoundCog,
  UsersRound,
} from "lucide-react";

import { Container } from "@/components/common";

/*
 * IMPORTANT:
 * Ye statistics abhi reference-layout ke liye sample content hain.
 * Client se verified numbers milne ke baad values update karni hain.
 */
const CORPORATE_FACTS = [
  {
    id: 1,
    value: "10+",
    label: "Business Verticals",
    icon: Building2,
  },
  {
    id: 2,
    value: "25+",
    label: "Group Companies",
    icon: UsersRound,
  },
  {
    id: 3,
    value: "500+",
    label: "Projects Delivered",
    icon: HardHat,
  },
  {
    id: 4,
    value: "15+",
    label: "Countries Presence",
    icon: Globe2,
  },
  {
    id: 5,
    value: "5000+",
    label: "Skilled Professionals",
    icon: UserRoundCog,
  },
  {
    id: 6,
    value: "20+",
    label: "Years of Excellence",
    icon: Award,
  },
] as const;

export function CorporateFactsStrip() {
  return (
  <section
    aria-label="Harshly Group highlights"
    className="relative z-20 bg-primary-deep text-white lg:-mt-[98px]"
  >
    <div className="border-t border-white/15">
      <Container>
        <div className="grid grid-cols-2 gap-px bg-white/15 sm:grid-cols-3 xl:grid-cols-6 xl:gap-0 xl:divide-x xl:divide-white/15 xl:bg-transparent">
          {CORPORATE_FACTS.map((fact) => {
            const Icon = fact.icon;

            return (
              <article
                key={fact.id}
                className="flex min-h-[104px] items-center gap-3 bg-primary-deep px-3 py-4 sm:min-h-[112px] sm:px-4 xl:min-h-[98px] xl:justify-center xl:bg-transparent xl:px-5 xl:py-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center text-accent sm:h-11 sm:w-11">
                  <Icon
                    aria-hidden="true"
                    className="h-7 w-7 sm:h-8 sm:w-8 xl:h-9 xl:w-9"
                    strokeWidth={1.7}
                  />
                </div>

                <div className="min-w-0">
                  <p className="text-xl font-bold leading-none text-white sm:text-2xl xl:text-[28px]">
                    {fact.value}
                  </p>

                  <p className="mt-2 text-[11px] font-medium leading-4 text-white/80 sm:text-xs xl:mt-1.5 xl:whitespace-nowrap">
                    {fact.label}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </div>
  </section>
);
}