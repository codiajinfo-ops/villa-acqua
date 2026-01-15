"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "./CartContext";
import { APP_CONTENT } from "@/data/content";
import { BUSINESS_CONFIG } from "@/config/business";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const Header: React.FC = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalQuantity, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  // Solid background only when scrolled or not home, AND menu is closed.
  const showSolidHeader = (isScrolled || !isHome) && !isMobileMenuOpen;

  // Computed text color class to avoid repetition
  const textColorClass = showSolidHeader
    ? "text-bg-dark dark:text-white"
    : "text-white";

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${
          showSolidHeader
            ? "bg-bg-light/95 dark:bg-bg-dark/95 backdrop-blur-md shadow-md py-3"
            : "bg-gradient-to-b from-black/80 via-black/20 to-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="material-symbols-outlined text-primary text-3xl transition-transform group-hover:rotate-12">
              eco
            </span>
            <span
              className={`text-xl font-black tracking-tighter ${textColorClass}`}
            >
              {BUSINESS_CONFIG.brandName.toUpperCase()}
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {APP_CONTENT.navigation.map((nav) => (
              <Link
                key={nav.href}
                href={nav.href}
                className={`text-sm font-bold tracking-wide uppercase hover:text-primary transition-colors relative group ${textColorClass}`}
              >
                {nav.label}
                <span
                  className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all group-hover:w-full ${
                    showSolidHeader ? "bg-primary" : "bg-accent"
                  }`}
                />
              </Link>
            ))}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative group"
            >
              <span
                className={`material-symbols-outlined text-2xl ${textColorClass} group-hover:text-primary transition-colors`}
              >
                receipt_long
              </span>
              {totalQuantity > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white dark:border-bg-dark">
                  {totalQuantity}
                </span>
              )}
            </button>
            <Link
              href="/reservas"
              className="bg-primary hover:bg-primary-dark text-white font-bold px-6 py-2 rounded-full transition-all hover:scale-105 shadow-md text-sm"
            >
              {APP_CONTENT.ui.buttons.reserve}
            </Link>
          </div>

          <button
            className={`md:hidden z-[70] transition-colors duration-300 ${
              isMobileMenuOpen ? "text-white" : textColorClass
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="material-symbols-outlined text-3xl">
              {isMobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay - Outside nav to avoid padding shifts */}
      <div
        className={`fixed inset-0 bg-black/80 backdrop-blur-2xl z-[55] transition-all duration-500 md:hidden ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className={`flex flex-col items-center justify-center min-h-[100dvh] gap-8 transition-transform duration-500 ${
            isMobileMenuOpen ? "translate-y-0" : "translate-y-10"
          }`}
        >
          {APP_CONTENT.navigation.map((nav) => (
            <Link
              key={nav.href}
              href={nav.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-black text-white hover:text-primary transition-colors"
            >
              {nav.label}
            </Link>
          ))}
          <Link
            href="/reservas"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-4 bg-primary text-white font-black px-12 py-5 rounded-full text-xl shadow-lg hover:scale-105 transition-transform"
          >
            {APP_CONTENT.ui.buttons.reserve_cta}
          </Link>
        </div>
      </div>
    </>
  );
};
