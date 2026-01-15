"use client";

import React, { useState, useEffect } from "react";
import { MenuItem, ProductVariant } from "@/types";
import { useCart } from "./CartContext";
import { APP_CONTENT } from "@/data/content";

export const MenuCard: React.FC<{
  item: MenuItem;
  isCompact?: boolean;
  onImageClick?: (image: string) => void;
}> = ({ item, isCompact = false, onImageClick }) => {
  const { addToCart } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    item.variants && item.variants.length > 0 ? item.variants[0] : null
  );

  useEffect(() => {
    if (item.variants && item.variants.length > 0) {
      setSelectedVariant(item.variants[0]);
    } else {
      setSelectedVariant(null);
    }
  }, [item]);

  const currentPrice = selectedVariant ? selectedVariant.price : item.price;
  const isHeader =
    item.type === "SECTION_HEADER" || item.description === "SECTION_HEADER";

  const handleAddToCart = () => {
    addToCart({
      ...(item as any),
      price: currentPrice,
      // Actualizamos el nombre para que en el carrito se vea claramente qué variante es
      name: selectedVariant
        ? `${item.name} (${selectedVariant.name})`
        : item.name,
      selectedVariant: selectedVariant || undefined,
    });
  };

  if (isHeader) {
    return (
      <div className="w-full py-6 flex items-center justify-center gap-4 col-span-full">
        <div className="h-[1px] flex-1 bg-primary/10"></div>
        <h5 className="text-xs font-black tracking-[0.3em] text-primary/60 uppercase text-center shrink-0">
          {item.name}
        </h5>
        <div className="h-[1px] flex-1 bg-primary/10"></div>
      </div>
    );
  }

  // Diseño tipo lista clásica para mayor densidad
  return (
    <div className="group relative flex items-start gap-3 sm:gap-6 py-3 sm:py-4 px-2 sm:px-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/10 transition-all duration-300 border-b border-transparent last:border-none border-slate-100/50">
      {/* 1. Foto (Si existe) */}
      {item.image && (
        <div
          onClick={() => onImageClick?.(item.image!)}
          className={`${
            isCompact
              ? "w-16 h-16 sm:w-20 sm:h-20"
              : "w-20 h-20 sm:w-24 sm:h-24"
          } flex-shrink-0 rounded-xl sm:rounded-2xl overflow-hidden shadow-md group-hover:shadow-2xl transition-all ${
            onImageClick ? "cursor-zoom-in active:scale-95" : ""
          }`}
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
      )}

      {/* 2. Información Principal */}
      <div className="flex-1 flex flex-col gap-0.5 min-w-0 py-0.5">
        <h4
          className={`${
            isCompact ? "text-xs sm:text-sm" : "text-sm sm:text-base"
          } font-black tracking-tight text-slate-900 dark:text-white group-hover:text-primary transition-colors line-clamp-3 leading-tight`}
        >
          {item.name}
          {item.popular && (
            <span className="ml-2 text-[8px] font-black text-accent bg-accent/10 px-1 py-0.5 rounded tracking-wider uppercase inline-block align-middle">
              Top
            </span>
          )}
        </h4>
        {item.description && (
          <p className="text-[11px] sm:text-sm text-slate-500 dark:text-gray-400 font-medium leading-snug line-clamp-2 pr-1 mt-0.5">
            {item.description}
          </p>
        )}

        {/* Variantes (Chips) - Más compactas en móvil */}
        {item.variants && item.variants.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {item.variants.map((v) => (
              <button
                key={v.id}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedVariant(v);
                }}
                className={`px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wide border transition-all ${
                  selectedVariant?.id === v.id
                    ? "bg-slate-900 dark:bg-white text-white dark:text-bg-dark border-slate-900 dark:border-white shadow-sm scale-105"
                    : "bg-transparent border-slate-200 dark:border-slate-700 text-slate-500 hover:border-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                }`}
              >
                {v.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3. Acción y Precio (Columna Derecha) */}
      <div className="flex flex-col items-center justify-center gap-1.5 shrink-0 min-w-[50px] sm:min-w-[70px]">
        {currentPrice !== null && (
          <span className="text-sm sm:text-lg font-black text-slate-900 dark:text-white whitespace-nowrap">
            {currentPrice}
            <span className="text-primary text-[9px] sm:text-[10px] ml-0.5 italic font-medium">
              €
            </span>
          </span>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleAddToCart();
          }}
          className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-primary hover:text-white transition-all flex items-center justify-center group/btn shadow-sm hover:shadow-md active:scale-95"
          title={APP_CONTENT.ui.buttons.add_to_cart}
          disabled={!currentPrice}
        >
          <span className="material-symbols-outlined text-lg sm:text-2xl group-hover/btn:rotate-12 transition-transform">
            add_shopping_cart
          </span>
        </button>
      </div>
    </div>
  );
};
