"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ThumbsUp, BookOpen, MessageCircle } from "lucide-react";
import { useOrangeBook } from "./StoreContext";

export function Footer() {
  const { showToast } = useOrangeBook();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    showToast("Đăng ký nhận bản tin OrangeBook thành công!");
  };

  return (
    <footer className="fhs-container px-2 sm:px-3 xl:px-0 pb-8 pt-2">
      {/* Newsletter Signup Bar */}
      <div className="rounded-t-lg bg-gradient-to-r from-[#EA580C] to-[#F97316] px-4 sm:px-6 py-4 flex flex-col md:flex-row items-center justify-center gap-3 md:gap-5">
        <div className="flex items-center gap-2 text-white font-semibold text-[15px] tracking-wide uppercase">
          <Mail className="w-5 h-5" />
          <span>ĐĂNG KÝ NHẬN BẢN TIN ORANGEBOOK</span>
        </div>

        <form
          onSubmit={handleSubscribe}
          className="w-full max-w-[560px] flex items-center bg-white rounded-md p-1 shadow-sm"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Nhập địa chỉ email của bạn"
            className="flex-1 px-3 py-1.5 text-[13.5px] text-[#333333] placeholder:text-[#999999] outline-none bg-transparent"
          />
          <button
            type="submit"
            className="px-5 py-2 rounded bg-[#2D2621] hover:bg-[#111111] text-white font-bold text-[13.5px] transition-colors shrink-0 cursor-pointer"
          >
            {subscribed ? "Đã đăng ký ✓" : "Đăng ký"}
          </button>
        </form>
      </div>

      {/* Main White Footer Card */}
      <div className="bg-white rounded-b-lg px-5 sm:px-8 pt-8 pb-6 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Company Info & Badges */}
          <div className="lg:col-span-4 lg:border-r border-[#ffedd5] lg:pr-6 space-y-3">
            <Link href="/" className="inline-flex items-center gap-1.5 select-none">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF8A1F] to-[#EA580C] text-white text-xl font-black shadow-sm">
                🍊
              </span>
              <span className="text-[26px] font-black tracking-tight text-[#F96302]">
                Orange<span className="text-[#2D2621]">Book</span>
              </span>
            </Link>

            <div className="text-[12.5px] text-[#444444] leading-[1.6] space-y-1">
              <p>Lầu 5, 387-389 Hai Bà Trưng, Phường Xuân Hoà, TP HCM</p>
              <p>Công Ty Cổ Phần Phát Hành Sách TP HCM - ORANGEBOOK</p>
              <p>60 - 62 Lê Lợi, Phường Sài Gòn, TP. HCM, Việt Nam</p>
            </div>

            <p className="text-[12.5px] text-[#444444] leading-[1.6]">
              OrangeBook.vn nhận đặt hàng trực tuyến và giao hàng tận nơi. KHÔNG hỗ
              trợ đặt mua và nhận hàng trực tiếp tại văn phòng cũng như tất cả
              Hệ Thống OrangeBook trên toàn quốc.
            </p>

            <div>
              <img
                src="/sites/fahasa/footer/bo-cong-thuong.png"
                alt="Đã thông báo Bộ Công Thương"
                className="h-[34px] w-auto object-contain"
              />
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              {["f", "ig", "yt", "t", "x", "p"].map((soc) => (
                <Link
                  key={soc}
                  href="/"
                  aria-label={`OrangeBook ${soc}`}
                  className="w-8 h-8 rounded-full bg-[#666666] hover:bg-[#F96302] text-white text-[12px] font-bold flex items-center justify-center uppercase transition-colors"
                >
                  {soc}
                </Link>
              ))}
            </div>

            {/* App Store Badges */}
            <div className="flex items-center gap-3 pt-2">
              <img
                src="/sites/fahasa/footer/android.png"
                alt="Google Play"
                className="h-[34px] w-auto object-contain"
              />
              <img
                src="/sites/fahasa/footer/appstore.png"
                alt="App Store"
                className="h-[34px] w-auto object-contain"
              />
            </div>
          </div>

          {/* Right Columns */}
          <div className="lg:col-span-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <h3 className="text-[14.5px] font-extrabold text-[#222222] uppercase mb-3">
                  DỊCH VỤ
                </h3>
                <ul className="space-y-2.5 text-[13px] text-[#444444]">
                  <li>
                    <Link href="/category/all" className="hover:text-[#F96302] transition-colors">
                      Tất cả sản phẩm
                    </Link>
                  </li>
                  <li>
                    <Link href="/category/flash-sale" className="hover:text-[#F96302] transition-colors">
                      Flash Sale mỗi ngày
                    </Link>
                  </li>
                  <li>
                    <Link href="/profile?tab=vouchers" className="hover:text-[#F96302] transition-colors">
                      Kho mã giảm giá
                    </Link>
                  </li>
                  <li>
                    <Link href="/category/van-hoc" className="hover:text-[#F96302] transition-colors">
                      Giới thiệu OrangeBook
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[14.5px] font-extrabold text-[#222222] uppercase mb-3">
                  HỖ TRỢ
                </h3>
                <ul className="space-y-2.5 text-[13px] text-[#444444]">
                  <li>
                    <Link href="/cart" className="hover:text-[#F96302] transition-colors">
                      Giỏ hàng của bạn
                    </Link>
                  </li>
                  <li>
                    <Link href="/checkout" className="hover:text-[#F96302] transition-colors">
                      Thanh toán & Giao hàng
                    </Link>
                  </li>
                  <li>
                    <Link href="/profile?tab=orders" className="hover:text-[#F96302] transition-colors">
                      Tra cứu đơn hàng
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[14.5px] font-extrabold text-[#222222] uppercase mb-3">
                  TÀI KHOẢN CỦA TÔI
                </h3>
                <ul className="space-y-2.5 text-[13px] text-[#444444]">
                  <li>
                    <Link href="/auth" className="hover:text-[#F96302] transition-colors">
                      Đăng nhập/Tạo mới tài khoản
                    </Link>
                  </li>
                  <li>
                    <Link href="/profile?tab=addresses" className="hover:text-[#F96302] transition-colors">
                      Thay đổi địa chỉ khách hàng
                    </Link>
                  </li>
                  <li>
                    <Link href="/profile" className="hover:text-[#F96302] transition-colors">
                      Chi tiết tài khoản
                    </Link>
                  </li>
                  <li>
                    <Link href="/profile?tab=orders" className="hover:text-[#F96302] transition-colors">
                      Lịch sử mua hàng
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* LIÊN HỆ Row */}
            <div>
              <h3 className="text-[14.5px] font-extrabold text-[#222222] uppercase mb-2.5">
                LIÊN HỆ
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px] text-[#444444]">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#333] shrink-0" />
                  <span>60-62 Lê Lợi, Q.1, TP. HCM</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-[#333] shrink-0" />
                  <span>cskh@orangebook.vn</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-[#333] shrink-0" />
                  <span>1900 6868</span>
                </div>
              </div>
            </div>

            {/* Shipping Partner Logos */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 items-center pt-2">
              <img
                src="/sites/fahasa/footer/ghn.png"
                alt="Giao Hàng Nhanh"
                className="h-[34px] w-auto object-contain mx-auto sm:mx-0"
              />
              <img
                src="/sites/fahasa/footer/viettel-post.png"
                alt="Viettel Post"
                className="h-[34px] w-auto object-contain mx-auto sm:mx-0"
              />
              <img
                src="/sites/fahasa/footer/spx.png"
                alt="SPX Express"
                className="h-[34px] w-auto object-contain mx-auto sm:mx-0"
              />
              <img
                src="/sites/fahasa/footer/vnpost.png"
                alt="VNPost"
                className="h-[34px] w-auto object-contain mx-auto sm:mx-0"
              />
            </div>

            {/* Payment Partner Logos */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 items-center pt-1">
              <img
                src="/sites/fahasa/footer/vnpay.png"
                alt="VNPAY"
                className="h-[34px] w-auto object-contain mx-auto sm:mx-0"
              />
              <img
                src="/sites/fahasa/footer/momo.png"
                alt="MoMo"
                className="h-[40px] w-auto object-contain mx-auto sm:mx-0"
              />
              <img
                src="/sites/fahasa/footer/shopeepay.png"
                alt="ShopeePay"
                className="h-[36px] w-auto object-contain mx-auto sm:mx-0"
              />
              <img
                src="/sites/fahasa/footer/zalopay.png"
                alt="ZaloPay"
                className="h-[32px] w-auto object-contain mx-auto sm:mx-0"
              />
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 pt-4 border-t border-[#f0f0f0] text-center text-[12px] text-[#999999]">
          © 2026 OrangeBook.vn — Hệ thống nhà sách trực tuyến sắc cam năng động.
        </div>
      </div>

      {/* Floating Right Quick Action Bar */}
      <div className="hidden xl:flex fixed right-3 top-1/3 z-30 flex-col bg-[#7A7E7F] text-white rounded-lg overflow-hidden shadow-lg">
        <Link
          href="/category/all"
          title="Xu hướng mua sắm"
          className="p-2.5 hover:bg-[#F96302] transition-colors border-b border-white/15"
        >
          <ThumbsUp className="w-5 h-5" />
        </Link>
        <Link
          href="/category/van-hoc"
          title="Tủ sách nổi bật"
          className="p-2.5 hover:bg-[#F96302] transition-colors"
        >
          <BookOpen className="w-5 h-5" />
        </Link>
      </div>

      {/* Bottom-right Floating Chat Button */}
      <button
        type="button"
        onClick={() => showToast("Hỗ trợ trực tuyến OrangeBook sẵn sàng 24/7 (Hotline: 1900 6868)")}
        aria-label="Hỗ trợ trực tuyến OrangeBook"
        title="Hỗ trợ trực tuyến OrangeBook"
        className="fixed right-4 bottom-4 z-30 w-12 h-12 rounded-full bg-white border-2 border-[#F96302] shadow-lg flex items-center justify-center text-[#F96302] hover:scale-105 transition-transform cursor-pointer"
      >
        <MessageCircle className="w-6 h-6 fill-[#F96302]/15" />
      </button>
    </footer>
  );
}
