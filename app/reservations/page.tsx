import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { FadeReveal } from "@/components/shared/fade-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { ReservationForm } from "@/components/shared/reservation-form";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Reservations — Dong Chao Yuan 東潮苑",
  description:
    "Reserve a table at Dong Chao Yuan — Main Hall or Private Room. WhatsApp us at +60 16-261 6898 for the fastest confirmation.",
};

export default function ReservationsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:px-8">
      <FadeReveal>
        <SectionHeading
          eyebrow="Reservations"
          title="Reserve a Table"
          chineseTitle="订位"
          description="Fill in your details below, or reach us directly on WhatsApp — our fastest and preferred channel for reservations and enquiries."
        />
      </FadeReveal>

      <FadeReveal delay={0.1} className="mt-8 flex justify-center">
        <Button asChild size="lg" className="bg-gold text-charcoal hover:bg-gold-light">
          <a href="https://wa.me/60162616898" target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-4 w-4" />
            WhatsApp +60 16-261 6898
          </a>
        </Button>
      </FadeReveal>

      <FadeReveal delay={0.15} className="mt-12">
        <ReservationForm />
      </FadeReveal>
    </div>
  );
}
