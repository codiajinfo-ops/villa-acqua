import { AVISO_LEGAL } from "@/data/legal";
import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: `Aviso Legal | ${AVISO_LEGAL.companyName}`,
  description: `Aviso legal de ${AVISO_LEGAL.companyName}. Información sobre el uso del sitio web y condiciones legales.`,
};

export default function AvisoLegalPage() {
  return (
    <LegalPageShell activeTabId="legal">
      {/* Company Info Card */}
      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 sm:p-8 mb-12 border border-slate-200 dark:border-slate-700">
        <h2 className="text-xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3 uppercase tracking-tight">
          <span className="material-symbols-outlined text-primary">
            business
          </span>
          Datos Identificativos
        </h2>
        <div className="grid sm:grid-cols-2 gap-6 text-sm text-slate-700 dark:text-slate-300">
          <div>
            <p className="font-bold text-slate-900 dark:text-white mb-1 uppercase text-[10px] tracking-widest opacity-50">
              Empresa
            </p>
            <p className="font-medium">{AVISO_LEGAL.companyName}</p>
          </div>
          <div>
            <p className="font-bold text-slate-900 dark:text-white mb-1 uppercase text-[10px] tracking-widest opacity-50">
              CIF
            </p>
            <p className="font-medium">{AVISO_LEGAL.cif}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="font-bold text-slate-900 dark:text-white mb-1 uppercase text-[10px] tracking-widest opacity-50">
              Dirección
            </p>
            <p className="font-medium">{AVISO_LEGAL.companyAddress}</p>
          </div>
          <div>
            <p className="font-bold text-slate-900 dark:text-white mb-1 uppercase text-[10px] tracking-widest opacity-50">
              Email
            </p>
            <a
              href={`mailto:${AVISO_LEGAL.companyEmail}`}
              className="text-primary hover:underline font-bold"
            >
              {AVISO_LEGAL.companyEmail}
            </a>
          </div>
          <div>
            <p className="font-bold text-slate-900 dark:text-white mb-1 uppercase text-[10px] tracking-widest opacity-50">
              Teléfono
            </p>
            <a
              href={`tel:${AVISO_LEGAL.companyPhone}`}
              className="text-primary hover:underline font-bold"
            >
              {AVISO_LEGAL.companyPhone}
            </a>
          </div>
          {AVISO_LEGAL.registroMercantil && (
            <div className="sm:col-span-2">
              <p className="font-bold text-slate-900 dark:text-white mb-1 uppercase text-[10px] tracking-widest opacity-50">
                Registro Mercantil
              </p>
              <p className="font-medium">{AVISO_LEGAL.registroMercantil}</p>
            </div>
          )}
        </div>
      </div>

      {/* Legal Sections */}
      <div className="space-y-12">
        {AVISO_LEGAL.sections.map((section, index) => (
          <div key={index}>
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
