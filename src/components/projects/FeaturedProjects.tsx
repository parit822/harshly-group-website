import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Calendar, CheckCircle2 } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/projects";

export default function FeaturedProjects() {
  return (
    <section
      id="featured-projects"
      className="bg-white py-24"
    >
      <div className="mx-auto max-w-[1450px] px-6">

        {/* Heading */}
        <div className="mx-auto mb-20 max-w-3xl text-center">

          <span className="inline-flex rounded-full bg-orange-100 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-orange-600">
            Featured Projects
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900 lg:text-5xl">
            Engineering Projects That Define Excellence
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Discover some of our landmark engineering and infrastructure
            projects delivered with innovation, precision and quality.
          </p>

        </div>

        {/* Projects */}

        <div className="space-y-20">

          {FEATURED_PROJECTS.map((project, index) => {

            const reverse = index % 2 !== 0;

            return (

              <div
                key={project.id}
                className={`grid items-center gap-14 lg:grid-cols-2 ${
                  reverse ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >

                {/* Image */}

                <div className="relative overflow-hidden rounded-3xl">

                  <Image
                    src={project.image}
                    alt={project.title}
                    width={900}
                    height={600}
                    className="h-[450px] w-full object-cover transition duration-700 hover:scale-105"
                  />

                </div>

                {/* Content */}

                <div>

                  <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-600">
                    {project.category}
                  </span>

                  <h3 className="mt-6 text-4xl font-bold text-slate-900">
                    {project.title}
                  </h3>

                  <div className="mt-6 flex flex-wrap gap-6 text-slate-600">

                    <div className="flex items-center gap-2">
                      <MapPin size={18} />
                      {project.location}
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar size={18} />
                      {project.year}
                    </div>

                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle2 size={18} />
                      {project.status}
                    </div>

                  </div>

                  <p className="mt-8 text-lg leading-8 text-slate-600">
                    {project.description}
                  </p>

                  <Link
                    href={project.href}
                    className="mt-10 inline-flex items-center gap-2 rounded-full bg-orange-500 px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
                  >
                    View Project
                    <ArrowRight size={18} />
                  </Link>

                </div>

              </div>

            );

          })}

        </div>

      </div>
    </section>
  );
}