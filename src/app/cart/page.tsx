"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingCart, Trash2, Ticket } from "lucide-react";
import { VOUCHERS, formatVND } from "@/components/sites/fahasa/data";
import { useOrangeBook } from "@/components/sites/fahasa/StoreContext";

export default function CartPage() {
  const {
    cart,
    updateQty,
    removeFromCart,
    toggleSelect,
    toggleSelectAll,
    appliedVoucher,
    applyVoucher,
    removeVoucher,
    getCartTotals,
  } = useOrangeBook();

  const [voucherInput, setVoucherInput] = useState("");
  const allSelected = cart.length > 0 && cart.every((c) => c.selected);
  const { selectedItems, subtotal, discount, effectiveShip, total } =
    getCartTotals();

  return (
    <div className="fhs-container px-2 sm:px-3 xl:px-0 py-5 space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h1 className="text-xl font-extrabold text-[#2D2621]">
          GIỎ HÀNG ({cart.reduce((acc, c) => acc + c.qty, 0)} sản phẩm)
        </h1>
        <Link
          href="/category/all"
          className="text-sm font-bold text-[#F96302] hover:underline"
        >
          ← Tiếp tục mua sắm
        </Link>
      </div>

      {cart.length === 0 ? (
        <div className="bg-white rounded-xl p-12 text-center shadow-sm space-y-4">
          <ShoppingCart className="w-14 h-14 mx-auto text-[#F96302]/40" />
          <div className="text-base font-bold text-[#333]">
            Giỏ hàng của bạn đang trống
          </div>
          <p className="text-xs text-[#777]">
            Hãy khám phá hàng ngàn đầu sách hay và ưu đãi hấp dẫn trên OrangeBook.
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-2.5 rounded-lg bg-[#F96302] hover:bg-[#D94E00] text-white font-bold text-sm"
          >
            Mua sắm ngay
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left Item List */}
          <div className="lg:col-span-8 space-y-3">
            <div className="bg-white rounded-xl px-4 py-3 shadow-sm flex items-center justify-between text-[13.5px] font-bold">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={(e) => toggleSelectAll(e.target.checked)}
                  className="w-4 h-4 accent-[#F96302]"
                />
                <span>Chọn tất cả ({cart.length} sản phẩm)</span>
              </label>
              <span className="hidden sm:inline text-[#777] font-semibold">
                Số lượng & Thành tiền
              </span>
            </div>

            <div className="bg-white rounded-xl divide-y divide-[#f5ebe0] shadow-sm">
              {cart.map(({ product, qty, selected }) => (
                <div
                  key={product.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center gap-4"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => toggleSelect(product.id)}
                      className="w-4 h-4 accent-[#F96302] shrink-0"
                    />
                    <Link href={`/product/${product.id}`} className="shrink-0">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-16 h-20 object-contain rounded border border-[#f3f3f3]"
                      />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/product/${product.id}`}
                        className="text-sm font-bold text-[#2D2621] hover:text-[#F96302] line-clamp-2"
                      >
                        {product.title}
                      </Link>
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="text-sm font-extrabold text-[#F96302]">
                          {formatVND(product.priceNum)}
                        </span>
                        {product.oldPrice && (
                          <span className="text-xs text-[#888] line-through">
                            {product.oldPrice}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 pl-7 sm:pl-0">
                    <div className="inline-flex items-center border border-[#fed7aa] rounded-lg">
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, -1)}
                        className="px-2.5 py-1 font-bold hover:bg-[#FFF7ED] cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-3 text-xs font-extrabold">{qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, 1)}
                        className="px-2.5 py-1 font-bold hover:bg-[#FFF7ED] cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                    <div className="w-24 text-right text-sm font-black text-[#F96302]">
                      {formatVND(product.priceNum * qty)}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      aria-label={`Xóa ${product.title}`}
                      className="text-[#888] hover:text-[#F96302] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Summary & Vouchers */}
          <aside className="lg:col-span-4 space-y-3">
            <div className="bg-white rounded-xl p-4 shadow-sm space-y-3">
              <div className="flex items-center gap-1.5 font-extrabold text-sm text-[#2D2621]">
                <Ticket className="w-4 h-4 text-[#F96302]" />
                <span>Khuyến mãi & Mã giảm giá</span>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={voucherInput}
                  onChange={(e) => setVoucherInput(e.target.value)}
                  placeholder="Nhập mã (VD: ORANGE50)"
                  className="flex-1 rounded-lg border border-[#E2D9D0] px-3 py-1.5 text-xs outline-none focus:border-[#F96302]"
                />
                <button
                  type="button"
                  onClick={() => applyVoucher(voucherInput)}
                  className="px-3 py-1.5 rounded-lg bg-[#F96302] text-white font-bold text-xs cursor-pointer"
                >
                  Áp dụng
                </button>
              </div>

              <div className="space-y-1.5">
                {VOUCHERS.map((v) => {
                  const active = appliedVoucher?.code === v.code;
                  return (
                    <div
                      key={v.code}
                      className={`flex items-center justify-between p-2 rounded-lg border text-xs ${
                        active
                          ? "border-[#F96302] bg-[#FFF7ED]"
                          : "border-[#f0f0f0]"
                      }`}
                    >
                      <div>
                        <strong className="text-[#EA580C]">{v.code}</strong> ·{" "}
                        {v.title}
                      </div>
                      {active ? (
                        <button
                          type="button"
                          onClick={removeVoucher}
                          className="text-[#C2410C] font-bold cursor-pointer"
                        >
                          Bỏ
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => applyVoucher(v.code)}
                          className="text-[#F96302] font-bold cursor-pointer"
                        >
                          Chọn
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm space-y-3">
              <div className="flex justify-between text-[13px] text-[#555]">
                <span>Tạm tính ({selectedItems.length} món)</span>
                <strong>{formatVND(subtotal)}</strong>
              </div>
              <div className="flex justify-between text-[13px] text-[#555]">
                <span>Giảm giá voucher</span>
                <strong className="text-[#15803D]">-{formatVND(discount)}</strong>
              </div>
              <div className="flex justify-between text-[13px] text-[#555]">
                <span>Phí vận chuyển dự kiến</span>
                <strong>
                  {effectiveShip === 0 && selectedItems.length > 0
                    ? "Miễn phí"
                    : formatVND(effectiveShip)}
                </strong>
              </div>
              <div className="pt-3 border-t border-[#ffedd5] flex justify-between items-baseline">
                <span className="font-bold text-sm">Tổng thanh toán</span>
                <span className="text-xl font-black text-[#F96302]">
                  {formatVND(total)}
                </span>
              </div>

              {selectedItems.length > 0 ? (
                <Link
                  href="/checkout"
                  className="block w-full text-center py-3 rounded-lg bg-[#F96302] hover:bg-[#D94E00] text-white font-extrabold text-sm"
                >
                  THANH TOÁN ({selectedItems.length})
                </Link>
              ) : (
                <button
                  type="button"
                  disabled
                  className="w-full py-3 rounded-lg bg-[#F96302] opacity-40 text-white font-extrabold text-sm"
                >
                  THANH TOÁN (0)
                </button>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
