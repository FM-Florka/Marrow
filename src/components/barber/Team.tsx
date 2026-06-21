"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

const team = [
  {
    name: "Adrian Hartono",
    role: "Master Barber & Pendiri",
    bio: "Berbekal 15 tahun pengalaman dari Jakarta hingga Singapura, Adrian mendirikan MARROW untuk mengubah cara orang memandang sebuah studio grooming. Pendekatannya yang arsitektural dalam memotong rambut membuat namanya jadi salah satu yang paling dicari di Pontianak.",
    image: "https://sfile.chatglm.cn/images-ppt/5dab1c64538c.jpg",
    specialties: ["Potongan Presisi", "Fade", "Konsultasi"],
  },
  {
    name: "Marcus Lee",
    role: "Barber Senior",
    bio: "Marcus memadukan teknik barbering klasik dengan penataan yang kekinian. Pernah dilatih di Seoul dan Singapura, ia ahli menangani tekstur rambut orang Asia dan punya mata yang jeli memastikan setiap potongan tampil rapi sempurna.",
    image: "https://sfile.chatglm.cn/images-ppt/0e6379bec4a9.jpeg",
    specialties: ["Crop Bertekstur", "Rambut Asia", "Penataan"],
  },
  {
    name: "Rafael Santoso",
    role: "Spesialis Janggut",
    bio: "Rafael adalah ahli janggut di studio kami. Keahliannya merancang, membentuk, dan merawat janggut membuatnya jadi andalan klien yang ingin janggutnya tampil beda. Setiap garis yang ia buat selalu punya maksud.",
    image: "https://sfile.chatglm.cn/images-ppt/fc4de3c26789.jpg",
    specialties: ["Desain Janggut", "Handuk Panas", "Pembentukan"],
  },
];

export default function Team() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="team" ref={ref} className="relative py-32 md:py-40 bg-marrow-light">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <span className="inline-block text-xs font-medium tracking-[0.4em] uppercase text-gold mb-4">
            Para Ahli
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-cream leading-none">
            Tim Kami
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

        {/* Team grid */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.15 + index * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group cursor-default"
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden mb-6">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover object-top transition-all duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-marrow via-transparent to-transparent" />

                {/* Gold border on hover */}
                <motion.div
                  initial={false}
                  animate={{
                    borderColor:
                      activeIndex === index
                        ? "rgba(201,169,110,0.4)"
                        : "rgba(201,169,110,0)",
                  }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 border-2 pointer-events-none"
                />
              </div>

              {/* Info */}
              <div>
                <h3 className="text-xl font-black text-cream group-hover:text-gold transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="text-xs tracking-[0.2em] uppercase text-gold/60 mt-1">
                  {member.role}
                </p>
                <p className="text-sm text-cream-dark/50 leading-relaxed mt-4">
                  {member.bio}
                </p>

                {/* Specialties */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {member.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="px-3 py-1 text-[10px] tracking-widest uppercase border border-gold/15 text-gold/50"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}