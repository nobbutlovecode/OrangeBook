"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  ALL_PRODUCTS,
  VOUCHERS,
  getProductById,
  type ProductItem,
  type ProductReview,
  type VoucherItem,
} from "./data";

export interface CartEntry {
  product: ProductItem;
  qty: number;
  selected: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  gender: string;
  dob: string;
  tier: string;
  coins: number;
}

export interface AddressEntry {
  id: string;
  name: string;
  phone: string;
  address: string;
  isDefault: boolean;
}

export interface OrderRecord {
  id: string;
  date: string;
  status: "Chờ xác nhận" | "Đang giao" | "Hoàn tất" | "Đã hủy";
  items: { id: string; title: string; image: string; qty: number; priceNum: number }[];
  total: number;
  payment: string;
  shipping: string;
  address: string;
}

export interface NotificationEntry {
  id: string;
  title: string;
  time: string;
  unread: boolean;
}

interface PersistedState {
  cart: { id: string; qty: number; selected: boolean }[];
  appliedVoucherCode: string | null;
  user: UserProfile | null;
  addresses: AddressEntry[];
  wishlist: string[];
  orders: OrderRecord[];
  customReviews: Record<string, ProductReview[]>;
  notifications: NotificationEntry[];
}

export const DEMO_USER: UserProfile = {
  name: "Nguyễn Minh Anh",
  email: "minhanh@orangebook.vn",
  phone: "0909 123 456",
  gender: "Nữ",
  dob: "1998-05-18",
  tier: "Thành viên Cam Vàng",
  coins: 1250,
};

const DEFAULT_PERSISTED: PersistedState = {
  cart: [
    { id: "fs-1", qty: 1, selected: true },
    { id: "xh-6", qty: 1, selected: true },
  ],
  appliedVoucherCode: null,
  user: null,
  addresses: [
    {
      id: "addr-1",
      name: "Nguyễn Minh Anh",
      phone: "0909 123 456",
      address: "60-62 Lê Lợi, Phường Bến Nghé, Quận 1, TP. HCM",
      isDefault: true,
    },
    {
      id: "addr-2",
      name: "Nguyễn Minh Anh (Văn phòng)",
      phone: "0909 123 456",
      address: "Tầng 12, Tòa nhà Viettel, Quận 10, TP. HCM",
      isDefault: false,
    },
  ],
  wishlist: ["xh-1", "bs-1"],
  orders: [
    {
      id: "OB20261208",
      date: "08/12/2026 14:20",
      status: "Hoàn tất",
      items: [
        {
          id: "bs-1",
          title: "Trường Ca Achilles",
          image: "/sites/fahasa/products/fs-1.jpg",
          qty: 1,
          priceNum: 139000,
        },
      ],
      total: 139000,
      payment: "Ví MoMo",
      shipping: "Giao hàng tiêu chuẩn",
      address: "60-62 Lê Lợi, Q.1, TP. HCM",
    },
    {
      id: "OB20261212",
      date: "12/12/2026 09:45",
      status: "Đang giao",
      items: [
        {
          id: "xh-3",
          title: "Jojo's Bizarre Adventure - Part 1: Phantom Blood - Tập 2",
          image: "/sites/fahasa/products/xh-3.jpg",
          qty: 2,
          priceNum: 90250,
        },
      ],
      total: 180500,
      payment: "Thanh toán khi nhận hàng (COD)",
      shipping: "Hỏa tốc 2H",
      address: "60-62 Lê Lợi, Q.1, TP. HCM",
    },
  ],
  customReviews: {},
  notifications: [
    {
      id: "n1",
      title: "Đơn hàng #OB20261212 đang giao đến bạn",
      time: "2 giờ trước",
      unread: true,
    },
    {
      id: "n2",
      title: "Tặng bạn mã ORANGE50 giảm 50.000đ đơn từ 300K",
      time: "1 ngày trước",
      unread: true,
    },
    {
      id: "n3",
      title: "Chúc mừng bạn đạt hạng Thành viên Cam Vàng",
      time: "3 ngày trước",
      unread: false,
    },
  ],
};

interface OrangeBookContextValue {
  cart: CartEntry[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: ProductItem, qty?: number, selectOnlyThis?: boolean) => void;
  updateQty: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  toggleSelect: (id: string) => void;
  toggleSelectAll: (checked: boolean) => void;
  appliedVoucher: VoucherItem | null;
  applyVoucher: (code: string) => boolean;
  removeVoucher: () => void;
  getCartTotals: (shippingCost?: number) => {
    selectedItems: CartEntry[];
    subtotal: number;
    discount: number;
    effectiveShip: number;
    total: number;
  };
  user: UserProfile | null;
  login: (email: string) => void;
  register: (data: { name: string; email: string; phone: string }) => void;
  demoLogin: () => void;
  logout: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  addresses: AddressEntry[];
  addAddress: (addr: Omit<AddressEntry, "id" | "isDefault">) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  orders: OrderRecord[];
  placeOrder: (payload: {
    address: string;
    shipping: string;
    shippingCost: number;
    payment: string;
  }) => OrderRecord | null;
  cancelOrder: (id: string) => void;
  customReviews: Record<string, ProductReview[]>;
  addReview: (productId: string, review: ProductReview) => void;
  notifications: NotificationEntry[];
  markAllRead: () => void;
  showToast: (msg: string) => void;
}

