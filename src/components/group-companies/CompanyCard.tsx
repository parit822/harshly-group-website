import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CompanyCardProps {
  title: string;
  category: string;
  description: string;
  image: string;
  slug: string;
}

export default function CompanyCard({
  title,
  category,
  description,
  image,
  slug,
}: CompanyCardProps) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-orange-500 hover:shadow-2xl">

      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

        <span className="absolute left-5 top-5 rounded-full bg-orange-500 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="p-7">

        <h3 className="text-2xl font-bold text-slate-900">
          {title}
        </h3>

        <p className="mt-4 text-slate-600 leading-7">
          {description}
        </p>

        <Link
          href={`/businesses/${slug}`}
          className="mt-6 inline-flex items-center gap-2 font-semibold text-orange-500 transition group-hover:gap-4"
        >
          Explore Company
          <ArrowRight size={18} />
        </Link>

      </div>

    </div>
  );
}