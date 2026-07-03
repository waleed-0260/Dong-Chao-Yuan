import { FadeReveal } from "@/components/shared/fade-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { DishCard } from "@/components/shared/dish-card";
import { SIGNATURE_DISHES } from "@/lib/data/menu";

export function SignatureDishes() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <FadeReveal>
          <SectionHeading
            eyebrow="Signature Dishes"
            title="Dishes Worth Crossing Town For"
            chineseTitle="招牌菜"
            description="A handful of dishes that define who we are — each one a genuine expression of Chaoshan technique."
          />
        </FadeReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SIGNATURE_DISHES.map((dish, i) => (
            <FadeReveal key={dish.id} delay={(i % 3) * 0.08}>
              <DishCard item={dish} />
            </FadeReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
