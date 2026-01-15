import { BistroData } from "../types";
import { BUSINESS_CONFIG } from "../config/business";

export const APP_CONTENT: BistroData = {
  meta: {
    title: BUSINESS_CONFIG.seo.title,
    description: BUSINESS_CONFIG.seo.description,
    keywords: BUSINESS_CONFIG.seo.keywords.join(", "),
    lang: "es",
    socials: BUSINESS_CONFIG.socials,
  },
  ui: {
    badges: {
      hero_exclusive: "GASTRONOMÍA EXCLUSIVA",
      popular: "Imprescindible",
      concept: "EL CONCEPTO",
      philosophy: "FILOSOFÍA",
      menu_subtitle: "EL ARTE DE COMER",
      latest_products_subtitle: "Destaque Gastronómico",
      latest_products_title: "ÚLTIMAS CREACIONES",
      whatsapp_message: `¡Hola! Quiero reservar una mesa en ${BUSINESS_CONFIG.brandName}`,
    },
    buttons: {
      reserve: "RESERVAR",
      reserve_cta: "RESERVAR MESA",
      call_now: "LLAMAR AHORA",
      add_to_cart: "Añadir al pedido",
      view_order: "MI PEDIDO",
      back_to_menu: "LISTO, ¡VOLVER A LA CARTA!",
      clear_cart: "Borrar todo",
      close: "Cerrar",
    },
    cart: {
      title: "Mi Selección",
      empty_title: "Lista vacía",
      empty_msg: "Añade platos para pedirlos al camarero.",
      unit_price: "unidad",
      total_estimated: "TOTAL ESTIMADO",
      disclaimer:
        "Muestra esta lista a nuestro personal para realizar tu pedido.",
    },
    menu: {
      title: "La Carta",
      loading: "Cargando nuestra carta...",
    },
    sections: {
      concept_title: BUSINESS_CONFIG.copywriting.about.title,
      concept_title_highlight: "",
      booking_title: "Reserva tu mesa.",
      booking_desc:
        "Te esperamos para una velada inolvidable en nuestro local.",
    },
    footer: {
      rights: "Todos los derechos reservados.",
      links: {
        home: "INICIO",
        menu: "CARTA",
        reserve: "RESERVAS",
        contact: "CONTACTO",
        privacy: "PRIVACIDAD",
        cookies: "COOKIES",
        legal: "AVISO LEGAL",
      },
    },
    contact: {
      title: "CONTACTO",
      visit_us: "VISÍTANOS",
      contact_label: "CONTACTO",
      how_to_get: "CÓMO LLEGAR",
      experience_msg: "Te esperamos para vivir una experiencia inolvidable.",
    },
    cookies: {
      banner_title: "Preferencias de Cookies",
      banner_msg:
        "Utilizamos cookies para mejorar tu experiencia. Puedes ver más en nuestra",
      policy_link: "política de cookies",
      settings_btn: "ajustes",
      reject_btn: "Rechazar",
      accept_btn: "Aceptar todas",
      modal_title: "Centro de Preferencias de Cookies",
      modal_msg:
        "Utilizamos cookies propias y de terceros para garantizar el funcionamiento del sitio, analizar el tráfico y mejorar tu experiencia.",
      technical_title: "Cookies Técnicas",
      technical_desc:
        "Esenciales para el funcionamiento básico del sitio y seguridad.",
      technical_required: "Obligatorio",
      marketing_title: "Cookies de Análisis y Marketing",
      marketing_desc:
        "Nos ayudan a entender cómo usas la web para ofrecerte mejores servicios.",
      marketing_active: "Activo",
      marketing_inactive: "Inactivo",
      reject_non_essential: "Rechazar No Esenciales",
      accept_all: "Aceptar Todas",
      status_label: "Estado",
      status_accepted: "Consentimiento otorgado",
      status_rejected: "Cookies restringidas",
      status_pending: "Pendiente de acción",
    },
  },
  navigation: [
    { label: "Inicio", href: "/" },
    { label: "Carta", href: "/carta" },
    { label: "Reservas", href: "/reservas" },
    { label: "Contacto", href: "/contacto" },
  ],
  hero: {
    headline: BUSINESS_CONFIG.copywriting.hero.headline,
    subheadline: BUSINESS_CONFIG.copywriting.hero.subheadline,
    tagline: BUSINESS_CONFIG.copywriting.hero.tagline,
    cta_button: {
      text: "Reservar Mesa",
      href: "/reservas",
    },
  },
  about: {
    description: BUSINESS_CONFIG.copywriting.about.description,
    philosophy: BUSINESS_CONFIG.copywriting.about.philosophy,
  },
  menu: {
    sections: [
      {
        title: "Nuestra Selección",
        items: [
          {
            name: "Plato de Ejemplo 1",
            description: "Descripción detallada del plato de ejemplo",
            price: 12,
            popular: true,
          },
          {
            name: "Plato de Ejemplo 2",
            description: "Descripción del segundo plato",
            price: 15,
          },
        ],
      },
    ],
  },
  info: {
    contact: {
      phone: BUSINESS_CONFIG.contact.phone,
      email: BUSINESS_CONFIG.contact.email,
    },
    address: {
      street: BUSINESS_CONFIG.address.street,
      city: BUSINESS_CONFIG.address.city,
      zip: BUSINESS_CONFIG.address.zip,
    },
  },
};
