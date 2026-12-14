"use client";

import React from "react";
import { OrangeBookProvider } from "./StoreContext";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <OrangeBookProvider>
      <div id="top" className="min-h-screen flex flex-col bg-[#F5F2EE]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </OrangeBookProvider>
  );
}
