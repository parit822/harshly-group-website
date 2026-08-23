interface BusinessProcessSectionProps {
  process?: string[];
}

const defaultProcess = [
  "Requirement Analysis",
  "Planning & Strategy",
  "Execution",
  "Quality Assurance",
];

export default function BusinessProcessSection({
  process = defaultProcess,
}: BusinessProcessSectionProps) {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.32em] text-orange-500">
            Our Process
          </p>

          <h2 className="mt-4 text-4xl font-bold text-slate-900 lg:text-5xl">
            From strategy to execution.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Every Harshly Group business follows a structured workflow that
            ensures quality, efficiency and long-term value for clients.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {process.map((step, index) => (
            <div
              key={index}
              className="relative rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-500 hover:shadow-xl"
            >
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-2xl font-bold text-white">
                {String(index + 1).padStart(2, "0")}
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                {step}
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                Our experienced professionals execute this phase with complete
                focus on quality, safety and measurable business outcomes.
              </p>

              {index !== process.length - 1 && (
                <div className="absolute right-[-25px] top-1/2 hidden h-[2px] w-[50px] -translate-y-1/2 bg-orange-500 xl:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}