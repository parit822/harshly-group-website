import { BusinessOverviewSection } from "@/components/business/BusinessOverviewSection";
import { BusinessesHero } from "@/components/business/BusinessesHero";
import BusinessVerticalsSection from "@/components/business/BusinessVerticalsSection";

export default function BusinessesPage() {
  return (
    <main>
      <BusinessesHero />
      <BusinessOverviewSection />
      <BusinessVerticalsSection />
    </main>
  );
}