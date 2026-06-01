'use client';

import { useState } from 'react';
import Link from 'next/link';
import { lodges } from '@/data/lodges';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    travelDates: '',
    travelers: '',
    lodge: '',
    message: '',
    consent: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No actual submission - UI only
  };

  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-forest py-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "url('/images/hero-contact.jpg')" }} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-6 flex items-center gap-2 text-sm text-cream/60">
            <Link href="/" className="transition-colors hover:text-sand">
              Home
            </Link>
            <span>/</span>
            <span className="text-cream">Contact</span>
          </nav>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-cream sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-cream/80">
            Ready to plan your gorilla trekking adventure? Get in touch and we will help you find the perfect lodge in Bwindi.
          </p>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Form - Left Column */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-2xl font-semibold text-forest">
              Send Us a Message
            </h2>
            <p className="mt-2 text-dark/70">
              Fill in the form below and our team will get back to you within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-dark">
                    Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="mt-1 w-full border border-sand/50 rounded-lg p-3 bg-white focus:ring-2 focus:ring-safari focus:border-safari outline-none transition-shadow"
                    placeholder="Your full name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-dark">
                    Email <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="mt-1 w-full border border-sand/50 rounded-lg p-3 bg-white focus:ring-2 focus:ring-safari focus:border-safari outline-none transition-shadow"
                    placeholder="you@example.com"
                  />
                </div>

                {/* WhatsApp */}
                <div>
                  <label htmlFor="whatsapp" className="block text-sm font-medium text-dark">
                    WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    id="whatsapp"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    className="mt-1 w-full border border-sand/50 rounded-lg p-3 bg-white focus:ring-2 focus:ring-safari focus:border-safari outline-none transition-shadow"
                    placeholder="+1 234 567 8900"
                  />
                </div>

                {/* Travel Dates */}
                <div>
                  <label htmlFor="travelDates" className="block text-sm font-medium text-dark">
                    Travel Dates
                  </label>
                  <input
                    type="text"
                    id="travelDates"
                    name="travelDates"
                    value={formData.travelDates}
                    onChange={handleChange}
                    className="mt-1 w-full border border-sand/50 rounded-lg p-3 bg-white focus:ring-2 focus:ring-safari focus:border-safari outline-none transition-shadow"
                    placeholder="e.g. March 2025"
                  />
                </div>

                {/* Number of Travelers */}
                <div>
                  <label htmlFor="travelers" className="block text-sm font-medium text-dark">
                    Number of Travelers
                  </label>
                  <input
                    type="number"
                    id="travelers"
                    name="travelers"
                    min="1"
                    value={formData.travelers}
                    onChange={handleChange}
                    className="mt-1 w-full border border-sand/50 rounded-lg p-3 bg-white focus:ring-2 focus:ring-safari focus:border-safari outline-none transition-shadow"
                    placeholder="2"
                  />
                </div>

                {/* Interested Lodge */}
                <div>
                  <label htmlFor="lodge" className="block text-sm font-medium text-dark">
                    Interested Lodge
                  </label>
                  <select
                    id="lodge"
                    name="lodge"
                    value={formData.lodge}
                    onChange={handleChange}
                    className="mt-1 w-full border border-sand/50 rounded-lg p-3 bg-white focus:ring-2 focus:ring-safari focus:border-safari outline-none transition-shadow"
                  >
                    <option value="">Select a lodge (optional)</option>
                    {lodges.map((lodge) => (
                      <option key={lodge.slug} value={lodge.slug}>
                        {lodge.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-dark">
                  Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-1 w-full border border-sand/50 rounded-lg p-3 bg-white focus:ring-2 focus:ring-safari focus:border-safari outline-none transition-shadow resize-y"
                  placeholder="Tell us about your travel plans, preferences, or any questions you have..."
                />
              </div>

              {/* Consent */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="consent"
                  name="consent"
                  checked={formData.consent}
                  onChange={handleChange}
                  className="mt-1 h-4 w-4 rounded border-sand/50 text-safari focus:ring-safari"
                />
                <label htmlFor="consent" className="text-sm text-dark/70">
                  I agree to the processing of my data as described in the{' '}
                  <Link href="/privacy" className="text-safari underline hover:text-forest">
                    Privacy Policy
                  </Link>
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-forest px-8 py-3 text-base font-medium text-cream transition-colors hover:bg-olive focus:outline-none focus:ring-2 focus:ring-safari focus:ring-offset-2"
              >
                Send Message
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                  />
                </svg>
              </button>
            </form>
          </div>

          {/* Right Column - Contact Info */}
          <div>
            <div className="rounded-xl bg-white p-8 shadow">
              <h3 className="font-serif text-xl font-semibold text-forest">
                Get in Touch
              </h3>
              <p className="mt-2 text-sm text-dark/70">
                Prefer to reach out directly? Use any of the contact methods below.
              </p>

              <div className="mt-8 space-y-6">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-sand/30">
                    <svg
                      className="h-5 w-5 text-safari"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-dark">Email</p>
                    <a
                      href="mailto:info@bwindi-lodges.com"
                      className="text-sm text-safari hover:underline"
                    >
                      info@bwindi-lodges.com
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-sand/30">
                    <svg
                      className="h-5 w-5 text-safari"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-dark">WhatsApp</p>
                    <a
                      href="https://wa.me/256700000000"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-safari hover:underline"
                    >
                      +256 700 000 000
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-sand/30">
                    <svg
                      className="h-5 w-5 text-safari"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-dark">Location</p>
                    <p className="text-sm text-dark/70">
                      Bwindi Impenetrable National Park, Uganda
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/256700000000?text=Hello%2C%20I%20am%20looking%20for%20lodge%20recommendations%20in%20Bwindi."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 text-base font-medium text-white transition-colors hover:bg-[#1DA851]"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                </svg>
                Chat on WhatsApp
              </a>
            </div>

            {/* Response Time */}
            <div className="mt-6 rounded-xl border border-sand/30 bg-sand/10 p-6">
              <h4 className="font-serif text-lg font-semibold text-forest">
                Response Times
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-dark/70">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-safari" />
                  Email: within 24 hours
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-safari" />
                  WhatsApp: within a few hours
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-safari" />
                  We operate in East Africa Time (EAT, UTC+3)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
