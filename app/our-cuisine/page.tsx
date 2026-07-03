import type { Metadata } from "next";
import Image from "next/image";
import { FadeReveal } from "@/components/shared/fade-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { IMG } from "@/lib/data/images";

export const metadata: Metadata = {
  title: "Our Cuisine — Teochew Heritage | Dong Chao Yuan 東潮苑",
  description:
    "An introduction to Teochew (Chaoshan) culinary heritage — brining, braising, live seafood, Teochew porridge culture and gongfu tea.",
};

const TECHNIQUES = [
  {
    q: "Why is brining and braising so central to Teochew cooking?",
    a: "Our master brine — a slow-built infusion of soy, spice, and aromatics — is the backbone of Teochew cooking. Goose, pork and tofu are simmered in it for hours, absorbing a savoury depth that no quick sauce can replicate. It's a technique built on patience: the brine itself is a living thing, maintained and replenished over years.",
  },
  {
    q: "What makes Chaoshan seafood different?",
    a: "Chaoshan sits on the South China Sea, and its cooking reflects that proximity. Fish, prawns and crab are kept alive until the moment of cooking, then prepared with a light hand — steamed, poached, or briefly wok-fried — so the seafood's natural sweetness is never masked. Fish rice (鱼饭), our salt-preserved perch, is a quieter, more preserved expression of this same respect for the catch.",
  },
  {
    q: "What role does Teochew porridge play?",
    a: "Teochew porridge (潮州粥) is more than a starch — it's a dining philosophy. A pot of plain, watery congee sits at the centre of the table, and diners build their own bowl from a rotating cast of savoury condiments: salted egg, preserved vegetables, braised peanuts. It teaches restraint, letting each condiment's flavour stand on its own against the porridge's blank canvas.",
  },
  {
    q: "What is gongfu tea, and why does it matter here?",
    a: "Gongfu tea (功夫茶) is the ceremonial art of brewing tea in small, concentrated pours from a tiny clay pot. It closes every proper Teochew meal — a ritual of hospitality and digestion in equal measure. We serve it the traditional way, brewed to order, per person.",
  },
  {
    q: "How is Teochew cuisine different from Cantonese cooking?",
    a: "Where Cantonese cooking often reaches for rich sauces and a wider range of cooking oils, Teochew cuisine prizes clean, savoury-clean flavours built from brining, fermentation and the seafood itself. Fermented condiments — soybean paste, preserved vegetables, shrimp paste — do the seasoning work that sauces do elsewhere. It's a quieter, more precise cuisine.",
  },
];

export default function OurCuisinePage() {
  return (
    <div>
      <section className="relative flex min-h-[50vh] items-end overflow-hidden">
        <Image
          src={IMG.chineseFood2}
          alt="Traditional Teochew dishes"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-4xl px-4 pb-16 pt-24 text-center md:px-8">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gold-light">
            Heritage
          </p>
          <h1 className="mt-4 font-heading text-4xl font-semibold text-ivory md:text-5xl">
            Our Cuisine <span lang="zh" className="font-serif-zh">潮州菜</span>
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 md:px-8">
        <FadeReveal>
          <p className="text-lg leading-relaxed text-charcoal">
            Teochew — or Chaoshan — cuisine comes from the Chaozhou and Shantou region of
            Guangdong, China, a coastal area with its own dialect, its own opera, and its own
            proudly distinct food culture. It is not a variation on Cantonese cooking; it is
            its own tradition, built on brining, braising, live seafood and a fermented pantry
            that gives dishes their savoury-clean signature.
          </p>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            At Dong Chao Yuan 東潮苑 — &quot;East Chaoshan Garden&quot; — we cook the way
            Chaoshan families have cooked for generations: unhurried, precise, and honest
            about where the flavour actually comes from. This page exists so that even
            diners new to Teochew food can understand what makes it different, and why it
            deserves the same regard as any other great regional cuisine.
          </p>
        </FadeReveal>

        <FadeReveal delay={0.1} className="mt-12">
          <SectionHeading title="The Techniques" chineseTitle="技艺" align="left" />
          <Accordion type="single" collapsible className="mt-6">
            {TECHNIQUES.map((t) => (
              <AccordionItem key={t.q} value={t.q}>
                <AccordionTrigger className="text-base font-medium text-charcoal">
                  {t.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {t.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeReveal>
      </section>
    </div>
  );
}
