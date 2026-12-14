"use client";

import React from "react";
import { HeroSection } from "@/components/sites/fahasa/HeroSection";
import { FlashSaleSection } from "@/components/sites/fahasa/FlashSaleSection";
import { HomepageSections } from "@/components/sites/fahasa/HomepageSections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FlashSaleSection />
      <HomepageSections />
    </>
  );
}
