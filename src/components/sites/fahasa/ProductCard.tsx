"use client";

import React from "react";
import Link from "next/link";
import { Flame, TrendingUp, ShoppingCart } from "lucide-react";
import type { ProductItem } from "./data";

interface ProductCardProps {
  product: ProductItem;
  onAddToCart?: (product: ProductItem) => void;
  showProgressBar?: boolean;
  compact?: boolean;
}

export function ProductCard({
  product,
  onAddToCart,
  showProgressBar = true,
  compact = false,
}: ProductCardProps) {
  const targetHref = `/product/${product.id}`;

  return (
    <div className="group relative flex flex-col bg-white rounded-lg p-2.5 sm:p-3 transition-shadow duration-200 hover:shadow-[0_2px_12px_rgba(249,99,2,0.14)] border border-transparent hover:border-[#fed7aa]">
      {/* Image Container */}
      <Link
        href={targetHref}
        className="relative block aspect-square w-full mb-2.5 flex items-center justify-center overflow-hidden rounded"
      >
        {product.preOrder && (
          <span className="absolute top-1 left-1 z-10 rounded-full bg-[#FFEDD5] px-2 py-0.5 text-[10px] font-bold text-[#C2410C]">
            Sắp Có Hàng
          </span>
        )}
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
        />
        {product.volumeBadge && (
          <span className="absolute bottom-1 right-1 z-10 rounded bg-black/85 px-2.5 py-0.5 text-[11px] font-bold text-white">
            {product.volumeBadge}
          </span>
        )}
      </Link>

      {/* Title with optional inline tag */}
      <Link
        href={targetHref}
        className="text-[13px] leading-[1.38] text-[#333333] hover:text-[#F96302] line-clamp-2 min-h-[36px] mb-1.5"
      >
        {product.tag === "Mới" && (
          <span className="inline-flex items-center mr-1 rounded-[3px] bg-[#F39801] px-1.5 py-[1px] text-[10px] font-bold text-white align-middle">
            Mới
          </span>
        )}
        {product.tag === "Xu hướng" && (
          <span className="inline-flex items-center gap-0.5 mr-1 rounded-[3px] bg-[#EE6C26] px-1.5 py-[1px] text-[10px] font-bold text-white align-middle">
            Xu hướng
            <TrendingUp className="w-2.5 h-2.5" />
          </span>
        )}
        {product.tag === "Bán chạy" && (
          <span className="inline-flex items-center gap-0.5 mr-1 rounded-[3px] bg-[#EE6C26] px-1.5 py-[1px] text-[10px] font-bold text-white align-middle">
            Bán chạy
            <Flame className="w-2.5 h-2.5 fill-yellow-300 text-yellow-200" />
          </span>
        )}
        {product.title}
      </Link>

      {/* Price Row */}
      <div className="mt-auto">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[15px] sm:text-[16px] font-extrabold text-[#F96302] leading-tight">
            {product.price}
          </span>
          {product.discount && (
            <span className="rounded bg-[#F96302] px-1.5 py-0.5 text-[11px] font-bold text-white leading-none">
              {product.discount}
            </span>
          )}
        </div>

        <div className="h-[18px] mt-0.5 flex items-center justify-between">
          {product.oldPrice ? (
            <span className="text-[12px] text-[#888888] line-through">
              {product.oldPrice}
            </span>
          ) : (
            <span />
          )}
          {onAddToCart && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onAddToCart(product);
              }}
              aria-label={`Thêm ${product.title} vào giỏ hàng`}
              title="Thêm vào giỏ hàng"
              className="opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity rounded-full p-1 text-[#F96302] hover:bg-[#FFEDD5] cursor-pointer"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Sold Progress Bar */}
        {showProgressBar && product.soldText && !compact && (
          <div className="relative mt-2 h-[18px] w-full overflow-hidden rounded-full bg-[#FED7AA]">
            <div
              className="h-full rounded-full bg-[#F96302] transition-all duration-300"
              style={{ width: `${Math.max(product.soldPercent ?? 0, 0)}%` }}
            />
            <span className="absolute inset-0 flex items-center justify-center text-[11px] font-semibold text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)]">
              {product.soldText}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
