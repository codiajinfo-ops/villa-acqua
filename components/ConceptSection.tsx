import React from "react";
import { APP_CONTENT } from "@/data/content";
import { BUSINESS_CONFIG } from "@/config/business";

export const ConceptSection: React.FC = () => (
  <section
    id="concepto"
    className="py-8 bg-bg-light dark:bg-bg-dark overflow-hidden transition-colors duration-500"
  >
    <div className="container mx-auto px-6 grid llvm:grid-cols-2 lg:grid-cols-2 gap-8 items-center">
      <div className="relative group order-2 lg:order-1">
        {/* Decorative background blur */}
        <div className="absolute -inset-10 bg-primary/10 blur-[100px] rounded-full group-hover:bg-primary/20 transition-all duration-1000" />

        <div className="relative overflow-hidden rounded-[3rem] shadow-2xl">
          <img
            src="/entrecot_premium.png"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-110"
            alt={BUSINESS_CONFIG.brandName}
          />
        </div>

        {/* Floating badge for extra premium feel */}
        <div className="absolute -bottom-4 -right-4 bg-black text-white p-4 rounded-2xl shadow-2xl hidden md:block rotate-3 group-hover:rotate-0 transition-transform duration-500">
          <p className="font-black italic text-xl tracking-tighter">
            Desde 2004
          </p>
        </div>
      </div>

      <div className="order-1 lg:order-2">
        <span className="text-primary-light font-black tracking-widest uppercase text-xs mb-4 block">
          {APP_CONTENT.ui.badges.concept}
        </span>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-black italic tracking-tighter leading-tight mt-2 mb-4 text-text-primary-light dark:text-white">
          {APP_CONTENT.ui.sections.concept_title}
        </h2>
        <p className="text-lg md:text-xl text-text-secondary-light dark:text-gray-300 leading-relaxed font-medium mb-10">
          {APP_CONTENT.about.description}
        </p>

        <div className="bg-white dark:bg-surface-dark p-6 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-xl shadow-primary/5 hover-float">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-10 h-1 bg-accent rounded-full" />
            <p className="text-xs font-black text-primary-light uppercase tracking-[0.2em]">
              {APP_CONTENT.ui.badges.philosophy}
            </p>
          </div>
          <p className="text-xl md:text-3xl font-black italic tracking-tight leading-tight text-text-primary-light dark:text-white mb-2">
            {APP_CONTENT.about.philosophy}
          </p>
        </div>
      </div>
    </div>
  </section>
);
