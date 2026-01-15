import { BUSINESS_CONFIG } from "./business";

export const ENV = {
  // Las credenciales de Supabase se cargan desde las variables de entorno (.env.local)
  // No se incluyen valores por defecto para evitar exponer secretos en el código fuente.
  SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",

  // ID del restaurante configurado para este template
  RESTAURANT_ID:
    process.env.NEXT_PUBLIC_RESTAURANT_ID ||
    "91009c17-3f0e-4378-841e-d33652660bb6",

  // Resend API configuration
  RESEND_API_KEY: process.env.RESEND_API_KEY || "",

  // Email configuration
  EMAIL: {
    FROM: process.env.EMAIL_FROM || BUSINESS_CONFIG.contact.email,
    TO: process.env.EMAIL_TO || BUSINESS_CONFIG.contact.supportEmail,
    TEMPLATE_NAME: "web-la-nueva-pecora",
  },

  STORAGE_KEYS: {
    CART: "restaurant_cart_v1",
    THEME: "restaurant_theme_pref",
  },
};
