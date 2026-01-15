"use client";

import { useState, useEffect } from "react";
import { LegalHeader } from "./LegalHeader";
import { APP_CONTENT } from "@/data/content";

export function PrivacyToggle() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab] = useState<"privacy" | "legal" | "terms">("privacy");
  const [cookieConsent, setCookieConsent] = useState<
    "accepted" | "rejected" | "pending"
  >("pending");

  useEffect(() => {
    const savedConsent = localStorage.getItem("cookie-consent");
    if (savedConsent === "accepted" || savedConsent === "rejected") {
      setCookieConsent(savedConsent);
    }
  }, []);

  const handleAcceptCookies = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setCookieConsent("accepted");
    setIsOpen(false);
  };

  const handleRejectCookies = () => {
    localStorage.setItem("cookie-consent", "rejected");
    setCookieConsent("rejected");
    setIsOpen(false);
  };

  const openCookiesModal = () => {
    setIsOpen(true);
  };

  return (
    <>
      {/* Cookie Banner for first-time visitors */}
      {cookieConsent === "pending" && !isOpen && (
        <div className="fixed bottom-0 left-0 right-0 z-[100] p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] animate-slideUp">
          <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-2xl hidden sm:block">
                <span className="material-symbols-outlined text-3xl text-slate-700 dark:text-slate-300">
                  cookie
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {APP_CONTENT.ui.cookies.banner_title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
                  {APP_CONTENT.ui.cookies.banner_msg}{" "}
                  <a
                    href="/privacidad#cookies"
                    className="text-primary font-bold hover:underline"
                  >
                    {APP_CONTENT.ui.cookies.policy_link}
                  </a>{" "}
                  o gestionar tus{" "}
                  <button
                    onClick={openCookiesModal}
                    className="text-primary font-bold hover:underline"
                  >
                    {APP_CONTENT.ui.cookies.settings_btn}
                  </button>
                  .
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <button
                onClick={handleRejectCookies}
                className="flex-1 md:flex-none px-6 py-3 rounded-full text-sm font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all border border-slate-200 dark:border-slate-700"
              >
                {APP_CONTENT.ui.cookies.reject_btn}
              </button>
              <button
                onClick={handleAcceptCookies}
                className="flex-1 md:flex-none px-8 py-3 rounded-full text-sm font-bold bg-primary text-white hover:scale-105 active:scale-95 transition-all shadow-lg"
              >
                {APP_CONTENT.ui.cookies.accept_btn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={openCookiesModal}
        className="fixed bottom-6 left-6 z-40 group"
        aria-label={APP_CONTENT.ui.cookies.banner_title}
        title={APP_CONTENT.ui.cookies.banner_title}
      >
        <div className="bg-slate-900 dark:bg-slate-800 text-white w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 border border-slate-700/50 flex items-center justify-center">
          <span className="material-symbols-outlined text-2xl">cookie</span>
        </div>
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90dvh] overflow-hidden flex flex-col animate-slideUp">
            <LegalHeader
              activeTab={activeTab}
              cookieConsent={cookieConsent}
              onClose={() => setIsOpen(false)}
              isModal={true}
            />

            {/* Content Area */}
            <div
              id="legal-content-area"
              className="flex-1 overflow-y-auto p-6 sm:p-10 custom-scrollbar bg-white dark:bg-slate-900"
            >
              {/* Cookies Tab - (Único contenido activo) */}
              {activeTab === "privacy" && (
                <div className="space-y-10">
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700">
                    <h3 className="text-xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3 uppercase tracking-tight">
                      <span className="material-symbols-outlined text-primary">
                        cookie
                      </span>
                      {APP_CONTENT.ui.cookies.modal_title}
                    </h3>
                    <p className="text-base text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                      {APP_CONTENT.ui.cookies.modal_msg} Puedes ver nuestra{" "}
                      <a
                        href="/privacidad#cookies"
                        className="text-primary font-bold hover:underline"
                      >
                        {APP_CONTENT.ui.cookies.policy_link} detallada aquí
                      </a>
                      .
                    </p>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                        <div>
                          <h4 className="font-black text-slate-900 dark:text-white text-base uppercase tracking-tight">
                            {APP_CONTENT.ui.cookies.technical_title}
                          </h4>
                          <p className="text-xs text-slate-500 font-medium">
                            {APP_CONTENT.ui.cookies.technical_desc}
                          </p>
                        </div>
                        <div className="text-primary font-black text-[10px] uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full">
                          {APP_CONTENT.ui.cookies.technical_required}
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                        <div>
                          <h4 className="font-black text-slate-900 dark:text-white text-base uppercase tracking-tight">
                            {APP_CONTENT.ui.cookies.marketing_title}
                          </h4>
                          <p className="text-xs text-slate-500 font-medium">
                            {APP_CONTENT.ui.cookies.marketing_desc}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span
                            className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                              cookieConsent === "accepted"
                                ? "bg-green-100 text-green-600"
                                : "bg-slate-100 text-slate-400"
                            }`}
                          >
                            {cookieConsent === "accepted"
                              ? APP_CONTENT.ui.cookies.marketing_active
                              : APP_CONTENT.ui.cookies.marketing_inactive}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                      onClick={handleRejectCookies}
                      className="w-full py-5 rounded-2xl font-black uppercase tracking-widest text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition-all border border-slate-200 dark:border-slate-700"
                    >
                      {APP_CONTENT.ui.cookies.reject_non_essential}
                    </button>
                    <button
                      onClick={handleAcceptCookies}
                      className="w-full py-5 rounded-2xl font-black uppercase tracking-widest text-xs bg-primary text-white hover:scale-[1.02] shadow-xl transition-all"
                    >
                      {APP_CONTENT.ui.cookies.accept_all}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="bg-slate-50 dark:bg-slate-800/50 px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                {APP_CONTENT.ui.cookies.status_label}:{" "}
                <span
                  className={
                    cookieConsent === "accepted"
                      ? "text-green-500 font-bold"
                      : "text-slate-400"
                  }
                >
                  {cookieConsent === "accepted"
                    ? APP_CONTENT.ui.cookies.status_accepted
                    : cookieConsent === "rejected"
                    ? APP_CONTENT.ui.cookies.status_rejected
                    : APP_CONTENT.ui.cookies.status_pending}
                </span>
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="bg-slate-900 dark:bg-slate-800 text-white px-8 py-2.5 rounded-full hover:scale-105 active:scale-95 transition-all font-bold text-sm shadow-md"
              >
                {APP_CONTENT.ui.buttons.close}
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(100%);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #334155;
        }
      `}</style>
    </>
  );
}
