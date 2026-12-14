"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutGrid,
  ChevronDown,
  Search,
  Bell,
  ShoppingCart,
  User,
  X,
  ChevronRight,
  Trash2,
} from "lucide-react";
import { MEGA_MENU_CATEGORIES, ALL_PRODUCTS, formatVND } from "./data";
import { useOrangeBook } from "./StoreContext";

export function Header() {
  const router = useRouter();
  const {
    cart,
    removeFromCart,
    updateQty,
    cartOpen,
    setCartOpen,
    user,
    notifications,
  } = useOrangeBook();

  const [megaOpen, setMegaOpen] = useState(false);
  const [activeCatIndex, setActiveCatIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [lang, setLang] = useState<"VN" | "EN">("VN");
  const [langOpen, setLangOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const searchMatches = searchQuery.trim()
    ? ALL_PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
          (p.author || "").toLowerCase().includes(searchQuery.trim().toLowerCase())
      ).slice(0, 6)
    : [];

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cart.reduce(
    (acc, item) => acc + item.product.priceNum * item.qty,
    0
  );
  const unreadNotifs = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    const q = searchQuery.trim();
    router.push(q ? `/category/all?q=${encodeURIComponent(q)}` : "/category/all");
  };

  return (
    <header className="w-full relative z-40">
      {/* Top Promotional Banner (Desktop) */}
      <div className="hidden md:block w-full bg-[#C2410C]">
        <div className="fhs-container">
          <Link href="/category/flash-sale" className="block w-full">
            <img
              src="/sites/fahasa/banners/top-promo.png"
              alt="OrangeBook Fest - Giảm đến 40%"
              className="w-full h-[60px] object-cover object-center"
            />
          </Link>
        </div>
      </div>

      {/* Desktop Main Header */}
      <div className="hidden md:block w-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
        <div className="fhs-container h-[68px] px-3 xl:px-0 flex items-center justify-between gap-4 relative">
          {/* Logo */}
          <Link
            href="/"
            className="shrink-0 flex items-center gap-1.5 select-none"
            aria-label="OrangeBook.vn"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF8A1F] to-[#EA580C] text-white text-xl font-black shadow-sm">
              🍊
            </span>
            <span className="leading-none">
              <span className="text-[24px] font-black tracking-tight text-[#F96302]">
                Orange
              </span>
              <span className="text-[24px] font-black tracking-tight text-[#2D2621]">
                Book
              </span>
              <span className="text-[11px] font-bold text-[#EA580C] align-top ml-0.5">
                .vn
              </span>
            </span>
          </Link>

          {/* Category Mega-Menu Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMegaOpen((v) => !v)}
              aria-label="Danh mục sản phẩm"
              aria-expanded={megaOpen}
              className="flex items-center gap-1 px-2 py-2 rounded-md text-[#7A7E7F] hover:text-[#F96302] hover:bg-[#FFF7ED] transition-colors cursor-pointer"
            >
              <LayoutGrid className="w-6 h-6 stroke-[1.75]" />
              <ChevronDown className="w-4 h-4" />
            </button>

            {megaOpen && (
              <div className="absolute left-0 top-full pt-2 z-50 w-[840px] max-w-[90vw]">
                <div className="bg-white rounded-lg shadow-[0_8px_30px_rgba(0,0,0,0.16)] border border-[#fed7aa] flex overflow-hidden min-h-[340px]">
                  {/* Left Categories List */}
                  <div className="w-[240px] border-r border-[#ffedd5] py-3 bg-[#FFFBF5]">
                    <div className="px-4 pb-2 text-[14px] font-bold text-[#7A7E7F]">
                      Danh mục sản phẩm
                    </div>
                    {MEGA_MENU_CATEGORIES.map((cat, idx) => (
                      <Link
                        key={cat.name}
                        href={`/category/${cat.slug}`}
                        onClick={() => setMegaOpen(false)}
                        onMouseEnter={() => setActiveCatIndex(idx)}
                        className={`w-full flex items-center justify-between px-4 py-2.5 text-left text-[13.5px] font-semibold transition-colors ${
                          activeCatIndex === idx
                            ? "bg-white text-[#F96302] border-l-[3px] border-[#F96302]"
                            : "text-[#333333] hover:bg-white/70"
                        }`}
                      >
                        <span>{cat.name}</span>
                        <ChevronRight className="w-4 h-4 opacity-50" />
                      </Link>
                    ))}
                  </div>

                  {/* Right Subcategories Panel */}
                  <div className="flex-1 p-5 bg-white">
                    <h3 className="text-[16px] font-bold text-[#333333] mb-4 pb-2 border-b border-[#ffedd5]">
                      {MEGA_MENU_CATEGORIES[activeCatIndex].name}
                    </h3>
                    <div className="grid grid-cols-2 gap-6">
                      {MEGA_MENU_CATEGORIES[activeCatIndex].groups.map((grp) => (
                        <div key={grp.title}>
                          <div className="text-[13px] font-bold uppercase text-[#333333] mb-2">
                            {grp.title}
                          </div>
                          <ul className="space-y-1.5">
                            {grp.items.map((item) => (
                              <li key={item.label}>
                                <Link
                                  href={`/category/${item.slug}`}
                                  onClick={() => setMegaOpen(false)}
                                  className="text-[13px] text-[#666666] hover:text-[#F96302] transition-colors"
                                >
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Search Bar */}
          <div ref={searchRef} className="flex-1 max-w-[565px] relative">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center h-[40px] w-full rounded-lg border border-[#CDCFD0] bg-white pl-4 pr-1 focus-within:border-[#F96302] transition-colors"
            >
              <input
                id="search_desktop"
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                onFocus={() => setSearchFocused(true)}
                placeholder="Tìm kiếm sách trên OrangeBook..."
                className="flex-1 bg-transparent text-[13.5px] text-[#333333] placeholder:text-[#999999] outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Xóa tìm kiếm"
                  className="p-1 text-[#999] hover:text-[#333] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                aria-label="Tìm kiếm"
                className="h-[30px] w-[72px] rounded-md bg-[#F96302] hover:bg-[#D94E00] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4 stroke-[2.2]" />
              </button>
            </form>

            {/* Live Search Dropdown */}
            {searchFocused && (
              <div className="absolute left-0 right-0 top-[44px] bg-white rounded-lg shadow-[0_8px_24px_rgba(0,0,0,0.14)] border border-[#ffedd5] p-3 z-50">
                {searchQuery.trim() ? (
                  searchMatches.length > 0 ? (
                    <div className="space-y-2">
                      <div className="text-[12px] font-semibold text-[#7A7E7F] px-1">
                        Kết quả gợi ý cho &ldquo;{searchQuery}&rdquo;
                      </div>
                      {searchMatches.map((item) => (
                        <Link
                          key={item.id}
                          href={`/product/${item.id}`}
                          onClick={() => setSearchFocused(false)}
                          className="flex items-center gap-3 p-1.5 rounded hover:bg-[#FFF7ED]"
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-10 h-10 object-contain shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-[13px] text-[#333] line-clamp-1">
                              {item.title}
                            </div>
                            <div className="text-[12.5px] font-bold text-[#F96302]">
                              {item.price}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="text-[13px] text-[#7A7E7F] py-3 text-center">
                      Không tìm thấy sản phẩm khớp với &ldquo;{searchQuery}&rdquo;
                    </div>
                  )
                ) : (
                  <div>
                    <div className="text-[12px] font-bold text-[#333] mb-2">
                      Từ khóa hot
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        "Sách Tết Đinh Mùi 2027",
                        "Quân Vương",
                        "Casio FX-880BTG",
                        "Jojo",
                        "New HSK 1",
                        "Trường Ca Achilles",
                      ].map((kw) => (
                        <button
                          key={kw}
                          type="button"
                          onClick={() => {
                            setSearchFocused(false);
                            router.push(`/category/all?q=${encodeURIComponent(kw)}`);
                          }}
                          className="text-[12px] px-2.5 py-1 rounded-full bg-[#FFF7ED] hover:bg-[#F96302] hover:text-white text-[#C2410C] transition-colors cursor-pointer"
                        >
                          {kw}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-4 shrink-0">
            {/* Thông Báo */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                className="relative flex flex-col items-center text-[#7A7E7F] hover:text-[#F96302] transition-colors cursor-pointer"
              >
                <div className="relative">
                  <Bell className="w-[21px] h-[21px] stroke-[1.75]" />
                  {unreadNotifs > 0 && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#F96302]" />
                  )}
                </div>
                <span className="text-[12px] mt-0.5 whitespace-nowrap">
                  Thông Báo
                </span>
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-full mt-2 w-[310px] bg-white rounded-lg shadow-xl border border-[#ffedd5] p-4 z-50">
                  <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#f0f0f0]">
                    <span className="font-bold text-[14px] text-[#333]">
                      Thông báo
                    </span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      className="text-[#888] hover:text-[#333] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="space-y-2 mb-3">
                    {notifications.slice(0, 3).map((n) => (
                      <Link
                        key={n.id}
                        href="/profile?tab=notifications"
                        onClick={() => setNotifOpen(false)}
                        className="block p-2 rounded hover:bg-[#FFF7ED]"
                      >
                        <div className="text-[12.5px] font-semibold text-[#333]">
                          {n.title}
                        </div>
                        <div className="text-[11px] text-[#888]">{n.time}</div>
                      </Link>
                    ))}
                  </div>
                  {!user ? (
                    <div className="flex gap-2">
                      <Link
                        href="/auth"
                        onClick={() => setNotifOpen(false)}
                        className="flex-1 text-center py-2 rounded-md bg-[#F96302] text-white text-[13px] font-bold hover:bg-[#D94E00]"
                      >
                        Đăng nhập
                      </Link>
                      <Link
                        href="/auth?mode=register"
                        onClick={() => setNotifOpen(false)}
                        className="flex-1 text-center py-2 rounded-md border border-[#F96302] text-[#F96302] text-[13px] font-bold hover:bg-[#FFF7ED]"
                      >
                        Đăng ký
                      </Link>
                    </div>
                  ) : (
                    <Link
                      href="/profile?tab=notifications"
                      onClick={() => setNotifOpen(false)}
                      className="block text-center py-2 rounded-md bg-[#FFF7ED] text-[#F96302] text-[13px] font-bold hover:bg-[#FFEDD5]"
                    >
                      Xem tất cả thông báo
                    </Link>
                  )}
                </div>
              )}
            </div>

            {/* Giỏ Hàng */}
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative flex flex-col items-center text-[#7A7E7F] hover:text-[#F96302] transition-colors cursor-pointer"
            >
              <div className="relative">
                <ShoppingCart className="w-[21px] h-[21px] stroke-[1.75]" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F96302] text-white text-[10px] font-bold flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </div>
              <span className="text-[12px] mt-0.5 whitespace-nowrap">
                Giỏ Hàng
              </span>
            </button>

            {/* Tài khoản */}
            <Link
              href={user ? "/profile" : "/auth"}
              className="flex flex-col items-center text-[#7A7E7F] hover:text-[#F96302] transition-colors"
            >
              <User className="w-[21px] h-[21px] stroke-[1.75]" />
              <span className="text-[12px] mt-0.5 whitespace-nowrap max-w-[90px] truncate">
                {user ? user.name.split(" ").slice(-2).join(" ") : "Tài khoản"}
              </span>
            </Link>

            {/* Language Switcher */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                aria-label="Chọn ngôn ngữ"
                className="flex items-center gap-1.5 h-[36px] px-2 rounded-md border border-[#CDCFD0] hover:border-[#F96302] bg-white cursor-pointer"
              >
                {lang === "VN" ? (
                  <span
                    className="w-[26px] h-[18px] rounded-[2px] bg-[#DA251D] flex items-center justify-center text-[#FFFF00] text-[11px] leading-none"
                    aria-hidden="true"
                  >
                    ★
                  </span>
                ) : (
                  <span className="w-[26px] h-[18px] rounded-[2px] bg-[#012169] text-white text-[10px] font-bold flex items-center justify-center">
                    EN
                  </span>
                )}
                <ChevronDown className="w-3.5 h-3.5 text-[#7A7E7F]" />
              </button>

              {langOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-[110px] bg-white rounded-md shadow-lg border border-[#ececec] py-1 z-50">
                  <button
                    type="button"
                    onClick={() => {
                      setLang("VN");
                      setLangOpen(false);
                    }}
                    className="w-full px-3 py-1.5 text-left text-[13px] hover:bg-[#f5f5f5] flex items-center gap-2 cursor-pointer"
                  >
                    <span className="w-5 h-3.5 rounded-[2px] bg-[#DA251D] text-[#FFFF00] text-[9px] flex items-center justify-center">
                      ★
                    </span>
                    VN
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLang("EN");
                      setLangOpen(false);
                    }}
                    className="w-full px-3 py-1.5 text-left text-[13px] hover:bg-[#f5f5f5] flex items-center gap-2 cursor-pointer"
                  >
                    <span className="w-5 h-3.5 rounded-[2px] bg-[#012169] text-white text-[8px] font-bold flex items-center justify-center">
                      EN
                    </span>
                    EN
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Header (#F96302 OrangeBook brand) */}
      <div className="md:hidden w-full bg-[#F96302] text-white px-3 pt-2 pb-2.5">
        <div className="flex justify-center mb-2">
          <Link href="/" className="flex items-center gap-1 font-black text-[20px]">
            <span>🍊</span>
            <span>OrangeBook.vn</span>
          </Link>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Mở danh mục"
            className="p-1 text-white"
          >
            <LayoutGrid className="w-6 h-6" />
          </button>
          <form
            onSubmit={handleSearchSubmit}
            className="flex-1 bg-white rounded-md h-[34px] flex items-center px-3"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm sách trên OrangeBook..."
              className="w-full bg-transparent text-[13px] text-[#333] placeholder:text-[#999] outline-none"
            />
          </form>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Giỏ hàng"
            className="relative p-1 text-white"
          >
            <ShoppingCart className="w-6 h-6" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[16px] h-[16px] rounded-full bg-[#2D2621] text-white text-[10px] font-bold flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
          <Link
            href={user ? "/profile" : "/auth"}
            aria-label="Tài khoản"
            className="p-1 text-white"
          >
            <User className="w-6 h-6" />
          </Link>
        </div>
      </div>

      {/* Quick Sub-Navigation Strip */}
      <div className="w-full bg-[#FFF7ED] border-t border-[#ffedd5]">
        <div className="fhs-container px-3 xl:px-0 py-1.5 flex items-center gap-4 overflow-x-auto no-scrollbar text-[12px]">
          <Link href="/" className="whitespace-nowrap font-semibold text-[#7C2D12] hover:text-[#F96302]">
            Trang chủ
          </Link>
          <Link href="/category/all" className="whitespace-nowrap font-semibold text-[#7C2D12] hover:text-[#F96302]">
            Tất cả sách
          </Link>
          <Link href="/category/flash-sale" className="whitespace-nowrap font-semibold text-[#7C2D12] hover:text-[#F96302]">
            Flash Sale
          </Link>
          <Link href="/cart" className="whitespace-nowrap font-semibold text-[#7C2D12] hover:text-[#F96302]">
            Giỏ hàng ({totalItems})
          </Link>
          <Link href="/checkout" className="whitespace-nowrap font-semibold text-[#7C2D12] hover:text-[#F96302]">
            Thanh toán
          </Link>
          <Link href="/auth" className="whitespace-nowrap font-semibold text-[#7C2D12] hover:text-[#F96302]">
            Đăng nhập / Đăng ký
          </Link>
          <Link href="/profile" className="whitespace-nowrap font-semibold text-[#7C2D12] hover:text-[#F96302]">
            Hồ sơ & Đơn hàng
          </Link>
        </div>
      </div>

      {/* Mobile Category Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 md:hidden flex">
          <div className="w-[82%] max-w-[320px] bg-white h-full overflow-y-auto p-4">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#ececec]">
              <span className="font-bold text-[15px] text-[#F96302]">
                Danh mục sản phẩm
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Đóng danh mục"
                className="p-1 text-[#555]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3">
              {MEGA_MENU_CATEGORIES.map((cat) => (
                <div key={cat.name} className="border-b border-[#f3f3f3] pb-2.5">
                  <Link
                    href={`/category/${cat.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block font-bold text-[14px] text-[#333] mb-1.5"
                  >
                    {cat.name}
                  </Link>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.groups.map((g) => (
                      <Link
                        key={g.title}
                        href={`/category/${cat.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-[12px] px-2 py-1 rounded bg-[#FFF7ED] text-[#C2410C]"
                      >
                        {g.title}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      {/* Slide-over Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/45 flex justify-end">
          <div className="flex-1" onClick={() => setCartOpen(false)} />
          <div className="w-full max-w-[380px] bg-white h-full flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#ececec]">
              <span className="font-bold text-[15px] text-[#333]">
                Giỏ hàng ({totalItems})
              </span>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Đóng giỏ hàng"
                className="p-1 text-[#666] hover:text-[#333] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 ? (
                <div className="py-12 text-center text-[#7A7E7F] space-y-3">
                  <ShoppingCart className="w-12 h-12 mx-auto opacity-30" />
                  <p className="text-[14px]">
                    Chưa có sản phẩm trong giỏ hàng của bạn.
                  </p>
                  <Link
                    href="/category/all"
                    onClick={() => setCartOpen(false)}
                    className="inline-block px-4 py-2 rounded-lg bg-[#F96302] text-white text-[13px] font-bold"
                  >
                    Khám phá sách ngay
                  </Link>
                </div>
              ) : (
                cart.map(({ product, qty }) => (
                  <div
                    key={product.id}
                    className="flex gap-3 p-2.5 rounded-lg border border-[#ffedd5]"
                  >
                    <Link
                      href={`/product/${product.id}`}
                      onClick={() => setCartOpen(false)}
                      className="shrink-0"
                    >
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-16 h-16 object-contain"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/product/${product.id}`}
                        onClick={() => setCartOpen(false)}
                        className="text-[13px] text-[#333] hover:text-[#F96302] line-clamp-2 font-medium"
                      >
                        {product.title}
                      </Link>
                      <div className="text-[14px] font-bold text-[#F96302] mt-1">
                        {formatVND(product.priceNum)}
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="inline-flex items-center border border-[#ddd] rounded">
                          <button
                            type="button"
                            onClick={() => updateQty(product.id, -1)}
                            className="px-2 py-0.5 text-[13px] hover:bg-[#f5f5f5] cursor-pointer"
                          >
                            -
                          </button>
                          <span className="px-2.5 text-[12.5px] font-semibold">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(product.id, 1)}
                            className="px-2 py-0.5 text-[13px] hover:bg-[#f5f5f5] cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label="Xóa sản phẩm"
                          className="text-[#888] hover:text-[#F96302] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-4 border-t border-[#ffedd5] bg-[#FFFBF5] space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[#555]">Tổng cộng:</span>
                  <span className="text-[18px] font-extrabold text-[#F96302]">
                    {formatVND(totalPrice)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/cart"
                    onClick={() => setCartOpen(false)}
                    className="block text-center py-2.5 rounded-lg border-2 border-[#F96302] text-[#F96302] hover:bg-[#FFF7ED] font-bold text-[13px] transition-colors"
                  >
                    Xem giỏ hàng
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="block text-center py-2.5 rounded-lg bg-[#F96302] hover:bg-[#D94E00] text-white font-bold text-[13px] transition-colors"
                  >
                    Thanh toán ngay
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
