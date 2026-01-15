"use client";

import React from "react";
import { useCart } from "./CartContext";
import { APP_CONTENT } from "@/data/content";

export const FloatingCTA: React.FC = () => {
  const { totalQuantity, setIsCartOpen } = useCart();

  if (totalQuantity <= 0) return null;

  return (
    <button
      onClick={() => setIsCartOpen(true)}
      className="fixed bottom-8 right-8 z-[70] bg-accent text-bg-dark font-black px-10 py-6 rounded-full shadow-[0_20px_50px_rgba(245,158,11,0.3)] hover:scale-105 active:scale-90 transition-all flex items-center gap-4 group animate-fade-in"
      aria-label={`Ver mi pedido (${totalQuantity} productos)`}
    >
      <span className="material-symbols-outlined text-3xl group-hover:rotate-12 transition-transform">
        receipt_long
      </span>
      <span className="hidden sm:inline tracking-tighter text-xl uppercase">
        {APP_CONTENT.ui.buttons.view_order}
      </span>
      <span className="bg-bg-dark text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-black border-2 border-accent/20">
        {totalQuantity}
      </span>
    </button>
  );
};
