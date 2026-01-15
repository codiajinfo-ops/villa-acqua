import React from "react";
import { APP_CONTENT } from "@/data/content";
import { BUSINESS_CONFIG } from "@/config/business";
import Link from "next/link";

export const Hero: React.FC = () => (
  <section
    id="hero"
    className="relative min-h-[100dvh] w-full overflow-hidden flex items-center justify-center text-center px-6 pt-20"
  >
    {/* Overlay with dynamic theme colors */}
    <div
      className="absolute inset-0 bg-cover bg-center transition-all duration-700 bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.95)), url('/hero.webp')`,
      }}
    />

    <div className="relative z-10 max-w-4xl fade-in flex flex-col items-center">
      <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-white text-[10px] font-black uppercase tracking-[0.2em] mb-6">
        <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />{" "}
        {APP_CONTENT.ui.badges.hero_exclusive}
      </div>

      <h1 className="font-black text-white tracking-tighter mb-6 italic leading-[0.9] drop-shadow-2xl">
        {APP_CONTENT.hero.headline}
      </h1>

      <p className="text-accent text-base md:text-xl font-black italic mb-6 tracking-tight">
        {APP_CONTENT.hero.subheadline}
      </p>

      <p className="text-gray-200 text-base md:text-lg font-medium mb-8 max-w-xl mx-auto leading-relaxed opacity-90">
        {APP_CONTENT.hero.tagline}
      </p>

      <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
        <Link
          href={APP_CONTENT.hero.cta_button.href}
          className="bg-primary hover:bg-primary-dark text-white font-black text-sm md:text-base px-8 py-3 md:px-10 md:py-4 rounded-full transition-all hover:scale-105 active:scale-95 flex items-center gap-3 shadow-[0_0_20px_rgba(184,50,47,0.4)]"
          aria-label={APP_CONTENT.hero.cta_button.text}
        >
          {APP_CONTENT.hero.cta_button.text}
          <span className="material-symbols-outlined fill-1 text-xl">
            restaurant
          </span>
        </Link>
      </div>
    </div>

    {/* Scroll indicator for accessibility and UX */}
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
      <span className="material-symbols-outlined text-white/50 text-3xl">
        keyboard_double_arrow_down
      </span>
    </div>
  </section>
);
