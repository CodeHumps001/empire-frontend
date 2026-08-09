"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/shared/brand-logo";

const links = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-border/40 bg-white/70 backdrop-blur-md"
    >
      <div className="container flex h-16 items-center justify-between px-4 mx-auto">
        {/* Logo and Brand Section */}
        <Link href="/" className="group">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center"
          >
            <BrandLogo />
          </motion.div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <motion.a
              key={l.href}
              href={l.href}
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="text-sm font-medium text-muted-foreground hover:text-[#FF5A5F] transition-colors relative py-1"
            >
              {l.label}
            </motion.a>
          ))}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              variant="ghost"
              className="hover:bg-neutral-50 rounded-xl"
              asChild
            >
              <Link href="/login">Log in</Link>
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Button
              className="bg-[#FF5A5F] hover:bg-[#FF444A] text-white rounded-xl px-5 shadow-sm shadow-[#FF5A5F]/20"
              asChild
            >
              <Link href="/register">Get started</Link>
            </Button>
          </motion.div>
        </div>

        {/* Mobile Toggle Button Menu */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="md:hidden p-2 rounded-xl hover:bg-neutral-50 text-neutral-700"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </motion.button>
      </div>

      {/* Animated Mobile Drawer Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden border-t border-border/60 bg-white overflow-hidden"
          >
            <div className="px-4 py-5 space-y-4 shadow-inner">
              {links.map((l, index) => (
                <motion.a
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block text-base font-semibold text-neutral-600 hover:text-[#FF5A5F]"
                >
                  {l.label}
                </motion.a>
              ))}
              <div className="flex flex-col gap-2.5 pt-3 border-t border-neutral-100">
                <Button
                  variant="outline"
                  className="rounded-xl border-neutral-200"
                  asChild
                >
                  <Link href="/login" onClick={() => setOpen(false)}>
                    Log in
                  </Link>
                </Button>
                <Button
                  className="bg-[#FF5A5F] hover:bg-[#FF444A] text-white rounded-xl"
                  asChild
                >
                  <Link href="/register" onClick={() => setOpen(false)}>
                    Get started
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
