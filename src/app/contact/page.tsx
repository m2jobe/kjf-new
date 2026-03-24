"use client";

import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { useReveal } from "@/hooks/use-reveal";

const inputStyles =
  "w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder:text-gray-400 text-sm outline-none transition-all duration-300 focus:border-green-600 focus:ring-4 focus:ring-green-600/10 hover:border-gray-300";

export default function ContactPage() {
  const formRef = useReveal();
  const cardsRef = useReveal();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    const res = await fetch("https://formspree.io/f/mgopwann", {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });

    setSubmitting(false);
    if (res.ok) {
      setSubmitted(true);
      form.reset();
    }
  }

  return (
    <>
      <PageHeader
        label="Contact"
        title="Get in Touch"
        description="Have a question, want to volunteer, or interested in donating? We'd love to hear from you."
      />

      <section className="py-28 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Form */}
          <div
            ref={formRef as React.RefObject<HTMLDivElement>}
            className="reveal lg:col-span-3"
          >
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Send Us a Message
            </h2>
            <p className="text-gray-500 mb-8">
              Fill out the form below and we&apos;ll get back to you shortly.
            </p>

            {submitted ? (
              <div className="rounded-2xl border-2 border-green-100 bg-green-50/50 p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-green-700" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-gray-900 mb-3">
                  Message Sent!
                </h3>
                <p className="text-gray-500 mb-8 max-w-sm mx-auto">
                  Thank you for reaching out. We&apos;ll get back to you as soon as possible.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 rounded-full border border-gray-300 text-gray-700 text-sm font-semibold hover:bg-gray-50 transition-all duration-300"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      required
                      className={inputStyles}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                      className={inputStyles}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="How can we help?"
                    className={inputStyles}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell us more about how you'd like to get involved..."
                    required
                    rows={6}
                    className={`${inputStyles} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-10 py-4 rounded-full bg-green-700 text-white text-sm font-semibold hover:bg-green-600 shadow-lg shadow-green-700/25 transition-all duration-300 hover:shadow-green-700/40 hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-green-700/25"
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Info cards */}
          <div
            ref={cardsRef as React.RefObject<HTMLDivElement>}
            className="reveal lg:col-span-2 space-y-5"
          >
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Other Ways to Connect
            </h2>
            <p className="text-gray-500 mb-8">
              Prefer a different channel? Reach out through these options.
            </p>

            {/* Facebook card */}
            <div className="p-6 rounded-2xl border border-gray-100 hover:shadow-xl hover:shadow-black/[0.04] transition-all duration-500 hover:-translate-y-1 bg-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Facebook Community</h3>
                  <p className="text-xs text-gray-400">677+ members</p>
                </div>
              </div>
              <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                Join our public group to stay updated and connect with the community.
              </p>
              <a
                href="https://www.facebook.com/groups/1954059681574692/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-blue-600 text-sm font-semibold hover:text-blue-700 transition-colors"
              >
                Visit Group
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>

            {/* Community card */}
            <div className="p-6 rounded-2xl border border-gray-100 hover:shadow-xl hover:shadow-black/[0.04] transition-all duration-500 hover:-translate-y-1 bg-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center">
                  <svg className="w-5 h-5 text-green-700" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Our Reach</h3>
                  <p className="text-xs text-gray-400">Global diaspora</p>
                </div>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                Serving Kerr Jarga and the wider diaspora community through
                development, education, and collective action.
              </p>
            </div>

            {/* Donate card */}
            <div className="p-6 rounded-2xl border-2 border-green-100 bg-gradient-to-br from-green-50/80 to-green-50/30 hover:shadow-xl hover:shadow-green-900/[0.06] transition-all duration-500 hover:-translate-y-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-green-100 flex items-center justify-center">
                  <svg className="w-5 h-5 text-green-700" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Donate</h3>
                  <p className="text-xs text-green-600 font-medium">Make a difference</p>
                </div>
              </div>
              <p className="text-gray-500 text-sm mb-3 leading-relaxed">
                Your contributions help fund community projects, education
                initiatives, and development work in Kerr Jarga.
              </p>
              <p className="text-sm text-green-700 font-semibold">
                Contact us to learn about membership donations.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
