"use client";

import { APP_CONTENT } from "@/data/content";
import { BUSINESS_CONFIG } from "@/config/business";
import { useCart } from "./CartContext";

export const WhatsAppCTA: React.FC = () => {
  const { totalQuantity } = useCart();
  const { contact } = BUSINESS_CONFIG;

  // Limpiamos el número de teléfono para el link de WhatsApp
  const phoneNumber = contact.phone.replace(/[^0-9]/g, "");
  const message = encodeURIComponent(APP_CONTENT.ui.badges.whatsapp_message);

  if (totalQuantity > 0) return null;

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[70] bg-[#25D366] text-white w-14 h-14 md:w-16 md:h-16 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:scale-110 active:scale-90 transition-all flex items-center justify-center border-2 md:border-4 border-white dark:border-bg-dark group animate-fade-in"
      aria-label="Contactar por WhatsApp"
    >
      <div className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-black px-2 py-1 rounded-lg shadow-lg rotate-12 group-hover:rotate-0 transition-transform">
        ¡HOLA!
      </div>
      <svg
        viewBox="0 0 24 24"
        className="w-8 h-8 md:w-9 md:h-9 drop-shadow-md"
        fill="currentColor"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.396.015 12.03c0 2.12.554 4.189 1.605 6.006L0 24l6.117-1.605a11.803 11.803 0 005.925 1.598h.005c6.635 0 12.032-5.396 12.035-12.031a11.765 11.765 0 00-3.448-8.503z" />
      </svg>
    </a>
  );
};
