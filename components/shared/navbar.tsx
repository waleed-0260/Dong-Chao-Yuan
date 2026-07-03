"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartBadge } from "@/components/cart/cart-badge";
import { useCartStore } from "@/lib/store/cart";
import { MobileNav } from "./mobile-nav";

const NAV_LINKS = [
  { href: "/menu", label: "Menu" },
  { href: "/our-cuisine", label: "Our Cuisine" },
  { href: "/set-menus", label: "Set Menus & Banquets" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const toggleCart = useCartStore((state) => state.toggleCart);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-ivory/95 backdrop-blur supports-backdrop-filter:bg-ivory/80">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <Link href="/" className="flex items-baseline gap-2">
          <span lang="zh" className="font-serif-zh text-2xl font-bold text-jade-dark">
            東潮苑
          </span>
          <span className="hidden font-heading text-lg text-charcoal sm:inline">
            Dong Chao Yuan
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-jade ${
                pathname === link.href ? "text-jade-dark" : "text-charcoal/80"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="secondary"
            size="sm"
            className="hidden bg-gold text-charcoal hover:bg-gold-light md:inline-flex"
          >
            <a href="https://wa.me/60162616898" target="_blank" rel="noopener noreferrer">
              Reserve a Table
            </a>
          </Button>

          <button
            aria-label="Open cart"
            onClick={toggleCart}
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-celadon/60"
          >
            <ShoppingBag className="h-5 w-5" />
            <CartBadge />
          </button>

          <MobileNav links={NAV_LINKS} />
        </div>
      </nav>
    </header>
  );
}
