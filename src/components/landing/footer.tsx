"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { BrandLogo } from "@/components/shared/brand-logo";

export function Footer() {
  return (
    <footer className="border-t border-neutral-100 bg-white py-12 relative overflow-hidden">
      <div className="container px-4 mx-auto flex flex-col items-center justify-between gap-6 sm:flex-row relative z-10">
        {/* Brand Signoff */}
        <div className="flex items-center gap-2.5 group">
          <BrandLogo size={28} />
        </div>

        {/* Universal Copyright Node */}
        <p className="text-xs font-medium text-neutral-400 text-center order-last sm:order-none">
          © {new Date().getFullYear()} Presenza. Built for healthcare teams that
          value accuracy.
        </p>

        {/* Dynamic Navigation Nodes */}
        <div className="flex items-center gap-6">
          {[
            { href: "#features", label: "Features", isExternal: false },
            { href: "#how-it-works", label: "How it works", isExternal: false },
            { href: "#faq", label: "FAQ", isExternal: false },
            { href: "/login", label: "Log in", isExternal: true },
          ].map((item) => (
            <motion.div key={item.label} whileHover={{ y: -1 }}>
              {item.isExternal ? (
                <Link
                  href={item.href}
                  className="text-xs font-bold text-neutral-500 hover:text-[#FF5A5F] transition-colors duration-200"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  href={item.href}
                  className="text-xs font-bold text-neutral-500 hover:text-[#FF5A5F] transition-colors duration-200"
                >
                  {item.label}
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </footer>
  );
}
