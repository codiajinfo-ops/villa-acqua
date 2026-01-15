# Política de Privacidad y RGPD - Guía de Personalización

## 📋 Descripción

Este sistema proporciona una **política de privacidad y RGPD completa y profesional** totalmente configurable desde un archivo JSON/TypeScript. Incluye:

- ✅ **Toggle permanente** en la parte inferior izquierda
- ✅ **Modal completo** con toda la información legal
- ✅ **Página dedicada** para SEO (`/privacidad`)
- ✅ **Política de Cookies** integrada
- ✅ **Diseño responsive** y profesional
- ✅ **Modo oscuro** compatible
- ✅ **100% personalizable** desde JSON

## 📁 Archivos Creados

```
data/
  └── privacy.ts          # Configuración completa de privacidad (JSON)

components/
  └── PrivacyToggle.tsx   # Toggle y modal de privacidad

app/
  └── privacidad/
      └── page.tsx        # Página dedicada de privacidad
```

## 🎨 Características

### 1. Toggle Permanente (Inferior Izquierda)
- Botón flotante siempre visible
- Icono de escudo con texto "Privacidad"
- Animaciones suaves al hover
- Responsive en móviles

### 2. Modal Completo
- **Dos pestañas**: Política de Privacidad y Política de Cookies
- **Información del responsable** destacada
- **14 secciones** completas de RGPD
- Diseño profesional con iconos Material Symbols
- Scroll suave y navegación intuitiva

### 3. Página Dedicada SEO
- Ruta: `/privacidad`
- Metadata optimizada para SEO
- Diseño de tarjetas para mejor legibilidad
- Enlaces en el footer

## ⚙️ Personalización

### Editar la Información de la Empresa

Abre el archivo `data/privacy.ts` y modifica los datos principales:

```typescript
export const PRIVACY_POLICY: PrivacyData = {
  companyName: "Tu Restaurante S.L.",           // ← Cambia aquí
  companyAddress: "Calle del Sabor, 1, ...",    // ← Cambia aquí
  companyEmail: "privacidad@turestaurante.es",  // ← Cambia aquí
  companyPhone: "+34 000 000 000",              // ← Cambia aquí
  cif: "B-00000000",                            // ← Cambia aquí
  dpo: {                                        // ← Opcional
    name: "Delegado de Protección de Datos",
    email: "dpo@turestaurante.es"
  },
  lastUpdated: "10 de enero de 2026",           // ← Actualiza la fecha
  sections: [...]
}
```

### Modificar Secciones de Privacidad

Cada sección tiene esta estructura:

```typescript
{
  title: "1. Responsable del Tratamiento",
  content: [
    "Párrafo 1 de la sección",
    "Párrafo 2 de la sección",
    "• Elemento de lista con viñeta",
    "• Otro elemento de lista"
  ]
}
```

**Puedes:**
- ✏️ Editar el contenido de cualquier sección
- ➕ Añadir nuevas secciones
- ➖ Eliminar secciones que no necesites
- 🔄 Reordenar las secciones

### Ejemplo: Añadir una Nueva Sección

```typescript
sections: [
  // ... secciones existentes ...
  {
    title: "15. Redes Sociales",
    content: [
      "Información sobre cómo gestionamos datos en redes sociales:",
      "• Facebook: ...",
      "• Instagram: ...",
      "• Twitter: ..."
    ]
  }
]
```

## 🎯 Casos de Uso

### 1. Restaurante Individual
- Mantén la configuración actual
- Actualiza los datos de contacto
- Personaliza las secciones según tus necesidades

### 2. Cadena de Restaurantes
- Modifica `companyName` con el nombre de la cadena
- Añade información sobre múltiples ubicaciones
- Actualiza la sección de "Destinatarios de los Datos"

### 3. Restaurante con Delivery
- Añade sección sobre proveedores de delivery
- Incluye información sobre geolocalización
- Actualiza la sección de "Transferencias Internacionales"

## 🔧 Integración

El componente ya está integrado en:

1. **Layout Principal** (`app/layout.tsx`)
   - Toggle visible en todas las páginas
   
2. **Footer** (`components/Footer.tsx`)
   - Enlaces a privacidad y cookies
   
3. **Ruta Dedicada** (`/privacidad`)
   - Página completa para SEO

## 📱 Responsive

El diseño se adapta automáticamente a:
- 📱 Móviles (< 640px)
- 📱 Tablets (640px - 1024px)
- 💻 Desktop (> 1024px)

## 🌙 Modo Oscuro

Totalmente compatible con el sistema de temas:
- Colores adaptados automáticamente
- Contraste optimizado
- Iconos y bordes ajustados

## ✅ Cumplimiento Legal

Esta política incluye:

- ✅ RGPD (Reglamento General de Protección de Datos)
- ✅ LOPDGDD (Ley Orgánica de Protección de Datos)
- ✅ LSSI-CE (Ley de Servicios de la Sociedad de la Información)
- ✅ Derechos ARCO (Acceso, Rectificación, Cancelación, Oposición)
- ✅ Información sobre cookies
- ✅ Transferencias internacionales
- ✅ Medidas de seguridad
- ✅ Conservación de datos

## 🚀 Próximos Pasos

1. **Personaliza los datos** en `data/privacy.ts`
2. **Revisa el contenido** con tu asesor legal
3. **Actualiza la fecha** de última modificación
4. **Prueba el toggle** en diferentes dispositivos
5. **Verifica los enlaces** del footer

## 📞 Soporte

Si necesitas ayuda para personalizar la política:
- Consulta este README
- Revisa los comentarios en el código
- Contacta con tu asesor legal para contenido específico

---

**Nota Legal**: Este template proporciona una base sólida para tu política de privacidad, pero **siempre debes consultar con un profesional legal** para asegurarte de que cumple con todas las regulaciones aplicables a tu negocio específico.
