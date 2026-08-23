"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Images,
  Maximize2,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

type GalleryItem = {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
};

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Structural Engineering",
    category: "Engineering",
    image: "/images/businesses/structural/hero.webp",
    description:
      "Structural engineering, rehabilitation, inspection and infrastructure solutions.",
  },
  {
    id: 2,
    title: "Pipeline & Fire Safety",
    category: "Safety",
    image: "/images/businesses/pipeline/hero.webp",
    description:
      "Pipeline installation, fire protection, medical gas and industrial safety solutions.",
  },
  {
    id: 3,
    title: "Consultant & Structure Engineering",
    category: "Engineering",
    image: "/images/businesses/consultant/hero.webp",
    description:
      "Architectural design, structural analysis, BIM, planning and engineering consultancy.",
  },
  {
    id: 4,
    title: "Infrastructure",
    category: "Infrastructure",
    image: "/images/businesses/infrastructure/hero.webp",
    description:
      "Highways, metro, bridges, power infrastructure and heavy engineering projects.",
  },
  {
    id: 5,
    title: "EV",
    category: "Technology",
    image: "/images/businesses/ev/hero.webp",
    description:
      "Electric mobility, EV manufacturing, charging infrastructure and smart mobility.",
  },
  {
    id: 6,
    title: "Automations & Switchgears",
    category: "Technology",
    image: "/images/businesses/automation/hero.webp",
    description:
      "Industrial automation, switchgear, PLC, BMS and electrical distribution solutions.",
  },
  {
    id: 7,
    title: "Defence",
    category: "Defence",
    image: "/images/businesses/defence/hero.webp",
    description:
      "Advanced defence manufacturing, aerospace, UAV, robotics and precision engineering.",
  },
  {
    id: 8,
    title: "Finance",
    category: "Finance",
    image: "/images/businesses/finance/hero.webp",
    description:
      "Digital banking, microfinance, lending, insurance and fintech solutions.",
  },
  {
    id: 9,
    title: "Pharmaceuticals",
    category: "Healthcare",
    image: "/images/businesses/pharmaceuticals/hero.webp",
    description:
      "Pharmaceutical manufacturing, medical research, quality control and healthcare solutions.",
  },
  {
    id: 10,
    title: "Food",
    category: "Food",
    image: "/images/businesses/food/hero.webp",
    description:
      "Food processing, packaging, quality testing, warehousing and distribution.",
  },
  {
    id: 11,
    title: "Chemicals",
    category: "Industrial",
    image: "/images/businesses/chemicals/hero.webp",
    description:
      "Chemical manufacturing, research, automation, safety and sustainable production.",
  },
  {
    id: 12,
    title: "Education",
    category: "Education",
    image: "/images/businesses/education/hero.webp",
    description:
      "Smart classrooms, digital learning, innovation labs and education infrastructure.",
  },
  {
    id: 13,
    title: "Lifts",
    category: "Infrastructure",
    image: "/images/businesses/lifts/hero.webp",
    description:
      "Passenger lifts, hospital lifts, freight lifts, escalators and lift infrastructure.",
  },
  {
    id: 14,
    title: "Novus Spouts",
    category: "Technology",
    image: "/images/businesses/novus/hero.webp",
    description:
      "Software development, AI, cybersecurity, cloud, DevOps and digital engineering.",
  },
  {
    id: 15,
    title: "Water & Enviro",
    category: "Environment",
    image: "/images/businesses/water/hero.webp",
    description:
      "Water treatment, wastewater management, RO, STP and sustainable environmental solutions.",
  },
];

