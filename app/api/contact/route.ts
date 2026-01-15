import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { ENV } from "@/config/env";

// Lazy initialization to avoid build-time errors when API key is not available
let resendClient: Resend | null = null;

function getResendClient() {
  if (!resendClient) {
    if (!ENV.RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY is not configured");
    }
    resendClient = new Resend(ENV.RESEND_API_KEY);
  }
  return resendClient;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nombre, email, telefono, mensaje, aceptaPoliticas } = body;

    // Validación básica
    if (!nombre || !email || !mensaje) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios" },
        { status: 400 }
      );
    }

    if (!aceptaPoliticas) {
      return NextResponse.json(
        { error: "Debes aceptar las políticas de privacidad" },
        { status: 400 }
      );
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Email no válido" }, { status: 400 });
    }

    // Enviar email usando el template de Resend
    // Nota: Ajusta esto según cómo hayas configurado tu template en Resend
    const resend = getResendClient();
    const { data, error } = await resend.emails.send({
      from: ENV.EMAIL.FROM,
      to: ENV.EMAIL.TO,
      subject: `Nuevo mensaje de contacto de ${nombre}`,
      // Si usas un template de React Email, descomenta y ajusta:
      // react: YourEmailTemplate({ nombre, email, telefono, mensaje }),

      // Si usas HTML directo:
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .field { margin-bottom: 20px; }
            .label { font-weight: bold; color: #667eea; }
            .value { margin-top: 5px; }
            .message-box { background: white; padding: 20px; border-left: 4px solid #667eea; margin-top: 10px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>📧 Nuevo Mensaje de Contacto</h1>
            </div>
            <div class="content">
              <div class="field">
                <div class="label">👤 Nombre:</div>
                <div class="value">${nombre}</div>
              </div>
              <div class="field">
                <div class="label">📧 Email:</div>
                <div class="value"><a href="mailto:${email}">${email}</a></div>
              </div>
              ${telefono
          ? `
              <div class="field">
                <div class="label">📱 Teléfono:</div>
                <div class="value"><a href="tel:${telefono}">${telefono}</a></div>
              </div>
              `
          : ""
        }
              <div class="field">
                <div class="label">💬 Mensaje:</div>
                <div class="message-box">${mensaje.replace(/\n/g, "<br>")}</div>
              </div>
              <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
              <p style="font-size: 12px; color: #666;">
                Este mensaje fue enviado desde el formulario de contacto de tu sitio web el ${new Date().toLocaleString(
          "es-ES"
        )}.
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
      headers: {
        "X-Entity-Ref-ID": `contact-${Date.now()}`,
      },
    });

    if (error) {
      console.error("Error al enviar email:", error);
      return NextResponse.json(
        { error: "Error al enviar el mensaje" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Mensaje enviado correctamente",
        id: data?.id,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error en la API de contacto:", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
