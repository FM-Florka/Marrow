"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    number: "01",
    name: "Potongan Presisi",
    description:
      "Pendekatan yang penuh perhitungan dalam memotong rambut. Kami membaca bentuk wajah, arah tumbuh rambut, dan gayamu untuk menciptakan potongan yang rapi dan benar-benar pas. Sudah termasuk konsultasi, keramas, dan penataan.",
    price: "120K",
    duration: "60 menit",
  },
  {
    number: "02",
    name: "Fade Andalan",
    description:
      "Layanan yang paling banyak dicari. Gradasi mulus dari kulit kepala hingga ujung rambut, dikerjakan dengan teliti. Setiap fade kami sesuaikan dengan bentuk kepala dan tekstur rambutmu, hasilnya tajam tanpa terlihat berusaha.",
    price: "100K",
    duration: "45 menit",
  },
  {
    number: "03",
    name: "Penataan Janggut",
    description:
      "Lebih dari sekadar merapikan — ini soal merancang bentuk janggutmu. Kami petakan arah tumbuhnya, bentuk garis yang bersih, dan rapikan dengan maksud. Sudah termasuk perawatan handuk panas dan minyak premium.",
    price: "85K",
    duration: "40 menit",
  },
  {
    number: "04",
    name: "Ritual Lengkap",
    description:
      "Pengalaman MARROW seutuhnya. Potongan presisi, fade andalan atau penataan janggut, layanan handuk panas, perawatan kulit kepala, dan penataan premium. Satu sesi grooming menyeluruh untuk pria yang tak mau berkompromi soal detail.",
    price: "280K",
    duration: "90 menit",
  },
];

function ServiceCard({
  service,
  index,
  inView,
}: {
  service: (typeof services)[0];
  index: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: 0.1 + index * 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative border border-gold/20 bg-marrow-light/50 p-8 md:p-10 hover:border-gold/40 transition-all duration-500 cursor-default"
    >
      {/* Service number */}
      <div className="flex items-baseline justify-between mb-6">
        <span className="text-xs font-medium tracking-[0.3em] text-gold">
          {service.number}
        </span>
        <span className="text-xs tracking-widest text-cream-dark/30 uppercase">
          {service.duration}
        </span>
      </div>

      {/* Service name */}
      <h3 className="text-2xl md:text-3xl font-black text-cream mb-4 group-hover:text-gold transition-colors duration-500">
        {service.name}
      </h3>

      {/* Description */}
      <p className="text-sm leading-relaxed text-cream-dark/50 mb-8">
        {service.description}
      </p>

      {/* Price + CTA */}
      <div className="flex items-center justify-between pt-6 border-t border-gold/25">
        <div>
          <span className="text-3xl font-black text-cream">
            Rp {service.price}
          </span>
        </div>
        <div className="w-10 h-10 border border-gold/40 flex items-center justify-center group-hover:bg-gold group-hover:border-gold transition-all duration-500">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="text-gold group-hover:text-marrow transition-colors duration-500 rotate-[-45deg]"
          >
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="services"
      ref={ref}
      className="relative py-32 md:py-40 bg-marrow-light"
    >
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <span className="inline-block text-xs font-medium tracking-[0.4em] uppercase text-gold mb-4">
            Yang Kami Tawarkan
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-cream leading-none">
            Layanan Kami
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

        {/* Services grid */}
        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={service.number}
              service={service}
              index={index}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}