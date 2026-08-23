import { AboutPreviewSection } from "@/components/home/AboutPreviewSection";
import { BusinessVerticalsSection } from "@/components/home/BusinessVerticalsSection";
import { CorporateFactsStrip } from "@/components/home/CorporateFactsStrip";
import { HeroSection } from "@/components/home/HeroSection";
import { ProjectsShowcaseSection } from "@/components/home/ProjectsShowcaseSection";
import { SustainabilityPreviewSection } from "@/components/home/SustainabilityPreviewSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CorporateFactsStrip />
      <BusinessVerticalsSection />
      <AboutPreviewSection />
      <ProjectsShowcaseSection />
      <SustainabilityPreviewSection />
    </>
  );
}