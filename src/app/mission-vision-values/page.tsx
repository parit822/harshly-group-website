import { MissionVisionValuesSection } from "@/components/about/MissionVisionValuesSection";

export default function MissionVisionValuesPage() {
  return (
    <main>
      <section className="bg-primary-deep px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent sm:text-sm">
            Our Foundation
          </p>

          <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Mission, Vision and{" "}
            <span className="text-accent">Values</span>
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
            Discover the principles, ambitions, and values that guide Harshly
            Group&apos;s responsible growth and long-term direction.
          </p>
        </div>
      </section>

      <MissionVisionValuesSection />
    </main>
  );
}