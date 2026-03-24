"use client";

import { Separator } from "@heroui/react";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { useReveal } from "@/hooks/use-reveal";

const milestones = [
  {
    step: "01",
    title: "KJF Established",
    description:
      "The Kerr Jarga Foundation was established by members of the diaspora community to support development in Kerr Jarga.",
  },
  {
    step: "02",
    title: "Community Mobilisation",
    description:
      "Through social media and word of mouth, the foundation grew to over 677 members, united by a common goal.",
  },
  {
    step: "03",
    title: "Active Projects",
    description:
      "From membership drives to community development initiatives, KJF continues to deliver impact on the ground.",
  },
];

const coreValues = [
  { title: "Transparency", desc: "Open and accountable in everything we do." },
  { title: "Unity", desc: "Bringing people together across borders and backgrounds." },
  { title: "Empowerment", desc: "Enabling community members to lead change." },
  { title: "Sustainability", desc: "Building projects that last for generations." },
];

export default function AboutPage() {
  const storyRef = useReveal();
  const journeyRef = useReveal();
  const valuesRef = useReveal();

  return (
    <>
      <PageHeader
        label="About Us"
        title="Who We Are"
        description="The Kerr Jarga Foundation (KJF) is a non-profit organisation geared towards helping and giving back to our community. We bring together people from Kerr Jarga and the wider diaspora to drive meaningful change."
      />

      {/* Story section */}
      <section className="py-28 px-6 lg:px-8">
        <div
          ref={storyRef as React.RefObject<HTMLDivElement>}
          className="reveal max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
              <Image
                src="/gallery/kjf-22.jpg"
                alt="KJF community members"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative offset frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full rounded-3xl border-2 border-green-200 -z-10" />
          </div>
          <div>
            <span className="inline-block text-green-700 font-semibold uppercase tracking-[0.2em] text-xs mb-4">
              Our Story
            </span>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-gray-900 mb-8">
              A Foundation Built on Love for Home
            </h2>
            <div className="space-y-5 text-gray-500 leading-relaxed">
              <p>
                Born out of a deep love for Kerr Jarga, the foundation was
                created by community members in the diaspora who wanted to
                give back to the place they call home.
              </p>
              <p>
                What started as a small group of passionate individuals has
                grown into a thriving community of over 677 members, all
                contributing towards the development and wellbeing of Kerr
                Jarga and its people.
              </p>
              <p>
                Through membership donations, community events, and
                collaborative projects, KJF has become a driving force for
                positive change in the region.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Separator className="bg-gray-100" />
      </div>

      {/* Journey */}
      <section className="py-28 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div ref={journeyRef as React.RefObject<HTMLDivElement>} className="reveal text-center mb-16">
            <span className="inline-block text-green-700 font-semibold uppercase tracking-[0.2em] text-xs mb-4">
              Our Journey
            </span>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-gray-900">
              From Vision to Impact
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {milestones.map((m) => (
              <div key={m.step} className="relative pl-8 border-l-2 border-green-100">
                <span className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-green-700 text-white text-xs font-bold flex items-center justify-center">
                  {m.step}
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-2 mt-0.5">
                  {m.title}
                </h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  {m.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-28 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div ref={valuesRef as React.RefObject<HTMLDivElement>} className="reveal text-center mb-16">
            <span className="inline-block text-green-700 font-semibold uppercase tracking-[0.2em] text-xs mb-4">
              Our Values
            </span>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-gray-900">
              What We Stand For
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
            {coreValues.map((v) => (
              <div
                key={v.title}
                className="p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-lg hover:shadow-black/[0.03] transition-all duration-400 hover:-translate-y-0.5"
              >
                <h3 className="font-bold text-gray-900 mb-1.5">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
