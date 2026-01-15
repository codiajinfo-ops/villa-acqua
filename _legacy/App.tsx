
import React, { useState } from 'react';
import { APP_CONTENT } from './data/content';
import { MenuItem, MenuSection } from './types';
import { CartProvider, useCart } from './CartContext';
import { useMenu } from './hooks/useMenu';
import { ThemeManager } from './components/ThemeManager';

// --- SUB-COMPONENTS ---

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const { totalQuantity, setIsCartOpen } = useCart();

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${
      isScrolled ? 'bg-bg-light/95 dark:bg-bg-dark/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#hero" className="flex items-center gap-2 group">
          <span className="material-symbols-outlined text-primary text-3xl transition-transform group-hover:rotate-12">eco</span>
          <span className={`text-2xl font-black tracking-tighter ${isScrolled ? 'text-bg-dark dark:text-white' : 'text-white'}`}>
            {APP_CONTENT.hero.headline.toUpperCase()}
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {APP_CONTENT.navigation.map((nav) => (
            <a key={nav.href} href={nav.href} className={`text-sm font-bold tracking-wide uppercase hover:text-primary transition-colors ${isScrolled ? 'text-bg-dark dark:text-white' : 'text-white'}`}>
              {nav.label}
            </a>
          ))}
          <button onClick={() => setIsCartOpen(true)} className="relative group">
            <span className={`material-symbols-outlined text-2xl ${isScrolled ? 'text-bg-dark dark:text-white' : 'text-white'} group-hover:text-primary transition-colors`}>receipt_long</span>
            {totalQuantity > 0 && <span className="absolute -top-2 -right-2 bg-primary text-bg-dark text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white dark:border-bg-dark">{totalQuantity}</span>}
          </button>
          <a href="#reservas" className="bg-primary hover:bg-primary-dark text-bg-dark font-bold px-6 py-2.5 rounded-full transition-all hover:scale-105">{APP_CONTENT.ui.buttons.reserve}</a>
        </div>

        <button className="md:hidden text-white mix-blend-difference" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <span className="material-symbols-outlined text-3xl">{isMobileMenuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-bg-dark z-50 transition-transform duration-500 md:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {APP_CONTENT.navigation.map((nav) => (
            <a key={nav.href} href={nav.href} onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-black text-white hover:text-primary">{nav.label}</a>
          ))}
          <a href="#reservas" onClick={() => setIsMobileMenuOpen(false)} className="mt-4 bg-primary text-bg-dark font-black px-10 py-4 rounded-full text-xl shadow-lg">{APP_CONTENT.ui.buttons.reserve_cta}</a>
        </div>
      </div>
    </nav>
  );
};

const Hero: React.FC = () => (
  <section id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center text-center px-6">
    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(16, 34, 24, 0.4), rgba(16, 34, 24, 0.8)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuDp-PK7mweXNjcH8j4heOmXe1tWZ5_pDWbpUtH9ylXbRPFuA8EB1FS9dvP8NdHSaykVW7XF27Zl9Kr4_GnX-bSxarM_AXvrUAV7LWhuTV0M7s4IEITvWuQRjX1gSWHkt90P9oqMU_BrJAE1dVCTfqvP0EL6QgNsXoQB_YH7T00JBxZ-w6cR49DD9cjAnPY2zjhplEhXvY61Ae-U4ZZeBgPxh1tUM6ZO5QlGxyLLQK5lNqk5QV0b2lORWJ-TZGJL3i3bsFSTKg76HRS_')` }} />
    <div className="relative z-10 max-w-4xl fade-in">
      <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-md border border-primary/30 px-4 py-1.5 rounded-full text-primary text-xs font-black uppercase tracking-widest mb-6">
        <span className="animate-pulse">●</span> {APP_CONTENT.ui.badges.hero_exclusive}
      </div>
      <h1 className="text-7xl md:text-9xl font-black text-white tracking-tighter mb-4 italic leading-[0.8]">{APP_CONTENT.hero.headline}</h1>
      <p className="text-primary text-xl md:text-2xl font-bold italic mb-8">{APP_CONTENT.hero.subheadline}</p>
      <p className="text-gray-300 text-lg md:text-xl font-medium mb-10 max-w-2xl mx-auto leading-relaxed">{APP_CONTENT.hero.tagline}</p>
      <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
        <a href={APP_CONTENT.hero.cta_button.href} className="bg-primary hover:bg-primary-dark text-bg-dark font-black text-lg px-12 py-5 rounded-full transition-all hover:scale-105 flex items-center gap-3">
          {APP_CONTENT.hero.cta_button.text} <span className="material-symbols-outlined">restaurant</span>
        </a>
      </div>
    </div>
  </section>
);

