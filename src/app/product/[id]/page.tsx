"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ShoppingCart,
  Heart,
  Star,
  BookOpen,
  Truck,
  RotateCcw,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  ALL_PRODUCTS,
  VOUCHERS,
  formatVND,
  getProductById,
} from "@/components/sites/fahasa/data";
import { ProductCard } from "@/components/sites/fahasa/ProductCard";
import { useOrangeBook } from "@/components/sites/fahasa/StoreContext";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const {
    addToCart,
    applyVoucher,
    toggleWishlist,
    isWishlisted,
    customReviews,
    addReview,
    user,
  } = useOrangeBook();

  const product = getProductById(params.id) || ALL_PRODUCTS[0];
  const wished = isWishlisted(product.id);

  const [galleryTab, setGalleryTab] = useState<"front" | "back">("front");
  const [sampleOpen, setSampleOpen] = useState(false);
  const [qty, setQty] = useState(1);
  const [reviewStars, setReviewStars] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  const combinedReviews = [
    ...(customReviews[product.id] || []),
    ...(product.reviews || []),
  ];
  const avgRating = combinedReviews.length
    ? (
        combinedReviews.reduce((acc, r) => acc + r.rating, 0) /
        combinedReviews.length
      ).toFixed(1)
    : "5.0";

  const relatedProducts = ALL_PRODUCTS.filter((p) => p.id !== product.id).slice(
    0,
    5
  );

  const handleBuyNow = () => {
    addToCart(product, qty, true);
    router.push("/checkout");
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    addReview(product.id, {
      user: user ? user.name : "Độc giả OrangeBook",
      date: "14/12/2026",
      rating: reviewStars,
      comment: reviewComment.trim(),
    });
    setReviewComment("");
  };

  return (
    <div className="fhs-container px-2 sm:px-3 xl:px-0 py-4 space-y-4">
      {/* Breadcrumb */}
      <nav className="text-[12.5px] text-[#666] flex items-center gap-1.5 flex-wrap">
        <Link href="/" className="hover:text-[#F96302]">
          Trang chủ
        </Link>
        <span>›</span>
        <Link
          href={`/category/${product.categorySlug || "all"}`}
          className="hover:text-[#F96302]"
        >
          {product.categoryLabel || "Danh mục"}
        </Link>
        <span>›</span>
        <span className="text-[#2D2621] font-semibold truncate max-w-[340px]">
          {product.title}
        </span>
      </nav>

      {/* Main Product Card */}
      <section className="bg-white rounded-xl p-4 sm:p-6 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Gallery & CTA */}
        <div className="lg:col-span-5 space-y-4">
          <div className="aspect-square max-w-[380px] mx-auto rounded-xl border border-[#ffedd5] bg-[#FFFBF5] p-4 flex items-center justify-center overflow-hidden">
            {galleryTab === "front" ? (
              <img
                src={product.image}
                alt={product.title}
                className="max-h-full max-w-full object-contain"
              />
            ) : (
              <div className="w-full h-full rounded-lg bg-[#2D2621] text-white p-5 flex flex-col justify-between">
                <div className="text-xs font-bold uppercase text-[#FB923C]">
                  Thông tin bìa sau & Tóm tắt
                </div>
                <p className="text-[13px] leading-relaxed text-white/90">
                  {product.description}
                </p>
                <div className="border-t border-white/20 pt-2 flex justify-between text-xs text-white/75">
                  <span>SKU: {product.id.toUpperCase()}</span>
                  <span>{product.publisher}</span>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setGalleryTab("front")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                galleryTab === "front"
                  ? "border-[#F96302] bg-[#FFF7ED] text-[#F96302]"
                  : "border-[#e5e7eb] text-[#555]"
              }`}
            >
              Bìa trước
            </button>
            <button
              type="button"
              onClick={() => setGalleryTab("back")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                galleryTab === "back"
                  ? "border-[#F96302] bg-[#FFF7ED] text-[#F96302]"
                  : "border-[#e5e7eb] text-[#555]"
              }`}
            >
              Bìa sau
            </button>
            <button
              type="button"
              onClick={() => setSampleOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold border border-[#F96302] text-[#F96302] hover:bg-[#FFF7ED] cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Đọc thử
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => addToCart(product, qty)}
              className="flex items-center justify-center gap-1.5 py-3 rounded-lg border-2 border-[#F96302] text-[#F96302] hover:bg-[#FFF7ED] font-extrabold text-[13.5px] cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              Thêm vào giỏ hàng
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="py-3 rounded-lg bg-[#F96302] hover:bg-[#D94E00] text-white font-extrabold text-[13.5px] cursor-pointer shadow-sm"
            >
              Mua ngay
            </button>
          </div>

          <div className="bg-[#FFF7ED] rounded-lg p-3 space-y-2 text-xs text-[#7C2D12]">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#F96302] shrink-0" />
              <span>
                <strong>Giao hàng hỏa tốc 2H</strong> nội thành TP.HCM & Hà Nội
              </span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-[#F96302] shrink-0" />
              <span>
                <strong>Đổi trả miễn phí 30 ngày</strong> nếu lỗi từ nhà xuất bản
              </span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#F96302] shrink-0" />
              <span>
                <strong>Cam kết sách thật 100%</strong> phát hành chính hãng
              </span>
            </div>
          </div>
        </div>

        {/* Right Product Details */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className="px-2 py-0.5 rounded bg-[#FFEDD5] text-[#C2410C] text-xs font-bold">
                  {product.categoryLabel}
                </span>
                {product.preOrder ? (
                  <span className="px-2 py-0.5 rounded bg-[#FEF3C7] text-[#B45309] text-xs font-bold">
                    Sắp có hàng
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded bg-[#DCFCE7] text-[#15803D] text-xs font-bold">
                    Còn hàng
                  </span>
                )}
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#2D2621] leading-snug">
                {product.title}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                wished
                  ? "border-[#F96302] bg-[#FFF7ED] text-[#F96302]"
                  : "border-[#ddd] text-[#666] hover:border-[#F96302]"
              }`}
            >
              <Heart
                className={`w-4 h-4 ${wished ? "fill-[#F96302] text-[#F96302]" : ""}`}
              />
              {wished ? "Đã thích" : "Yêu thích"}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-1.5 gap-x-4 text-[13px] text-[#555]">
            <div>
              Nhà cung cấp:{" "}
              <strong className="text-[#2D2621]">{product.supplier}</strong>
            </div>
            <div>
              Tác giả:{" "}
              <strong className="text-[#2D2621]">{product.author}</strong>
            </div>
            <div>
              Nhà xuất bản:{" "}
              <strong className="text-[#2D2621]">{product.publisher}</strong>
            </div>
            <div>
              Hình thức bìa:{" "}
              <strong className="text-[#2D2621]">{product.coverType}</strong>
            </div>
          </div>

          <div className="flex items-center gap-3 text-[13px]">
            <span className="inline-flex items-center gap-1 text-[#F59E0B] font-bold">
              <Star className="w-4 h-4 fill-[#F59E0B]" />
              {avgRating}
            </span>
            <span className="text-[#888]">({combinedReviews.length} đánh giá)</span>
            <span className="text-[#ccc]">|</span>
            <span className="text-[#555]">{product.soldText || "Đã bán 100+"}</span>
          </div>

          <div className="bg-[#FFFBF5] rounded-xl p-4 border border-[#ffedd5] flex items-baseline gap-3 flex-wrap">
            <span className="text-2xl sm:text-3xl font-black text-[#F96302]">
              {formatVND(product.priceNum)}
            </span>
            {product.oldPrice && (
              <span className="text-base text-[#888] line-through">
                {product.oldPrice}
              </span>
            )}
            {product.discount && (
              <span className="px-2 py-0.5 rounded bg-[#F96302] text-white text-xs font-extrabold">
                {product.discount}
              </span>
            )}
          </div>

          {/* Clickable Vouchers */}
          <div>
            <div className="text-xs font-bold text-[#333] mb-2">
              Mã giảm giá ưu đãi (Bấm để áp dụng vào giỏ hàng):
            </div>
            <div className="flex flex-wrap gap-2">
              {VOUCHERS.map((v) => (
                <button
                  key={v.code}
                  type="button"
                  onClick={() => applyVoucher(v.code)}
                  className="px-3 py-1.5 rounded-lg border border-dashed border-[#F96302] bg-[#FFF7ED] hover:bg-[#F96302] text-[#C2410C] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  {v.code} · {v.title}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Stepper */}
          <div className="flex items-center gap-4 pt-2">
            <span className="text-sm font-bold text-[#333]">Số lượng:</span>
            <div className="inline-flex items-center border border-[#E2D9D0] rounded-lg bg-white">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-9 h-9 font-bold hover:bg-[#FFF7ED] cursor-pointer"
              >
                -
              </button>
              <span className="w-10 text-center font-extrabold text-sm">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="w-9 h-9 font-bold hover:bg-[#FFF7ED] cursor-pointer"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Specs & Description */}
      <section className="bg-white rounded-xl p-4 sm:p-6 shadow-sm space-y-5">
        <div>
          <h2 className="text-base font-extrabold text-[#2D2621] pb-2 mb-3 border-b border-[#ffedd5]">
            Thông tin chi tiết
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-[13px]">
            <div className="flex justify-between py-1.5 border-b border-[#f5f5f5]">
              <span className="text-[#777]">Mã hàng</span>
              <span className="font-semibold">{product.id.toUpperCase()}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#f5f5f5]">
              <span className="text-[#777]">Tác giả</span>
              <span className="font-semibold">{product.author}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#f5f5f5]">
              <span className="text-[#777]">Nhà xuất bản</span>
              <span className="font-semibold">{product.publisher}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#f5f5f5]">
              <span className="text-[#777]">Năm xuất bản</span>
              <span className="font-semibold">{product.publishYear}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#f5f5f5]">
              <span className="text-[#777]">Số trang</span>
              <span className="font-semibold">{product.pages}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#f5f5f5]">
              <span className="text-[#777]">Hình thức</span>
              <span className="font-semibold">{product.coverType}</span>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-base font-extrabold text-[#2D2621] pb-2 mb-3 border-b border-[#ffedd5]">
            Mô tả sản phẩm
          </h2>
          <p className="text-[14px] text-[#444] leading-relaxed">
            {product.description}
          </p>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-white rounded-xl p-4 sm:p-6 shadow-sm space-y-5">
        <h2 className="text-base font-extrabold text-[#2D2621]">
          Đánh giá sản phẩm ({combinedReviews.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-4 bg-[#FFFBF5] p-4 rounded-xl border border-[#ffedd5] text-center">
            <div className="text-4xl font-black text-[#F96302]">
              {avgRating}
              <span className="text-lg text-[#777]">/5</span>
            </div>
            <div className="flex justify-center gap-0.5 my-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
              ))}
            </div>
            <div className="text-xs text-[#666]">
              ({combinedReviews.length} nhận xét từ độc giả)
            </div>
          </div>

          <form
            onSubmit={handleReviewSubmit}
            className="md:col-span-8 space-y-3 bg-[#fafafa] p-4 rounded-xl border border-[#ececec]"
          >
            <div className="text-xs font-bold text-[#333]">
              Viết đánh giá của bạn:
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setReviewStars(st)}
                  className="cursor-pointer"
                >
                  <Star
                    className={`w-5 h-5 ${
                      st <= reviewStars
                        ? "fill-[#F59E0B] text-[#F59E0B]"
                        : "text-[#ddd]"
                    }`}
                  />
                </button>
              ))}
              <span className="text-xs text-[#666] ml-2">({reviewStars} sao)</span>
            </div>
            <textarea
              required
              rows={2}
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder="Chia sẻ cảm nhận của bạn về sản phẩm này..."
              className="w-full rounded-lg border border-[#ddd] bg-white p-2.5 text-[13px] outline-none focus:border-[#F96302]"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#F96302] hover:bg-[#D94E00] text-white font-bold text-xs cursor-pointer"
            >
              Gửi đánh giá
            </button>
          </form>
        </div>

        <div className="divide-y divide-[#f2f2f2]">
          {combinedReviews.map((r, i) => (
            <div key={i} className="py-3 flex flex-col sm:flex-row gap-2">
              <div className="sm:w-44 shrink-0">
                <div className="font-bold text-[13px]">{r.user}</div>
                <div className="text-[11.5px] text-[#888]">{r.date}</div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-0.5 mb-1">
                  {Array.from({ length: r.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]"
                    />
                  ))}
                </div>
                <p className="text-[13px] text-[#444]">{r.comment}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products */}
      <section className="bg-white rounded-xl p-4 sm:p-5 shadow-sm">
        <h2 className="text-base font-extrabold text-[#2D2621] mb-3">
          Sản phẩm liên quan
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {relatedProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onAddToCart={(item) => addToCart(item)}
            />
          ))}
        </div>
      </section>

      {/* Read Sample Modal */}
      {sampleOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-[580px] w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#FFF7ED] border-b border-[#ffedd5]">
              <h3 className="font-extrabold text-[15px] text-[#7C2D12]">
                Đọc thử: {product.title}
              </h3>
              <button
                type="button"
                onClick={() => setSampleOpen(false)}
                className="text-[#7C2D12] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto text-sm text-[#333] leading-relaxed space-y-3">
              <div className="text-xs font-bold uppercase text-[#F96302]">
                Chương 1 · Trích đoạn giới thiệu
              </div>
              <p>{product.description}</p>
              <p className="italic text-[#555] bg-[#FFFBF5] p-3 rounded-lg border border-[#ffedd5]">
                &ldquo;Mỗi trang sách mở ra một chân trời tri thức mới. Tác giả{" "}
                {product.author} dẫn dắt người đọc qua từng cung bậc cảm xúc tinh tế
                và sâu sắc...&rdquo;
              </p>
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setSampleOpen(false);
                    handleBuyNow();
                  }}
                  className="px-4 py-2 rounded-lg bg-[#F96302] text-white font-bold text-xs cursor-pointer"
                >
                  Mua bản đầy đủ ({formatVND(product.priceNum)})
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
