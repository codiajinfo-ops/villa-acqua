"use client";

import React from "react";
import { useMenu } from "@/hooks/useMenu";
import { MenuCard } from "./MenuCard";
import Link from "next/link";
import { APP_CONTENT } from "@/data/content";

export const LatestProducts: React.FC = () => {
  const { sections, loading } = useMenu();

  const [selectedImage, setSelectedImage] = React.useState<string | null>(null);

  if (loading) return null;

  const validItems = sections
    .filter((section) => {
      const t = section.title.toLowerCase();
      const type = (section as any).type;
      if (type === "drink" || type === "menu") return false;
      if (
        t.includes("bebida") ||
        t.includes("vino") ||
        t.includes("cerveza") ||
        t.includes("refresco") ||
        t.includes("copa")
      )
        return false;
      if (t.includes("menú") || t.includes("menu") || t.includes("día"))
        return false;
      return true;
    })
    .flatMap((section) => section.items)
    .slice(0, 3);

  if (validItems.length === 0) return null;

  return (
    <section className="py-8 bg-bg-light dark:bg-bg-dark/50 transition-colors duration-500">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-6">
          <div>
            <span className="text-primary-light font-black tracking-[0.4em] uppercase text-[10px] mb-3 block">
              {APP_CONTENT.ui.badges.latest_products_subtitle}
            </span>
            <h2 className="text-3xl md:text-4xl font-black italic tracking-tighter leading-none text-text-primary-light dark:text-white">
              {APP_CONTENT.ui.badges.latest_products_title}
            </h2>
          </div>
          <Link
            href="/carta"
            className="group flex items-center gap-3 text-xs font-black tracking-[0.2em] uppercase hover:text-primary-light transition-all shrink-0 bg-white dark:bg-surface-dark px-6 py-3 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 active:scale-95 border border-primary/5"
            aria-label="Ver toda la carta"
          >
            {APP_CONTENT.ui.footer.links.menu}
            <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">
              arrow_right_alt
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {validItems.map((item, i) => (
            <MenuCard key={i} item={item} onImageClick={setSelectedImage} />
          ))}
        </div>
      </div>

      {/* Visualizador de Imagen (Modal Fullscreen) */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 md:p-10 cursor-zoom-out fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white bg-white/10 hover:bg-white/20 p-3 rounded-full backdrop-blur-md transition-all z-10 group"
            onClick={() => setSelectedImage(null)}
          >
            <span className="material-symbols-outlined text-3xl group-hover:rotate-90 transition-transform">
              close
            </span>
          </button>

          <div
            className="relative w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt="Vista previa del plato"
              className="max-w-full max-h-full object-contain rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] slide-up"
            />
          </div>
        </div>
      )}
    </section>
  );
};
