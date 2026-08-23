import {
  Building2,
  Mail,
  MapPin,
  Phone,
  Clock,
  ArrowUpRight,
} from "lucide-react";

export default function OfficeInformation() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
      <div className="mb-8">
        <span className="inline-flex rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-600">
          Head Office
        </span>

        <h3 className="mt-4 text-3xl font-bold text-slate-900">
          Harshly Group
        </h3>

        <p className="mt-2 text-slate-600">
          We'd love to hear from you. Visit our office or contact us using the
          details below.
        </p>
      </div>

      <div className="space-y-6">
        <div className="flex gap-4">
          <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
            <MapPin size={22} />
          </div>

          <div>
            <h4 className="font-semibold text-slate-900">Office Address</h4>

            <p className="mt-1 text-slate-600">
              Ref. Office-17,
              <br />
              Avadhpuri,
              <br />
              Bareilly - 243001,
              <br />
              Uttar Pradesh, India
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
            <Phone size={22} />
          </div>

          <div>
            <h4 className="font-semibold text-slate-900">Phone</h4>

            <a
              href="tel:+919289911132"
              className="mt-1 block text-slate-600 hover:text-orange-600"
            >
              +91 9289911132
            </a>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
            <Mail size={22} />
          </div>

          <div>
            <h4 className="font-semibold text-slate-900">Email</h4>

            <a
              href="mailto:contact@harshlygroup.com"
              className="mt-1 block text-slate-600 hover:text-orange-600"
            >
              contact@harshlygroup.com
            </a>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
            <Clock size={22} />
          </div>

          <div>
            <h4 className="font-semibold text-slate-900">Working Hours</h4>

            <p className="mt-1 text-slate-600">
              Monday - Saturday
              <br />
              09:00 AM - 06:00 PM
            </p>
          </div>
        </div>
      </div>

      <a
        href="https://maps.google.com"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
      >
        Get Directions

        <ArrowUpRight size={18} />
      </a>
    </div>
  );
}