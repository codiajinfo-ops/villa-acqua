"use client";

import React from "react";
import { useRouter, usePathname } from "next/navigation";

interface Tab {
  id: string;
  label: string;
  icon: string;
  href: string;
}

export const LEGAL_TABS: Tab[] = [
  {
    id: "privacy",
    label: "Privacidad y Cookies",
    icon: "shield",
    href: "/privacidad",
  },
  { id: "legal", label: "Aviso Legal", icon: "gavel", href: "/aviso-legal" },
  { id: "terms", label: "Términos", icon: "description", href: "/terminos" },
];

interface LegalTabsProps {
  activeTabId?: string;
  onTabChange?: (tabId: string) => void;
  isModal?: boolean;
}

export const LegalTabs: React.FC<LegalTabsProps> = ({
  activeTabId,
  onTabChange,
  isModal = false,
}) => {
  const router = useRouter();
  const pathname = usePathname();

  // Detect current tab based on pathname and hash
  const detectActiveTab = () => {
    if (activeTabId) return activeTabId;

    const current = LEGAL_TABS.find((t) => t.href === pathname);
    return current?.id || "privacy";
  };

  const currentTabId = detectActiveTab();

  const handleTabClick = (tab: Tab) => {
    if (onTabChange) {
      onTabChange(tab.id);
    } else {
      router.push(tab.href);
    }
  };

  return (
    <div
      className={`flex overflow-x-auto border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 sticky top-0 z-10 scrollbar-hide ${
        isModal ? "" : "rounded-t-2xl"
      }`}
    >
      {LEGAL_TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => handleTabClick(tab)}
          className={`flex-1 min-w-fit px-4 py-4 font-bold transition-all text-xs sm:text-sm border-b-2 relative -mb-[1px] ${
            currentTabId === tab.id
              ? "text-primary border-primary bg-white dark:bg-slate-900 z-10"
              : "text-slate-500 border-transparent hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          <span className="flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-lg">
              {tab.icon}
            </span>
            <span className="hidden sm:inline">{tab.label}</span>
          </span>
        </button>
      ))}
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};
