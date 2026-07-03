import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { FadeReveal } from "@/components/shared/fade-reveal";
import { Button } from "@/components/ui/button";
import { IMG } from "@/lib/data/images";

export function BanquetHall() {
  return (
    <section className="py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-2 md:px-8 md:items-center">
        <FadeReveal>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-gold/30">
            <Image
              src={IMG.diningRoom}
              alt="Banquet hall and private dining room at Dong Chao Yuan"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </FadeReveal>

        <FadeReveal delay={0.1}>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-3">
            Banquet Hall &amp; Private Rooms
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-jade-dark">
            Space for Family Gatherings &amp; Celebrations
          </h2>
          <div className="gold-divider mt-4 mb-5" />
          <p className="text-muted-foreground leading-relaxed">
            Whether it&apos;s a reunion dinner, a business lunch, or a milestone celebration,
            our banquet hall and private rooms give your gathering the space and quiet it
            deserves. Set menus can be tailored to your occasion — reach out and our team
            will help you plan.
          </p>
          <Button asChild size="lg" className="mt-6 bg-jade text-ivory hover:bg-jade-dark">
            <a href="https://wa.me/60162616898" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" />
              Enquire via WhatsApp
            </a>
          </Button>
        </FadeReveal>
      </div>
    </section>
  );
}
