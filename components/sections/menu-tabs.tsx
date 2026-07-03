"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DishCard } from "@/components/shared/dish-card";
import { CATEGORIES, MENU_ITEMS } from "@/lib/data/menu";
import type { MenuCategory } from "@/types";

const EASE = [0.22, 1, 0.36, 1] as const;

export function MenuTabs() {
  const [active, setActive] = useState<MenuCategory>("Dim Sum");
  const items = MENU_ITEMS.filter((item) => item.category === active);

  return (
    <Tabs
      value={active}
      onValueChange={(value) => setActive(value as MenuCategory)}
    >
      <TabsList className="h-auto w-full flex-wrap justify-start gap-2 bg-transparent p-0">
        {CATEGORIES.map((cat) => (
          <TabsTrigger
            key={cat.key}
            value={cat.key}
            className="h-9 rounded-full border border-celadon bg-white px-4 text-sm data-active:border-jade data-active:bg-jade data-active:text-ivory data-active:after:opacity-0"
          >
            {cat.label}{" "}
            <span lang="zh" className="font-serif-zh ml-1">
              {cat.chinese}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>

      <div className="mt-8 min-h-[200px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {items.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.04, ease: EASE }}
              >
                <DishCard item={item} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </Tabs>
  );
}
