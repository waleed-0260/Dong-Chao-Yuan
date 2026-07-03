"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart";
import { CartItem } from "./cart-item";

export function CartSidebar() {
  const isOpen = useCartStore((state) => state.isOpen);
  const closeCart = useCartStore((state) => state.closeCart);
  const items = useCartStore((state) => state.items);
  const totalPrice = useCartStore((state) => state.totalPrice());
  const hasMarketPriceItem = items.some((item) => item.marketPrice || item.price === null);

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent side="right" className="flex w-full flex-col bg-ivory sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-heading text-xl text-jade-dark">
            Your Order 您的订单
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
              <ShoppingBag className="h-10 w-10 text-celadon" />
              <p className="text-charcoal font-medium">Your order is empty</p>
              <p className="text-sm text-muted-foreground max-w-[220px]">
                Explore our Teochew menu and add dishes you&apos;d like to order.
              </p>
              <Button asChild variant="secondary" className="mt-2">
                <Link href="/menu" onClick={closeCart}>
                  View Menu
                </Link>
              </Button>
            </div>
          ) : (
            <div>
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <SheetFooter className="border-t border-border/70 pt-4">
            {hasMarketPriceItem && (
              <p className="text-xs text-muted-foreground bg-celadon/40 rounded-md p-2">
                For live seafood, pricing is by market weight — our team will confirm the final price.
              </p>
            )}
            <div className="flex items-center justify-between text-base font-semibold text-jade-dark">
              <span>Subtotal</span>
              <span>RM{totalPrice.toFixed(2)}</span>
            </div>
            <Button
              asChild
              className="w-full bg-jade text-ivory hover:bg-jade-dark"
              size="lg"
            >
              <Link href="/checkout" onClick={closeCart}>
                Proceed to Checkout
              </Link>
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
