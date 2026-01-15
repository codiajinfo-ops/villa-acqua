import { PRIVACY_POLICY } from "@/data/privacy";
import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: `Política de Privacidad | ${PRIVACY_POLICY.companyName}`,
  description: `Política de privacidad y protección de datos de ${PRIVACY_POLICY.companyName}. Información sobre cómo tratamos sus datos personales conforme al RGPD.`,
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell activeTabId="privacy">
      {/* Company Info Card */}
      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 sm:p-8 mb-12 border border-slate-200 dark:border-slate-700">
        <h2 className="text-xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3 uppercase tracking-tight">
          <span className="material-symbols-outlined text-primary">
            business
          </span>
          Información del Responsable
        </h2>
        <div className="grid sm:grid-cols-2 gap-6 text-sm text-slate-700 dark:text-slate-300">
          <div>
            <p className="font-bold text-slate-900 dark:text-white mb-1 uppercase text-[10px] tracking-widest opacity-50">
              Empresa
            </p>
            <p className="font-medium">{PRIVACY_POLICY.companyName}</p>
          </div>
          <div>
            <p className="font-bold text-slate-900 dark:text-white mb-1 uppercase text-[10px] tracking-widest opacity-50">
              CIF
            </p>
            <p className="font-medium">{PRIVACY_POLICY.cif}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="font-bold text-slate-900 dark:text-white mb-1 uppercase text-[10px] tracking-widest opacity-50">
              Dirección
            </p>
            <p className="font-medium">{PRIVACY_POLICY.companyAddress}</p>
          </div>
          <div>
            <p className="font-bold text-slate-900 dark:text-white mb-1 uppercase text-[10px] tracking-widest opacity-50">
              Email
            </p>
            <a
              href={`mailto:${PRIVACY_POLICY.companyEmail}`}
              className="text-primary hover:underline font-bold"
            >
              {PRIVACY_POLICY.companyEmail}
            </a>
          </div>
          <div>
            <p className="font-bold text-slate-900 dark:text-white mb-1 uppercase text-[10px] tracking-widest opacity-50">
              Teléfono
            </p>
            <a
              href={`tel:${PRIVACY_POLICY.companyPhone}`}
              className="text-primary hover:underline font-bold"
            >
              {PRIVACY_POLICY.companyPhone}
            </a>
          </div>
        </div>
      </div>

      {/* Privacy Sections */}
      <div className="space-y-12">
        {PRIVACY_POLICY.sections.map((section, index) => (
          <div
            key={index}
            id={
              section.title.toLowerCase().includes("cookies")
                ? "cookies"
                : undefined
            }
          >
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-4 uppercase tracking-tighter italic">
              <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-black text-sm non-italic">
                {index + 1}
              </span>
              {section.title.replace(/^\d+\.\s*/, "")}
            </h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed text-base">
              {section.content.map((paragraph, pIndex) => (
                <p
                  key={pIndex}
                  className={`${
                    paragraph.startsWith("•")
                      ? "pl-6 border-l-2 border-primary/20 italic"
                      : ""
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </LegalPageShell>
  );
}
