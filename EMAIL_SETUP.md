# Configuración de Email con Resend

Este documento explica cómo configurar el sistema de email para el formulario de contacto usando Resend.

## Requisitos Previos

1. Una cuenta en [Resend](https://resend.com)
2. Un template de email creado en Resend con el nombre `web-nombrerestaurante`
3. Las credenciales de API de Resend

## Configuración

### 1. Variables de Entorno

Añade las siguientes variables a tu archivo `.env.local`:

```env
# Resend API Key
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxx

# Email Configuration
EMAIL_FROM=contacto@turestaurante.es
EMAIL_TO=info@turestaurante.es
```

**Importante:**
- `RESEND_API_KEY`: Tu API key de Resend (la puedes obtener en https://resend.com/api-keys)
- `EMAIL_FROM`: El email desde el que se enviarán los mensajes (debe estar verificado en Resend)
- `EMAIL_TO`: El email donde recibirás los mensajes de contacto

### 2. Verificar Dominio en Resend

Para poder enviar emails, necesitas verificar tu dominio en Resend:

1. Ve a https://resend.com/domains
2. Añade tu dominio
3. Configura los registros DNS según las instrucciones de Resend
4. Espera a que el dominio sea verificado

### 3. Template de Email

**Por defecto**, el sistema usa un template HTML inline que ya está incluido en el código. No necesitas crear un template en Resend para empezar a usarlo.

El email incluye:
- Diseño profesional con gradientes
- Información del contacto (nombre, email, teléfono)
- Mensaje formateado
- Timestamp del envío

#### Opción A: Usar el Template HTML Incluido (Recomendado para empezar)

No necesitas hacer nada. El sistema ya incluye un template HTML completo y profesional.

#### Opción B: Usar un Template de Resend (Opcional)

Si prefieres usar un template personalizado de Resend:

1. Ve a https://resend.com/emails
2. Crea un nuevo template
3. Nómbralo (ej: `web-nombrerestaurante`)
4. Diseña tu template
5. Modifica `app/api/contact/route.ts` para usar tu template:

```typescript
// En lugar de usar html: `...`
react: YourEmailTemplate({ nombre, email, telefono, mensaje }),
```

### 4. Personalizar el Email

Para personalizar el diseño del email, edita el archivo `app/api/contact/route.ts` y modifica la sección `html`:

```typescript
html: `
  <!DOCTYPE html>
  <html>
  <head>
    <!-- Tus estilos personalizados aquí -->
  </head>
  <body>
    <!-- Tu diseño personalizado aquí -->
    <!-- Puedes usar las variables: ${nombre}, ${email}, ${telefono}, ${mensaje} -->
  </body>
  </html>
`
```


## Funcionamiento del Formulario

El formulario de contacto incluye:

- **Campos obligatorios:**
  - Nombre
  - Email
  - Mensaje
  - Aceptación de políticas de privacidad

- **Campos opcionales:**
  - Teléfono

- **Validaciones:**
  - Formato de email válido
  - Campos obligatorios completados
  - Aceptación de políticas marcada

- **Estados:**
  - Loading durante el envío
  - Mensaje de éxito
  - Mensaje de error con detalles

## API Endpoint

El formulario envía los datos a `/api/contact` (POST).

**Request Body:**
```json
{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "telefono": "+34 600 000 000",
  "mensaje": "Hola, me gustaría hacer una reserva...",
  "aceptaPoliticas": true
}
```

**Response (éxito):**
```json
{
  "success": true,
  "message": "Mensaje enviado correctamente",
  "id": "email-id-from-resend"
}
```

**Response (error):**
```json
{
  "error": "Descripción del error"
}
```

## Solución de Problemas

### El email no se envía

1. Verifica que `RESEND_API_KEY` esté correctamente configurada
2. Asegúrate de que el dominio esté verificado en Resend
3. Comprueba que el email `EMAIL_FROM` use un dominio verificado
4. Revisa los logs del servidor para ver errores específicos

### El template no se encuentra

1. Verifica que el template existe en Resend
2. Asegúrate de que el nombre coincide exactamente con `TEMPLATE_NAME`
3. El nombre del template es case-sensitive

### Errores de validación

- Asegúrate de que todos los campos obligatorios estén completados
- Verifica que el formato del email sea válido
- Confirma que el checkbox de políticas esté marcado

## Seguridad

- La API key de Resend nunca se expone al cliente
- Todas las validaciones se realizan tanto en cliente como en servidor
- Los emails se envían solo después de validar la aceptación de políticas
- Se incluye protección contra spam básica

## Próximos Pasos

Para mejorar el sistema, considera:

1. Añadir rate limiting para prevenir spam
2. Implementar CAPTCHA (reCAPTCHA, hCaptcha, etc.)
3. Añadir notificaciones por email al usuario que envía el mensaje
4. Guardar los mensajes en una base de datos para respaldo
5. Implementar un sistema de tickets o CRM

## Soporte

Para más información sobre Resend, visita:
- [Documentación de Resend](https://resend.com/docs)
- [API Reference](https://resend.com/docs/api-reference)
- [Templates Guide](https://resend.com/docs/dashboard/emails/templates)
