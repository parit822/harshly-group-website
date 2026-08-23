import SustainabilityHero from "@/components/sustainability/SustainabilityHero";
import SustainabilityVision from "@/components/sustainability/SustainabilityVision";
import FocusAreas from "@/components/sustainability/FocusAreas";
import GreenInitiatives from "@/components/sustainability/GreenInitiatives";
import ImpactStats from "@/components/sustainability/ImpactStats";
import FutureVision from "@/components/sustainability/FutureVision";
import SustainabilityCTA from "@/components/sustainability/SustainabilityCTA";

export default function SustainabilityPage() {
  return (
    <>
      <SustainabilityHero />
      <SustainabilityVision />
      <FocusAreas />
      <GreenInitiatives />
      <ImpactStats />
      <FutureVision />
      <SustainabilityCTA />
    </>
  );
}