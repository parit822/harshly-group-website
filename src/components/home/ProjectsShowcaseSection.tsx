import { MotionReveal } from "@/components/animations";
import {
  Container,
  PrimaryButton,
  SectionHeading,
} from "@/components/common";
import { ProjectCard } from "@/components/project/ProjectCard";
import { FEATURED_PROJECTS } from "@/data/projects";

export function ProjectsShowcaseSection() {
  return (
    <section className="overflow-hidden bg-primary-deep py-14 sm:py-16 lg:py-24">
      <Container className="max-w-none px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid items-end gap-7 lg:grid-cols-[1fr_0.8fr] lg:gap-12">
          <MotionReveal variant="fade-up">
            <SectionHeading
              eyebrow="Featured Work"
              title="Projects that create"
              highlightedText="lasting impact"
              description="Explore selected engineering, infrastructure, and construction initiatives representing multidisciplinary capabilities and future-ready thinking."
              titleClassName="text-white"
              descriptionClassName="text-white/70"
            />
          </MotionReveal>

          <MotionReveal
            variant="fade-up"
            delay={0.1}
            className="lg:pb-1"
          >
            <div className="flex flex-col items-start gap-5 lg:items-end lg:gap-6">
              <p className="max-w-xl text-[15px] leading-7 text-white/70 sm:text-base lg:text-right">
                Each project is approached with technical discipline,
                collaboration, safety, and long-term value creation.
              </p>

              <PrimaryButton
                href="/projects"
                className="w-full sm:w-auto"
              >
                View All Projects
              </PrimaryButton>
            </div>
          </MotionReveal>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project, index) => (
            <MotionReveal
              key={project.id}
              variant="fade-up"
              delay={index * 0.08}
              className={
                FEATURED_PROJECTS.length % 2 !== 0
                  ? "last:sm:col-span-2 last:sm:mx-auto last:sm:w-full last:sm:max-w-[560px] last:lg:col-span-1 last:lg:max-w-none"
                  : undefined
              }
            >
              <ProjectCard project={project} />
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}