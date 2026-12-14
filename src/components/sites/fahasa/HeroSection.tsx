"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES, SIDE_BANNERS, SUB_BANNERS, QUICK_ICONS } from "./data";

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section className="fhs-container px-2 sm:px-3 xl:px-0 pt-3 sm:pt-4 space-y-3 sm:space-y-4">
      {/* Main Hero Grid: 2/3 Carousel + 1/3 Stacked Side Banners */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5">
        {/* Left Carousel (8 cols) */}
        <div className="lg:col-span-8 relative rounded-lg overflow-hidden bg-white group aspect-[840/320]">
          {HERO_SLIDES.map((slide, idx) => (
            <Link
              key={slide.id}
              href={slide.href}
              className={`absolute inset-0 transition-opacity duration-500 ${
                idx === currentSlide
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                className="w-full h-full object-cover"
              />
            </Link>
          ))}

          {/* Prev / Next Arrows */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Slide trước"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 hover:bg-white shadow-md flex items-center justify-center text-[#666] hover:text-[#F96302] transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Slide tiếp theo"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 hover:bg-white shadow-md flex items-center justify-center text-[#666] hover:text-[#F96302] transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Pill Pagination Dots */}
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Chuyển tới banner ${idx + 1}`}
                className={`h-[7px] rounded-full transition-all cursor-pointer ${
                  idx === currentSlide
                    ? "w-[22px] bg-[#F96302]"
                    : "w-[7px] bg-white/80 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Side Banners (4 cols) */}
        <div className="hidden lg:flex lg:col-span-4 flex-col justify-between gap-2.5">
          {SIDE_BANNERS.map((banner) => (
            <Link
              key={banner.alt}
              href={banner.href}
              className="block flex-1 rounded-lg overflow-hidden bg-white"
            >
              <img
                src={banner.image}
                alt={banner.alt}
                className="w-full h-full object-cover hover:scale-[1.01] transition-transform duration-200"
              />
            </Link>
          ))}
        </div>
      </div>

      {/* 4 Sub-Banners Row */}
      <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {SUB_BANNERS.map((sub) => (
          <Link
            key={sub.alt}
            href={sub.href}
            className="block rounded-lg overflow-hidden bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:shadow-md transition-shadow"
          >
            <img
              src={sub.image}
              alt={sub.alt}
              className="w-full h-auto object-cover"
            />
          </Link>
        ))}
      </div>

      {/* 10 Quick Icon Category Bar */}
      <div className="bg-white rounded-lg px-2 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <div className="grid grid-cols-5 lg:grid-cols-10 gap-y-4 gap-x-1 sm:gap-x-2">
          {QUICK_ICONS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col items-center text-center group px-1"
            >
              <div className="w-[46px] h-[46px] sm:w-[48px] sm:h-[48px] rounded-xl overflow-hidden mb-1.5 transition-transform duration-200 group-hover:-translate-y-0.5">
                <img
                  src={item.image}
                  alt={item.label}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-[11.5px] sm:text-[12.5px] leading-[1.3] text-[#333333] group-hover:text-[#F96302] line-clamp-2">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
