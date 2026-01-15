"use client";

import React from "react";

interface LegalHeaderProps {
  activeTab: "privacy" | "legal" | "terms";
  cookieConsent?: "accepted" | "rejected" | "pending";
  onClose?: () => void;
  isModal?: boolean;
}

export const LegalHeader: React.FC<LegalHeaderProps> = ({
  activeTab,
  cookieConsent,
  onClose,
  isModal = false,
}) => {
  const getSubheadline = () => {
    switch (activeTab) {
      case "privacy":
        return "Política de Privacidad y Cookies";
      case "legal":
        return "Aviso Legal y Datos Identificativos";
      case "terms":
        return "Términos y Condiciones de Uso";
      default:
        return "Información Legal";
    }
  };

  const getTitle = () => {
    switch (activeTab) {
      case "privacy":
        return "Privacidad y Cookies";
      case "legal":
        return "Aviso Legal";
      case "terms":
        return "Términos";
      default:
        return "Legal";
    }
  };

  return (
    <div className="bg-slate-900 dark:bg-slate-800 text-white px-6 py-5 flex items-center justify-between border-b border-slate-700/50">
      <div className="flex items-center gap-3">
        <span className="material-symbols-outlined text-3xl text-primary font-fill">
          cookie
        </span>
        <div>
          <h2 className="text-xl font-bold">{getTitle()}</h2>
          <p className="text-sm text-slate-400 font-medium">
            {getSubheadline()}
          </p>
        </div>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="p-2 hover:bg-white/10 rounded-full transition-colors group/close"
          aria-label="Cerrar"
        >
          <span className="material-symbols-outlined text-white group-hover/close:rotate-90 transition-transform">
            close
          </span>
        </button>
      )}
    </div>
  );
};
