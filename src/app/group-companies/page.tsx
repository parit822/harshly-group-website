import GroupHero from "@/components/group-companies/GroupHero";
import CompanyGrid from "@/components/group-companies/CompanyGrid";
import WhyGroup from "@/components/group-companies/WhyGroup";
import GroupTimeline from "@/components/group-companies/GroupTimeline";
import GroupStats from "@/components/group-companies/GroupStats";
import GroupCTA from "@/components/group-companies/GroupCTA";

export default function GroupCompaniesPage() {
  return (
    <>
      <GroupHero />
      <CompanyGrid />
      <WhyGroup />
      <GroupTimeline />
      <GroupStats />
      <GroupCTA />
    
    </>
  );
}