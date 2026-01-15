import React from "react";
import { BUSINESS_CONFIG } from "@/config/business";
import { APP_CONTENT } from "@/data/content";

export const ContactSection: React.FC = () => {
  const { address, contact } = BUSINESS_CONFIG;

  return (
    <section className="py-8 bg-white dark:bg-bg-dark border-t border-primary/10 transition-colors duration-500">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Ubicación */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <span className="material-symbols-outlined text-primary-light">
                location_on
              </span>
              <h3 className="text-lg font-black italic tracking-tight uppercase">
                {APP_CONTENT.ui.contact.visit_us}
              </h3>
            </div>
            <p className="text-text-secondary-light dark:text-gray-400 font-semibold text-base leading-relaxed">
              {address.street}
              <br />
              <span className="text-primary-light">{address.zip}</span>{" "}
              {address.city}
            </p>
          </div>

          {/* Contacto Directo Integrado */}
          <div className="flex flex-col justify-center gap-4">
            <div className="flex items-center gap-4 group/item">
              <div className="w-10 h-10 rounded-xl bg-primary/5 dark:bg-white/5 flex items-center justify-center shrink-0 group-hover/item:bg-primary transition-colors">
                <span className="material-symbols-outlined text-primary-light group-hover/item:text-white transition-colors">
                  call
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-primary-light opacity-70">
                  Llámanos
                </span>
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  className="font-black text-lg sm:text-xl text-primary hover:text-primary-light transition-all tracking-tighter"
                  aria-label={`Llamar al ${contact.phone}`}
                >
                  {contact.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 group/item">
              <div className="w-10 h-10 rounded-xl bg-primary/5 dark:bg-white/5 flex items-center justify-center shrink-0 group-hover/item:bg-primary transition-colors">
                <span className="material-symbols-outlined text-primary-light group-hover/item:text-white transition-colors">
                  mail
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-black uppercase tracking-widest text-primary-light opacity-70">
                  Escríbenos
                </span>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-sm font-bold text-text-secondary-light dark:text-gray-300 hover:text-primary transition-all truncate"
                  aria-label={`Enviar email a ${contact.email}`}
                >
                  {contact.email}
                </a>
              </div>
            </div>
          </div>

          {/* Mapa / Botón */}
          <div className="flex flex-col items-center md:items-end justify-center">
            <a
              href={`https://maps.google.com/maps?q=${encodeURIComponent(
                address.street + ", " + address.zip + " " + address.city
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white px-10 py-5 rounded-full font-black italic tracking-tight hover:bg-primary-dark transition-all flex items-center gap-2 group shadow-[0_10px_30px_rgba(30,58,138,0.2)] active:scale-95"
              aria-label={APP_CONTENT.ui.contact.how_to_get}
            >
              {APP_CONTENT.ui.contact.how_to_get}
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                arrow_forward_ios
              </span>
            </a>
          </div>
        </div>

        {/* Mapa Embed Sutil */}
        <div className="mt-8 rounded-[3rem] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 h-80 border border-primary/5 shadow-2xl relative">
          <iframe
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            title={`Mapa de ubicación de ${BUSINESS_CONFIG.brandName}`}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(
              address.street + ", " + address.zip + " " + address.city
            )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
          ></iframe>
          <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/5 rounded-[3rem]" />
        </div>
      </div>
    </section>
  );
};
