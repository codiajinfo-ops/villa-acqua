"use client";

import { APP_CONTENT } from "@/data/content";
import { BUSINESS_CONFIG } from "@/config/business";
import { useState } from "react";
import Link from "next/link";

interface FormData {
  nombre: string;
  email: string;
  telefono: string;
  mensaje: string;
  aceptaPoliticas: boolean;
}

import { ContactForm } from "./ContactForm";

export default function ContactPageClient() {
  const { address, contact } = BUSINESS_CONFIG;

  return (
    <main className="pt-16 sm:pt-28 pb-8 bg-white dark:bg-bg-dark transition-colors duration-500">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-4 sm:mb-8 animate-fade-in">
          <span className="text-primary-light font-black tracking-[0.4em] uppercase text-[10px] mb-1 sm:mb-2 block">
            {APP_CONTENT.ui.contact.contact_label}
          </span>
          <h1 className="font-black italic tracking-tighter text-text-primary-light dark:text-white uppercase leading-none">
            {APP_CONTENT.ui.contact.title}
          </h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Columna Izquierda: Info & Mapa */}
          <div className="flex flex-col gap-4 sm:gap-8 animate-slide-left">
            <div className="bg-bg-light dark:bg-surface-dark p-6 sm:p-8 rounded-[2.5rem] border border-primary/5 dark:border-white/5 shadow-xl shadow-primary/5 space-y-6 sm:space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-xl sm:text-2xl">
                    call
                  </span>
                </div>
                <div>
                  <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-light mb-0.5">
                    Reservas
                  </h3>
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="text-xl sm:text-3xl font-black text-primary hover:text-primary-light transition-all block tracking-tighter leading-none"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>

              <div className="h-[1px] w-full bg-primary/10" />

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-xl sm:text-2xl">
                    mail
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-light mb-0.5">
                    Email
                  </h3>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-sm sm:text-xl font-black text-text-primary-light dark:text-white hover:text-primary transition-all block truncate tracking-tight"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-primary text-white p-6 sm:p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-white/20 transition-all duration-700" />
              <div className="flex items-start gap-4 h-full relative z-10">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-white text-xl sm:text-2xl">
                    location_on
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/70 mb-1 leading-none">
                    Dirección
                  </h3>
                  <p className="text-lg sm:text-2xl font-black italic tracking-tighter leading-tight mb-4">
                    {address.street}
                    <br />
                    <span className="text-white bg-white/10 px-1 rounded">
                      {address.zip}
                    </span>{" "}
                    {address.city}
                  </p>
                  <a
                    href={`https://maps.google.com/maps?q=${encodeURIComponent(
                      address.street + ", " + address.zip + " " + address.city
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-black uppercase tracking-widest text-[10px] border-b-2 border-white/50 pb-0.5 hover:text-white transition-colors"
                  >
                    ¿Cómo llegar?{" "}
                    <span className="material-symbols-outlined text-[12px]">
                      open_in_new
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps Refined */}
            <div className="rounded-[2.5rem] sm:rounded-[3.5rem] overflow-hidden border border-primary/5 shadow-2xl h-64 sm:h-80 grayscale hover:grayscale-0 transition-all duration-1000 relative">
              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                title="Mapa de ubicación"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  address.street + ", " + address.zip + " " + address.city
                )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              ></iframe>
              <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/5 rounded-[3.5rem]" />
            </div>
          </div>

          {/* Columna Derecha: Formulario */}
          <div className="lg:sticky lg:top-24">
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
}
