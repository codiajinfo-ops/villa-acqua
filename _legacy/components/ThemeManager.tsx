
import React, { useEffect } from 'react';
import { THEME } from '../config/theme';
import { EFFECTS } from '../config/effects';

export const ThemeManager: React.FC = () => {
  useEffect(() => {
    const root = document.documentElement;

    // Inyectar Colores como Variables CSS
    Object.entries(THEME.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });

    // Inyectar Radius
    Object.entries(THEME.layout.radius).forEach(([key, value]) => {
      root.style.setProperty(`--radius-${key}`, value);
    });
    
    // Inyectar Fonts
    root.style.setProperty('--font-main', THEME.layout.fonts.main);

    // Inyectar Efectos
    root.style.setProperty('--transition-smooth', EFFECTS.transitions.smooth);
    root.style.setProperty('--blur-glass', EFFECTS.blur.glass);

  }, []);

  return null; // Este componente no renderiza nada visualmente
};
