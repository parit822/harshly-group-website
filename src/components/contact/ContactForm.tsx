"use client";
import OfficeInformation from "./OfficeLocations";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function ContactForm() {
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    business: "",
    subject: "",
    message: "",
    agree: false,
    });

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
        ) => {
        const { name, value, type } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]:
            type === "checkbox"
                ? (e.target as HTMLInputElement).checked
                : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    try {
        const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (data.success) {
        alert("Message Sent Successfully.");

        setFormData({
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            company: "",
            business: "",
            subject: "",
            message: "",
            agree: false,
        });
        } else {
        alert(data.message);
        }
    } catch (err) {
        console.error(err);
        alert("Something went wrong.");
    }

    setLoading(false);
    };

  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}

        <div className="mb-14 max-w-3xl">
          <span className="inline-flex rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
            Get In Touch
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
            Let's Start a Conversation
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            We'd love to hear about your project requirements.
            Fill out the form below and our experts will
            contact you shortly.
          </p>
        </div>

        {/* Form */}

        <div className="grid gap-10 lg:grid-cols-5">

    <div className="lg:col-span-3">
        <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl lg:p-10"
            >
          <div className="grid gap-6 md:grid-cols-2">
            {/* First Name */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                First Name *
              </label>

              <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="John"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500"
                    required
                    />
            </div>

            {/* Last Name */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Last Name *
              </label>

              <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Doe"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500"
                    required
                    />
            </div>

            {/* Email */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address *
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500"
                required
                />
            </div>

            {/* Phone */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Phone Number *
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500"
                required
                />
            </div>

            {/* Company */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Company
              </label>

              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Company Name"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500"
                />
            </div>

            {/* Business */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Business Interest *
              </label>

              <select
                name="business"
                value={formData.business}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-orange-500"
                required
              >
                <option value="">Select Business</option>
                <option>Consultant & Structure Engineering</option>
                <option>Industrial Solutions</option>
                <option>Fire & Safety</option>
                <option>EV</option>
                <option>Water & Enviro Solutions</option>
                <option>Automation</option>
                <option>Healthcare</option>
                <option>Food Processing</option>
                <option>Education</option>
                <option>Fintech</option>
                <option>Others</option>
              </select>
            </div>

            {/* Subject */}

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Subject *
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500"
                required
                />
            </div>

            {/* Message */}

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Message *
              </label>

              <textarea
                    rows={6}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500 resize-none"
                    required
                    />
            </div>

            {/* Checkbox */}

            <div className="md:col-span-2">
              <label className="flex items-center gap-3 text-sm text-slate-600">
                <input
                    type="checkbox"
                    name="agree"
                    checked={formData.agree}
                    onChange={handleChange}
                    required
                    className="h-4 w-4 accent-orange-500"
                    />

                I agree to the Privacy Policy.
              </label>
            </div>

            {/* Button */}

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                {loading ? "Sending..." : "Send Message"}

                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </form>
    </div>

<div className="lg:col-span-2">
    <OfficeInformation />
</div>
</div>
      </div>
    </section>
  );
}