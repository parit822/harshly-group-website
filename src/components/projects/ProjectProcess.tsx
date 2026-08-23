import { PROJECT_PROCESS } from "@/data/projectProcess";

export default function ProjectProcess() {
  return (
    <section className="bg-slate-950 py-24">
      <div className="mx-auto max-w-[1450px] px-6">

        <div className="mx-auto mb-20 max-w-3xl text-center">

          <span className="inline-flex rounded-full bg-orange-500/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
            Our Process
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white lg:text-5xl">
            From Planning To Project Delivery
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Every engineering project follows a structured workflow to ensure
            quality, safety and successful delivery.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {PROJECT_PROCESS.map((step) => {

            const Icon = step.icon;

            return (

              <div
                key={step.id}
                className="group relative rounded-[24px] border border-slate-800 bg-slate-900 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-orange-500 hover:shadow-[0_20px_50px_rgba(249,115,22,0.15)]"
                >

                <div className="flex items-center justify-between">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-white transition-transform duration-300 group-hover:scale-110">
                    <Icon size={30} />
                </div>

                <span className="text-5xl font-black text-slate-800 transition-colors duration-300 group-hover:text-orange-500/20">
                    {String(step.id).padStart(2, "0")}
                </span>

                </div>

                <h3 className="mt-6 text-2xl font-bold text-white">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {step.description}
                </p>

              </div>

            );

          })}

        </div>

      </div>
    </section>
  );
}