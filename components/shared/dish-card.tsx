"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/lib/store/cart";
import type { MenuItem } from "@/types";

export function DishCard({ item }: { item: MenuItem }) {
  const addToOrder = useCartStore((state) => state.addToOrder);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addToOrder({
      id: item.id,
      name: item.name,
      chineseName: item.chineseName,
      price: item.price,
      image: item.image,
      category: item.category,
      marketPrice: item.marketPrice,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 800);
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-xl border border-celadon bg-white shadow-sm hover:shadow-[0_8px_30px_-8px_rgba(201,151,42,0.35)] transition-shadow"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {item.chefSpecialty && (
          <Badge className="absolute left-3 top-3 bg-crimson text-ivory border-none">
            Chef&apos;s Specialty
          </Badge>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-heading text-lg font-semibold text-charcoal">{item.name}</h3>
          <span lang="zh" className="font-serif-zh text-base text-jade-dark shrink-0">
            {item.chineseName}
          </span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed flex-1">{item.description}</p>

        <div className="mt-2 flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-jade-dark">
            {item.marketPrice || item.price === null ? "市价 Market Price" : `RM${item.price.toFixed(2)}`}
          </span>
          <Button
            size="sm"
            onClick={handleAdd}
            className={`transition-colors ${
              added ? "bg-jade text-ivory" : "bg-gold text-charcoal hover:bg-gold-light"
            }`}
          >
            {added ? (
              <span className="flex items-center gap-1">
                <Check className="h-3.5 w-3.5" /> Added! 已加入
              </span>
            ) : (
              "Add to Order"
            )}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
