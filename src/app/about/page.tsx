import { AboutHero } from "@/components/about/AboutHero";
import { CompanyStorySection } from "@/components/about/CompanyStorySection";
import { GrowthTimelineSection } from "@/components/about/GrowthTimelineSection";
import { LeadershipMessageSection } from "@/components/about/LeadershipMessageSection";
import { MissionVisionValuesSection } from "@/components/about/MissionVisionValuesSection";
import { WhyChooseHarshlySection } from "@/components/about/WhyChooseHarshlySection";
import { AboutCtaSection } from "@/components/about/AboutCtaSection";

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <CompanyStorySection />
      <MissionVisionValuesSection />
      <WhyChooseHarshlySection />
      <LeadershipMessageSection />
      <GrowthTimelineSection />
      <AboutCtaSection />
    </main>
  );
}