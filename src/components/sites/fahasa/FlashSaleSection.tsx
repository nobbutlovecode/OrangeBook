"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FLASH_SALE_PRODUCTS } from "./data";
import { ProductCard } from "./ProductCard";
import { useOrangeBook } from "./StoreContext";

export function FlashSaleSection() {
  const { addToCart } = useOrangeBook();
  const [secondsLeft, setSecondsLeft] = useState(3540);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 3599));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  const scrollByAmount = (dir: number) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 480, behavior: "smooth" });
  };

  return (
    <section className="w-full flashsale-bg py-5 mt-4">
      <div className="fhs-container px-2 sm:px-3 xl:px-0">
        {/* White Header Pill Bar */}
        <div className="bg-white rounded-lg px-4 py-3 mb-4 flex items-center justify-between gap-2 shadow-sm">
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
            <img
              src="/sites/fahasa/banners/flashsale-label.svg"
              alt="FLASH SALE"
              className="h-[22px] sm:h-[26px] w-auto"
            />
            <div className="flex items-center gap-2 text-[13px] sm:text-[14px] font-semibold text-[#333333]">
              <span>Kết thúc trong</span>
              <div className="flex items-center gap-1 font-bold text-white text-[13px]">
                <span className="inline-flex items-center justify-center min-w-[26px] h-[26px] px-1 rounded-[5px] bg-[#111111]">
                  {hours}
                </span>
                <span className="text-[#111111] font-bold">:</span>
                <span className="inline-flex items-center justify-center min-w-[26px] h-[26px] px-1 rounded-[5px] bg-[#111111]">
                  {minutes}
                </span>
                <span className="text-[#111111] font-bold">:</span>
                <span className="inline-flex items-center justify-center min-w-[26px] h-[26px] px-1 rounded-[5px] bg-[#111111]">
                  {seconds}
                </span>
              </div>
            </div>
          </div>

          <Link
            href="/category/flash-sale"
            className="flex items-center gap-0.5 text-[13px] sm:text-[14px] font-semibold text-[#F96302] hover:underline shrink-0"
          >
            <span className="hidden sm:inline">Xem tất cả</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 5-Column Horizontal Product Carousel */}
        <div className="relative group/carousel">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label="Sản phẩm trước"
            className="hidden sm:flex absolute -left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white shadow-md border border-[#ececec] items-center justify-center text-[#555] hover:text-[#F96302] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            ref={scrollRef}
            className="flex gap-3 overflow-x-auto no-scrollbar scroll-smooth pb-1"
          >
            {FLASH_SALE_PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="w-[180px] sm:w-[232px] shrink-0"
              >
                <ProductCard
                  product={product}
                  onAddToCart={(p) => addToCart(p)}
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label="Sản phẩm tiếp theo"
            className="hidden sm:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white shadow-md border border-[#ececec] items-center justify-center text-[#555] hover:text-[#F96302] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
