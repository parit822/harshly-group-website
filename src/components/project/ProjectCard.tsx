import { ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { ProjectItem } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <Link
      href={project.href}
      aria-label={`View ${project.title}`}
      className="group relative isolate block h-[360px] overflow-hidden bg-primary-deep sm:h-[400px] lg:h-[440px]"
    >
      <Image
        src={project.image}
        alt={project.title}
        fill
        sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-110"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,27,42,0.08)_8%,rgba(2,27,42,0.94)_100%)]"
      />

      <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 lg:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent sm:text-sm">
          {project.category}
        </p>

        <h3 className="mt-2 max-w-md text-xl font-bold leading-tight text-white sm:mt-3 sm:text-2xl lg:text-3xl">
          {project.title}
        </h3>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/20 pt-4 sm:mt-5 sm:gap-4 sm:pt-5">
          <span className="flex min-w-0 items-center gap-2 text-[13px] text-white/80 sm:text-sm">
            <MapPin
              aria-hidden="true"
              className="h-4 w-4 shrink-0"
            />
            <span className="truncate">
              {project.location}
            </span>
          </span>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 motion-safe:group-hover:border-accent motion-safe:group-hover:bg-accent sm:h-11 sm:w-11">
            <ArrowUpRight
              aria-hidden="true"
              className="h-5 w-5 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 border border-white/10 transition-colors duration-300 motion-safe:group-hover:border-accent/70"
      />
    </Link>
  );
}