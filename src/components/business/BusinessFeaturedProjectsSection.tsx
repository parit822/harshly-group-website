import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BusinessProject } from "@/types/business";

interface Props {
  projects: BusinessProject[];
}

export default function BusinessFeaturedProjectsSection({
  projects,
}: Props) {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.32em] text-orange-500">
            Featured Projects
          </p>

          <h2 className="mt-4 text-4xl font-bold text-slate-900 lg:text-5xl">
            Projects that showcase our expertise.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Explore selected projects delivered with engineering excellence,
            quality execution and long-term value.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-8">
                <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
                  {project.category}
                </p>

                <h3 className="mt-3 text-2xl font-bold text-slate-900">
                  {project.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-7">
                  {project.description}
                </p>

                <button className="mt-8 inline-flex items-center gap-2 font-semibold text-orange-500">
                  View Project
                  <ArrowUpRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}