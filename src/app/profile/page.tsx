"use client";

import React, { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  User,
  Package,
  MapPin,
  Heart,
  Ticket,
  Bell,
  LogOut,
} from "lucide-react";
import {
  ALL_PRODUCTS,
  VOUCHERS,
  formatVND,
  getProductById,
} from "@/components/sites/fahasa/data";
import { ProductCard } from "@/components/sites/fahasa/ProductCard";
import { useOrangeBook } from "@/components/sites/fahasa/StoreContext";

type ProfileTab =
  | "info"
  | "orders"
  | "addresses"
  | "wishlist"
  | "vouchers"
  | "notifications";

function ProfileDashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    user,
    demoLogin,
    logout,
    updateProfile,
    orders,
    cancelOrder,
    addToCart,
    addresses,
    addAddress,
    deleteAddress,
    setDefaultAddress,
    wishlist,
    applyVoucher,
    notifications,
    markAllRead,
  } = useOrangeBook();

  const tabParam = searchParams.get("tab") as ProfileTab | null;
  const [activeTab, setActiveTab] = useState<ProfileTab>(tabParam || "info");
  const [orderFilter, setOrderFilter] = useState<string>("all");

  const [pfName, setPfName] = useState(user?.name || "");
  const [pfEmail, setPfEmail] = useState(user?.email || "");
  const [pfPhone, setPfPhone] = useState(user?.phone || "");
  const [pfDob, setPfDob] = useState(user?.dob || "");

  const [naName, setNaName] = useState("");
  const [naPhone, setNaPhone] = useState("");
  const [naAddr, setNaAddr] = useState("");

  useEffect(() => {
    if (tabParam) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  useEffect(() => {
    if (user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPfName(user.name);
      setPfEmail(user.email);
      setPfPhone(user.phone);
      setPfDob(user.dob);
    }
  }, [user]);

  if (!user) {
    return (
      <div className="fhs-container px-2 sm:px-3 xl:px-0 py-10">
        <div className="max-w-[500px] mx-auto bg-white rounded-2xl p-8 text-center shadow-sm space-y-4">
          <div className="text-5xl">🍊</div>
          <h1 className="text-xl font-extrabold text-[#2D2621]">
            Bạn chưa đăng nhập
          </h1>
          <p className="text-[13px] text-[#666]">
            Đăng nhập để quản lý hồ sơ, theo dõi đơn hàng, sổ địa chỉ và ví
            O-Coin của bạn trên OrangeBook.
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
            <Link
              href="/auth"
              className="px-5 py-2.5 rounded-lg bg-[#F96302] text-white font-bold text-sm"
            >
              Đến trang Đăng nhập
            </Link>
            <button
              type="button"
              onClick={demoLogin}
              className="px-5 py-2.5 rounded-lg border-2 border-[#F96302] text-[#F96302] font-bold text-sm cursor-pointer"
            >
              Dùng tài khoản Demo
            </button>
          </div>
        </div>
      </div>
    );
  }

  const navItems: { id: ProfileTab; label: string; icon: React.ReactNode }[] = [
    {
      id: "info",
      label: "Thông tin tài khoản",
      icon: <User className="w-4 h-4" />,
    },
    {
      id: "orders",
      label: `Đơn hàng của tôi (${orders.length})`,
      icon: <Package className="w-4 h-4" />,
    },
    {
      id: "addresses",
      label: "Sổ địa chỉ",
      icon: <MapPin className="w-4 h-4" />,
    },
    {
      id: "wishlist",
      label: `Yêu thích (${wishlist.length})`,
      icon: <Heart className="w-4 h-4" />,
    },
    {
      id: "vouchers",
      label: "Ví Voucher & O-Coin",
      icon: <Ticket className="w-4 h-4" />,
    },
    {
      id: "notifications",
      label: "Thông báo",
      icon: <Bell className="w-4 h-4" />,
    },
  ];

  const filteredOrders =
    orderFilter === "all"
      ? orders
      : orders.filter((o) => o.status === orderFilter);

  const wishedProducts = wishlist
    .map((id) => getProductById(id) || ALL_PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="fhs-container px-2 sm:px-3 xl:px-0 py-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left Sidebar */}
        <aside className="lg:col-span-3 bg-white rounded-xl p-4 shadow-sm space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-[#ffedd5]">
            <div className="w-12 h-12 rounded-full bg-[#F96302] text-white font-black text-lg flex items-center justify-center shrink-0">
              🍊
            </div>
            <div className="min-w-0">
              <div className="font-extrabold text-sm text-[#2D2621] truncate">
                {user.name}
              </div>
              <div className="text-xs font-bold text-[#EA580C]">
                {user.tier} · {user.coins} xu
              </div>
            </div>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] cursor-pointer transition ${
                  activeTab === item.id
                    ? "bg-[#FFF7ED] text-[#F96302] font-bold"
                    : "text-[#444] hover:bg-[#fafafa]"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] text-[#DC2626] font-bold hover:bg-[#FEF2F2] cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Đăng xuất</span>
            </button>
          </nav>
        </aside>

        {/* Right Panel */}
        <section className="lg:col-span-9 bg-white rounded-xl p-4 sm:p-6 shadow-sm">
          {activeTab === "info" && (
            <>
              <h1 className="text-base font-extrabold text-[#2D2621] pb-3 mb-4 border-b border-[#ffedd5]">
                Hồ sơ cá nhân
              </h1>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  updateProfile({
                    name: pfName,
                    email: pfEmail,
                    phone: pfPhone,
                    dob: pfDob,
                  });
                }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]"
              >
                <div>
                  <label className="block text-xs font-bold text-[#555] mb-1">
                    Họ và tên
                  </label>
                  <input
                    required
                    type="text"
                    value={pfName}
                    onChange={(e) => setPfName(e.target.value)}
                    className="w-full rounded-lg border border-[#ddd] px-3 py-2 outline-none focus:border-[#F96302]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#555] mb-1">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    value={pfEmail}
                    onChange={(e) => setPfEmail(e.target.value)}
                    className="w-full rounded-lg border border-[#ddd] px-3 py-2 outline-none focus:border-[#F96302]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#555] mb-1">
                    Số điện thoại
                  </label>
                  <input
                    required
                    type="tel"
                    value={pfPhone}
                    onChange={(e) => setPfPhone(e.target.value)}
                    className="w-full rounded-lg border border-[#ddd] px-3 py-2 outline-none focus:border-[#F96302]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#555] mb-1">
                    Ngày sinh
                  </label>
                  <input
                    type="date"
                    value={pfDob}
                    onChange={(e) => setPfDob(e.target.value)}
                    className="w-full rounded-lg border border-[#ddd] px-3 py-2 outline-none focus:border-[#F96302]"
                  />
                </div>
                <div className="sm:col-span-2 flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-[#F96302] hover:bg-[#D94E00] text-white font-bold text-xs sm:text-sm cursor-pointer"
                  >
                    Lưu thay đổi
                  </button>
                </div>
              </form>
            </>
          )}

          {activeTab === "orders" && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#ffedd5]">
                <h1 className="text-base font-extrabold text-[#2D2621]">
                  Đơn hàng của tôi
                </h1>
                <div className="flex gap-1.5 flex-wrap text-xs">
                  {["all", "Chờ xác nhận", "Đang giao", "Hoàn tất", "Đã hủy"].map(
                    (st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setOrderFilter(st)}
                        className={`px-2.5 py-1 rounded-full cursor-pointer ${
                          orderFilter === st
                            ? "bg-[#F96302] text-white font-bold"
                            : "bg-[#f5f5f5] text-[#555]"
                        }`}
                      >
                        {st === "all" ? "Tất cả" : st}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="space-y-3">
                {filteredOrders.length === 0 ? (
                  <div className="py-8 text-center text-xs text-[#888]">
                    Không có đơn hàng nào ở trạng thái này.
                  </div>
                ) : (
                  filteredOrders.map((ord) => (
                    <div
                      key={ord.id}
                      className="p-4 rounded-xl border border-[#ffedd5] bg-[#FFFBF5] space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ffedd5] pb-2 text-xs">
                        <div>
                          <strong className="text-[#2D2621]">#{ord.id}</strong> ·{" "}
                          <span className="text-[#777]">{ord.date}</span>
                        </div>
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-bold ${
                            ord.status === "Hoàn tất"
                              ? "bg-[#DCFCE7] text-[#15803D]"
                              : ord.status === "Đã hủy"
                              ? "bg-[#FEE2E2] text-[#DC2626]"
                              : "bg-[#FFEDD5] text-[#C2410C]"
                          }`}
                        >
                          {ord.status}
                        </span>
                      </div>

                      {ord.items.map((it) => (
                        <div
                          key={it.id}
                          className="flex justify-between text-[13px]"
                        >
                          <span>
                            {it.title} <strong>×{it.qty}</strong>
                          </span>
                          <strong className="text-[#F96302]">
                            {formatVND(it.priceNum * it.qty)}
                          </strong>
                        </div>
                      ))}

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#ffedd5] text-xs">
                        <span>
                          Thanh toán: <strong>{ord.payment}</strong> · Tổng:{" "}
                          <strong className="text-sm text-[#F96302]">
                            {formatVND(ord.total)}
                          </strong>
                        </span>
                        <div className="flex gap-2">
                          {ord.status === "Chờ xác nhận" && (
                            <button
                              type="button"
                              onClick={() => cancelOrder(ord.id)}
                              className="px-3 py-1 rounded border border-[#DC2626] text-[#DC2626] font-bold cursor-pointer"
                            >
                              Hủy đơn
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              ord.items.forEach((it) => {
                                const prod = getProductById(it.id);
                                if (prod) addToCart(prod, it.qty);
                              });
                              router.push("/cart");
                            }}
                            className="px-3 py-1 rounded bg-[#F96302] text-white font-bold cursor-pointer"
                          >
                            Mua lại
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}

          {activeTab === "addresses" && (
            <>
              <h1 className="text-base font-extrabold text-[#2D2621] pb-3 mb-4 border-b border-[#ffedd5]">
                Sổ địa chỉ giao hàng
              </h1>
              <div className="space-y-3 mb-5">
                {addresses.map((a) => (
                  <div
                    key={a.id}
                    className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      a.isDefault
                        ? "border-[#F96302] bg-[#FFF7ED]"
                        : "border-[#ececec]"
                    }`}
                  >
                    <div className="text-[13px]">
                      <div className="font-bold">
                        {a.name} · {a.phone}{" "}
                        {a.isDefault && (
                          <span className="ml-1 px-2 py-0.5 rounded bg-[#F96302] text-white text-[10px]">
                            Mặc định
                          </span>
                        )}
                      </div>
                      <div className="text-[#555] mt-0.5">{a.address}</div>
                    </div>
                    <div className="flex gap-2 text-xs shrink-0">
                      {!a.isDefault && (
                        <button
                          type="button"
                          onClick={() => setDefaultAddress(a.id)}
                          className="px-2.5 py-1 rounded border border-[#F96302] text-[#F96302] font-bold cursor-pointer"
                        >
                          Đặt mặc định
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => deleteAddress(a.id)}
                        className="px-2.5 py-1 rounded border border-[#ddd] text-[#666] hover:text-[#DC2626] cursor-pointer"
                      >
                        Xóa
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  addAddress({
                    name: naName.trim(),
                    phone: naPhone.trim(),
                    address: naAddr.trim(),
                  });
                  setNaName("");
                  setNaPhone("");
                  setNaAddr("");
                }}
                className="p-4 rounded-xl bg-[#fafafa] border border-[#ececec] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs"
              >
                <div className="sm:col-span-2 font-bold text-sm text-[#2D2621]">
                  + Thêm địa chỉ mới
                </div>
                <input
                  required
                  type="text"
                  value={naName}
                  onChange={(e) => setNaName(e.target.value)}
                  placeholder="Họ tên người nhận"
                  className="rounded-lg border border-[#ddd] bg-white px-3 py-2 outline-none focus:border-[#F96302]"
                />
                <input
                  required
                  type="tel"
                  value={naPhone}
                  onChange={(e) => setNaPhone(e.target.value)}
                  placeholder="Số điện thoại"
                  className="rounded-lg border border-[#ddd] bg-white px-3 py-2 outline-none focus:border-[#F96302]"
                />
                <input
                  required
                  type="text"
                  value={naAddr}
                  onChange={(e) => setNaAddr(e.target.value)}
                  placeholder="Địa chỉ chi tiết"
                  className="sm:col-span-2 rounded-lg border border-[#ddd] bg-white px-3 py-2 outline-none focus:border-[#F96302]"
                />
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#F96302] text-white font-bold cursor-pointer"
                  >
                    Thêm địa chỉ
                  </button>
                </div>
              </form>
            </>
          )}

          {activeTab === "wishlist" && (
            <>
              <h1 className="text-base font-extrabold text-[#2D2621] pb-3 mb-4 border-b border-[#ffedd5]">
                Sản phẩm yêu thích ({wishedProducts.length})
              </h1>
              {wishedProducts.length === 0 ? (
                <div className="py-8 text-center text-xs text-[#888]">
                  Chưa có sản phẩm yêu thích nào.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {wishedProducts.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onAddToCart={(item) => addToCart(item)}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === "vouchers" && (
            <>
              <h1 className="text-base font-extrabold text-[#2D2621] pb-3 mb-4 border-b border-[#ffedd5]">
                Ví Voucher & Điểm O-Coin
              </h1>
              <div className="p-4 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F59E0B] text-white mb-4 flex items-center justify-between">
                <div>
                  <div className="text-xs opacity-90">Số dư O-Coin tích lũy</div>
                  <div className="text-2xl font-black">
                    {user.coins.toLocaleString("vi-VN")} O-Coin
                  </div>
                </div>
                <div className="text-xs bg-white/20 px-3 py-1.5 rounded-lg font-bold">
                  {user.tier}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {VOUCHERS.map((v) => (
                  <div
                    key={v.code}
                    className="p-3.5 rounded-xl border border-dashed border-[#F96302] bg-[#FFFBF5] flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-black text-[#F96302] text-sm">
                        {v.code}
                      </div>
                      <div className="text-xs font-semibold text-[#333]">
                        {v.title}
                      </div>
                      <div className="text-[11px] text-[#888]">HSD: {v.exp}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        applyVoucher(v.code);
                        router.push("/cart");
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#F96302] text-white font-bold text-xs cursor-pointer shrink-0"
                    >
                      Dùng ngay
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === "notifications" && (
            <>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#ffedd5]">
                <h1 className="text-base font-extrabold text-[#2D2621]">
                  Thông báo của tôi
                </h1>
                <button
                  type="button"
                  onClick={markAllRead}
                  className="text-xs font-bold text-[#F96302] hover:underline cursor-pointer"
                >
                  Đánh dấu tất cả đã đọc
                </button>
              </div>
              <div className="divide-y divide-[#f5f5f5]">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`py-3 flex items-start justify-between gap-3 text-[13px] ${
                      n.unread ? "bg-[#FFFBF5] px-2 rounded" : ""
                    }`}
                  >
                    <div>
                      <div
                        className={
                          n.unread ? "font-bold text-[#2D2621]" : "text-[#555]"
                        }
                      >
                        {n.title}
                      </div>
                      <div className="text-xs text-[#888] mt-0.5">{n.time}</div>
                    </div>
                    {n.unread && (
                      <span className="w-2 h-2 rounded-full bg-[#F96302] mt-1.5 shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="fhs-container py-12 text-center text-sm text-[#777]">
          Đang tải hồ sơ...
        </div>
      }
    >
      <ProfileDashboardContent />
    </Suspense>
  );
}
