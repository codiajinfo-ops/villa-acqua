import { TERMINOS_CONDICIONES } from "@/data/legal";
import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: `Términos y Condiciones | ${TERMINOS_CONDICIONES.companyName}`,
  description: `Términos y condiciones de uso de ${TERMINOS_CONDICIONES.companyName}. Información sobre el uso de nuestros servicios.`,
};

export default function TerminosPage() {
  return (
    <LegalPageShell activeTabId="terms">
      {/* Terms Sections */}
      <div className="space-y-12">
        {TERMINOS_CONDICIONES.sections.map((section, index) => (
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
