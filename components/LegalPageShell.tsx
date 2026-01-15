import React from "react";
import { LegalTabs } from "./LegalTabs";
import { LegalHeader } from "./LegalHeader";

interface LegalPageShellProps {
  children: React.ReactNode;
  activeTabId: "privacy" | "legal" | "terms";
}

export const LegalPageShell: React.FC<LegalPageShellProps> = ({
  children,
  activeTabId,
}) => {
  return (
    <main className="min-h-[100dvh] bg-bg-light dark:bg-bg-dark py-12 sm:py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
          <LegalHeader activeTab={activeTabId} />
          <LegalTabs activeTabId={activeTabId} isModal={false} />
          <div className="p-6 sm:p-12">{children}</div>
        </div>
      </div>
    </main>
  );
};
