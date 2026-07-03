import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { FadeReveal } from "@/components/shared/fade-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { SetMenuCard } from "@/components/shared/set-menu-card";
import { Button } from "@/components/ui/button";
import { SET_MENUS } from "@/lib/data/set-menus";

export const metadata: Metadata = {
  title: "Set Menus & Banquets — Dong Chao Yuan 東潮苑",
  description:
    "Set lunch, reunion dinner sets, and grand banquet packages at Dong Chao Yuan — Teochew cuisine for family gatherings and celebrations.",
};

export default function SetMenusPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-8">
      <FadeReveal>
        <SectionHeading
          eyebrow="Set Menus & Banquets"
          title="Set Menus & Banquets"
          chineseTitle="套餐与宴会"
          description="From a great-value set lunch to a full grand banquet, our set menus are built to showcase Teochew cooking across the table. Every package can be tailored — reach out and our team will help you plan."
        />
      </FadeReveal>

      <div className="mt-12 flex flex-col gap-10">
        {SET_MENUS.map((set, i) => (
          <FadeReveal key={set.id} delay={i * 0.08}>
            <SetMenuCard set={set} />
          </FadeReveal>
        ))}
      </div>

      <FadeReveal delay={0.1} className="mt-16 rounded-2xl border border-gold/30 bg-celadon/30 p-8 text-center md:p-12">
        <h2 className="font-heading text-2xl font-semibold text-jade-dark">
          Planning a Custom Banquet?
        </h2>
        <p className="mt-3 max-w-xl mx-auto text-muted-foreground leading-relaxed">
          Our banquet hall and private rooms can host celebrations of any size. Tell us your
          occasion, guest count and budget, and we&apos;ll put together a menu to match.
        </p>
        <Button asChild size="lg" className="mt-6 bg-jade text-ivory hover:bg-jade-dark">
          <a href="https://wa.me/60162616898" target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-4 w-4" />
            Enquire via WhatsApp
          </a>
        </Button>
      </FadeReveal>
    </div>
  );
}
