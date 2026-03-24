"use client";

import { Link, Separator } from "@heroui/react";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-gray-950 text-white/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <Image
                src="/logo.png"
                alt="KJF Logo"
                width={40}
                height={40}
              />
              <span className="font-bold text-lg text-white">
                Kerr Jarga Foundation
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm text-white/50">
              A non-profit organisation dedicated to helping and giving back to
              our community. Serving Kerr Jarga and the diaspora through
              development, education, and collective action.
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-3">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Gallery", href: "/gallery" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/50 hover:text-white text-sm transition-colors duration-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-4">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Connect With Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="https://www.facebook.com/groups/1954059681574692/"
                  target="_blank"
                  className="text-white/50 hover:text-white transition-colors duration-300 inline-flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Facebook Group
                </Link>
              </li>
              <li className="text-white/40">677+ community members</li>
              <li className="text-white/40">Serving the global diaspora</li>
            </ul>
          </div>
        </div>

        <Separator className="bg-white/[0.06]" />

        {/* Bottom bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Kerr Jarga Foundation (KJF). All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            Built with care for our community.
          </p>
        </div>
      </div>
    </footer>
  );
}
