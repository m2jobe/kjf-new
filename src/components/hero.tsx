"use client";

import { Button, Link } from "@heroui/react";
import Image from "next/image";
import { useEffect, useState } from "react";

export function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <Image
        src="/gallery/kjf-25.jpg"
        alt="Kerr Jarga Foundation community"
        fill
        className="object-cover scale-105"
        priority
      />

      {/* Overlay layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-950/95 via-green-900/80 to-green-800/50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,transparent_40%,rgba(0,0,0,0.4))]" />

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-green-400/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 md:py-40">
        <div className="max-w-3xl">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 mb-8 transition-all duration-1000 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
            <span className="text-white/90 text-sm font-medium">
              Non-profit organisation
            </span>
          </div>

          {/* Heading */}
          <h1
            className={`font-[family-name:var(--font-playfair)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] mb-8 transition-all duration-1000 delay-200 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Helping &{" "}
            <span className="text-yellow-400">Giving Back</span> to
            Our Community
          </h1>

          {/* Subtitle */}
          <p
            className={`text-lg md:text-xl text-white/70 mb-10 max-w-xl leading-relaxed transition-all duration-1000 delay-400 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Through community projects, education, and collective action, we
            are building a brighter future for Kerr Jarga and its people.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-wrap gap-4 transition-all duration-1000 delay-500 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <Button
              size="lg"
              className="bg-white text-green-900 font-semibold px-8 rounded-full hover:bg-gray-100 shadow-2xl shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-black/30"
            >
              <Link href="/about" className="text-green-900">
                Learn More
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="font-semibold px-8 rounded-full text-white border-white/30 hover:bg-white/10 hover:border-white/50 transition-all duration-300"
            >
              <Link href="/contact" className="text-white">
                Get Involved
              </Link>
            </Button>
          </div>

          {/* Stats bar */}
          <div
            className={`flex gap-10 mt-16 pt-8 border-t border-white/10 transition-all duration-1000 delay-700 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            {[
              { value: "677+", label: "Members" },
              { value: "Kerr Jarga", label: "Community" },
              { value: "Active", label: "Projects" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl md:text-3xl font-bold text-white">
                  {stat.value}
                </p>
                <p className="text-sm text-white/50 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
          <div className="w-1 h-2.5 bg-white/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
