"use client";

import React from "react";
import { useCart } from "./CartContext";
import { APP_CONTENT } from "@/data/content";

export const OrderListDrawer: React.FC = () => {
  const {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    isCartOpen,
    setIsCartOpen,
  } = useCart();
  const total = cartItems.reduce(
    (sum, item) => sum + (item.price || 0) * item.quantity,
    0
  );

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div
        className="absolute inset-0 bg-bg-dark/80 backdrop-blur-md transition-opacity"
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />
      <div
        className="relative w-full max-w-md bg-white dark:bg-surface-dark h-[100dvh] shadow-2xl flex flex-col animate-slide-left border-l border-white/5"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="pt-12 pb-5 px-5 md:px-6 bg-bg-dark text-white flex justify-between items-center border-b border-white/5">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-accent text-2xl">
              restaurant_menu
            </span>
            <h3
              id="cart-title"
              className="text-lg font-black italic tracking-tighter uppercase"
            >
              {APP_CONTENT.ui.cart.title}
            </h3>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="hover:rotate-90 transition-transform p-2 bg-white/5 rounded-full"
            aria-label="Cerrar pedido"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-3 no-scrollbar">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-40 py-20">
              <span className="material-symbols-outlined text-5xl mb-4 text-primary-light">
                production_quantity_limits
              </span>
              <p className="font-black italic text-lg uppercase tracking-tighter text-text-primary-light dark:text-white mb-2">
                {APP_CONTENT.ui.cart.empty_title}
              </p>
              <p className="text-sm font-medium text-text-secondary-light">
                {APP_CONTENT.ui.cart.empty_msg}
              </p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.name}
                className="flex gap-3 p-3 rounded-2xl bg-bg-light dark:bg-bg-dark/40 border border-primary/5 dark:border-white/5 shadow-sm group hover:shadow-md transition-all items-center"
              >
                <div className="flex-1">
                  <h4 className="font-black italic text-sm leading-tight mb-0.5 text-text-primary-light dark:text-white">
                    {item.name}
                  </h4>
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-black text-primary-light dark:text-accent italic">
                      €
                    </span>
                    <p className="text-sm font-black text-text-primary-light dark:text-gray-300">
                      {item.price}{" "}
                      <span className="text-[10px] uppercase opacity-50 ml-1">
                        / {APP_CONTENT.ui.cart.unit_price}
                      </span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-slate-100 dark:bg-white/5 p-1 rounded-full border border-primary/5">
                  <button
                    onClick={() => removeFromCart(item.name)}
                    className="w-7 h-7 rounded-full bg-white dark:bg-surface-dark text-slate-500 hover:text-red-500 shadow-sm flex items-center justify-center transition-all active:scale-90"
                    aria-label={`Quitar uno de ${item.name}`}
                  >
                    <span className="material-symbols-outlined text-base">
                      {item.quantity > 1 ? "remove" : "delete"}
                    </span>
                  </button>
                  <span className="font-black text-[11px] min-w-[18px] text-center text-text-primary-light dark:text-white">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => addToCart(item)}
                    className="w-7 h-7 rounded-full bg-primary text-white shadow-md flex items-center justify-center transition-all active:scale-90"
                    aria-label={`Añadir otro ${item.name}`}
                  >
                    <span className="material-symbols-outlined text-base">
                      add
                    </span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-5 md:p-6 border-t border-primary/5 dark:border-white/5 bg-gray-50 dark:bg-bg-dark/20">
          <div className="flex justify-between items-end mb-4">
            <div>
              <p className="text-[10px] font-black text-primary-light dark:text-accent uppercase tracking-[0.3em] mb-1">
                {APP_CONTENT.ui.cart.total_estimated}
              </p>
              <div className="flex items-baseline gap-1">
                <p className="text-2xl font-black italic tracking-tighter text-text-primary-light dark:text-white">
                  {total.toFixed(2)}
                </p>
                <span className="text-lg font-black text-primary-light italic">
                  €
                </span>
              </div>
            </div>
            <button
              onClick={clearCart}
              className="text-[10px] font-black text-red-500/60 uppercase hover:text-red-500 transition-colors tracking-widest underline decoration-red-500/20 underline-offset-4"
              aria-label="Borrar todos los productos del pedido"
            >
              {APP_CONTENT.ui.buttons.clear_cart}
            </button>
          </div>

          <div className="bg-white dark:bg-white/5 border border-primary/5 dark:border-white/5 rounded-2xl p-3 mb-4 text-[10px] font-black text-primary-light dark:text-accent uppercase tracking-widest leading-relaxed text-center shadow-sm">
            {APP_CONTENT.ui.cart.disclaimer}
          </div>

          <button
            onClick={() => setIsCartOpen(false)}
            className="w-full bg-primary text-white font-black h-12 rounded-xl shadow-xl shadow-primary/30 text-base hover:scale-[1.03] active:scale-[0.97] transition-all uppercase tracking-tighter flex items-center justify-center gap-2"
            aria-label="Cerrar pedido y volver a la carta"
          >
            {APP_CONTENT.ui.buttons.back_to_menu}
            <span className="material-symbols-outlined text-lg">
              check_circle
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
