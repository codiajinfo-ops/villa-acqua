import React from "react";
import { APP_CONTENT } from "@/data/content";
import { BUSINESS_CONFIG } from "@/config/business";
import Link from "next/link";

export const Footer: React.FC = () => {
  const socialLinks = BUSINESS_CONFIG.socials;
  const hasSocials = Object.values(socialLinks).some(
    (link) => link && link !== "" && !link.endsWith(".com/") && !link.endsWith(".com")
  );

  return (
    <footer className="bg-black text-white py-12 border-t border-white/5 transition-colors duration-500">
      <div className="container mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-6 group">
          <span className="material-symbols-outlined text-accent text-3xl md:text-5xl transition-transform group-hover:rotate-12 duration-500">
            eco
          </span>
          <span className="text-2xl md:text-4xl font-black tracking-tighter italic">
            {BUSINESS_CONFIG.brandName.toUpperCase()}
          </span>
        </div>

        <p className="max-w-xl mx-auto text-gray-400 font-semibold leading-relaxed mb-6 opacity-80 text-sm border-b border-white/5 pb-8">
          {APP_CONTENT.meta.description}
        </p>

        <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-xs font-black tracking-widest uppercase text-accent mb-12">
          <Link
            href="/"
            className="hover:text-white transition-all hover:scale-110"
            aria-label="Ir al inicio"
          >
            {APP_CONTENT.ui.footer.links.home}
          </Link>
          <Link
            href="/carta"
            className="hover:text-white transition-all hover:scale-110"
            aria-label="Ver nuestra carta"
          >
            {APP_CONTENT.ui.footer.links.menu}
          </Link>
          <Link
            href="/reservas"
            className="hover:text-white transition-all hover:scale-110"
            aria-label="Hacer una reserva"
          >
            {APP_CONTENT.ui.footer.links.reserve}
          </Link>
          <Link
            href="/contacto"
            className="hover:text-white transition-all hover:scale-110"
            aria-label="Contactar con nosotros"
          >
            {APP_CONTENT.ui.footer.links.contact}
          </Link>
        </div>

        {/* Social Links - Only visible if links are configured and not default placeholders */}
        {hasSocials && (
          <div className="flex justify-center flex-wrap gap-6 mb-12 animate-fade-in">
            {socialLinks.instagram &&
              !socialLinks.instagram.endsWith(".com/") && (
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-primary-light hover:text-white transition-all hover:rotate-6 border border-white/10"
                  aria-label="Instagram"
                >
                  <i className="lucide-instagram w-5 h-5" />
                </a>
              )}
            {socialLinks.facebook && !socialLinks.facebook.endsWith(".com/") && (
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-primary-light hover:text-white transition-all hover:-rotate-6 border border-white/10"
                aria-label="Facebook"
              >
                <i className="lucide-facebook w-5 h-5" />
              </a>
            )}
            {socialLinks.tiktok && !socialLinks.tiktok.endsWith(".com/") && (
              <a
                href={socialLinks.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-primary-light hover:text-white transition-all hover:rotate-6 border border-white/10"
                aria-label="TikTok"
              >
                <svg
                  className="w-5 h-5 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.9-.39-2.82-.12-1.07.3-1.88 1.25-2.11 2.34-.38 1.71.01 3.6 1.4 4.63 1.1.84 2.58 1.13 3.92.71 1.05-.3 1.91-1.13 2.19-2.17.15-.55.19-1.12.18-1.69a633.22 633.22 0 01.04-10.74c.03-2.5.01-5 .01-7.5z" />
                </svg>
              </a>
            )}
            {socialLinks.twitter && !socialLinks.twitter.endsWith(".com/") && (
              <a
                href={socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-primary-light hover:text-white transition-all hover:-rotate-6 border border-white/10"
                aria-label="X (Twitter)"
              >
                <i className="lucide-twitter w-5 h-5" />
              </a>
            )}
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-[10px] font-bold text-gray-500 mb-12 bg-white/5 py-4 px-8 rounded-2xl border border-white/5 w-fit mx-auto transition-colors hover:bg-white/[0.07]">
          <Link
            href="/privacidad"
            className="hover:text-accent transition-colors flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[14px]">
              shield
            </span>
            {APP_CONTENT.ui.footer.links.privacy}
          </Link>
          <span className="opacity-20 hidden sm:inline">|</span>
          <Link
            href="/privacidad#cookies"
            className="hover:text-accent transition-colors flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[14px]">
              cookie
            </span>
            {APP_CONTENT.ui.footer.links.cookies}
          </Link>
          <span className="opacity-20 hidden sm:inline">|</span>
          <Link
            href="/aviso-legal"
            className="hover:text-accent transition-colors flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[14px]">
              gavel
            </span>
            {APP_CONTENT.ui.footer.links.legal}
          </Link>
        </div>

        <div className="pt-12 border-t border-white/5">
          <div className="flex flex-col items-center gap-8">
            <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest opacity-60">
              © {new Date().getFullYear()} Codiaj • {APP_CONTENT.ui.footer.rights}
            </p>

            <div className="flex flex-col items-center gap-3">
              <span className="uppercase tracking-[0.4em] text-[9px] text-gray-500 font-black opacity-40">
                Arquitectura Web Premium by
              </span>
              <a
                href={BUSINESS_CONFIG.developer.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-light hover:text-white font-black tracking-[0.2em] transition-all text-xs hover:scale-110 active:scale-95 px-4 py-2 bg-white/5 rounded-lg border border-white/5"
                aria-label={`Visitar web de ${BUSINESS_CONFIG.developer.name}`}
              >
                {BUSINESS_CONFIG.developer.name.toUpperCase()}
              </a>
              <span className="uppercase tracking-[0.1em] text-[8px] text-gray-600 font-bold opacity-30 mt-1">
                Ecosistema Digital para {BUSINESS_CONFIG.brandName}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
