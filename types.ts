export interface ProductVariant {
  id: string;
  name: string;
  price: number;
}

export interface MenuItem {
  id?: string;
  name: string;
  description: string;
  price: number | null;
  image?: string;
  popular?: boolean;
  type?: string;
  variants?: ProductVariant[];
}

export interface CartItem extends MenuItem {
  quantity: number;
  selectedVariant?: ProductVariant;
}

export interface MenuSection {
  title: string;
  description?: string;
  type?: string;
  items: MenuItem[];
}

export interface UIConfig {
  badges: {
    hero_exclusive: string;
    popular: string;
    concept: string;
    philosophy: string;
    menu_subtitle: string;
    latest_products_subtitle: string;
    latest_products_title: string;
    whatsapp_message: string;
  };
  buttons: {
    reserve: string;
    reserve_cta: string;
    call_now: string;
    add_to_cart: string;
    view_order: string;
    back_to_menu: string;
    clear_cart: string;
    close: string;
  };
  cart: {
    title: string;
    empty_title: string;
    empty_msg: string;
    unit_price: string;
    total_estimated: string;
    disclaimer: string;
  };
  menu: {
    title: string;
    loading: string;
  };
  sections: {
    concept_title: string;
    concept_title_highlight: string;
    booking_title: string;
    booking_desc: string;
  };
  footer: {
    rights: string;
    links: {
      home: string;
      menu: string;
      reserve: string;
      contact: string;
      privacy: string;
      cookies: string;
      legal: string;
    };
  };
  contact: {
    title: string;
    visit_us: string;
    contact_label: string;
    how_to_get: string;
    experience_msg: string;
  };
  cookies: {
    banner_title: string;
    banner_msg: string;
    policy_link: string;
    settings_btn: string;
    reject_btn: string;
    accept_btn: string;
    modal_title: string;
    modal_msg: string;
    technical_title: string;
    technical_desc: string;
    technical_required: string;
    marketing_title: string;
    marketing_desc: string;
    marketing_active: string;
    marketing_inactive: string;
    reject_non_essential: string;
    accept_all: string;
    status_label: string;
    status_accepted: string;
    status_rejected: string;
    status_pending: string;
  };
}

export interface BistroData {
  meta: {
    title: string;
    description: string;
    keywords?: string;
    lang: string;
    socials: {
      instagram: string;
      facebook: string;
      tiktok?: string;
      twitter?: string;
    };
  };
  ui: UIConfig;
  navigation: { label: string; href: string }[];
  hero: {
    headline: string;
    subheadline: string;
    tagline: string;
    cta_button: { text: string; href: string };
  };
  about: {
    description: string;
    philosophy: string;
  };
  menu: {
    sections: MenuSection[];
  };
  info: {
    contact: {
      phone: string;
      email: string;
    };
    address: {
      street: string;
      city: string;
      zip: string;
    };
  };
}
