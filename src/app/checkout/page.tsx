"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Truck, CreditCard, MapPin } from "lucide-react";
import { formatVND } from "@/components/sites/fahasa/data";
import {
  useOrangeBook,
  type OrderRecord,
} from "@/components/sites/fahasa/StoreContext";

export default function CheckoutPage() {
  const {
    user,
    addresses,
    demoLogin,
    applyVoucher,
    getCartTotals,
    placeOrder,
  } = useOrangeBook();

  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];

  const [name, setName] = useState(user?.name || defaultAddr?.name || "");
  const [phone, setPhone] = useState(user?.phone || defaultAddr?.phone || "");
  const [address, setAddress] = useState(
    defaultAddr?.address || "60-62 Lê Lợi, Phường Bến Nghé, Quận 1, TP. HCM"
  );
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">(
    "standard"
  );
  const [paymentMethod, setPaymentMethod] = useState("Thanh toán khi nhận hàng (COD)");
  const [voucherCode, setVoucherCode] = useState("");
  const [note, setNote] = useState("");
  const [needInvoice, setNeedInvoice] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const shipCost = shippingMethod === "express" ? 45000 : 30000;
  const { selectedItems, subtotal, discount, effectiveShip, total } =
    getCartTotals(shipCost);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim()) return;
    const order = placeOrder({
      address: `${name.trim()} (${phone.trim()}) - ${address.trim()}`,
      shipping:
        shippingMethod === "express"
          ? "Giao nhanh Hỏa Tốc 2H"
          : "Giao hàng tiêu chuẩn",
      shippingCost: shipCost,
      payment: paymentMethod,
    });
    if (order) {
      setConfirmedOrder(order);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="fhs-container px-2 sm:px-3 xl:px-0 py-8">
        <div className="max-w-[660px] mx-auto bg-white rounded-2xl p-6 sm:p-8 shadow-sm text-center space-y-4">
          <CheckCircle2 className="w-16 h-16 mx-auto text-[#F96302]" />
          <h1 className="text-2xl font-black text-[#2D2621]">
            Đặt hàng thành công!
          </h1>
          <p className="text-sm text-[#555]">
            Cảm ơn bạn đã mua sắm tại <strong>OrangeBook.vn</strong>. Mã đơn
            hàng của bạn là{" "}
            <strong className="text-[#F96302]">#{confirmedOrder.id}</strong>.
          </p>

          <div className="bg-[#FFFBF5] rounded-xl border border-[#ffedd5] p-4 text-left text-[13px] space-y-1.5">
            <div>
              <strong>Người nhận & Địa chỉ:</strong> {confirmedOrder.address}
            </div>
            <div>
              <strong>Vận chuyển:</strong> {confirmedOrder.shipping}
            </div>
            <div>
              <strong>Thanh toán:</strong> {confirmedOrder.payment}
            </div>
            <div>
              <strong>Tổng thanh toán:</strong>{" "}
              <span className="text-[#F96302] font-extrabold">
                {formatVND(confirmedOrder.total)}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              href="/profile?tab=orders"
              className="px-6 py-2.5 rounded-lg border-2 border-[#F96302] text-[#F96302] hover:bg-[#FFF7ED] font-bold text-sm"
            >
              Xem đơn hàng của tôi
            </Link>
            <Link
              href="/"
              className="px-6 py-2.5 rounded-lg bg-[#F96302] hover:bg-[#D94E00] text-white font-bold text-sm"
            >
              Tiếp tục mua sắm
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fhs-container px-2 sm:px-3 xl:px-0 py-4 space-y-4">
      {/* 3-Step Progress Bar */}
      <div className="bg-white rounded-xl p-3 sm:p-4 shadow-sm flex items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-bold">
        <Link href="/cart" className="text-[#15803D]">
          ✓ 1. Giỏ hàng
        </Link>
        <span className="text-[#ccc]">→</span>
        <span className="text-[#F96302]">● 2. Địa chỉ & Thanh toán</span>
        <span className="text-[#ccc]">→</span>
        <span className="text-[#999]">3. Hoàn tất</span>
      </div>

      {selectedItems.length === 0 ? (
        <div className="bg-white rounded-xl p-10 text-center shadow-sm space-y-3">
          <div className="text-4xl">📦</div>
          <div className="text-sm font-bold text-[#333]">
            Chưa có sản phẩm nào được chọn để thanh toán
          </div>
          <Link
            href="/cart"
            className="inline-block px-5 py-2.5 rounded-lg bg-[#F96302] text-white font-bold text-xs"
          >
            Quay lại giỏ hàng
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handlePlaceOrder}
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
        >
          <div className="lg:col-span-8 space-y-4">
            {/* Shipping Address */}
            <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-[#ffedd5] pb-2">
                <h2 className="flex items-center gap-2 font-extrabold text-[15px] text-[#2D2621]">
                  <MapPin className="w-4 h-4 text-[#F96302]" />
                  <span>1. Địa chỉ giao hàng</span>
                </h2>
                {!user && (
                  <button
                    type="button"
                    onClick={() => {
                      demoLogin();
                      if (defaultAddr) {
                        setName(defaultAddr.name);
                        setPhone(defaultAddr.phone);
                        setAddress(defaultAddr.address);
                      }
                    }}
                    className="text-xs font-bold text-[#F96302] hover:underline cursor-pointer"
                  >
                    Điền nhanh bằng TK Demo
                  </button>
                )}
              </div>

              {user && addresses.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {addresses.map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => {
                        setName(a.name);
                        setPhone(a.phone);
                        setAddress(a.address);
                      }}
                      className={`text-left p-2.5 rounded-lg border text-xs cursor-pointer hover:border-[#F96302] ${
                        address === a.address
                          ? "border-[#F96302] bg-[#FFF7ED]"
                          : "border-[#e5e7eb]"
                      }`}
                    >
                      <div className="font-bold text-[#2D2621]">
                        {a.name} · {a.phone}
                      </div>
                      <div className="text-[#666] mt-0.5 line-clamp-2">
                        {a.address}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
                <div>
                  <label className="block text-xs font-bold text-[#555] mb-1">
                    Họ và tên người nhận *
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className="w-full rounded-lg border border-[#ddd] px-3 py-2 outline-none focus:border-[#F96302]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#555] mb-1">
                    Số điện thoại *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0909 123 456"
                    className="w-full rounded-lg border border-[#ddd] px-3 py-2 outline-none focus:border-[#F96302]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#555] mb-1">
                    Địa chỉ nhận hàng *
                  </label>
                  <input
                    required
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/TP"
                    className="w-full rounded-lg border border-[#ddd] px-3 py-2 outline-none focus:border-[#F96302]"
                  />
                </div>
              </div>
            </div>

            {/* Shipping Method */}
            <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm space-y-3">
              <h2 className="flex items-center gap-2 font-extrabold text-[15px] text-[#2D2621] border-b border-[#ffedd5] pb-2">
                <Truck className="w-4 h-4 text-[#F96302]" />
                <span>2. Phương thức vận chuyển</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
                <label
                  className={`p-3 rounded-lg border flex items-start gap-2.5 cursor-pointer ${
                    shippingMethod === "standard"
                      ? "border-[#F96302] bg-[#FFF7ED]"
                      : "border-[#e5e7eb]"
                  }`}
                >
                  <input
                    type="radio"
                    name="ship"
                    checked={shippingMethod === "standard"}
                    onChange={() => setShippingMethod("standard")}
                    className="mt-1 accent-[#F96302]"
                  />
                  <div>
                    <div className="font-bold">Giao hàng tiêu chuẩn</div>
                    <div className="text-xs text-[#666]">
                      30.000đ (Miễn phí đơn từ 500K)
                    </div>
                  </div>
                </label>

                <label
                  className={`p-3 rounded-lg border flex items-start gap-2.5 cursor-pointer ${
                    shippingMethod === "express"
                      ? "border-[#F96302] bg-[#FFF7ED]"
                      : "border-[#e5e7eb]"
                  }`}
                >
                  <input
                    type="radio"
                    name="ship"
                    checked={shippingMethod === "express"}
                    onChange={() => setShippingMethod("express")}
                    className="mt-1 accent-[#F96302]"
                  />
                  <div>
                    <div className="font-bold">Giao nhanh Hỏa Tốc 2H</div>
                    <div className="text-xs text-[#666]">
                      45.000đ nội thành TP.HCM & HN
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm space-y-3">
              <h2 className="flex items-center gap-2 font-extrabold text-[15px] text-[#2D2621] border-b border-[#ffedd5] pb-2">
                <CreditCard className="w-4 h-4 text-[#F96302]" />
                <span>3. Phương thức thanh toán</span>
              </h2>

              <div className="space-y-2 text-[13px]">
                {[
                  "Thanh toán khi nhận hàng (COD)",
                  "Ví điện tử MoMo",
                  "Ví ZaloPay",
                  "VNPAY-QR / Thẻ ATM nội địa",
                ].map((method) => (
                  <label
                    key={method}
                    className={`flex items-center gap-2.5 p-2.5 rounded-lg border cursor-pointer ${
                      paymentMethod === method
                        ? "border-[#F96302] bg-[#FFF7ED]"
                        : "border-[#ececec]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="pay"
                      checked={paymentMethod === method}
                      onChange={() => setPaymentMethod(method)}
                      className="accent-[#F96302]"
                    />
                    <span className="font-semibold">{method}</span>
                  </label>
                ))}
              </div>

              <div className="pt-2 space-y-2 text-xs">
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ghi chú cho người giao hàng (không bắt buộc)..."
                  className="w-full rounded-lg border border-[#ddd] px-3 py-2 outline-none focus:border-[#F96302]"
                />
                <label className="flex items-center gap-2 cursor-pointer text-[#555]">
                  <input
                    type="checkbox"
                    checked={needInvoice}
                    onChange={(e) => setNeedInvoice(e.target.checked)}
                    className="accent-[#F96302]"
                  />
                  Xuất hóa đơn GTGT cho đơn hàng này
                </label>
              </div>
            </div>
          </div>

          {/* Right Summary */}
          <aside className="lg:col-span-4 bg-white rounded-xl p-4 sm:p-5 shadow-sm space-y-3">
            <h2 className="font-extrabold text-sm text-[#2D2621] border-b border-[#ffedd5] pb-2">
              Đơn hàng ({selectedItems.length} sản phẩm)
            </h2>

            <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
              {selectedItems.map(({ product, qty }) => (
                <div key={product.id} className="flex justify-between gap-2 text-xs">
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-[#333] line-clamp-2">
                      {product.title}
                    </div>
                    <div className="text-[#888]">SL: {qty}</div>
                  </div>
                  <div className="font-bold text-[#F96302] shrink-0">
                    {formatVND(product.priceNum * qty)}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2 pt-2 border-t border-[#f5f5f5]">
              <input
                type="text"
                value={voucherCode}
                onChange={(e) => setVoucherCode(e.target.value)}
                placeholder="Mã giảm giá..."
                className="flex-1 rounded-lg border border-[#ddd] px-2.5 py-1.5 text-xs outline-none focus:border-[#F96302]"
              />
              <button
                type="button"
                onClick={() => applyVoucher(voucherCode)}
                className="px-3 py-1.5 rounded-lg bg-[#FFF7ED] border border-[#F96302] text-[#F96302] font-bold text-xs cursor-pointer"
              >
                Áp dụng
              </button>
            </div>

            <div className="space-y-1.5 text-[13px] pt-2 border-t border-[#ffedd5]">
              <div className="flex justify-between text-[#555]">
                <span>Tạm tính</span>
                <strong>{formatVND(subtotal)}</strong>
              </div>
              <div className="flex justify-between text-[#555]">
                <span>Giảm giá</span>
                <strong className="text-[#15803D]">-{formatVND(discount)}</strong>
              </div>
              <div className="flex justify-between text-[#555]">
                <span>Phí vận chuyển</span>
                <strong>
                  {effectiveShip === 0 ? "Miễn phí" : formatVND(effectiveShip)}
                </strong>
              </div>
              <div className="flex justify-between items-baseline pt-2 border-t border-[#ffedd5]">
                <span className="font-bold">Tổng thanh toán</span>
                <span className="text-xl font-black text-[#F96302]">
                  {formatVND(total)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-[#F96302] hover:bg-[#D94E00] text-white font-extrabold text-sm cursor-pointer shadow"
            >
              XÁC NHẬN ĐẶT HÀNG
            </button>
          </aside>
        </form>
      )}
    </div>
  );
}
