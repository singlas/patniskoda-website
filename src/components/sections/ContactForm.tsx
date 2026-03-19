"use client";

import { useState } from "react";

const skodaModels = ["Kushaq", "Slavia", "Kodiaq", "Superb", "Octavia"];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="px-4 py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-3xl font-bold text-dark sm:text-4xl">
          Get in Touch
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-gray-600">
          Interested in a Skoda? Fill out the form and our team will reach out
          within 24 hours.
        </p>

        {submitted ? (
          <div className="mt-10 rounded-xl bg-skoda-green/10 p-8 text-center">
            <p className="text-lg font-semibold text-skoda-green">
              Thank you for your enquiry!
            </p>
            <p className="mt-2 text-sm text-gray-600">
              Our team will contact you shortly.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 grid gap-5 sm:grid-cols-2"
          >
            <div className="sm:col-span-1">
              <label
                htmlFor="name"
                className="mb-1 block text-sm font-medium text-dark"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition-colors focus:border-skoda-green focus:ring-1 focus:ring-skoda-green"
                placeholder="Your full name"
              />
            </div>

            <div className="sm:col-span-1">
              <label
                htmlFor="phone"
                className="mb-1 block text-sm font-medium text-dark"
              >
                Phone
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition-colors focus:border-skoda-green focus:ring-1 focus:ring-skoda-green"
                placeholder="Your phone number"
              />
            </div>

            <div className="sm:col-span-1">
              <label
                htmlFor="email"
                className="mb-1 block text-sm font-medium text-dark"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition-colors focus:border-skoda-green focus:ring-1 focus:ring-skoda-green"
                placeholder="Your email address"
              />
            </div>

            <div className="sm:col-span-1">
              <label
                htmlFor="model"
                className="mb-1 block text-sm font-medium text-dark"
              >
                Model Interest
              </label>
              <select
                id="model"
                name="model"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition-colors focus:border-skoda-green focus:ring-1 focus:ring-skoda-green"
              >
                <option value="">Select a model</option>
                {skodaModels.map((model) => (
                  <option key={model} value={model}>
                    {model}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="message"
                className="mb-1 block text-sm font-medium text-dark"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition-colors focus:border-skoda-green focus:ring-1 focus:ring-skoda-green"
                placeholder="Tell us what you're looking for..."
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full rounded-full bg-skoda-green px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-skoda-green-dark sm:w-auto"
              >
                Submit Enquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
