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

interface ContactFormProps {
  variant?: "light" | "dark";
  title?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  variant = "light",
  title = "Reserva de mesas & Dudas",
}) => {
  const { contact } = BUSINESS_CONFIG;

  const [formData, setFormData] = useState<FormData>({
    nombre: "",
    email: "",
    telefono: "",
    mensaje: "",
    aceptaPoliticas: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus({
          type: "success",
          message: "¡Mensaje enviado correctamente! Te responderemos pronto.",
        });
        setFormData({
          nombre: "",
          email: "",
          telefono: "",
          mensaje: "",
          aceptaPoliticas: false,
        });
      } else {
        setSubmitStatus({
          type: "error",
          message:
            data.error ||
            "Error al enviar el mensaje. Por favor, inténtalo de nuevo.",
        });
      }
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message:
          "Error de conexión. Por favor, verifica tu conexión a internet.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isDark = variant === "dark";

  return (
    <div
      className={`${
        isDark
          ? "bg-white/5 backdrop-blur-md border-white/10"
          : "bg-bg-light dark:bg-surface-dark border-primary/5 dark:border-white/5"
      } p-6 md:p-8 rounded-[2.5rem] border shadow-2xl animate-fade-in`}
    >
      <h2
        className={`text-2xl font-black italic tracking-tighter ${
          isDark ? "text-white" : "text-text-primary-light dark:text-white"
        } uppercase mb-6 leading-none`}
      >
        {title.split("&").map((part, i) => (
          <span key={i}>
            {part}
            {i === 0 && title.includes("&") && (
              <span className="text-primary-light"> & </span>
            )}
          </span>
        ))}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label
              htmlFor="nombre"
              className={`text-[10px] font-black uppercase tracking-widest ${
                isDark ? "text-white/60" : "text-text-secondary-light"
              } ml-4 block opacity-60`}
            >
              Nombre *
            </label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
              className={`w-full px-6 py-4 rounded-2xl border ${
                isDark
                  ? "border-white/10 bg-white/5 text-white"
                  : "border-primary/10 bg-white dark:bg-bg-dark dark:text-white"
              } focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all font-bold placeholder:opacity-30`}
              placeholder="Tu nombre"
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="telefono"
              className={`text-[10px] font-black uppercase tracking-widest ${
                isDark ? "text-white/60" : "text-text-secondary-light"
              } ml-4 block opacity-60`}
            >
              Teléfono
            </label>
            <input
              type="tel"
              id="telefono"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              className={`w-full px-6 py-4 rounded-2xl border ${
                isDark
                  ? "border-white/10 bg-white/5 text-white"
                  : "border-primary/10 bg-white dark:bg-bg-dark dark:text-white"
              } focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all font-bold placeholder:opacity-30`}
              placeholder={contact.phone}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="email"
            className={`text-[10px] font-black uppercase tracking-widest ${
              isDark ? "text-white/60" : "text-text-secondary-light"
            } ml-4 block opacity-60`}
          >
            Email corporativo o personal *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className={`w-full px-6 py-4 rounded-2xl border ${
              isDark
                ? "border-white/10 bg-white/5 text-white"
                : "border-primary/10 bg-white dark:bg-bg-dark dark:text-white"
            } focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all font-bold placeholder:opacity-30`}
            placeholder="hola@ejemplo.com"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="mensaje"
            className={`text-[10px] font-black uppercase tracking-widest ${
              isDark ? "text-white/60" : "text-text-secondary-light"
            } ml-4 block opacity-60`}
          >
            ¿En qué podemos ayudarte? *
          </label>
          <textarea
            id="mensaje"
            name="mensaje"
            value={formData.mensaje}
            onChange={handleChange}
            required
            rows={4}
            className={`w-full px-6 py-4 rounded-2xl border ${
              isDark
                ? "border-white/10 bg-white/5 text-white"
                : "border-primary/10 bg-white dark:bg-bg-dark dark:text-white"
            } focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all font-bold placeholder:opacity-30 resize-none`}
            placeholder="Detalla tu consulta o reserva..."
          />
        </div>

        <div
          className={`flex items-start gap-4 p-6 ${
            isDark ? "bg-white/5" : "bg-white dark:bg-bg-dark"
          } rounded-[1.5rem] border ${
            isDark ? "border-white/10" : "border-primary/5"
          }`}
        >
          <input
            type="checkbox"
            id="aceptaPoliticas"
            name="aceptaPoliticas"
            checked={formData.aceptaPoliticas}
            onChange={handleChange}
            required
            className="mt-1.5 w-6 h-6 rounded-lg accent-accent border-primary/20 cursor-pointer"
          />
          <label
            htmlFor="aceptaPoliticas"
            className={`text-xs font-bold leading-relaxed ${
              isDark
                ? "text-white/70"
                : "text-text-secondary-light dark:text-gray-400"
            } cursor-pointer`}
          >
            Acepto el procesamiento de mis datos según la{" "}
            <Link href="/privacidad" className="text-primary-light underline">
              Política de Privacidad
            </Link>{" "}
            de {BUSINESS_CONFIG.brandName}.
          </label>
        </div>

        {submitStatus.type && (
          <div
            className={`p-6 rounded-2xl border ${
              submitStatus.type === "success"
                ? "bg-green-500/10 border-green-500/20 text-green-600 dark:text-green-400"
                : "bg-red-500/10 border-red-500/20 text-red-600 dark:text-red-400"
            } flex items-center gap-3 font-black text-sm italic tracking-tight`}
          >
            <span className="material-symbols-outlined">
              {submitStatus.type === "success" ? "verified" : "error"}
            </span>
            {submitStatus.message}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting || !formData.aceptaPoliticas}
          className={`w-full ${
            isDark
              ? "bg-white text-primary hover:bg-gray-100"
              : "bg-primary hover:bg-primary-dark text-white"
          } disabled:opacity-50 font-black py-4 rounded-2xl transition-all shadow-xl hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed flex items-center justify-center gap-3 text-lg tracking-tighter uppercase italic`}
        >
          {isSubmitting ? (
            <span className="material-symbols-outlined animate-spin">sync</span>
          ) : (
            <span className="material-symbols-outlined">send</span>
          )}
          {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
        </button>
      </form>
    </div>
  );
};
