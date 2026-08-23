import { MapPin, Navigation } from "lucide-react";

export default function GoogleMap() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-orange-500/20 bg-orange-100 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
            Visit Our Office
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900">
            Find Us on Google Maps
          </h2>

          <p className="mt-5 text-lg text-slate-600">
            Visit our headquarters or use Google Maps for turn-by-turn navigation.
          </p>
        </div>

        {/* Map */}

        <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-xl">

          <iframe
            title="Harshly Group Office"
            src="https://www.google.com/maps?q=Bareilly,Uttar+Pradesh&output=embed"
            width="100%"
            height="500"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="border-0"
          />

        </div>

        {/* Bottom Card */}

        <div className="mt-10 grid gap-6 rounded-3xl bg-slate-900 p-8 text-white lg:grid-cols-3">

          <div className="flex gap-4">
            <MapPin className="mt-1 text-orange-400" />

            <div>
              <h3 className="font-semibold">Head Office</h3>

              <p className="mt-2 text-slate-300">
                Ref. Office-17,
                Avadhpuri,
                Bareilly,
                Uttar Pradesh,
                India
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
            >
              <Navigation size={18} />

              Get Directions
            </a>
          </div>

          <div className="flex items-center justify-end">
            <div className="text-right">
              <h3 className="font-semibold">
                Business Hours
              </h3>

              <p className="mt-2 text-slate-300">
                Monday - Saturday
                <br />
                09:00 AM - 06:00 PM
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}