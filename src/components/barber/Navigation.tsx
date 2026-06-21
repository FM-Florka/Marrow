"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { scrollToSection } from "@/components/SmoothScroll";

const navLinks = [
  { label: "Filosofi", href: "#philosophy" },
  { label: "Layanan", href: "#services" },
  { label: "Galeri", href: "#gallery" },
  { label: "Tim", href: "#team" },
  { label: "Kontak", href: "#booking" },
];

// Refined easing curves
const EASE_OUT = [0.16, 1, 0.3, 1] as const; // expo-out, elegant settle
const EASE_IN = [0.7, 0, 0.84, 0] as const; // expo-in, graceful exit

// Full-screen overlay: curtain reveal from the top, slow and smooth
const overlayVars = {
  closed: {
    clipPath: "inset(0% 0% 100% 0%)",
    transition: { duration: 0.9, ease: EASE_IN, when: "afterChildren" },
  },
  open: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: {
      duration: 1,
      ease: EASE_OUT,
      when: "beforeChildren",
      staggerChildren: 0.09,
      delayChildren: 0.25,
    },
  },
};

// Each menu item rises from behind a mask
const itemVars = {
  closed: {
    y: "120%",
    transition: { duration: 0.6, ease: EASE_IN },
  },
  open: {
    y: "0%",
    transition: { duration: 0.9, ease: EASE_OUT },
  },
};

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    scrollToSection(href);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-marrow/90 backdrop-blur-md border-b border-gold/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(0);
              }}
              className="relative z-50"
            >
              <span className="text-2xl font-black tracking-[0.3em] text-cream">
                MARROW
              </span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(link.href);
                  }}
                  className="text-sm font-medium tracking-widest uppercase text-cream-dark/70 hover:text-gold transition-colors duration-300 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
              <a
                href="#booking"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav("#booking");
                }}
                className="ml-4 px-6 py-2.5 border border-gold/40 text-gold text-sm font-medium tracking-widest uppercase hover:bg-gold hover:text-marrow transition-all duration-300"
              >
                Reservasi
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden relative z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
              aria-label="Toggle navigation"
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_OUT }}
                className="block w-6 h-px bg-cream"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className="block w-6 h-px bg-cream"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_OUT }}
                className="block w-6 h-px bg-cream"
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            variants={overlayVars}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-40 flex items-center justify-center bg-marrow"
          >
            <nav className="flex flex-col items-center gap-7">
              {navLinks.map((link) => (
                <div key={link.href} className="overflow-hidden py-1">
                  <motion.a
                    variants={itemVars}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link.href);
                    }}
                    className="group relative block text-4xl font-bold uppercase tracking-[0.2em] text-cream transition-colors duration-500 hover:text-gold"
                  >
                    {link.label}
                  </motion.a>
                </div>
              ))}
              <div className="overflow-hidden mt-6">
                <motion.a
                  variants={itemVars}
                  href="#booking"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav("#booking");
                  }}
                  className="inline-block border border-gold px-12 py-3.5 text-base font-bold uppercase tracking-widest text-gold transition-all duration-500 hover:bg-gold hover:text-marrow"
                >
                  Reservasi
                </motion.a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}