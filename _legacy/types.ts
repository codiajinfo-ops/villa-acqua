
export interface MenuItem {
  name: string;
  description: string;
  price: number | null;
  image?: string;
  popular?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface MenuSection {
  title: string;
  items: MenuItem[];
}

export interface UIConfig {
  badges: {
    hero_exclusive: string;
    popular: string;
    concept: string;
    philosophy: string;
    menu_subtitle: string;
  };
  buttons: {
    reserve: string;
    reserve_cta: string;
    call_now: string;
    add_to_cart: string; // Tooltip or aria-label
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
    concept_title_highlight: string; // For "el Arte"
    booking_title: string;
    booking_desc: string;
  };
  footer: {
    rights: string;
    links: {
      home: string;
      menu: string;
      reserve: string;
    }
  }
}

export interface BistroData {
  meta: {
    title: string;
    description: string;
    lang: string;
    socials: {
      instagram: string;
      facebook: string;
    };
  };
  ui: UIConfig; // New UI texts section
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
      zip: string;
      city: string;
    }
  };
}
