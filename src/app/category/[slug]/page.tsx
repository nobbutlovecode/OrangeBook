"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import {
  CATEGORY_LIST,
  getProductsByCategory,
} from "@/components/sites/fahasa/data";
import { ProductCard } from "@/components/sites/fahasa/ProductCard";
import { useOrangeBook } from "@/components/sites/fahasa/StoreContext";

function CategoryCatalogContent() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const { addToCart } = useOrangeBook();

  const slug = params.slug || "all";
  const initialQuery = searchParams.get("q") || "";

  const [priceRange, setPriceRange] = useState<string>("all");
  const [tagFilter, setTagFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("popular");

  let items = getProductsByCategory(slug);

  if (initialQuery.trim()) {
    const q = initialQuery.trim().toLowerCase();
    items = items.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        (p.author || "").toLowerCase().includes(q) ||
        (p.categoryLabel || "").toLowerCase().includes(q)
    );
  }

  if (priceRange === "under150") {
    items = items.filter((p) => p.priceNum < 150000);
  } else if (priceRange === "150to400") {
    items = items.filter((p) => p.priceNum >= 150000 && p.priceNum <= 400000);
  } else if (priceRange === "over400") {
    items = items.filter((p) => p.priceNum > 400000);
  }

  if (tagFilter !== "all") {
    items = items.filter((p) => p.tag === tagFilter);
  }

  const sorted = [...items];
  if (sortBy === "price-asc") {
    sorted.sort((a, b) => a.priceNum - b.priceNum);
  } else if (sortBy === "price-desc") {
    sorted.sort((a, b) => b.priceNum - a.priceNum);
  } else if (sortBy === "discount") {
    sorted.sort(
      (a, b) =>
        Math.abs(parseInt(b.discount || "0", 10)) -
        Math.abs(parseInt(a.discount || "0", 10))
    );
  }

  const catMeta = CATEGORY_LIST.find((c) => c.slug === slug);
  const heading = initialQuery
    ? `Kết quả tìm kiếm: "${initialQuery}"`
    : catMeta?.label || "Tất cả sản phẩm";

  return (
    <div className="fhs-container px-2 sm:px-3 xl:px-0 py-4 space-y-4">
      <nav className="text-[12.5px] text-[#666] flex items-center gap-1.5">
        <Link href="/" className="hover:text-[#F96302]">
          Trang chủ
        </Link>
        <span>›</span>
        <span className="text-[#2D2621] font-semibold">{heading}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Filter Sidebar */}
        <aside className="lg:col-span-3 bg-white rounded-xl p-4 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-[#ffedd5] pb-2">
            <h2 className="font-extrabold text-sm text-[#2D2621]">
              Bộ lọc tìm kiếm
            </h2>
            <button
              type="button"
              onClick={() => {
                setPriceRange("all");
                setTagFilter("all");
                setSortBy("popular");
              }}
              className="text-xs font-bold text-[#F96302] hover:underline cursor-pointer"
            >
              Đặt lại
            </button>
          </div>

          <div>
            <div className="text-xs font-bold uppercase text-[#555] mb-2">
              Danh mục
            </div>
            <div className="flex flex-wrap lg:flex-col gap-1">
              {CATEGORY_LIST.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className={`px-2.5 py-1.5 rounded-lg text-[12.5px] transition ${
                    slug === cat.slug
                      ? "bg-[#FFF7ED] text-[#F96302] font-bold"
                      : "text-[#444] hover:bg-[#fafafa]"
                  }`}
                >
                  {cat.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-bold uppercase text-[#555] mb-2">
              Khoảng giá
            </div>
            <div className="space-y-1.5 text-[12.5px]">
              {[
                { id: "all", label: "Tất cả mức giá" },
                { id: "under150", label: "Dưới 150.000đ" },
                { id: "150to400", label: "150.000đ - 400.000đ" },
                { id: "over400", label: "Trên 400.000đ" },
              ].map((pr) => (
                <label
                  key={pr.id}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="priceRange"
                    checked={priceRange === pr.id}
                    onChange={() => setPriceRange(pr.id)}
                    className="accent-[#F96302]"
                  />
                  <span>{pr.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-bold uppercase text-[#555] mb-2">
              Nhãn nổi bật
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["all", "Mới", "Xu hướng", "Bán chạy"].map((tg) => (
                <button
                  key={tg}
                  type="button"
                  onClick={() => setTagFilter(tg)}
                  className={`px-2.5 py-1 rounded-full text-xs border cursor-pointer ${
                    tagFilter === tg
                      ? "border-[#F96302] bg-[#F96302] text-white font-bold"
                      : "border-[#ddd] text-[#555]"
                  }`}
                >
                  {tg === "all" ? "Tất cả" : tg}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="lg:col-span-9 space-y-3">
          <div className="bg-white rounded-xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-lg font-extrabold text-[#2D2621]">
                {heading}
              </h1>
              <div className="text-xs text-[#777]">
                Tìm thấy <strong>{sorted.length}</strong> sản phẩm phù hợp
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap text-xs">
              <span className="text-[#666] font-semibold">Sắp xếp:</span>
              {[
                { id: "popular", label: "Nổi bật" },
                { id: "discount", label: "Giảm sâu" },
                { id: "price-asc", label: "Giá tăng dần" },
                { id: "price-desc", label: "Giá giảm dần" },
              ].map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setSortBy(st.id)}
                  className={`px-3 py-1.5 rounded-lg border cursor-pointer ${
                    sortBy === st.id
                      ? "border-[#F96302] bg-[#FFF7ED] text-[#F96302] font-bold"
                      : "border-[#e5e7eb] text-[#444]"
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {sorted.length === 0 ? (
            <div className="bg-white rounded-xl p-10 text-center space-y-3">
              <div className="text-3xl">🍊</div>
              <div className="text-sm font-bold text-[#333]">
                Không tìm thấy sản phẩm phù hợp với bộ lọc
              </div>
              <Link
                href="/category/all"
                className="inline-block px-4 py-2 rounded-lg bg-[#F96302] text-white font-bold text-xs"
              >
                Xem tất cả sản phẩm
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {sorted.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onAddToCart={(item) => addToCart(item)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CategoryPage() {
  return (
    <Suspense
      fallback={
        <div className="fhs-container py-12 text-center text-sm text-[#777]">
          Đang tải danh mục sản phẩm...
        </div>
      }
    >
      <CategoryCatalogContent />
    </Suspense>
  );
}
