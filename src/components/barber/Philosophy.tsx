"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Philosophy() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="philosophy"
      ref={ref}
      className="relative py-32 md:py-40 bg-marrow overflow-hidden"
    >
      {/* Subtle geometric accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.02]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(201,169,110,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,169,110,0.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Content */}
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block text-xs font-medium tracking-[0.4em] uppercase text-gold mb-6"
            >
              Filosofi Kami
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-3xl sm:text-4xl md:text-5xl font-black text-cream leading-tight"
            >
              Grooming Bukan
              <br />
              <span className="text-gold">Sekadar Rutinitas.</span>
              <br />
              Ini Sebuah{" "}
              <span className="text-gold">Ritual.</span>
            </motion.h2>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{
                duration: 1,
                delay: 0.4,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="w-16 h-px bg-gold mt-8 mb-8 origin-left"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-base md:text-lg text-cream-dark/60 leading-relaxed max-w-lg"
            >
              Di MARROW, kami percaya setiap pria layak mendapatkan pengalaman
              yang lebih dari sekadar biasa. Studio ini lahir dari satu
              keyakinan: presisi adalah sebuah seni. Kami memadukan cara berpikir
              arsitektural dengan keahlian menata penampilan. Setiap potongan
              adalah komposisi. Setiap kunjungan, sebuah pernyataan.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.65,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-base md:text-lg text-cream-dark/60 leading-relaxed max-w-lg mt-6"
            >
              Kami tidak ikut-ikutan tren. Kami mempelajari struktur, memahami
              bentuk wajah, lalu merancang gaya yang benar-benar jadi milikmu. Di
              sinilah kedisiplinan bertemu dengan ekspresi diri.
            </motion.p>
          </div>

          {/* Right: Visual element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{
              duration: 1.2,
              delay: 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative"
          >
            <div className="relative aspect-[3/4] max-w-md mx-auto lg:ml-auto">
              {/* Gold border frame */}
              <div className="absolute -inset-4 border border-gold/20" />
              <div className="absolute -inset-8 border border-gold/10" />

              {/* Inner dark panel with geometric design */}
              <div className="w-full h-full bg-marrow-light flex items-center justify-center relative overflow-hidden">
                {/* Geometric pattern */}
                <svg
                  viewBox="0 0 300 400"
                  className="w-3/4 h-3/4 opacity-20"
                  fill="none"
                >
                  <rect
                    x="50"
                    y="30"
                    width="200"
                    height="340"
                    stroke="#C9A96E"
                    strokeWidth="0.5"
                  />
                  <line
                    x1="50"
                    y1="200"
                    x2="250"
                    y2="200"
                    stroke="#C9A96E"
                    strokeWidth="0.5"
                  />
                  <line
                    x1="150"
                    y1="30"
                    x2="150"
                    y2="370"
                    stroke="#C9A96E"
                    strokeWidth="0.5"
                  />
                  <circle
                    cx="150"
                    cy="200"
                    r="60"
                    stroke="#C9A96E"
                    strokeWidth="0.5"
                  />
                  <circle
                    cx="150"
                    cy="200"
                    r="120"
                    stroke="#C9A96E"
                    strokeWidth="0.3"
                  />
                  <text
                    x="150"
                    y="205"
                    textAnchor="middle"
                    fill="#C9A96E"
                    fontSize="14"
                    fontFamily="var(--font-satoshi)"
                    letterSpacing="8"
                  >
                    MARROW
                  </text>
                  <text
                    x="150"
                    y="225"
                    textAnchor="middle"
                    fill="#C9A96E"
                    fontSize="6"
                    fontFamily="var(--font-satoshi)"
                    letterSpacing="4"
                    opacity="0.6"
                  >
                    EST. 2024
                  </text>
                </svg>

                {/* Corner accents */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-gold/40" />
                <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-gold/40" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-gold/40" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-gold/40" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}