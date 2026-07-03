"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, MessageCircle } from "lucide-react";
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

const EASE = [0.22, 1, 0.36, 1] as const;

export function ReservationForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="flex flex-col items-center gap-4 rounded-2xl border border-gold/40 bg-white p-10 text-center"
      >
        <CheckCircle2 className="h-12 w-12 text-jade" />
        <h3 className="font-heading text-2xl font-semibold text-jade-dark">
          Reservation Request Received
        </h3>
        <p className="max-w-md text-muted-foreground leading-relaxed">
          Thank you — we&apos;ve noted your request. For the fastest confirmation, please also
          message us on WhatsApp with your preferred date and time.
        </p>
        <Button asChild className="mt-2 bg-gold text-charcoal hover:bg-gold-light">
          <a href="https://wa.me/60162616898" target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-4 w-4" />
            Confirm via WhatsApp
          </a>
        </Button>
      </motion.div>
    );
  }

  return (
    <AnimatePresence>
      <motion.form
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        onSubmit={handleSubmit}
        className="grid gap-5 rounded-2xl border border-gold/30 bg-white p-6 md:p-8"
      >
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
            <Label htmlFor="date">Date</Label>
            <Input id="date" name="date" type="date" required />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="time">Time</Label>
            <Input id="time" name="time" type="time" required />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="party-size">Party Size</Label>
            <Input id="party-size" name="partySize" type="number" min={1} required placeholder="e.g. 6" />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="room">Room Preference</Label>
            <Select name="room" defaultValue="main-hall">
              <SelectTrigger id="room" className="w-full">
                <SelectValue placeholder="Select a room" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="main-hall">Main Hall</SelectItem>
                <SelectItem value="private-room">Private Room</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="occasion">Occasion</Label>
          <Input id="occasion" name="occasion" placeholder="e.g. Family reunion, birthday, business lunch" />
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="notes">Dietary Notes / Special Requests</Label>
          <Textarea id="notes" name="notes" placeholder="Allergies, dietary preferences, seating requests..." />
        </div>

        <Button type="submit" size="lg" className="mt-2 w-full bg-jade text-ivory hover:bg-jade-dark">
          Request Reservation
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          For same-day or urgent bookings, please reach us directly via{" "}
          <a
            href="https://wa.me/60162616898"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-jade-dark underline underline-offset-2"
          >
            WhatsApp
          </a>
          .
        </p>
      </motion.form>
    </AnimatePresence>
  );
}
