import Image from "next/image";
import { PROJECT_GALLERY } from "@/data/projectGallery";

export default function ProjectGallery() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-[1450px] px-6">

        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="inline-flex rounded-full bg-orange-100 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-orange-600">
            Project Gallery
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900 lg:text-5xl">
            Engineering Excellence In Action
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            A glimpse into our engineering, infrastructure and industrial
            projects delivered across multiple sectors.
          </p>

        </div>

        {/* Gallery */}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {PROJECT_GALLERY.map((item) => (

            <div
              key={item.id}
              className="group relative overflow-hidden rounded-3xl"
            >

              <Image
                src={item.image}
                alt={item.title}
                width={700}
                height={500}
                className="h-[320px] w-full object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Overlay */}

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Title */}

              <div className="absolute bottom-6 left-6">

                <h3 className="text-xl font-bold text-white">
                  {item.title}
                </h3>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}