const OrangeBookContext = createContext<OrangeBookContextValue | null>(null);
const STORAGE_KEY = "orangebook_store_v1";

export function OrangeBookProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(DEFAULT_PERSISTED);
  const [hydrated, setHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setState((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state, hydrated]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const cart: CartEntry[] = state.cart
    .map((entry) => {
      const prod = getProductById(entry.id) || ALL_PRODUCTS.find((p) => p.id === entry.id);
      if (!prod) return null;
      return { product: prod, qty: entry.qty, selected: entry.selected };
    })
    .filter((x): x is CartEntry => x !== null);

  const appliedVoucher =
    VOUCHERS.find((v) => v.code === state.appliedVoucherCode) || null;

  const getCartTotals = (shippingCost = 30000) => {
    const selectedItems = cart.filter((c) => c.selected);
    const subtotal = selectedItems.reduce(
      (sum, c) => sum + c.product.priceNum * c.qty,
      0
    );
    let discount = 0;
    let effectiveShip =
      selectedItems.length === 0 ? 0 : subtotal >= 500000 ? 0 : shippingCost;

    if (appliedVoucher && subtotal >= appliedVoucher.minOrder && selectedItems.length > 0) {
      if (appliedVoucher.type === "fixed") {
        discount = appliedVoucher.value;
      } else if (appliedVoucher.type === "percent") {
        discount = Math.min(
          Math.round((subtotal * appliedVoucher.value) / 100),
          appliedVoucher.maxDiscount || 999999
        );
      } else if (appliedVoucher.type === "ship") {
        effectiveShip = 0;
      }
    }
    const total = Math.max(0, subtotal - discount + effectiveShip);
    return { selectedItems, subtotal, discount, effectiveShip, total };
  };

  const addToCart = (product: ProductItem, qty = 1, selectOnlyThis = false) => {
    setState((prev) => {
      const base = selectOnlyThis
        ? prev.cart.map((c) => ({ ...c, selected: false }))
        : [...prev.cart];
      const existing = base.find((c) => c.id === product.id);
      if (existing) {
        existing.qty += qty;
        existing.selected = true;
      } else {
        base.push({ id: product.id, qty, selected: true });
      }
      return { ...prev, cart: base };
    });
    showToast(`Đã thêm "${product.title}" vào giỏ hàng`);
  };

  const updateQty = (id: string, delta: number) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart
        .map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0),
    }));
  };

  const removeFromCart = (id: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((c) => c.id !== id),
    }));
  };

  const toggleSelect = (id: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.map((c) =>
        c.id === id ? { ...c, selected: !c.selected } : c
      ),
    }));
  };

  const toggleSelectAll = (checked: boolean) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.map((c) => ({ ...c, selected: checked })),
    }));
  };

  const applyVoucher = (rawCode: string): boolean => {
    const code = rawCode.trim().toUpperCase();
    const v = VOUCHERS.find((item) => item.code === code);
    if (!v) {
      showToast("Mã giảm giá không hợp lệ. Thử: ORANGE50, OB15, FREESHIP");
      return false;
    }
    const { subtotal } = getCartTotals();
    if (subtotal < v.minOrder) {
      showToast(`Mã ${v.code} yêu cầu đơn từ ${v.minOrder.toLocaleString("vi-VN")} đ`);
      return false;
    }
    setState((prev) => ({ ...prev, appliedVoucherCode: v.code }));
    showToast(`Đã áp dụng mã ${v.code}: ${v.title}`);
    return true;
  };

  const removeVoucher = () => {
    setState((prev) => ({ ...prev, appliedVoucherCode: null }));
  };

  const login = (email: string) => {
    setState((prev) => ({
      ...prev,
      user: { ...DEMO_USER, email: email.trim() || DEMO_USER.email },
    }));
    showToast("Đăng nhập thành công!");
  };

  const register = (data: { name: string; email: string; phone: string }) => {
    setState((prev) => ({
      ...prev,
      user: {
        ...DEMO_USER,
        name: data.name,
        email: data.email,
        phone: data.phone,
        coins: 200,
      },
    }));
    showToast("Đăng ký thành công! Tặng bạn 200 O-Coin chào mừng.");
  };

  const demoLogin = () => {
    setState((prev) => ({ ...prev, user: { ...DEMO_USER } }));
    showToast("Đăng nhập nhanh tài khoản Demo thành công!");
  };

  const logout = () => {
    setState((prev) => ({ ...prev, user: null }));
    showToast("Đã đăng xuất khỏi tài khoản OrangeBook.");
  };

  const updateProfile = (patch: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      user: prev.user ? { ...prev.user, ...patch } : prev.user,
    }));
    showToast("Đã lưu thay đổi hồ sơ cá nhân!");
  };

  const addAddress = (addr: Omit<AddressEntry, "id" | "isDefault">) => {
    setState((prev) => ({
      ...prev,
      addresses: [
        ...prev.addresses,
        {
          ...addr,
          id: "addr-" + Date.now(),
          isDefault: prev.addresses.length === 0,
        },
      ],
    }));
    showToast("Đã thêm địa chỉ giao hàng mới!");
  };

  const deleteAddress = (id: string) => {
    setState((prev) => ({
      ...prev,
      addresses: prev.addresses.filter((a) => a.id !== id),
    }));
  };

  const setDefaultAddress = (id: string) => {
    setState((prev) => ({
      ...prev,
      addresses: prev.addresses.map((a) => ({
        ...a,
        isDefault: a.id === id,
      })),
    }));
  };

  const toggleWishlist = (id: string) => {
    const exists = state.wishlist.includes(id);
    setState((prev) => ({
      ...prev,
      wishlist: exists
        ? prev.wishlist.filter((w) => w !== id)
        : [...prev.wishlist, id],
    }));
    showToast(
      exists ? "Đã bỏ khỏi danh sách yêu thích" : "Đã thêm vào danh sách yêu thích"
    );
  };

  const isWishlisted = (id: string) => state.wishlist.includes(id);

  const placeOrder = (payload: {
    address: string;
    shipping: string;
    shippingCost: number;
    payment: string;
  }): OrderRecord | null => {
    const { selectedItems, total } = getCartTotals(payload.shippingCost);
    if (selectedItems.length === 0) return null;

    const newOrder: OrderRecord = {
      id: "OB2026" + Math.floor(1000 + Math.random() * 9000),
      date: "14/12/2026",
      status: "Chờ xác nhận",
      items: selectedItems.map((c) => ({
        id: c.product.id,
        title: c.product.title,
        image: c.product.image,
        qty: c.qty,
        priceNum: c.product.priceNum,
      })),
      total,
      payment: payload.payment,
      shipping: payload.shipping,
      address: payload.address,
    };

    setState((prev) => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
      cart: prev.cart.filter((c) => !c.selected),
      appliedVoucherCode: null,
      user: prev.user
        ? { ...prev.user, coins: prev.user.coins + Math.round(total / 1000) }
        : prev.user,
      notifications: [
        {
          id: "n-" + Date.now(),
          title: `Đặt hàng thành công đơn #${newOrder.id}`,
          time: "Vừa xong",
          unread: true,
        },
        ...prev.notifications,
      ],
    }));

    return newOrder;
  };

  const cancelOrder = (id: string) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === id ? { ...o, status: "Đã hủy" } : o
      ),
    }));
    showToast(`Đã hủy đơn hàng #${id}`);
  };

  const addReview = (productId: string, review: ProductReview) => {
    setState((prev) => ({
      ...prev,
      customReviews: {
        ...prev.customReviews,
        [productId]: [review, ...(prev.customReviews[productId] || [])],
      },
    }));
    showToast("Cảm ơn bạn đã gửi đánh giá sản phẩm!");
  };

  const markAllRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }));
  };

  return (
    <OrangeBookContext.Provider
      value={{
        cart,
        cartOpen,
        setCartOpen,
        addToCart,
        updateQty,
        removeFromCart,
        toggleSelect,
        toggleSelectAll,
        appliedVoucher,
        applyVoucher,
        removeVoucher,
        getCartTotals,
        user: state.user,
        login,
        register,
        demoLogin,
        logout,
        updateProfile,
        addresses: state.addresses,
        addAddress,
        deleteAddress,
        setDefaultAddress,
        wishlist: state.wishlist,
        toggleWishlist,
        isWishlisted,
        orders: state.orders,
        placeOrder,
        cancelOrder,
        customReviews: state.customReviews,
        addReview,
        notifications: state.notifications,
        markAllRead,
        showToast,
      }}
    >
      {children}
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#222222] text-white text-[13px] font-medium px-4 py-2.5 rounded-lg shadow-xl flex items-center gap-3">
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="text-[#F96302] font-bold hover:underline cursor-pointer"
          >
            Xem giỏ hàng
          </button>
        </div>
      )}
    </OrangeBookContext.Provider>
  );
}

export function useOrangeBook() {
  const ctx = useContext(OrangeBookContext);
  if (!ctx) {
    throw new Error("useOrangeBook must be used inside OrangeBookProvider");
  }
  return ctx;
}
