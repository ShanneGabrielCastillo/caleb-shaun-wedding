"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, ImageOff } from "lucide-react";
import { wedding } from "@/data/wedding";
import SectionHeading from "./SectionHeading";

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Set<number>>(new Set());

  const close = useCallback(() => setActiveIndex(null), []);
  const next = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i + 1) % wedding.gallery.length)),
    []
  );
  const prev = useCallback(
    () =>
      setActiveIndex((i) =>
        i === null ? null : (i - 1 + wedding.gallery.length) % wedding.gallery.length
      ),
    []
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, close, next, prev]);

  return (
    <section id="gallery" className="relative py-24 px-4">
      <SectionHeading eyebrow="Memories" title="Our Gallery" />

      <div className="max-w-5xl mx-auto columns-2 sm:columns-3 gap-4 space-y-4">
        {wedding.gallery.map((image, i) => (
          <motion.button
            key={image.src}
            type="button"
            onClick={() => setActiveIndex(i)}
            className="block w-full break-inside-avoid rounded-md overflow-hidden shadow-soft group relative focus:outline-none focus:ring-2 focus:ring-gold"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
            aria-label={`View ${image.alt} in fullscreen`}
            style={{ aspectRatio: i % 3 === 0 ? "3 / 4" : "4 / 5" }}
          >
            {failedImages.has(i) ? (
              <div className="w-full h-full bg-beige flex items-center justify-center">
                <ImageOff className="text-taupe" size={28} aria-hidden="true" />
              </div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={() =>
                  setFailedImages((prev) => new Set(prev).add(i))
                }
              />
            )}
            <div className="absolute inset-0 bg-mocha/0 group-hover:bg-mocha/10 transition-colors" />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[80] bg-mocha/95 flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Photo gallery lightbox"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close gallery"
              className="absolute top-6 right-6 text-ivory hover:text-gold transition-colors"
            >
              <X size={28} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous photo"
              className="absolute left-4 sm:left-8 text-ivory hover:text-gold transition-colors"
            >
              <ChevronLeft size={32} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next photo"
              className="absolute right-4 sm:right-8 text-ivory hover:text-gold transition-colors"
            >
              <ChevronRight size={32} />
            </button>

            <motion.div
              key={activeIndex}
              className="max-w-3xl max-h-[80vh] w-full"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              {failedImages.has(activeIndex) ? (
                <div className="w-full h-[60vh] bg-beige/20 rounded-md flex items-center justify-center">
                  <ImageOff className="text-ivory" size={48} aria-hidden="true" />
                </div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={wedding.gallery[activeIndex].src}
                  alt={wedding.gallery[activeIndex].alt}
                  className="w-full h-full max-h-[80vh] object-contain rounded-md"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
