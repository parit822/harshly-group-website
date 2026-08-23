import CompanyCard from "./CompanyCard";
import { BUSINESSES } from "@/data/businesses";

export default function CompanyGrid() {
  return (
    <section
      id="companies"
      className="bg-slate-50 py-24"
    >
      <div className="mx-auto max-w-[1500px] px-4 lg:px-6 xl:px-8">

        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-orange-100 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
            Our Businesses
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Explore Our Business Portfolio
          </h2>

          <p className="mt-6 text-lg text-slate-600 leading-8">
            Harshly Group operates through specialized businesses
            delivering engineering excellence, sustainable
            infrastructure, advanced technology and industrial
            innovation across multiple sectors.
          </p>

        </div>

        {/* Grid */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {BUSINESSES.map((business) => (
            <CompanyCard
                key={business.id}
                title={business.name}
                category={business.category}
                description={business.shortDescription}
                image={business.heroImage}
                slug={business.slug}
            />
            ))}

        </div>

      </div>
    </section>
  );
}