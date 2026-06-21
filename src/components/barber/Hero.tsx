"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { scrollToSection } from "@/components/SmoothScroll";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const overlayY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative h-screen min-h-[720px] overflow-hidden bg-marrow"
    >
      {/* Background image with parallax */}
      <motion.div className="absolute inset-0 z-0" style={{ y }}>
        <Image
          src="https://sfile.chatglm.cn/images-ppt/b6b283ebd506.jpg"
          alt="MARROW Barbershop Interior"
          fill
          className="object-cover object-center scale-110"
          priority
          quality={85}
        />
        {/* Directional gradients for editorial legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-marrow via-marrow/70 to-marrow/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-marrow via-marrow/30 to-marrow/60" />
        {/* Grain overlay */}
        <div
          className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
          }}
        />
      </motion.div>

      {/* Oversized background watermark */}
      <motion.span
        aria-hidden
        style={{ y: overlayY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.04 }}
        transition={{ duration: 2, delay: 0.6 }}
        className="pointer-events-none absolute -right-[5%] top-1/2 z-0 -translate-y-1/2 select-none text-[28vw] font-black leading-none tracking-tighter text-cream"
      >
        M
      </motion.span>

      {/* Right-edge vertical meta */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="absolute right-8 top-1/2 z-10 hidden -translate-y-1/2 [writing-mode:vertical-rl] md:flex"
      >
        <span className="text-[11px] tracking-[0.4em] uppercase text-cream/40">
          Pontianak&nbsp;&middot;&nbsp;Sejak 2024
        </span>
      </motion.div>

      {/* Main content — centered editorial */}
      <motion.div
        style={{ opacity }}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center sm:px-10"
      >
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
            className="mb-7 flex items-center gap-4"
          >
            <span className="h-px w-12 bg-gold" />
            <span className="text-xs font-medium tracking-[0.35em] uppercase text-gold">
              Grooming Pria Premium
            </span>
            <span className="h-px w-12 bg-gold" />
          </motion.div>

          {/* Brand name — masked reveal, clamped so it never overflows */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 0.5, ease: EASE }}
              style={{ fontSize: "clamp(3rem, 16vw, 12rem)" }}
              className="font-black leading-[0.85] tracking-tight text-cream"
            >
              MARROW
            </motion.h1>
          </div>

          {/* Supporting line */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.95, ease: EASE }}
            className="mt-8 max-w-xl text-base font-light leading-relaxed text-cream/70 md:text-lg"
          >
            Seni menata penampilan. Potongan presisi dan perawatan janggut,
            dirancang khusus untuk pria masa kini.
          </motion.p>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1, ease: EASE }}
            className="mt-12 flex flex-wrap items-center justify-center gap-4"
          >
              <a
                href="#booking"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#booking");
                }}
                className="group inline-flex items-center gap-3 bg-gold px-9 py-4 text-sm font-bold uppercase tracking-[0.2em] text-marrow transition-all duration-300 hover:bg-gold-light"
              >
                Buat Janji
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  &rarr;
                </span>
              </a>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#services");
                }}
                className="inline-block border border-cream/20 px-9 py-4 text-sm font-medium uppercase tracking-[0.2em] text-cream transition-all duration-500 hover:border-gold hover:text-gold"
              >
                Lihat Layanan
              </a>
            </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 md:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-cream/40">
            Gulir
          </span>
          <div className="h-8 w-px bg-gradient-to-b from-gold/60 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