const MenuCard: React.FC<{ item: MenuItem }> = ({ item }) => {
  const { addToCart } = useCart();
  return (
    <div className="group bg-white dark:bg-surface-dark rounded-3xl border border-gray-100 dark:border-gray-800 p-5 transition-all hover:shadow-2xl hover:-translate-y-2 flex flex-col h-full">
      {item.image && (
        <div className="w-full aspect-square rounded-2xl overflow-hidden mb-5">
          <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700" />
        </div>
      )}
      <div className="flex-1">
        <div className="flex justify-between items-start mb-2">
          <h4 className="text-xl font-bold tracking-tight italic group-hover:text-primary transition-colors">{item.name}</h4>
          {item.price && <span className="text-lg font-black text-primary ml-4">{item.price}€</span>}
        </div>
        <p className="text-sm text-text-secondary-light dark:text-gray-400 font-medium leading-relaxed mb-6">{item.description}</p>
      </div>
      <div className="flex items-center justify-between mt-auto">
        {item.popular ? (
          <span className="inline-flex items-center gap-1 text-[10px] font-black text-primary bg-primary/10 px-3 py-1 rounded-full uppercase">{APP_CONTENT.ui.badges.popular}</span>
        ) : <div/>}
        <button onClick={() => addToCart(item)} title={APP_CONTENT.ui.buttons.add_to_cart} className="bg-primary/10 hover:bg-primary text-primary hover:text-bg-dark p-3 rounded-full transition-all scale-95 hover:scale-105 active:scale-90">
          <span className="material-symbols-outlined text-2xl">add_shopping_cart</span>
        </button>
      </div>
    </div>
  );
};

const OrderListDrawer: React.FC = () => {
  const { cartItems, removeFromCart, clearCart, isCartOpen, setIsCartOpen } = useCart();
  const total = cartItems.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div className="absolute inset-0 bg-bg-dark/60 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
      <div className="relative w-full max-w-md bg-white dark:bg-surface-dark h-full shadow-2xl flex flex-col animate-slide-left">
        <div className="p-8 bg-bg-dark text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-3xl">restaurant_menu</span>
            <h3 className="text-2xl font-black italic tracking-tighter">{APP_CONTENT.ui.cart.title}</h3>
          </div>
          <button onClick={() => setIsCartOpen(false)} className="hover:rotate-90 transition-transform">
            <span className="material-symbols-outlined text-4xl">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-6 no-scrollbar">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-30">
              <span className="material-symbols-outlined text-8xl mb-4">content_paste_off</span>
              <p className="font-bold italic text-xl uppercase tracking-tighter">{APP_CONTENT.ui.cart.empty_title}</p>
              <p className="text-sm">{APP_CONTENT.ui.cart.empty_msg}</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.name} className="flex gap-4 p-5 rounded-3xl bg-bg-light dark:bg-bg-dark/40 border border-gray-100 dark:border-gray-800">
                <div className="flex-1">
                  <h4 className="font-black italic text-lg leading-tight mb-1">{item.name}</h4>
                  <p className="text-xs font-bold text-primary">{item.price}€ / {APP_CONTENT.ui.cart.unit_price}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-black text-2xl text-primary">x{item.quantity}</span>
                  <button onClick={() => removeFromCart(item.name)} className="w-10 h-10 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all">
                    <span className="material-symbols-outlined">remove</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-8 border-t border-gray-100 dark:border-gray-800 bg-bg-light dark:bg-bg-dark/10">
          <div className="flex justify-between items-end mb-8">
            <div>
              <p className="text-xs font-black text-primary uppercase tracking-widest mb-1">{APP_CONTENT.ui.cart.total_estimated}</p>
              <p className="text-4xl font-black italic tracking-tighter">{total.toFixed(2)}€</p>
            </div>
            <button onClick={clearCart} className="text-sm font-black text-red-500 uppercase hover:underline">{APP_CONTENT.ui.buttons.clear_cart}</button>
          </div>
          <div className="bg-primary/10 border border-primary/20 rounded-2xl p-4 mb-6 text-xs font-bold text-primary italic text-center">
            {APP_CONTENT.ui.cart.disclaimer}
          </div>
          <button onClick={() => setIsCartOpen(false)} className="w-full bg-primary text-bg-dark font-black h-16 rounded-2xl shadow-xl shadow-primary/20 text-lg hover:scale-[1.02] transition-transform">
            {APP_CONTENT.ui.buttons.back_to_menu}
          </button>
        </div>
      </div>
    </div>
  );
};

