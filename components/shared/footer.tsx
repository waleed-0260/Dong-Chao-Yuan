import Link from "next/link";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";

const NAV_LINKS = [
  { href: "/menu", label: "Menu" },
  { href: "/our-cuisine", label: "Our Cuisine" },
  { href: "/set-menus", label: "Set Menus & Banquets" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-jade-dark text-ivory">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-8 md:grid-cols-4">
        <div>
          <p lang="zh" className="font-serif-zh text-3xl font-bold">
            東潮苑
          </p>
          <p className="font-heading text-lg mt-1">Dong Chao Yuan</p>
          <p className="mt-3 text-sm text-ivory/70 leading-relaxed">
            潮州菜 · 点心 · 鲜活海鲜
            <br />
            Teochew Cuisine · Dim Sum · Live Seafood
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-light mb-4">
            Explore
          </h3>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-ivory/80 hover:text-gold-light transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-light mb-4">
            Visit Us
          </h3>
          <ul className="space-y-3 text-sm text-ivory/80">
            <li className="flex gap-2">
              <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-gold-light" />
              22 &amp; 24 Jalan Inai, off Jalan Imbi, 55100 Kuala Lumpur
            </li>
            <li className="flex gap-2">
              <Clock className="h-4 w-4 shrink-0 mt-0.5 text-gold-light" />
              Daily, 3PM – 11PM
            </li>
            <li className="flex gap-2">
              <Phone className="h-4 w-4 shrink-0 mt-0.5 text-gold-light" />
              +60 16-261 6898
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-light mb-4">
            Reservations
          </h3>
          <p className="text-sm text-ivory/80 mb-4">
            The fastest way to reserve a table or ask about our private rooms and banquet hall.
          </p>
          <a
            href="https://wa.me/60162616898"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2 text-sm font-medium text-charcoal hover:bg-gold-light transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </a>
        </div>
      </div>

      <div className="border-t border-ivory/10 py-5 text-center text-xs text-ivory/60">
        © {new Date().getFullYear()} Dong Chao Yuan 東潮苑. All rights reserved.
      </div>
    </footer>
  );
}
