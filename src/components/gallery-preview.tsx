"use client";

import { Button, Link } from "@heroui/react";
import Image from "next/image";
import { useReveal } from "@/hooks/use-reveal";

const previewImages = [
  { src: "/gallery/kjf-03.jpg", span: "col-span-2 row-span-2" },
  { src: "/gallery/kjf-12.jpg", span: "" },
  { src: "/gallery/kjf-22.jpg", span: "" },
  { src: "/gallery/kjf-31.jpg", span: "" },
  { src: "/gallery/kjf-37.jpg", span: "" },
  { src: "/gallery/kjf-34.jpg", span: "col-span-2" },
];

export function GalleryPreview() {
  const headingRef = useReveal();
  const gridRef = useReveal();

  return (
    <section className="py-28 px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div ref={headingRef as React.RefObject<HTMLDivElement>} className="reveal text-center mb-16">
          <span className="inline-block text-green-700 font-semibold uppercase tracking-[0.2em] text-xs mb-4">
            Our Work
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            See Us in Action
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            From community gatherings to development projects — see the impact
            the foundation is making.
          </p>
        </div>

        <div
          ref={gridRef as React.RefObject<HTMLDivElement>}
          className="stagger grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[240px]"
        >
          {previewImages.map((img, i) => (
            <div
              key={img.src}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${img.span}`}
            >
              <Image
                src={img.src}
                alt={`KJF community photo ${i + 1}`}
                fill
                className="object-cover transition-all duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="font-semibold px-8 rounded-full border-gray-300 text-gray-700 hover:bg-gray-100 hover:border-gray-400 transition-all duration-300"
          >
            <Link href="/gallery" className="text-gray-700">
              View Full Gallery
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
