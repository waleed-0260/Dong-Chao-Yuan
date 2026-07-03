import Link from "next/link";
import { FadeReveal } from "@/components/shared/fade-reveal";
import { SectionHeading } from "@/components/shared/section-heading";

const POINTS = [
  {
    title: "Brining & Braising",
    chinese: "卤水",
    text: "A master brine of soy, spice and aromatics, simmered for hours into goose, pork and tofu until deeply seasoned through.",
  },
  {
    title: "Live Seafood",
    chinese: "鲜活海鲜",
    text: "Fish, prawns and crab kept alive until the moment of cooking, prepared simply so the freshness speaks for itself.",
  },
  {
    title: "Fermented Condiments",
    chinese: "豆酱",
    text: "Fermented soybeans, preserved vegetables and shrimp paste bring a savoury depth distinct from Cantonese sauces.",
  },
  {
    title: "Gongfu Tea",
    chinese: "功夫茶",
    text: "The ceremonial art of brewing tea in small pours — a ritual of hospitality that closes every proper Teochew meal.",
  },
];

export function WhatIsTeochew() {
  return (
    <section className="relative bg-celadon/30 py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <FadeReveal>
          <SectionHeading
            eyebrow="Heritage"
            title="What is Teochew Cuisine?"
            chineseTitle="潮州菜"
            description="Teochew (Chaoshan) cuisine is a proud, specific regional tradition from the Chaozhou and Shantou area of Guangdong, China — distinct from Cantonese cooking in its emphasis on brining, braising, fresh seafood and delicate, clean flavours."
          />
        </FadeReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map((point, i) => (
            <FadeReveal key={point.title} delay={i * 0.08}>
              <div className="h-full rounded-xl border border-gold/30 bg-white p-6">
                <div className="flex items-baseline gap-2">
                  <h3 className="font-heading text-lg font-semibold text-jade-dark">
                    {point.title}
                  </h3>
                  <span lang="zh" className="font-serif-zh text-base text-gold">
                    {point.chinese}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{point.text}</p>
              </div>
            </FadeReveal>
          ))}
        </div>

        <FadeReveal delay={0.2} className="mt-10 text-center">
          <Link
            href="/our-cuisine"
            className="text-sm font-semibold text-jade-dark underline underline-offset-4 hover:text-jade"
          >
            Learn more about our culinary heritage →
          </Link>
        </FadeReveal>
      </div>
    </section>
  );
}
