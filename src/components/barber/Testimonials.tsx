"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const testimonials = [
  {
    quote:
      "MARROW mengubah cara saya memandang grooming. Adrian tidak sekadar memotong rambut — ia merancang tampilan yang benar-benar cocok dengan wajah saya. Perhatiannya pada detail sulit ditemukan di tempat lain.",
    name: "Dimas Prasetyo",
    title: "Direktur Kreatif",
    location: "Pontianak",
  },
  {
    quote:
      "Saya sudah mencoba banyak barbershop di berbagai kota. MARROW sejajar dengan yang terbaik. Suasananya, presisinya, hasilnya — semua dikerjakan dengan sungguh-sungguh.",
    name: "Reza Mahendra",
    title: "Pengusaha",
    location: "Singkawang",
  },
  {
    quote:
      "Janggut saya belum pernah serapi ini. Rafael memperlakukannya seperti sebuah karya seni, bukan sekadar dirapikan. Layanan handuk panasnya saja sudah sepadan. Beginilah seharusnya grooming premium terasa.",
    name: "Rizky Alamsyah",
    title: "Arsitek",
    location: "Kubu Raya",
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-40 bg-marrow overflow-hidden"
    >
      {/* Subtle grid background — dark variant */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(201,169,110,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,169,110,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <span className="inline-block text-xs font-medium tracking-[0.4em] uppercase text-gold mb-4">
            Testimoni
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-cream leading-none">
            Apa Kata <span className="text-gold">Mereka</span>
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{
              duration: 1,
              delay: 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="w-16 h-px bg-gold mt-6 origin-left"
          />
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.15 + index * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative"
            >
              {/* Gold quote mark — glows against dark background */}
              <div className="text-6xl font-black text-gold/25 leading-none select-none mb-4">
                &ldquo;
              </div>

              {/* Quote text */}
              <p className="text-base text-cream-dark/60 leading-relaxed mb-8">
                {testimonial.quote}
              </p>

              {/* Author info */}
              <div className="border-t border-gold/20 pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-cream text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-cream-dark/50 mt-0.5">
                      {testimonial.title}
                    </p>
                  </div>
                  <span className="text-xs tracking-widest uppercase text-gold/50">
                    {testimonial.location}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}