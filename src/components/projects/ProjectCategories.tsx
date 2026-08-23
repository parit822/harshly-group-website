import { PROJECT_CATEGORIES } from "@/data/projectCategories";

export default function ProjectCategories() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-[1450px] px-6">

        {/* Heading */}

        <div className="mx-auto mb-14 max-w-3xl text-center">

          <span className="inline-flex rounded-full bg-orange-100 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-orange-600">
            Project Categories
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900 lg:text-5xl">
            Explore Projects By Industry
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Browse engineering projects across different industries and
            business sectors.
          </p>

        </div>

        {/* Categories */}

        <div className="flex flex-wrap justify-center gap-5">

          {PROJECT_CATEGORIES.map((item) => (

            <button
              key={item.id}
              className="group rounded-full border border-slate-200 bg-white px-7 py-4 transition-all duration-300 hover:border-orange-500 hover:bg-orange-500 hover:text-white hover:shadow-xl"
            >

              <div className="flex items-center gap-3">

                <span className="font-semibold">
                  {item.title}
                </span>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-slate-700 transition-all group-hover:bg-white group-hover:text-orange-600">
                  {item.count}
                </span>

              </div>

            </button>

          ))}

        </div>

      </div>
    </section>
  );
}