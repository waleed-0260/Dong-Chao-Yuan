import type { Metadata } from "next";
import { MenuTabs } from "@/components/sections/menu-tabs";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeReveal } from "@/components/shared/fade-reveal";

export const metadata: Metadata = {
  title: "Menu — Dong Chao Yuan 東潮苑",
  description:
    "Browse dim sum, brined and braised classics, live seafood, Teochew porridge, wok dishes, rice and noodles, desserts and tea at Dong Chao Yuan.",
};

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
      <FadeReveal>
        <SectionHeading
          eyebrow="Full Menu"
          title="Menu"
          chineseTitle="菜单"
          description="Every dish here is a genuine expression of Teochew technique — brined, braised, steamed or wok-fired. Live seafood is priced by market weight; our team will confirm the final price."
        />
      </FadeReveal>

      <div className="mt-12">
        <MenuTabs />
      </div>
    </div>
  );
}
