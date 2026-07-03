"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY_IMAGES } from "@/lib/data/gallery";
import { FadeReveal } from "@/components/shared/fade-reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

export function GalleryGrid() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  function close() {
    setActiveIndex(null);
  }

  function next() {
    setActiveIndex((i) => (i === null ? null : (i + 1) % GALLERY_IMAGES.length));
  }

  function prev() {
    setActiveIndex((i) =>
      i === null ? null : (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
    );
  }

  const active = activeIndex !== null ? GALLERY_IMAGES[activeIndex] : null;

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {GALLERY_IMAGES.map((image, i) => (
          <FadeReveal key={image.src + i} delay={(i % 4) * 0.06}>
            <button
              onClick={() => setActiveIndex(i)}
              className="group relative block aspect-square w-full overflow-hidden rounded-lg border border-celadon"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 23vw, (min-width: 640px) 31vw, 46vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </FadeReveal>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 p-4"
            onClick={close}
          >
            <button
              aria-label="Close"
              onClick={close}
              className="absolute right-5 top-5 text-ivory hover:text-gold-light"
            >
              <X className="h-7 w-7" />
            </button>
            <button
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-3 md:left-6 text-ivory hover:text-gold-light"
            >
              <ChevronLeft className="h-9 w-9" />
            </button>
            <button
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-3 md:right-6 text-ivory hover:text-gold-light"
            >
              <ChevronRight className="h-9 w-9" />
            </button>

            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[80vh] w-full max-w-3xl flex-col items-center"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
                <Image src={active.src} alt={active.alt} fill sizes="90vw" className="object-cover" />
              </div>
              <p className="mt-4 text-center text-ivory">{active.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
