"use client";

import React from "react";
import { APP_CONTENT } from "@/data/content";
import { BUSINESS_CONFIG } from "@/config/business";
import { ContactForm } from "./ContactForm";

export const BookingSection: React.FC = () => {
  const { contact } = BUSINESS_CONFIG;

  const whatsappPhone = contact.phone.replace(/[^0-9]/g, "");
  const whatsappMessage = encodeURIComponent(
    `Hola, quiero reservar una mesa en ${BUSINESS_CONFIG.brandName}`
  );
  const whatsappLink = `https://wa.me/${whatsappPhone}?text=${whatsappMessage}`;

  return (
    <section
      id="reservas"
      className="pt-24 md:pt-32 pb-24 bg-primary text-white relative overflow-hidden flex flex-col items-center justify-center min-h-[100dvh]"
    >
      {/* Background pattern/decoration */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent blur-[150px] rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white blur-[150px] rounded-full translate-x-1/2 translate-y-1/2" />
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent blur-[150px] rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white blur-[150px] rounded-full translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col gap-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto w-full">
          {/* Left Column: Info */}
          <div className="text-left animate-fade-in">
            <span className="text-accent font-black tracking-[0.4em] uppercase text-xs mb-6 block">
              {APP_CONTENT.ui.badges.hero_exclusive}
            </span>
            <h2 className="mb-8 text-white uppercase leading-none">
              {APP_CONTENT.ui.sections.booking_title}
            </h2>
            <p className="text-xl md:text-3xl font-bold mb-12 opacity-90 leading-tight italic max-w-xl">
              {APP_CONTENT.ui.sections.booking_desc}
            </p>

            <div className="flex flex-col gap-8 items-start">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-6 bg-[#25D366] text-white px-8 py-6 rounded-full text-xl font-black shadow-[0_20px_50px_rgba(37,211,102,0.4)] hover:scale-105 active:scale-95 transition-all group border-4 border-white/10 hover:border-white/30"
                aria-label={`Reservar por WhatsApp al ${contact.phone}`}
              >
                <span className="flex flex-col items-start leading-tight">
                  <span className="text-[10px] font-bold opacity-90 tracking-widest uppercase">
                    RESERVA RÁPIDA VÍA
                  </span>
                  <span className="text-lg block">WHATSAPP</span>
                </span>
                <svg
                  viewBox="0 0 24 24"
                  className="w-10 h-10 fill-current group-hover:rotate-12 transition-transform"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.396.015 12.03c0 2.12.554 4.189 1.605 6.006L0 24l6.117-1.605a11.803 11.803 0 005.925 1.598h.005c6.635 0 12.032-5.396 12.035-12.031a11.765 11.765 0 00-3.448-8.503z" />
                </svg>
              </a>

              <div className="flex flex-col sm:flex-row gap-8 sm:gap-12 pt-8 border-t border-white/10 w-full">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">
                    Teléfono
                  </p>
                  <p className="text-xl font-black">{contact.phone}</p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">
                    Email
                  </p>
                  <p className="text-xl font-black">{contact.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="animate-slide-left w-full">
            <ContactForm variant="dark" title="Pide tu mesa" />
          </div>
        </div>

        {/* Map Section Added */}
        <div className="w-full max-w-7xl mx-auto animate-fade-in">
          <div className="rounded-[2.5rem] sm:rounded-[3.5rem] overflow-hidden border border-white/10 shadow-2xl h-64 sm:h-96 grayscale hover:grayscale-0 transition-all duration-1000 relative">
            <iframe
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              title="Mapa de ubicación"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                BUSINESS_CONFIG.address.street +
                  ", " +
                  BUSINESS_CONFIG.address.zip +
                  " " +
                  BUSINESS_CONFIG.address.city
              )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
            ></iframe>
            <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/10 rounded-[3.5rem]" />
          </div>
        </div>
      </div>
    </section>
  );
};
