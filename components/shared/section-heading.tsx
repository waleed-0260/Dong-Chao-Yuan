interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  chineseTitle?: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  chineseTitle,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "text-center mx-auto max-w-2xl" : "text-left"}>
      {eyebrow && (
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-3xl md:text-4xl font-semibold text-jade-dark flex items-baseline gap-3 flex-wrap justify-center" style={align === "left" ? { justifyContent: "flex-start" } : undefined}>
        {title}
        {chineseTitle && (
          <span lang="zh" className="font-serif-zh text-2xl md:text-3xl text-charcoal/80">
            {chineseTitle}
          </span>
        )}
      </h2>
      <div className={`gold-divider mt-4 mb-5 ${align === "center" ? "mx-auto" : ""}`} />
      {description && (
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      )}
    </div>
  );
}
