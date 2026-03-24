"use client";

import { Button, Link } from "@heroui/react";
import Image from "next/image";
import { useReveal } from "@/hooks/use-reveal";

export function CTASection() {
  const ref = useReveal();

  return (
    <section className="relative py-32 px-6 lg:px-8 overflow-hidden">
      {/* Background */}
      <Image
        src="/gallery/kjf-33.jpg"
        alt=""
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-green-950/95 via-green-900/90 to-green-800/85" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.3))]" />

      {/* Decorative dots */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className="reveal relative z-10 max-w-4xl mx-auto text-center"
      >
        <span className="inline-block text-yellow-400 font-semibold uppercase tracking-[0.2em] text-xs mb-6">
          Get Involved
        </span>
        <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-8 leading-tight">
          Join the Movement
        </h2>
        <p className="text-white/70 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
          Whether you&apos;re from Kerr Jarga or simply share our vision of
          community empowerment, there&apos;s a place for you. Join our 677+
          members and help make a lasting difference.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button
            size="lg"
            className="bg-white text-green-900 font-semibold px-8 rounded-full hover:bg-gray-100 shadow-2xl shadow-black/20 transition-all duration-300 hover:-translate-y-0.5"
          >
            <Link
              href="https://www.facebook.com/groups/1954059681574692/"
              target="_blank"
              className="text-green-900"
            >
              Join on Facebook
            </Link>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="font-semibold px-8 rounded-full text-white border-white/30 hover:bg-white/10 hover:border-white/50 transition-all duration-300"
          >
            <Link href="/contact" className="text-white">
              Contact Us
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
