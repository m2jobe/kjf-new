"use client";

import { useState, useCallback, useEffect } from "react";
import { Button } from "@heroui/react";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";

const images = Array.from({ length: 51 }, (_, i) => ({
  src: `/gallery/kjf-${String(i + 1).padStart(2, "0")}.jpg`,
  alt: `KJF community photo ${i + 1}`,
})).concat([{ src: "/gallery/kjf-52.png", alt: "KJF community photo 52" }]);

export default function GalleryPage() {
  const [selected, setSelected] = useState<number | null>(null);

  const navigate = useCallback(
    (dir: 1 | -1) => {
      setSelected((s) => {
        if (s === null) return null;
        const next = s + dir;
        if (next < 0 || next >= images.length) return s;
        return next;
      });
    },
    []
  );

  // Keyboard navigation
  useEffect(() => {
    if (selected === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") navigate(-1);
      if (e.key === "ArrowRight") navigate(1);
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selected, navigate]);

  // Lock body scroll when lightbox open
  useEffect(() => {
    if (selected !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [selected]);

  return (
    <>
      <PageHeader
        label="Gallery"
        title="Our Moments"
        description="A collection of photos from KJF events, community projects, and gatherings that capture the spirit of our foundation."
      />

      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto columns-2 md:columns-3 lg:columns-4 gap-3 md:gap-4">
          {images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setSelected(i)}
              className="mb-3 md:mb-4 w-full break-inside-avoid rounded-2xl overflow-hidden group cursor-pointer block focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2"
            >
              <div className="relative">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={400}
                  height={400}
                  className="w-full h-auto object-cover transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  <span className="text-white text-xs font-medium bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                    View photo
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {selected !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md animate-[fadeIn_0.2s_ease-out]"
          onClick={() => setSelected(null)}
        >
          {/* Close button */}
          <button
            onClick={() => setSelected(null)}
            className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full w-11 h-11 flex items-center justify-center transition-all duration-300 z-10"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Counter */}
          <div className="absolute top-6 left-6 text-white/50 text-sm font-medium z-10">
            {selected + 1} / {images.length}
          </div>

          {/* Navigation arrows */}
          <button
            onClick={(e) => { e.stopPropagation(); navigate(-1); }}
            disabled={selected === 0}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300 disabled:opacity-20 disabled:cursor-not-allowed z-10"
            aria-label="Previous"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); navigate(1); }}
            disabled={selected === images.length - 1}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300 disabled:opacity-20 disabled:cursor-not-allowed z-10"
            aria-label="Next"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Image */}
          <div
            className="relative max-w-5xl max-h-[85vh] mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[selected].src}
              alt={images[selected].alt}
              width={1200}
              height={900}
              className="max-h-[85vh] w-auto h-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
