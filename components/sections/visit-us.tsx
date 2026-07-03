import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";
import { FadeReveal } from "@/components/shared/fade-reveal";
import { Button } from "@/components/ui/button";

export function VisitUs() {
  return (
    <section className="bg-jade-dark py-16 text-ivory">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <FadeReveal>
          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
            <div className="grid gap-6 sm:grid-cols-3">
              <div>
                <MapPin className="h-5 w-5 text-gold-light mb-2" />
                <p className="text-sm font-semibold">Address</p>
                <p className="text-sm text-ivory/75 mt-1">
                  22 &amp; 24 Jalan Inai, off Jalan Imbi, 55100 Kuala Lumpur
                </p>
              </div>
              <div>
                <Clock className="h-5 w-5 text-gold-light mb-2" />
                <p className="text-sm font-semibold">Hours</p>
                <p className="text-sm text-ivory/75 mt-1">Daily, 3PM – 11PM</p>
              </div>
              <div>
                <Phone className="h-5 w-5 text-gold-light mb-2" />
                <p className="text-sm font-semibold">Phone / WhatsApp</p>
                <p className="text-sm text-ivory/75 mt-1">+60 16-261 6898</p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-3 md:items-end">
              <Button asChild size="lg" className="bg-gold text-charcoal hover:bg-gold-light">
                <a href="https://wa.me/60162616898" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  Reserve via WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </FadeReveal>

        <FadeReveal delay={0.1} className="mt-8 overflow-hidden rounded-xl border border-ivory/15">
          <iframe
            title="Dong Chao Yuan location map"
            src="https://www.google.com/maps?q=Jalan+Inai,+Imbi,+Kuala+Lumpur&output=embed"
            className="h-64 w-full"
            loading="lazy"
          />
        </FadeReveal>
      </div>
    </section>
  );
}
