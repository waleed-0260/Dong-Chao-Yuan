import { FadeReveal } from "@/components/shared/fade-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { SetMenuCard } from "@/components/shared/set-menu-card";
import { SET_MENUS } from "@/lib/data/set-menus";

export function SetLunchHighlight() {
  const setLunch = SET_MENUS[0];

  return (
    <section className="bg-celadon/30 py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <FadeReveal>
          <SectionHeading
            eyebrow="Great Value"
            title="Set Lunch"
            chineseTitle="午市套餐"
            description="Six dishes, one steal of a price — a genuine tour of Teochew cooking for the table."
          />
        </FadeReveal>

        <FadeReveal delay={0.1} className="mt-10">
          <SetMenuCard set={setLunch} />
        </FadeReveal>
      </div>
    </section>
  );
}
