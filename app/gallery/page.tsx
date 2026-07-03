import type { Metadata } from "next";
import { FadeReveal } from "@/components/shared/fade-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { GalleryGrid } from "@/components/sections/gallery-grid";

export const metadata: Metadata = {
  title: "Gallery — Dong Chao Yuan 東潮苑",
  description:
    "A look inside Dong Chao Yuan — dim sum, the braised platter, fish rice, the dining room and private rooms.",
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-8">
      <FadeReveal>
        <SectionHeading eyebrow="Gallery" title="Gallery" chineseTitle="图库" />
      </FadeReveal>
      <div className="mt-12">
        <GalleryGrid />
      </div>
    </div>
  );
}
