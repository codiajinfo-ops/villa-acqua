"use client";

import React, { useEffect } from "react";
import { THEME } from "../config/theme";
import { EFFECTS } from "../config/effects";

export const ThemeManager: React.FC = () => {
  useEffect(() => {
    const root = document.documentElement;

    const hexToRgb = (hex: string) => {
      // Remove hash if present
      const cleanHex = hex.startsWith("#") ? hex.slice(1) : hex;

      // Expand shorthand form (e.g. "03F") to full form (e.g. "0033FF")
      const fullHex =
        cleanHex.length === 3
          ? cleanHex
              .split("")
              .map((char) => char + char)
              .join("")
          : cleanHex;

      const result = /^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
      return result
        ? `${parseInt(result[1], 16)} ${parseInt(result[2], 16)} ${parseInt(
            result[3],
            16
          )}`
        : null;
    };

    Object.entries(THEME.colors).forEach(([key, value]) => {
      const rgb = hexToRgb(value);
      if (rgb) {
        root.style.setProperty(`--color-${key}-rgb`, rgb);
      }
      root.style.setProperty(`--color-${key}`, value);
    });

    Object.entries(THEME.layout.radius).forEach(([key, value]) => {
      root.style.setProperty(`--radius-${key}`, value);
    });

    root.style.setProperty("--font-main", THEME.layout.fonts.main);
    root.style.setProperty("--transition-smooth", EFFECTS.transitions.smooth);
    root.style.setProperty("--blur-glass", EFFECTS.blur.glass);
  }, []);

  return null;
};
