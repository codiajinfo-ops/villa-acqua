
// BIBLIOTECA DE EFECTOS
// Ajusta la velocidad y comportamiento de las animaciones.

export const EFFECTS = {
  transitions: {
    fast: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
    medium: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
    slow: '500ms cubic-bezier(0.4, 0, 0.2, 1)',
    smooth: '700ms cubic-bezier(0.16, 1, 0.3, 1)', // Apple-like easing
  },
  
  animations: {
    fadeIn: {
      duration: '0.8s',
      yOffset: '20px'
    },
    slideIn: {
      duration: '0.5s',
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)'
    }
  },
  
  blur: {
    glass: '12px',  // Efecto cristal
    overlay: '4px'  // Fondo de modales
  }
};