const MenuSectionComp: React.FC = () => {
  const { sections, loading } = useMenu();
  const [activeCategory, setActiveCategory] = useState<string>('');

  React.useEffect(() => {
    if (sections.length > 0) setActiveCategory(sections[0].title);
  }, [sections]);

  return (
    <section id="menu" className="py-24 bg-bg-light dark:bg-bg-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-primary font-black tracking-widest uppercase text-sm">{APP_CONTENT.ui.badges.menu_subtitle}</span>
          <h2 className="text-6xl md:text-8xl font-black italic tracking-tighter mt-4 leading-[0.8]">{APP_CONTENT.ui.menu.title}</h2>
        </div>

        {loading ? (
          <div className="flex flex-col items-center py-20 gap-6">
            <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            <p className="text-primary font-black italic animate-pulse">{APP_CONTENT.ui.menu.loading}</p>
          </div>
        ) : (
          <>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-12 justify-center">
              {sections.map((sec) => (
                <button
                  key={sec.title}
                  onClick={() => setActiveCategory(sec.title)}
                  className={`whitespace-nowrap px-10 py-4 rounded-full text-sm font-black transition-all ${
                    activeCategory === sec.title 
                    ? 'bg-primary text-bg-dark shadow-2xl scale-110' 
                    : 'bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-800 text-text-secondary-light hover:border-primary/40'
                  }`}
                >
                  {sec.title.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 fade-in">
              {sections.find(s => s.title === activeCategory)?.items.map((item, i) => (
                <MenuCard key={i} item={item} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { totalQuantity, setIsCartOpen } = useCart();
  return (
    <div className="min-h-screen selection:bg-primary selection:text-bg-dark">
      <ThemeManager /> {/* Inyecta los colores definidos en config/theme.ts */}
      <Header />
      {children}
      <footer className="bg-bg-dark text-white py-24 border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-8">
            <span className="material-symbols-outlined text-primary text-5xl">eco</span>
            <span className="text-4xl font-black tracking-tighter italic">{APP_CONTENT.hero.headline.toUpperCase()}</span>
          </div>
          <p className="max-w-xl mx-auto text-gray-400 font-medium leading-relaxed mb-12">{APP_CONTENT.meta.description}</p>
          <div className="flex justify-center gap-12 text-sm font-black tracking-widest uppercase text-primary">
            <a href="#hero" className="hover:text-white transition-colors">{APP_CONTENT.ui.footer.links.home}</a>
            <a href="#menu" className="hover:text-white transition-colors">{APP_CONTENT.ui.footer.links.menu}</a>
            <a href="#reservas" className="hover:text-white transition-colors">{APP_CONTENT.ui.footer.links.reserve}</a>
          </div>
          <div className="mt-12 text-gray-600 text-xs font-medium">
            <p>© {new Date().getFullYear()} {APP_CONTENT.hero.headline}. {APP_CONTENT.ui.footer.rights}</p>
          </div>
        </div>
      </footer>

      {/* Floating CTA for Desktop/Mobile Order List */}
      {totalQuantity > 0 && (
        <button 
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-8 right-8 z-[70] bg-primary text-bg-dark font-black px-8 py-5 rounded-full shadow-[0_20px_50px_rgba(19,236,109,0.3)] hover:scale-110 active:scale-90 transition-all flex items-center gap-3 border-4 border-bg-light dark:border-bg-dark"
        >
          <span className="material-symbols-outlined text-3xl">list_alt</span>
          <span className="hidden sm:inline">{APP_CONTENT.ui.buttons.view_order}</span>
          <span className="bg-bg-dark text-white w-7 h-7 rounded-full flex items-center justify-center text-xs">{totalQuantity}</span>
        </button>
      )}

      <OrderListDrawer />
    </div>
  );
};

// --- MAIN APP COMPONENT ---

const MainContent: React.FC = () => (
  <Layout>
    <main>
      <Hero />
      <section id="concepto" className="py-24 bg-white dark:bg-bg-dark overflow-hidden">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative group">
            <div className="absolute -inset-10 bg-primary/20 blur-[120px] rounded-full group-hover:bg-primary/30 transition-all" />
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRgrZ2KuKmMIvt_WAOVZZMFwgFTZm9hhT2tvj2KDfAlvbtQVrlZ5ddXgfb-g5MWEHVgOi1rh4LWUMdx5AT6b9PxiLMXJ6Rgg7CnF3-ajcjMxAa9bet2zm0BWi9c0Ov7xgvG4WVDgGTmWedUTh0a5NNdG_hEP62Gbxa0dMIQ68xjo2umcRgPoyee5rGebTFgx57zobtfXyQPrgk7EiPlPNQwz2Sr8UdeSa9mQ89NPIaBn5iY0lE-bUsBgdFU3nfnox8PZpoqjpjVmOR" className="relative rounded-[3rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000" alt="Ekö Concept" />
          </div>
          <div>
            <span className="text-primary font-black tracking-widest uppercase text-sm">{APP_CONTENT.ui.badges.concept}</span>
            <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter leading-none mt-4 mb-8">{APP_CONTENT.ui.sections.concept_title}</h2>
            <p className="text-xl text-gray-500 dark:text-gray-300 leading-relaxed font-medium mb-8">{APP_CONTENT.about.description}</p>
            <div className="bg-bg-light dark:bg-surface-dark p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800">
              <p className="text-xs font-black text-primary uppercase tracking-widest mb-4">{APP_CONTENT.ui.badges.philosophy}</p>
              <p className="text-2xl font-black italic tracking-tight leading-tight">{APP_CONTENT.about.philosophy}</p>
            </div>
          </div>
        </div>
      </section>
      <MenuSectionComp />
      <section id="reservas" className="py-24 bg-primary text-bg-dark">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-6xl md:text-8xl font-black italic tracking-tighter mb-8 leading-none">{APP_CONTENT.ui.sections.booking_title}</h2>
          <p className="text-xl md:text-2xl font-bold mb-12 opacity-80 max-w-2xl mx-auto">{APP_CONTENT.ui.sections.booking_desc}</p>
          <a href={`tel:${APP_CONTENT.info.contact.phone}`} className="inline-flex items-center gap-4 bg-bg-dark text-white px-12 py-6 rounded-full text-xl font-black shadow-2xl hover:scale-105 transition-transform">
            {APP_CONTENT.ui.buttons.call_now} <span className="material-symbols-outlined">call</span>
          </a>
        </div>
      </section>
    </main>
  </Layout>
);

const App: React.FC = () => (
  <CartProvider>
    <MainContent />
  </CartProvider>
);

export default App;
