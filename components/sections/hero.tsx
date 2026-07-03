"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { IMG } from "@/lib/data/images";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative flex min-h-[88vh] items-end overflow-hidden">
      <Image
        src={IMG.heroGoose}
        alt="Brined-and-braised goose, a signature Teochew dish at Dong Chao Yuan"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-charcoal/10" />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-20 pt-32 text-center md:px-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="text-xs font-semibold tracking-[0.25em] uppercase text-gold-light"
        >
          Teochew Cuisine · Dim Sum · Live Seafood
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
          className="mt-4 font-heading text-4xl font-semibold text-ivory sm:text-5xl md:text-6xl"
        >
          <span lang="zh" className="font-serif-zh block text-3xl sm:text-4xl md:text-5xl mb-2">
            東潮苑
          </span>
          Authentic Teochew Cuisine, Dim Sum &amp; Live Seafood in Imbi
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
          className="mx-auto mt-5 max-w-xl text-ivory/85 leading-relaxed"
        >
          Imbi&apos;s distinctive destination for Teochew temptations — brined-and-braised
          goose, Chaoshan fish rice, and live seafood, served with quiet confidence.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <Button asChild size="lg" className="bg-gold text-charcoal hover:bg-gold-light px-6">
            <Link href="/menu">View Menu</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-ivory/60 bg-transparent text-ivory hover:bg-ivory/10 hover:text-ivory px-6"
          >
            <a href="https://wa.me/60162616898" target="_blank" rel="noopener noreferrer">
              Reserve a Table
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
