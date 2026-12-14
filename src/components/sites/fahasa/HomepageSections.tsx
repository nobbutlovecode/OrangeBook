"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutGrid,
  ShoppingCart,
  Star,
  Flame,
  ChevronRight,
  Gift,
  Diamond,
  Zap,
  BookOpen,
} from "lucide-react";
import {
  PRODUCT_CATEGORIES,
  TRENDING_TABS,
  CHRISTMAS_CHIPS,
  CHRISTMAS_HOTSPOTS,
  CHRISTMAS_PRODUCTS,
  LIMITED_EDITIONS,
  BEST_SELLER_TABS,
  BEST_SELLERS_BY_TAB,
  FEATURED_BOOKSHELVES,
  FEATURED_COLLECTIONS,
  BRAND_TABS,
  BRAND_PRODUCTS,
  COMBO_TABS,
} from "./data";
import { ProductCard } from "./ProductCard";
import { useOrangeBook } from "./StoreContext";

export function HomepageSections() {
  const { addToCart } = useOrangeBook();
  const [trendingTab, setTrendingTab] = useState<string>("Xu Hướng Theo Ngày");
  const [activeXmasChip, setActiveXmasChip] = useState<string>("thu-bong");
  const [activeHotspot, setActiveHotspot] = useState<string>("xmas-1");
  const [bestSellerTab, setBestSellerTab] = useState<string>("Văn học");
  const [selectedRank, setSelectedRank] = useState<number>(1);
  const [brandTab, setBrandTab] = useState<string>("VPP Bình Tây");
  const [comboTab, setComboTab] = useState<string>("Combo Kinh Tế");

  const trendingItems =
    TRENDING_TABS[trendingTab] ?? TRENDING_TABS["Xu Hướng Theo Ngày"];
  const bestSellerList =
    BEST_SELLERS_BY_TAB[bestSellerTab] ?? BEST_SELLERS_BY_TAB["Văn học"];
  const selectedBestSeller =
    bestSellerList.find((b) => b.rank === selectedRank) ?? bestSellerList[0];

  return (
    <div className="fhs-container px-2 sm:px-3 xl:px-0 py-4 space-y-4">
      {/* 1. Danh mục sản phẩm */}
      <section className="bg-white rounded-lg p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#ffedd5]">
          <div className="flex items-center gap-2">
            <LayoutGrid className="w-5 h-5 text-[#F96302]" />
            <h2 className="text-[17px] font-bold text-[#333333]">
              Danh mục sản phẩm
            </h2>
          </div>
          <Link
            href="/category/all"
            className="text-[13px] font-bold text-[#F96302] hover:underline"
          >
            Xem tất cả ›
          </Link>
        </div>

        <div className="grid grid-cols-5 lg:grid-cols-10 gap-3">
          {PRODUCT_CATEGORIES.map((cat) => (
            <Link
              key={cat.label}
              href={cat.href}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-[74px] h-[74px] sm:w-[88px] sm:h-[88px] flex items-center justify-center mb-2 overflow-hidden rounded">
                <img
                  src={cat.image}
                  alt={cat.label}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-200"
                />
              </div>
              <span className="text-[12.5px] leading-[1.35] text-[#555555] group-hover:text-[#F96302] line-clamp-2">
                {cat.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. Xu Hướng Mua Sắm */}
      <section className="bg-white rounded-lg overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <div className="bg-[#FFEDD5] px-4 py-3 flex items-center gap-2.5">
          <img
            src="/sites/fahasa/banners/icon-dealhot.png"
            alt=""
            className="w-7 h-7 object-contain"
          />
          <h2 className="text-[17px] font-bold text-[#7C2D12]">
            Xu Hướng Mua Sắm
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-6 px-4 pt-3 border-b border-[#f0f0f0] overflow-x-auto no-scrollbar">
          {Object.keys(TRENDING_TABS).map((tab) => {
            const active = trendingTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setTrendingTab(tab)}
                className={`pb-2.5 text-[14px] whitespace-nowrap transition-colors border-b-2 cursor-pointer ${
                  active
                    ? "border-[#F96302] text-[#F96302] font-bold"
                    : "border-transparent text-[#333333] hover:text-[#F96302] font-medium"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* 2x5 Product Grid */}
        <div className="p-3 sm:p-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-3">
            {trendingItems.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={(p) => addToCart(p)}
              />
            ))}
          </div>

          <div className="mt-5 flex justify-center">
            <Link
              href="/category/all"
              className="inline-flex items-center justify-center min-w-[200px] h-[38px] rounded-lg border-2 border-[#F96302] text-[#F96302] font-bold text-[14px] hover:bg-[#F96302] hover:text-white transition-colors"
            >
              Xem Thêm
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Không gian trang trí Giáng Sinh */}
      <section className="bg-white rounded-xl border-[3px] border-[#EA580C] p-4 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-start gap-2.5 mb-3">
              <div className="w-10 h-10 rounded-lg bg-[#F96302] text-white flex items-center justify-center shrink-0 text-xl">
                🍊
              </div>
              <div>
                <h2 className="text-[19px] font-extrabold text-[#222222] leading-tight">
                  Không gian trang trí Giáng Sinh
                </h2>
                <p className="text-[13px] text-[#666666] mt-0.5">
                  Cùng OrangeBook biến ngôi nhà của bạn thành một thế giới Giáng Sinh ấm áp.
                </p>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden flex-1 min-h-[280px] bg-[#7C2D12]">
              <img
                src="/sites/fahasa/banners/christmas-room.png"
                alt="Không gian trang trí Giáng Sinh"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              {CHRISTMAS_HOTSPOTS.map((spot) => {
                const isSelected = activeHotspot === spot.productId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspot(spot.productId)}
                    style={{ left: spot.x, top: spot.y }}
                    title={spot.label}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 px-2 py-1 rounded-md text-[11px] font-bold shadow-lg border transition-transform cursor-pointer ${
                      isSelected
                        ? "bg-[#F96302] text-white border-white scale-110"
                        : "bg-white/95 text-[#222] border-[#ddd] hover:scale-105"
                    }`}
                  >
                    {spot.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-3">
            <div className="grid grid-cols-5 gap-2">
              {CHRISTMAS_CHIPS.map((chip) => {
                const active = activeXmasChip === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setActiveXmasChip(chip.id)}
                    className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                      active
                        ? "border-[#F96302] bg-[#FFF7ED] shadow-sm"
                        : "border-[#ececec] bg-white hover:border-[#F96302]/40"
                    }`}
                  >
                    <span className="text-2xl mb-1">{chip.emoji}</span>
                    <span className="text-[11.5px] font-semibold text-[#333] line-clamp-2 leading-tight">
                      {chip.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div>
              <h3 className="text-[15px] font-bold text-[#222] mb-2">
                Sản phẩm bán chạy
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {CHRISTMAS_PRODUCTS.map((item) => {
                  const highlighted = activeHotspot === item.id;
                  return (
                    <div
                      key={item.id}
                      className={`rounded-lg border p-2.5 flex flex-col bg-white transition-all ${
                        highlighted
                          ? "border-[#F96302] ring-1 ring-[#F96302]/30 shadow-md"
                          : "border-[#f0f0f0] hover:shadow-sm"
                      }`}
                    >
                      <Link
                        href={item.href}
                        className="relative aspect-square mb-2 flex items-center justify-center"
                      >
                        <span className="absolute top-0 right-0 rounded bg-[#FFEDD5] text-[#F96302] px-1.5 py-0.5 text-[10px] font-bold">
                          {item.discount}
                        </span>
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-contain rounded"
                        />
                      </Link>
                      <Link
                        href={item.href}
                        className="text-[12.5px] text-[#333] hover:text-[#F96302] line-clamp-2 min-h-[34px] mb-1"
                      >
                        {item.title}
                      </Link>
                      <div className="mt-auto">
                        <div className="flex items-baseline gap-1.5 flex-wrap">
                          <span className="text-[14px] font-extrabold text-[#F96302]">
                            {item.price}
                          </span>
                          <span className="text-[11px] text-[#888] line-through">
                            {item.oldPrice}
                          </span>
                        </div>
                        <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-[#f5f5f5]">
                          <span className="text-[11px] text-[#7A7E7F] flex items-center gap-0.5">
                            <Star className="w-3 h-3 fill-[#F7941E] text-[#F7941E]" />
                            {item.rating} | {item.soldText}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              addToCart({
                                id: item.id,
                                title: item.title,
                                image: item.image,
                                price: item.price,
                                priceNum: item.priceNum,
                                oldPrice: item.oldPrice,
                                discount: item.discount,
                                href: item.href,
                              })
                            }
                            aria-label={`Thêm ${item.title} vào giỏ`}
                            className="p-1 rounded hover:bg-[#FFEDD5] text-[#F96302] cursor-pointer"
                          >
                            <ShoppingCart className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl bg-gradient-to-r from-[#9A3412] via-[#EA580C] to-[#F97316] px-4 py-3 text-white flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                  <Gift className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-bold text-[14px]">
                    Ưu đãi đặc biệt mùa Giáng Sinh
                  </div>
                  <div className="text-[12px] text-white/90">
                    Giảm đến 50% cho toàn bộ sản phẩm trang trí
                  </div>
                </div>
              </div>
              <Link
                href="/category/do-choi"
                className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#EA580C] hover:bg-[#FFF7ED] px-4 py-1.5 text-[13px] font-bold transition-colors"
              >
                Xem thêm
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Ấn bản giới hạn (PHIÊN BẢN SƯU TẦM) */}
      <section className="bg-[#FBF6EE] rounded-xl p-4 sm:p-5 border border-[#f2e4cc] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-full border-2 border-[#C89643] bg-white flex items-center justify-center text-[#C89643] shrink-0">
              <Diamond className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-[19px] font-extrabold text-[#222222]">
                  Ấn bản giới hạn
                </h2>
                <span className="rounded bg-[#F6D7A7] px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-[#7A4A0B]">
                  PHIÊN BẢN SƯU TẦM
                </span>
              </div>
              <p className="text-[13px] text-[#666666] mt-0.5">
                Những ấn bản được phát hành với số lượng giới hạn, dành cho người yêu sách và nhà sưu tầm.
              </p>
            </div>
          </div>

          <Link
            href="/category/lich-su"
            className="text-[13.5px] font-semibold text-[#9E5B13] hover:underline flex items-center gap-0.5"
          >
            Xem thêm
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {LIMITED_EDITIONS.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl p-3 border border-[#efe5d5] flex flex-col hover:shadow-md transition-shadow"
            >
              <Link
                href={item.href}
                className="relative block aspect-square rounded-lg overflow-hidden mb-2.5 bg-[#f7f4ef]"
              >
                <span className="absolute top-1.5 right-1.5 z-10 rounded-full bg-[#F96302] px-2 py-0.5 text-[9.5px] font-extrabold text-white shadow">
                  ORANGEBOOK ĐỘC QUYỀN
                </span>
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-1.5 right-1.5 z-10 rounded-full bg-black/85 border border-[#d4af37] px-2 py-0.5 text-[9px] font-bold text-[#f3d479]">
                  LIMITED EDITION
                </span>
              </Link>
              <Link
                href={item.href}
                className="text-[13px] font-bold text-[#222222] hover:text-[#F96302] line-clamp-2 min-h-[38px]"
              >
                {item.title}
              </Link>
              <div className="mt-1.5 space-y-1 text-[11.5px]">
                {item.limitNote && (
                  <div className="flex items-center gap-1 text-[#B45309] font-medium">
                    <Diamond className="w-3 h-3 shrink-0" />
                    <span className="truncate">{item.limitNote}</span>
                  </div>
                )}
                <div className="flex items-center gap-1 text-[#7A7E7F]">
                  <Zap className="w-3 h-3 text-[#F59E0B] fill-[#F59E0B] shrink-0" />
                  <span>Sẵn sàng giao ngay</span>
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-[#f3f3f3] flex items-center justify-between">
                <span className="text-[15px] font-extrabold text-[#111111]">
                  {item.price}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      id: item.id,
                      title: item.title,
                      image: item.image,
                      price: item.price,
                      priceNum: item.priceNum,
                      href: item.href,
                    })
                  }
                  aria-label={`Thêm ${item.title} vào giỏ`}
                  className="w-8 h-8 rounded-lg bg-[#111111] hover:bg-[#F96302] text-[#F5C542] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Best Sellers */}
      <section className="bg-white rounded-xl p-4 sm:p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-2 mb-3">
          <Flame className="w-5 h-5 text-[#F96302] fill-[#F96302]" />
          <h2 className="text-[18px] font-extrabold text-[#222222]">
            Best Sellers
          </h2>
        </div>

        <div className="flex items-center gap-5 border-b border-[#ececec] overflow-x-auto no-scrollbar mb-4">
          {BEST_SELLER_TABS.map((tab) => {
            const active = bestSellerTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setBestSellerTab(tab);
                  setSelectedRank(1);
                }}
                className={`pb-2.5 text-[13.5px] whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                  active
                    ? "border-[#F96302] text-[#F96302] font-bold"
                    : "border-transparent text-[#555555] hover:text-[#F96302]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 divide-y divide-[#f2f2f2]">
            {bestSellerList.map((book) => {
              const isActive = book.rank === selectedBestSeller.rank;
              return (
                <button
                  key={book.rank}
                  type="button"
                  onClick={() => setSelectedRank(book.rank)}
                  className={`w-full text-left flex items-center gap-3 p-3 transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#FFF7ED] border-l-[3px] border-[#F96302]"
                      : "hover:bg-[#fafafa] border-l-[3px] border-transparent"
                  }`}
                >
                  <span
                    className={`w-6 text-center text-[18px] font-extrabold shrink-0 ${
                      book.rank <= 3 ? "text-[#F96302]" : "text-[#888888]"
                    }`}
                  >
                    {book.rank}
                  </span>
                  <div className="w-[62px] h-[62px] rounded-lg border border-[#ececec] bg-white p-1 shrink-0 flex items-center justify-center">
                    <img
                      src={book.image}
                      alt={book.title}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[#F96302] mb-0.5">
                      <Flame className="w-3 h-3 fill-[#F96302]" />
                      Top {book.rank}
                    </div>
                    <div className="text-[13.5px] font-semibold text-[#222222] line-clamp-2">
                      {book.title}
                    </div>
                    <div className="text-[12px] text-[#7A7E7F] mt-1 flex items-center gap-2">
                      <span className="inline-flex items-center gap-0.5 text-[#F7941E] font-bold">
                        <Star className="w-3 h-3 fill-[#F7941E]" />
                        {book.rating}
                      </span>
                      <span>Đã bán trong tuần {book.weeklySold}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between lg:pl-4 lg:border-l border-[#f0f0f0]">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#f0f0f0]">
                <div>
                  <Link
                    href={selectedBestSeller.href}
                    className="text-[16px] font-bold text-[#222222] hover:text-[#F96302]"
                  >
                    {selectedBestSeller.title}
                  </Link>
                  <p className="text-[12.5px] text-[#7A7E7F]">
                    Tác giả: {selectedBestSeller.author} · Giá bán:{" "}
                    <strong className="text-[#F96302]">
                      {selectedBestSeller.price}
                    </strong>
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {selectedBestSeller.reviews.map((rev, idx) => (
                  <div
                    key={`${rev.user}-${idx}`}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 text-[13px]"
                  >
                    <div className="sm:col-span-3">
                      <div className="font-bold text-[#333333]">{rev.user}</div>
                      <div className="text-[11.5px] text-[#888888]">
                        {rev.date}
                      </div>
                    </div>
                    <div className="sm:col-span-9">
                      <div className="flex items-center gap-0.5 mb-1">
                        {Array.from({ length: rev.rating }).map((_, s) => (
                          <Star
                            key={s}
                            className="w-3.5 h-3.5 fill-[#F7941E] text-[#F7941E]"
                          />
                        ))}
                      </div>
                      <p className="text-[#444444] leading-relaxed">
                        {rev.comment}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <Link
                href={selectedBestSeller.href}
                className="block w-full text-center py-2.5 rounded-lg border border-[#fed7aa] bg-[#FFF7ED] hover:bg-[#F96302] text-[#F96302] hover:text-white font-bold text-[14px] transition-colors"
              >
                Xem chi tiết sản phẩm
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mid-Page Promo Banner 1 */}
      <Link
        href="/category/van-hoc"
        className="block rounded-lg overflow-hidden shadow-sm"
      >
        <img
          src="/sites/fahasa/banners/mid-junpham.png"
          alt="Ưu đãi tác giả nổi bật"
          loading="lazy"
          className="w-full h-auto object-cover"
        />
      </Link>

      {/* Mid-Page Promo Banner 2 */}
      <Link
        href="/category/flash-sale"
        className="block rounded-lg overflow-hidden shadow-sm"
      >
        <img
          src="/sites/fahasa/banners/mid-yearend.png"
          alt="Year-End Bestseller Sale - Giảm đến 29%"
          loading="lazy"
          className="w-full h-auto object-cover"
        />
      </Link>

      {/* 6. TỦ SÁCH NỔI BẬT */}
      <section className="bg-white rounded-lg overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <div className="bg-[#FFEDD5] px-4 py-3 flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md bg-[#F96302] text-white flex items-center justify-center">
            <BookOpen className="w-4 h-4" />
          </div>
          <h2 className="text-[16px] font-extrabold uppercase text-[#7C2D12]">
            TỦ SÁCH NỔI BẬT
          </h2>
        </div>

        <div className="p-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {FEATURED_BOOKSHELVES.map((shelf) => (
            <Link
              key={shelf.label}
              href={shelf.href}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-[100px] h-[100px] sm:w-[116px] sm:h-[116px] rounded-md overflow-hidden mb-2 flex items-center justify-center bg-[#fafafa]">
                <img
                  src={shelf.image}
                  alt={shelf.label}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-200"
                />
              </div>
              <span className="text-[12.5px] text-[#333333] group-hover:text-[#F96302] line-clamp-2">
                {shelf.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. BỘ SƯU TẬP NỔI BẬT */}
      <section className="bg-white rounded-lg overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <div className="bg-[#FFEDD5] px-4 py-3 flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md bg-[#F96302] text-white flex items-center justify-center">
            <LayoutGrid className="w-4 h-4" />
          </div>
          <h2 className="text-[16px] font-extrabold uppercase text-[#7C2D12]">
            BỘ SƯU TẬP NỔI BẬT
          </h2>
        </div>

        <div className="p-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {FEATURED_COLLECTIONS.map((col) => (
            <Link
              key={col.label}
              href={col.href}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-[100px] h-[100px] sm:w-[110px] sm:h-[110px] rounded-full overflow-hidden mb-2 flex items-center justify-center bg-[#fafafa] p-2">
                <img
                  src={col.image}
                  alt={col.label}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-200"
                />
              </div>
              <span className="text-[12.5px] text-[#333333] group-hover:text-[#F96302] line-clamp-2">
                {col.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. Thương hiệu nổi bật */}
      <section className="bg-white rounded-lg p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-2 mb-3">
          <img
            src="/sites/fahasa/banners/icon-dealhot.png"
            alt=""
            className="w-6 h-6 object-contain"
          />
          <h2 className="text-[17px] font-bold text-[#333333]">
            Thương hiệu nổi bật
          </h2>
        </div>

        <div className="flex items-center gap-6 border-b border-[#f0f0f0] mb-4 overflow-x-auto no-scrollbar">
          {BRAND_TABS.map((tab) => {
            const active = brandTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setBrandTab(tab)}
                className={`pb-2.5 text-[14px] whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                  active
                    ? "border-[#F96302] text-[#F96302] font-bold"
                    : "border-transparent text-[#333333] hover:text-[#F96302]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {BRAND_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={(p) => addToCart(p)}
            />
          ))}
        </div>
      </section>

      {/* 9. Combo Trending */}
      <section className="bg-white rounded-lg p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-2 mb-3">
          <img
            src="/sites/fahasa/banners/icon-dealhot.png"
            alt=""
            className="w-6 h-6 object-contain"
          />
          <h2 className="text-[17px] font-bold text-[#333333]">
            Combo Trending
          </h2>
        </div>

        <div className="flex items-center gap-6 border-b border-[#f0f0f0] mb-4 overflow-x-auto no-scrollbar">
          {COMBO_TABS.map((tab) => {
            const active = comboTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setComboTab(tab)}
                className={`pb-2.5 text-[14px] whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                  active
                    ? "border-[#F96302] text-[#F96302] font-bold"
                    : "border-transparent text-[#333333] hover:text-[#F96302]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {TRENDING_TABS["Xu Hướng Theo Ngày"].slice(0, 5).map((product) => (
            <ProductCard
              key={`combo-${product.id}`}
              product={product}
              onAddToCart={(p) => addToCart(p)}
              showProgressBar={false}
            />
          ))}
        </div>

        <div className="mt-5 flex justify-center">
          <Link
            href="/category/all"
            className="inline-flex items-center justify-center gap-1 min-w-[200px] h-[38px] rounded-lg border-2 border-[#F96302] text-[#F96302] font-bold text-[14px] hover:bg-[#F96302] hover:text-white transition-colors"
          >
            Xem tất cả
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
