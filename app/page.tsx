import { Hero } from "@/components/sections/hero";
import { WhatIsTeochew } from "@/components/sections/what-is-teochew";
import { SignatureDishes } from "@/components/sections/signature-dishes";
import { SetLunchHighlight } from "@/components/sections/set-lunch-highlight";
import { BanquetHall } from "@/components/sections/banquet-hall";
import { VisitUs } from "@/components/sections/visit-us";

export default function Home() {
  return (
    <>
      <Hero />
      <WhatIsTeochew />
      <SignatureDishes />
      <SetLunchHighlight />
      <BanquetHall />
      <VisitUs />
    </>
  );
}
