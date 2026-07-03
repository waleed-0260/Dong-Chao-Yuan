"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import type { CartItem as CartItemType } from "@/types";

export function CartItem({ item }: { item: CartItemType }) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromOrder = useCartStore((state) => state.removeFromOrder);

  return (
    <div className="flex gap-3 border-b border-border/70 py-4">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border border-border">
        <Image src={item.image} alt={item.name} fill sizes="64px" className="object-cover" />
      </div>

      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-medium text-charcoal">{item.name}</p>
            {item.chineseName && (
              <p lang="zh" className="font-serif-zh text-xs text-muted-foreground">
                {item.chineseName}
              </p>
            )}
          </div>
          <button
            aria-label={`Remove ${item.name}`}
            onClick={() => removeFromOrder(item.id)}
            className="text-muted-foreground hover:text-crimson transition-colors"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-2 rounded-md border border-border">
            <button
              aria-label="Decrease quantity"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="flex h-7 w-7 items-center justify-center text-jade-dark hover:bg-celadon/50 rounded-l-md"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-5 text-center text-sm">{item.quantity}</span>
            <button
              aria-label="Increase quantity"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="flex h-7 w-7 items-center justify-center text-jade-dark hover:bg-celadon/50 rounded-r-md"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="text-sm font-semibold text-jade-dark">
            {item.marketPrice || item.price === null
              ? "市价 Market Price"
              : `RM${(item.price * item.quantity).toFixed(2)}`}
          </p>
        </div>
      </div>
    </div>
  );
}
