import Image from "next/image";
import Link from "next/link";
import { Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SetMenu } from "@/types";

export function SetMenuCard({ set }: { set: SetMenu }) {
  return (
    <div className="grid overflow-hidden rounded-2xl border border-gold/40 bg-white shadow-md md:grid-cols-2">
      <div className="relative min-h-[260px]">
        <Image src={set.image} alt={set.name} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-col justify-center gap-4 p-6 md:p-8">
        <div>
          <div className="flex items-baseline gap-2 flex-wrap">
            <h3 className="font-heading text-2xl font-semibold text-jade-dark">{set.name}</h3>
            <span lang="zh" className="font-serif-zh text-lg text-charcoal/80">
              {set.chineseName}
            </span>
          </div>
          <div className="mt-2 flex items-center gap-3 text-sm text-muted-foreground">
            <span className="font-semibold text-gold text-lg">{set.price}</span>
            <span className="flex items-center gap-1">
              <Users className="h-4 w-4" /> {set.pax} pax
            </span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed">{set.description}</p>

        <ul className="grid grid-cols-1 gap-1.5 text-sm sm:grid-cols-2">
          {set.courses.map((course) => (
            <li key={course.name} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span>
                {course.name}{" "}
                <span lang="zh" className="font-serif-zh text-muted-foreground">
                  {course.chineseName}
                </span>
              </span>
            </li>
          ))}
        </ul>

        <Button asChild className="mt-2 w-fit bg-jade text-ivory hover:bg-jade-dark">
          <a href="https://wa.me/60162616898" target="_blank" rel="noopener noreferrer">
            Book This Set
          </a>
        </Button>
      </div>
    </div>
  );
}
