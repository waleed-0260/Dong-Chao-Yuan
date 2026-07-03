"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ContactForm() {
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
        className="flex flex-col items-center gap-3 rounded-2xl border border-gold/40 bg-white p-10 text-center"
      >
        <CheckCircle2 className="h-10 w-10 text-jade" />
        <h3 className="font-heading text-xl font-semibold text-jade-dark">Message Sent</h3>
        <p className="text-muted-foreground">Thank you for reaching out — we&apos;ll get back to you soon.</p>
      </motion.div>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
      onSubmit={handleSubmit}
      className="grid gap-5 rounded-2xl border border-gold/30 bg-white p-6 md:p-8"
    >
      <div className="grid gap-1.5">
        <Label htmlFor="c-name">Name</Label>
        <Input id="c-name" name="name" required placeholder="Your name" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="c-email">Email</Label>
        <Input id="c-email" name="email" type="email" required placeholder="you@example.com" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="c-message">Message</Label>
        <Textarea id="c-message" name="message" required placeholder="How can we help?" rows={5} />
      </div>
      <Button type="submit" size="lg" className="w-full bg-jade text-ivory hover:bg-jade-dark">
        Send Message
      </Button>
    </motion.form>
  );
}
