"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCartStore } from "@/lib/store/cart";
import { FadeReveal } from "@/components/shared/fade-reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const totalPrice = useCartStore((state) => state.totalPrice());
  const clearOrder = useCartStore((state) => state.clearOrder);
  const [submitted, setSubmitted] = useState(false);
  const hasMarketPriceItem = items.some((item) => item.marketPrice || item.price === null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    clearOrder();
  }

  if (submitted) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-24 text-center md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="flex flex-col items-center gap-4"
        >
          <CheckCircle2 className="h-14 w-14 text-jade" />
          <h1 className="font-heading text-3xl font-semibold text-jade-dark">
            Order Confirmed
          </h1>
          <p className="max-w-md text-muted-foreground leading-relaxed">
            Thank you — we&apos;ve received your order details. Our team will confirm
            everything with you shortly, including final pricing for any live seafood.
            For the fastest response, message us on WhatsApp.
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-3">
            <Button asChild className="bg-gold text-charcoal hover:bg-gold-light">
              <a href="https://wa.me/60162616898" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/menu">Back to Menu</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-24 text-center md:px-8">
        <ShoppingBag className="h-12 w-12 text-celadon" />
        <h1 className="font-heading text-2xl font-semibold text-jade-dark">
          Your order is empty
        </h1>
        <p className="text-muted-foreground">Add dishes from our menu before checking out.</p>
        <Button asChild className="bg-jade text-ivory hover:bg-jade-dark">
          <Link href="/menu">View Menu</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-8">
      <FadeReveal>
        <h1 className="font-heading text-3xl font-semibold text-jade-dark">Checkout</h1>
        <div className="gold-divider mt-3 mb-8" />
      </FadeReveal>

      <div className="grid gap-10 lg:grid-cols-[1fr_400px]">
        <FadeReveal delay={0.05}>
          <form onSubmit={handleSubmit} className="grid gap-5 rounded-2xl border border-gold/30 bg-white p-6 md:p-8">
            <h2 className="font-heading text-xl font-semibold text-charcoal">Your Details</h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" required placeholder="Your name" />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" name="phone" type="tel" required placeholder="+60 12-345 6789" />
              </div>
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="you@example.com" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <Label htmlFor="order-type">Order Type</Label>
                <Select name="orderType" defaultValue="dine-in">
                  <SelectTrigger id="order-type" className="w-full">
                    <SelectValue placeholder="Select order type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dine-in">Dine-In</SelectItem>
                    <SelectItem value="takeaway">Takeaway</SelectItem>
                    <SelectItem value="banquet">Banquet Enquiry</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="party-size">Party Size</Label>
                <Input id="party-size" name="partySize" type="number" min={1} placeholder="e.g. 4" />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <Label htmlFor="date">Preferred Date</Label>
                <Input id="date" name="date" type="date" required />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="time">Preferred Time</Label>
                <Input id="time" name="time" type="time" required />
              </div>
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="occasion">Occasion</Label>
              <Input id="occasion" name="occasion" placeholder="e.g. Family reunion, birthday" />
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="requests">Special Requests</Label>
              <Textarea id="requests" name="requests" placeholder="Allergies, seating preferences, etc." />
            </div>

            <Button type="submit" size="lg" className="mt-2 w-full bg-jade text-ivory hover:bg-jade-dark">
              Confirm Order
            </Button>
          </form>
        </FadeReveal>

        <FadeReveal delay={0.1}>
          <div className="sticky top-24 rounded-2xl border border-gold/30 bg-white p-6">
            <h2 className="font-heading text-xl font-semibold text-charcoal">Order Summary</h2>
            <div className="mt-4 flex flex-col gap-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border border-border">
                    <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-charcoal">{item.name}</p>
                      <p className="text-xs text-muted-foreground">Qty {item.quantity}</p>
                    </div>
                    <p className="text-sm font-semibold text-jade-dark">
                      {item.marketPrice || item.price === null
                        ? "市价"
                        : `RM${(item.price * item.quantity).toFixed(2)}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {hasMarketPriceItem && (
              <p className="mt-4 text-xs text-muted-foreground bg-celadon/40 rounded-md p-2">
                For live seafood, pricing is by market weight — our team will confirm the final price.
              </p>
            )}

            <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-lg font-semibold text-jade-dark">
              <span>Total</span>
              <span>RM{totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </FadeReveal>
      </div>
    </div>
  );
}
