import ProjectHero from "@/components/projects/ProjectHero";
import FeaturedProjects from "@/components/projects/FeaturedProjects";
import ProjectCategories from "@/components/projects/ProjectCategories";
import ProjectProcess from "@/components/projects/ProjectProcess";
import ProjectGallery from "@/components/projects/ProjectGallery";
import ProjectCTA from "@/components/projects/ProjectsCTA";

export default function ProjectsPage() {
  return (
    <>
      <ProjectHero />
      <FeaturedProjects />
      <ProjectCategories />
      <ProjectProcess />
      <ProjectGallery />

<ProjectCTA />
    </>
  );
}