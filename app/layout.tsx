import type { Metadata } from "next";
import { Inter, Cormorant, Noto_Serif_SC, Noto_Sans_SC } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { CartSidebar } from "@/components/cart/cart-sidebar";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const notoSerifSC = Noto_Serif_SC({
  variable: "--font-noto-serif-sc",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
});

const notoSansSC = Noto_Sans_SC({
  variable: "--font-noto-sans-sc",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Dong Chao Yuan 東潮苑 — Teochew Cuisine, Dim Sum & Live Seafood in Imbi, KL",
  description:
    "東潮苑 Dong Chao Yuan — Imbi's distinctive destination for authentic Teochew (Chaoshan) cuisine, dim sum and live seafood. Banquet hall and private rooms available at 22 & 24 Jalan Inai, off Jalan Imbi, Kuala Lumpur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} ${notoSerifSC.variable} ${notoSansSC.variable} h-full antialiased`}
      style={{ ["--font-heading" as string]: "var(--font-cormorant)" }}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartSidebar />
      </body>
    </html>
  );
}
