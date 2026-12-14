"use client";

import React, { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { useOrangeBook } from "@/components/sites/fahasa/StoreContext";

function AuthPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, register, demoLogin, showToast } = useOrangeBook();

  const initialMode =
    searchParams.get("mode") === "register" ? "register" : "login";
  const returnTo = searchParams.get("returnTo") || "/profile";

  const [mode, setMode] = useState<"login" | "register" | "forgot">(initialMode);
  const [showPass, setShowPass] = useState(false);

  const [loginEmail, setLoginEmail] = useState("minhanh@orangebook.vn");
  const [loginPass, setLoginPass] = useState("123456");

  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPass, setRegPass] = useState("");
  const [regConfirm, setRegConfirm] = useState("");

  const [forgotEmail, setForgotEmail] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(loginEmail);
    router.push(returnTo);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (regPass !== regConfirm) {
      showToast("Mật khẩu xác nhận chưa khớp!");
      return;
    }
    register({
      name: regName.trim(),
      email: regEmail.trim(),
      phone: regPhone.trim(),
    });
    router.push("/profile");
  };

  const handleDemo = () => {
    demoLogin();
    router.push(returnTo);
  };

  return (
    <div className="fhs-container px-2 sm:px-3 xl:px-0 py-8">
      <div className="max-w-[460px] mx-auto bg-white rounded-2xl shadow-md overflow-hidden border border-[#ffedd5]">
        <div className="grid grid-cols-2 border-b border-[#ffedd5] text-sm font-extrabold">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`py-3.5 cursor-pointer ${
              mode === "login"
                ? "text-[#F96302] border-b-2 border-[#F96302] bg-[#FFFBF5]"
                : "text-[#666]"
            }`}
          >
            Đăng nhập
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            className={`py-3.5 cursor-pointer ${
              mode === "register"
                ? "text-[#F96302] border-b-2 border-[#F96302] bg-[#FFFBF5]"
                : "text-[#666]"
            }`}
          >
            Đăng ký
          </button>
        </div>

        <div className="p-6 space-y-4">
          {mode === "login" && (
            <>
              <form onSubmit={handleLogin} className="space-y-3.5 text-sm">
                <div>
                  <label className="block text-xs font-bold text-[#555] mb-1">
                    Email hoặc Số điện thoại
                  </label>
                  <input
                    required
                    type="text"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full rounded-lg border border-[#ddd] px-3 py-2 outline-none focus:border-[#F96302]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#555] mb-1">
                    Mật khẩu
                  </label>
                  <div className="relative">
                    <input
                      required
                      type={showPass ? "text" : "password"}
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                      className="w-full rounded-lg border border-[#ddd] px-3 py-2 pr-10 outline-none focus:border-[#F96302]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((v) => !v)}
                      aria-label="Hiện/ẩn mật khẩu"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#777] cursor-pointer"
                    >
                      {showPass ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="accent-[#F96302]"
                    />
                    Ghi nhớ đăng nhập
                  </label>
                  <button
                    type="button"
                    onClick={() => setMode("forgot")}
                    className="text-[#F96302] font-semibold hover:underline cursor-pointer"
                  >
                    Quên mật khẩu?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-[#F96302] hover:bg-[#D94E00] text-white font-extrabold cursor-pointer"
                >
                  Đăng nhập
                </button>
              </form>

              <div className="pt-3 border-t border-[#f0f0f0] text-center space-y-2">
                <div className="text-xs text-[#888]">
                  Trải nghiệm ngay không cần nhập mật khẩu:
                </div>
                <button
                  type="button"
                  onClick={handleDemo}
                  className="w-full py-2.5 rounded-lg border-2 border-[#F96302] bg-[#FFF7ED] hover:bg-[#F96302] text-[#F96302] hover:text-white font-bold text-xs sm:text-sm transition cursor-pointer"
                >
                  🍊 Đăng nhập nhanh tài khoản Demo (Nguyễn Minh Anh)
                </button>
              </div>
            </>
          )}

          {mode === "register" && (
            <form onSubmit={handleRegister} className="space-y-3 text-sm">
              <div>
                <label className="block text-xs font-bold text-[#555] mb-1">
                  Họ và tên *
                </label>
                <input
                  required
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Nguyễn Văn A"
                  className="w-full rounded-lg border border-[#ddd] px-3 py-2 outline-none focus:border-[#F96302]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#555] mb-1">
                  Email *
                </label>
                <input
                  required
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="email@example.com"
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
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="0909 123 456"
                  className="w-full rounded-lg border border-[#ddd] px-3 py-2 outline-none focus:border-[#F96302]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#555] mb-1">
                  Mật khẩu *
                </label>
                <input
                  required
                  type="password"
                  minLength={6}
                  value={regPass}
                  onChange={(e) => setRegPass(e.target.value)}
                  placeholder="Ít nhất 6 ký tự"
                  className="w-full rounded-lg border border-[#ddd] px-3 py-2 outline-none focus:border-[#F96302]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#555] mb-1">
                  Xác nhận mật khẩu *
                </label>
                <input
                  required
                  type="password"
                  minLength={6}
                  value={regConfirm}
                  onChange={(e) => setRegConfirm(e.target.value)}
                  placeholder="Nhập lại mật khẩu"
                  className="w-full rounded-lg border border-[#ddd] px-3 py-2 outline-none focus:border-[#F96302]"
                />
              </div>
              <label className="flex items-center gap-2 text-xs text-[#555] cursor-pointer">
                <input required type="checkbox" className="accent-[#F96302]" />
                Tôi đồng ý với Điều khoản sử dụng của OrangeBook
              </label>
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#F96302] hover:bg-[#D94E00] text-white font-extrabold cursor-pointer"
              >
                Tạo tài khoản OrangeBook
              </button>
            </form>
          )}

          {mode === "forgot" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                showToast(
                  `Đã gửi hướng dẫn khôi phục mật khẩu tới ${forgotEmail}`
                );
                setMode("login");
              }}
              className="space-y-3 text-sm"
            >
              <div className="text-xs text-[#666]">
                Nhập email đã đăng ký để nhận hướng dẫn đặt lại mật khẩu:
              </div>
              <input
                required
                type="email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full rounded-lg border border-[#ddd] px-3 py-2 outline-none focus:border-[#F96302]"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#F96302] text-white font-extrabold cursor-pointer"
              >
                Gửi yêu cầu
              </button>
              <button
                type="button"
                onClick={() => setMode("login")}
                className="w-full text-xs font-bold text-[#666] hover:text-[#F96302] cursor-pointer"
              >
                ← Quay lại đăng nhập
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <div className="fhs-container py-12 text-center text-sm text-[#777]">
          Đang tải...
        </div>
      }
    >
      <AuthPageContent />
    </Suspense>
  );
}
