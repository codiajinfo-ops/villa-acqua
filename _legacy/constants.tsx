
import { BistroData } from './types';

export const BISTRO_DATA: BistroData = {
  "meta": {
    "title": "Ekö Bistro Madrid | Alta Cocina Francesa y Española",
    "description": "Restaurante de fusión franco-española en Chamberí. Alta cocina, arte y vinos naturales en un espacio que se transforma cada temporada.",
    "lang": "es",
    "socials": {
      "instagram": "https://www.instagram.com/ekobistro_madrid/",
      "facebook": "https://www.facebook.com/people/Ekö-Bistro-Madrid/"
    }
  },
  "ui": {
    "badges": {
      "hero_exclusive": "ALTA COCINA MADRILEÑA",
      "popular": "Imprescindible",
      "concept": "EL CONCEPTO",
      "philosophy": "FILOSOFÍA",
      "menu_subtitle": "GASTRONOMÍA & ARTE"
    },
    "buttons": {
      "reserve": "RESERVAR",
      "reserve_cta": "RESERVAR MESA",
      "call_now": "LLAMAR AHORA",
      "add_to_cart": "Añadir al pedido",
      "view_order": "MI PEDIDO",
      "back_to_menu": "LISTO, ¡VOLVER A LA CARTA!",
      "clear_cart": "Borrar todo",
      "close": "Cerrar"
    },
    "cart": {
      "title": "Mi Selección",
      "empty_title": "Lista vacía",
      "empty_msg": "Añade platos para pedirlos al camarero.",
      "unit_price": "unidad",
      "total_estimated": "TOTAL ESTIMADO",
      "disclaimer": "Muestra esta lista a nuestro personal para realizar tu pedido."
    },
    "menu": {
      "title": "La Carta",
      "loading": "Consultando la bodega y fogones..."
    },
    "sections": {
      "concept_title": "Sabores que cuentan historias.",
      "concept_title_highlight": "", // Reserved if we split titles later
      "booking_title": "Asegura tu lugar hoy mismo.",
      "booking_desc": "Te esperamos en Calle de Sagasta, 23 para una velada inolvidable en el corazón de Chamberí."
    },
    "footer": {
      "rights": "Todos los derechos reservados.",
      "links": {
        "home": "INICIO",
        "menu": "CARTA",
        "reserve": "RESERVAS"
      }
    }
  },
  "navigation": [
    { "label": "Inicio", "href": "#hero" },
    { "label": "Concepto", "href": "#concepto" },
    { "label": "Carta", "href": "#menu" },
    { "label": "Reservas", "href": "#reservas" },
    { "label": "Contacto", "href": "#contacto" }
  ],
  "hero": {
    "headline": "Ekö Bistro",
    "subheadline": "Alta cocina francesa con toques españoles",
    "tagline": "Sabores de Francia con acento español, ahora en Madrid… y con un toque muy nuestro.",
    "cta_button": {
      "text": "Reservar Mesa",
      "href": "#reservas"
    }
  },
  "about": {
    "description": "En Ekö Bistro, cada temporada es una exposición. Nuestro espacio combina gastronomía y arte, transformándose cada cuatro meses con la obra de un nuevo artista.",
    "philosophy": "Nueva cocina que une materia prima nacional con técnica francesa."
  },
  "menu": {
    "sections": [
      {
        "title": "Para Empezar / Barra",
        "items": [
          { "name": "Taramas Petrossian", "description": "Servidas con pan sardo", "price": 16, "popular": true, "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuDZa3o3OWoo--qYNj2C8F4hFngNd7_WXinNtxnJnQ3K3Wje5L9BTFksf8zt_eCYWw3P0keaXT4zZAvdd7xsSzWtSLpB3TZOsu7lfW93Smu2qLptp8hj9om4m1qxzDUX3PyPpvHgN1KTyX641r4Qz3dWXC1qaWS8Bev08pv3QStidDid-201h-JXmySuC8dsndpmpfUsDXg9xAo7wz0VsB2eq2FLGW1k4L4lIFaBljanuyfbkYtHwIIFdcigcEZFK1ACgON1KiD4SZXO" },
          { "name": "Tartar de Tomate", "description": "Con helado de lima", "price": 9, "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuB5lPq666m4iQPtK7NZYl1OcBdN2VWfdy_sh-P_3LK8ivayaHlNS7jdhovxZ0uZJ6_46sn_oeSEiKPleQIWfN-5yF33KKgNKniyYS8BD6qaKKYt7ftOG2sXZmtxNezdOc9NmHZNOeUd0l04cwxIFncRENAfTIjJjm-CYujYEvnUBoMLCSCun3Hy8B4EBU4MkFwPx_gkuO79JiVglsIjGky2CZw0I_z1b5MgH3R5X1n2e2uhM0ITHADGst4bWHzwAglbSfVC40XTo_lQ" },
          { "name": "Ostra Black Pearl", "description": "Unidad", "price": 9 },
          { "name": "Brioche a la carbonade flamenca", "description": "Ternera estofada tradicional", "price": 14 }
        ]
      },
      {
        "title": "Principales",
        "items": [
          { "name": "Éclair de foie gras", "description": "Con Macallan 12 y salsa de mole negro", "price": 16, "popular": true },
          { "name": "Lenguado a la Meunière", "description": "Con trompetas de la muerte", "price": 35, "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuD7fm9_k6A6-qmzdJDuhLZRptDwJsJ4aPhhXQZl0jxuNy-gIJiayZefsQ1ROFjriWASJ6T0AM67Tlw93Y1pu01TNmwFsQY12AqvpGS0cohSKjcA-1gORR-Hv5R4XoHrzWuNBxSGzxFvvsO5kgdToYrXUUBvStZHrBFGZDO9JjFX4eyXOCHfDBHTWW53ajMjev_zeqDPdAlOtHWOv4okzL64vYuBJMxaUBn6EfLaQqbfWkGM7rHwyWvt8TPMUHDhFkpPGrLF6yqtwi0w" },
          { "name": "Ratatouille", "description": "Clásico de verduras estofadas", "price": 18 },
          { "name": "Carabinero flambeado", "description": "En curry y coco", "price": 24 },
          { "name": "Pez limón a baja temperatura", "description": "Con salsa de berberechos y tirabeques", "price": 22 }
        ]
      },
      {
        "title": "Postres",
        "items": [
          { "name": "Milhojas de pistacho", "description": "Capas crujientes con crema artesana", "price": 12, "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBEsLuDjsC_WoKXiR0MMuZiy9XoTj6Kyh5Jo-3fXjUjCcL06RQiSkGyn33q0wjp9VpKis4Ys_lDxL8pULCOGfNCHLwAd_sosXjiJCG1TlvVUqMeMt0R-xTQ1XVVgougB0UqHoeKpAn2sEofsPmPBww_ZWn3cz2XtV6Qh9LAMtl7La7KPTWrcd5RBGCmy8hALjJCl8OTZeGRRPQKIatq4iDJQW8nwiBiYOsEv7Azx_joA4HnK4EWLibtHMP3-DZz3tLN40Fp2hpOfY9G" },
          { "name": "Pera al vino especiado", "description": "Cocinada a fuego lento", "price": 10 },
          { "name": "Caramelo salado", "description": "Textura cremosa y contraste", "price": 8 }
        ]
      }
    ]
  },
  "info": {
    "contact": {
      "phone": "+34 915 78 37 87",
      "email": "info@ekobistro.es"
    },
    "address": {
      "street": "Calle de Sagasta, 23",
      "city": "Madrid",
      "zip": "28004"
    }
  }
};
