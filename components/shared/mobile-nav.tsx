"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

interface MobileNavProps {
  links: { href: string; label: string }[];
}

export function MobileNav({ links }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          aria-label="Open menu"
          className="flex h-9 w-9 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-celadon/60 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="bg-ivory">
        <SheetHeader>
          <SheetTitle lang="zh" className="font-serif-zh text-xl text-jade-dark">
            東潮苑 Dong Chao Yuan
          </SheetTitle>
        </SheetHeader>
        <div className="flex flex-col gap-1 px-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-3 text-base font-medium text-charcoal transition-colors hover:bg-celadon/50 hover:text-jade-dark"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="mt-auto p-4">
          <Button asChild className="w-full bg-gold text-charcoal hover:bg-gold-light">
            <a href="https://wa.me/60162616898" target="_blank" rel="noopener noreferrer">
              Reserve via WhatsApp
            </a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
