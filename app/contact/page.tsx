import type { Metadata } from "next";
import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";
import { FadeReveal } from "@/components/shared/fade-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { ContactForm } from "@/components/shared/contact-form";

export const metadata: Metadata = {
  title: "Contact — Dong Chao Yuan 東潮苑",
  description:
    "Contact Dong Chao Yuan at 22 & 24 Jalan Inai, off Jalan Imbi, 55100 Kuala Lumpur. Open daily 3PM – 11PM. WhatsApp +60 16-261 6898.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-8">
      <FadeReveal>
        <SectionHeading eyebrow="Contact" title="Contact Us" chineseTitle="联络我们" />
      </FadeReveal>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <FadeReveal>
          <div className="flex flex-col gap-6">
            <div className="flex gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-gold mt-1" />
              <div>
                <p className="font-semibold text-charcoal">Address</p>
                <p className="text-muted-foreground">22 &amp; 24 Jalan Inai, off Jalan Imbi, 55100 Kuala Lumpur</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock className="h-5 w-5 shrink-0 text-gold mt-1" />
              <div>
                <p className="font-semibold text-charcoal">Hours</p>
                <p className="text-muted-foreground">Daily, 3PM – 11PM</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Phone className="h-5 w-5 shrink-0 text-gold mt-1" />
              <div>
                <p className="font-semibold text-charcoal">Phone</p>
                <p className="text-muted-foreground">+60 16-261 6898</p>
              </div>
            </div>
            <div className="flex gap-3">
              <MessageCircle className="h-5 w-5 shrink-0 text-gold mt-1" />
              <div>
                <p className="font-semibold text-charcoal">WhatsApp</p>
                <a
                  href="https://wa.me/60162616898"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-jade-dark underline underline-offset-2"
                >
                  Message us directly
                </a>
              </div>
            </div>

            <div className="mt-2 overflow-hidden rounded-xl border border-border">
              <iframe
                title="Dong Chao Yuan location map"
                src="https://www.google.com/maps?q=Jalan+Inai,+Imbi,+Kuala+Lumpur&output=embed"
                className="h-64 w-full"
                loading="lazy"
              />
            </div>
          </div>
        </FadeReveal>

        <FadeReveal delay={0.1}>
          <ContactForm />
        </FadeReveal>
      </div>
    </div>
  );
}
