"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

const galleryImages = [
  {
    src: "https://sfile.chatglm.cn/images-ppt/e6243800f141.jpg",
    alt: "Fade presisi — taper klasik",
    span: "md:col-span-2 md:row-span-1",
    aspect: "aspect-[16/9]",
  },
  {
    src: "https://sfile.chatglm.cn/images-ppt/5a3e148cfd77.jpg",
    alt: "Crop bertekstur dengan garis bersih",
    span: "md:col-span-1 md:row-span-2",
    aspect: "aspect-[3/4] md:aspect-auto md:h-full",
  },
  {
    src: "https://sfile.chatglm.cn/images-ppt/2a023a5a41cb.jpg",
    alt: "Penataan quiff modern",
    span: "md:col-span-1 md:row-span-1",
    aspect: "aspect-[3/4]",
  },
  {
    src: "https://sfile.chatglm.cn/images-ppt/1c4dc919427b.jpg",
    alt: "Skin fade dengan atasan bertekstur",
    span: "md:col-span-1 md:row-span-1",
    aspect: "aspect-[3/4]",
  },
  {
    src: "https://sfile.chatglm.cn/images-ppt/e366cc3df359.jpg",
    alt: "Slick back klasik ala gentleman",
    span: "md:col-span-2 md:row-span-1",
    aspect: "aspect-[16/9]",
  },
  {
    src: "https://sfile.chatglm.cn/images-ppt/fd576827047a.jpg",
    alt: "Buzz cut dengan line up tegas",
    span: "md:col-span-2 md:row-span-1",
    aspect: "aspect-[16/9]",
  },
];

export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="gallery" ref={ref} className="relative py-32 md:py-40 bg-marrow">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <span className="inline-block text-xs font-medium tracking-[0.4em] uppercase text-gold mb-4">
            Portofolio Kami
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-cream leading-none">
            Hasil Karya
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

        {/* Gallery grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 auto-rows-[280px] md:auto-rows-[300px]">
          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.1 + index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`relative overflow-hidden group cursor-pointer ${img.span}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div
                className={`w-full h-full ${img.aspect} md:aspect-auto md:h-full`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              {/* Overlay */}
              <motion.div
                initial={false}
                animate={{
                  opacity: hoveredIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 bg-marrow/60 flex items-end p-6 md:p-8"
              >
                <div>
                  <div className="w-8 h-px bg-gold mb-3" />
                  <p className="text-sm font-medium text-cream/90">
                    {img.alt}
                  </p>
                </div>
              </motion.div>

              {/* Border — always visible gold, brighter on hover */}
              <div className="absolute inset-0 border border-gold/15 group-hover:border-gold/40 transition-all duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}