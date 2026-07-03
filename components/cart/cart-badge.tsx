"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCartStore } from "@/lib/store/cart";

export function CartBadge() {
  const totalItems = useCartStore((state) => state.totalItems());

  return (
    <AnimatePresence>
      {totalItems > 0 && (
        <motion.span
          key={totalItems}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[11px] font-semibold text-charcoal shadow-sm"
        >
          {totalItems}
        </motion.span>
      )}
    </AnimatePresence>
  );
}
