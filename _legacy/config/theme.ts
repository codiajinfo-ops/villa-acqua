
// SISTEMA DE DISEÑO
// Modifica estos valores para cambiar la apariencia completa de la aplicación.

export const THEME = {
  colors: {
    // Color principal (botones, acentos, iconos)
    primary: '#13ec6d',      
    'primary-dark': '#0dbd57', 
    
    // Fondos (Modo Oscuro)
    'bg-dark': '#102218',
    'surface-dark': '#1a2c23',
    
    // Fondos (Modo Claro)
    'bg-light': '#f6f8f7',
    
    // Textos
    'text-primary': '#111814',
    'text-secondary': '#618972',
    'text-inverse': '#ffffff',
  },
  
  layout: {
    radius: {
      button: '9999px',     // Redondeado completo
      card: '1.5rem',       // 24px
      input: '1rem',        // 16px
    },
    fonts: {
      main: '"Plus Jakarta Sans", sans-serif',
      // Si añades más fuentes, actualiza también index.html
    }
  }
};