const categories = [
  "All",
  "Engineering",
  "Safety",
  "Infrastructure",
  "Technology",
  "Defence",
  "Finance",
  "Healthcare",
  "Food",
  "Industrial",
  "Education",
  "Environment",
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeCategory
        );

  const selectedItem =
    selectedIndex !== null
      ? filteredItems[selectedIndex]
      : null;

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  const nextImage = () => {
    if (
      selectedIndex === null ||
      filteredItems.length === 0
    ) {
      return;
    }

    setSelectedIndex(
      (selectedIndex + 1) % filteredItems.length
    );
  };

  const previousImage = () => {
    if (
      selectedIndex === null ||
      filteredItems.length === 0
    ) {
      return;
    }

    setSelectedIndex(
      (selectedIndex - 1 + filteredItems.length) %
        filteredItems.length
    );
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (selectedIndex === null) return;

      if (event.key === "Escape") {
        closeLightbox();
      }

      if (event.key === "ArrowRight") {
        nextImage();
      }

      if (event.key === "ArrowLeft") {
        previousImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [selectedIndex, filteredItems.length]);

  useEffect(() => {
    document.body.style.overflow =
      selectedIndex !== null ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedIndex]);

  return (
    <main className="bg-white">

      {/* HERO */}
      <section className="relative flex min-h-[72vh] items-center overflow-hidden bg-slate-950">

        <Image
          src="/images/businesses/water/background.webp"
          alt="Harshly Group Gallery"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/45" />

        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-orange-500/10 blur-[140px]" />

        <div className="relative mx-auto w-full max-w-[1450px] px-6 py-28 lg:px-12">

          <div className="max-w-4xl">

            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-400">
              <Images size={16} />
              Our Gallery
            </span>

            <h1 className="mt-8 text-5xl font-bold leading-[1.05] text-white md:text-6xl xl:text-7xl">
              Moments That
              <span className="block text-orange-500">
                Define Harshly
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
              Explore Harshly Group&apos;s engineering,
              infrastructure, technology, industrial and
              sustainability portfolio across 15 business
              verticals.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                href="#gallery"
                className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-semibold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-orange-400"
              >
                Explore Gallery
                <ArrowRight size={20} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 font-semibold text-white transition duration-300 hover:bg-white/10"
              >
                Contact Us
              </Link>

            </div>

          </div>

        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950/80 to-transparent" />

      </section>

      {/* GALLERY */}
      <section
        id="gallery"
        className="bg-slate-50 py-24 lg:py-32"
      >

        <div className="mx-auto max-w-[1450px] px-6 lg:px-12">

          {/* INTRO */}
          <div className="mx-auto max-w-3xl text-center">

            <span className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">
              Explore
            </span>

            <h2 className="mt-6 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
              Our
              <span className="text-orange-500">
                {" "}Gallery
              </span>
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Explore our 15 business verticals through
              engineering, infrastructure, technology,
              industrial and environmental projects.
            </p>

          </div>

          {/* FILTER */}
          <div className="mt-12 flex flex-wrap justify-center gap-3">

            {categories.map((category) => {

              const isActive =
                activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedIndex(null);
                  }}
                  className={`rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-orange-500 text-slate-950 shadow-lg shadow-orange-500/20"
                      : "border border-slate-200 bg-white text-slate-700 hover:-translate-y-0.5 hover:border-orange-400 hover:text-orange-500"
                  }`}
                >
                  {category}
                </button>
              );
            })}

          </div>

          {/* COUNT */}
          <div className="mt-10 flex items-center justify-between">

            <p className="text-sm font-medium text-slate-500">
              Showing{" "}
              <span className="font-bold text-slate-900">
                {filteredItems.length}
              </span>{" "}
              {filteredItems.length === 1
                ? "business"
                : "businesses"}
            </p>

            <div className="hidden items-center gap-2 text-sm text-slate-400 sm:flex">
              <Maximize2 size={15} />
              Click any image to view
            </div>

          </div>

          {/* GRID */}
          <div className="mt-6 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {filteredItems.map((item, index) => (

              <article
                key={item.id}
                className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >

                <button
                  type="button"
                  onClick={() =>
                    openLightbox(index)
                  }
                  className="relative block aspect-[4/3] w-full overflow-hidden text-left"
                  aria-label={`View ${item.title}`}
                >

                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent opacity-70 transition duration-500 group-hover:opacity-100" />

                  <div className="absolute right-5 top-5 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-white/95 text-slate-900 opacity-0 shadow-xl transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <Maximize2 size={17} />
                  </div>

                  <div className="absolute bottom-5 left-5">
                    <span className="rounded-full bg-orange-500 px-3 py-1.5 text-xs font-bold text-slate-950 shadow-lg">
                      {item.category}
                    </span>
                  </div>

                </button>

                <div className="p-6">

                  <h3 className="text-xl font-bold text-slate-900 transition-colors duration-300 group-hover:text-orange-500">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      openLightbox(index)
                    }
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-500 transition-all duration-300 hover:gap-3"
                  >
                    View Image
                    <ArrowRight size={16} />
                  </button>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* STATS */}
      <section className="bg-slate-950 py-20">

        <div className="mx-auto max-w-[1200px] px-6">

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center">
              <div className="text-4xl font-bold text-orange-500">
                15
              </div>
              <p className="mt-2 text-sm text-slate-300">
                Business Verticals
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center">
              <div className="text-4xl font-bold text-orange-500">
                15+
              </div>
              <p className="mt-2 text-sm text-slate-300">
                Project Areas
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center">
              <div className="text-4xl font-bold text-orange-500">
                100+
              </div>
              <p className="mt-2 text-sm text-slate-300">
                Visual Assets
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center">
              <div className="text-4xl font-bold text-orange-500">
                15+
              </div>
              <p className="mt-2 text-sm text-slate-300">
                Industry Areas
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-orange-500">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-slate-950/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1200px] px-6 py-24 text-center">

          <span className="text-sm font-bold uppercase tracking-[0.25em] text-slate-950/70">
            Let&apos;s Build Together
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-950 md:text-5xl">
            Have a Project in Mind?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-950/75">
            Let&apos;s work together to create innovative,
            sustainable, and future-ready solutions for your
            business.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-8 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-slate-900"
            >
              Start a Conversation
              <ArrowRight size={20} />
            </Link>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-slate-950/30 px-8 py-4 font-semibold text-slate-950 transition duration-300 hover:bg-white/20"
            >
              View Projects
              <ArrowRight size={20} />
            </Link>

          </div>

        </div>

      </section>

      {/* LIGHTBOX */}
      {selectedItem && selectedIndex !== null && (

        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/95 p-4 backdrop-blur-md md:p-8"
          onClick={closeLightbox}
        >

          {/* CLOSE */}
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute right-5 top-5 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-orange-500 hover:text-slate-950"
            aria-label="Close gallery"
          >
            <X size={24} />
          </button>

          {/* COUNTER */}
          <div className="absolute left-5 top-5 z-20 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
            {selectedIndex + 1} / {filteredItems.length}
          </div>

          {/* PREVIOUS */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              previousImage();
            }}
            className="absolute left-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-orange-500 hover:text-slate-950 md:left-8"
            aria-label="Previous image"
          >
            <ChevronLeft size={28} />
          </button>

          {/* NEXT */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              nextImage();
            }}
            className="absolute right-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-orange-500 hover:text-slate-950 md:right-8"
            aria-label="Next image"
          >
            <ChevronRight size={28} />
          </button>

          {/* IMAGE */}
          <div
            className="relative flex h-full max-h-[90vh] w-full max-w-6xl flex-col items-center justify-center"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="relative h-[65vh] w-full overflow-hidden rounded-2xl md:h-[72vh]">

              <Image
                src={selectedItem.image}
                alt={selectedItem.title}
                fill
                sizes="100vw"
                className="object-contain"
              />

            </div>

            <div className="mt-5 text-center">

              <span className="rounded-full bg-orange-500 px-4 py-1.5 text-xs font-bold text-slate-950">
                {selectedItem.category}
              </span>

              <h3 className="mt-3 text-2xl font-bold text-white">
                {selectedItem.title}
              </h3>

            </div>

          </div>

        </div>

      )}

    </main>
  );
}
