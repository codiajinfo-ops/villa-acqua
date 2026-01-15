"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { useMenu } from "@/hooks/useMenu";
import { APP_CONTENT } from "@/data/content";
import { MenuCard } from "./MenuCard";

type GroupType = "COMIDA" | "BEBIDA" | "MENUS";

export const MenuSectionComp: React.FC<{ restaurantId?: string }> = ({
  restaurantId,
}) => {
  const { sections, loading } = useMenu(restaurantId);
  const [activeGroup, setActiveGroup] = useState<GroupType>("COMIDA");
  const [activeCategory, setActiveCategory] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Focus input when search opens
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    } else if (!isSearchOpen) {
      setSearchQuery("");
    }
  }, [isSearchOpen]);

  // Helper normalizador para búsqueda flexible ("inteligente")
  const normalizeText = (text: string) => {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  };

  // 1. Agrupar secciones automáticamente
  const groupedSections = useMemo(() => {
    const groups: Record<GroupType, typeof sections> = {
      COMIDA: [],
      BEBIDA: [],
      MENUS: [],
    };

    sections.forEach((sec) => {
      const title = sec.title.toLowerCase();
      // Lógica de agrupación por palabras clave
      if (title.includes("menú") || title.includes("menu")) {
        groups.MENUS.push(sec);
      } else if (
        title.includes("bebida") ||
        title.includes("drink") ||
        title.includes("vino") ||
        title.includes("wine") ||
        title.includes("cocktail") ||
        title.includes("cerveza") ||
        title.includes("beer") ||
        title.includes("café") ||
        title.includes("coffee") ||
        title.includes("licor")
      ) {
        groups.BEBIDA.push(sec);
      } else {
        groups.COMIDA.push(sec);
      }
    });

    return groups;
  }, [sections]);

  // 2. Determinar grupos disponibles
  const availableGroups = useMemo(() => {
    const order: GroupType[] = ["COMIDA", "BEBIDA", "MENUS"];
    return order.filter((g) => groupedSections[g].length > 0);
  }, [groupedSections]);

  // 3. Efecto para inicializar grupo
  useEffect(() => {
    if (availableGroups.length > 0 && !availableGroups.includes(activeGroup)) {
      setActiveGroup(availableGroups[0]);
    }
  }, [availableGroups, activeGroup]);

  // Reset active category when group changes
  useEffect(() => {
    setActiveCategory("");
  }, [activeGroup]);

  // Lógica de Filtrado Principal
  const displayedSections = useMemo(() => {
    // Si hay búsqueda, buscamos en TODO (Search Global)
    if (searchQuery.trim().length > 0) {
      const normalizedQuery = normalizeText(searchQuery);
      return sections
        .map((sec) => ({
          ...sec,
          items: sec.items.filter((item) => {
            const matchName = normalizeText(item.name).includes(
              normalizedQuery
            );
            const matchDesc = normalizeText(item.description || "").includes(
              normalizedQuery
            );
            return matchName || matchDesc;
          }),
        }))
        .filter((sec) => sec.items.length > 0);
    }

    // Si no, mostramos el grupo activo
    return groupedSections[activeGroup] || [];
  }, [sections, groupedSections, activeGroup, searchQuery]);

  const scrollMap = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="menu" className="py-8 bg-bg-light dark:bg-bg-dark">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-8">
          <span className="text-primary font-black tracking-widest uppercase text-xs">
            {APP_CONTENT.ui.badges.menu_subtitle}
          </span>
          <h2 className="text-3xl md:text-5xl font-black italic tracking-tighter mt-2 leading-[0.9]">
            {APP_CONTENT.ui.menu.title}
          </h2>
        </div>

        {loading ? (
          <div className="flex flex-col items-center py-16 gap-8">
            <div className="w-20 h-20 border-4 border-primary/10 border-t-accent rounded-full animate-spin" />
            <p className="text-primary-light dark:text-gray-400 font-bold tracking-widest uppercase text-sm animate-pulse">
              {APP_CONTENT.ui.menu.loading}
            </p>
          </div>
        ) : (
          <>
            {/* CONTROLES: TOGGLES + SEARCH EN UNA SOLA FILA EN MÓVIL */}
            <div className="flex flex-row items-center justify-center gap-3 mb-6 max-w-5xl mx-auto px-1">
              {/* Grupo Toggles */}
              {availableGroups.length > 1 && (
                <div
                  className={`flex-1 md:flex-none inline-flex bg-white dark:bg-surface-dark p-1 rounded-full shadow-sm border border-gray-100 dark:border-gray-800 transition-all duration-300 ${
                    isSearchOpen
                      ? "opacity-0 invisible w-0 -ml-4"
                      : "opacity-100 visible w-auto"
                  }`}
                >
                  <div className="flex w-full">
                    {availableGroups.map((group) => (
                      <button
                        key={group}
                        onClick={() => setActiveGroup(group)}
                        className={`flex-1 md:px-6 py-2 rounded-full text-[10px] md:text-xs font-black tracking-wider transition-all whitespace-nowrap ${
                          activeGroup === group
                            ? "bg-primary text-white shadow-md"
                            : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        {group}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Botón de Búsqueda Flexible - Integrado */}
              <div
                className={`relative flex items-center transition-all duration-500 ease-in-out ${
                  isSearchOpen ? "w-full" : "w-10"
                }`}
              >
                <div
                  className={`absolute right-0 top-1/2 -translate-y-1/2 flex items-center bg-white dark:bg-surface-dark rounded-full shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden transition-all duration-500 ${
                    isSearchOpen
                      ? "w-full pr-10 ring-2 ring-primary/20"
                      : "w-10 h-10 justify-center cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  {isSearchOpen ? (
                    <input
                      ref={searchInputRef}
                      type="text"
                      placeholder="Buscar en la carta..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full h-10 pl-4 bg-transparent border-none outline-none text-sm font-medium text-slate-800 dark:text-gray-200 placeholder-slate-400"
                    />
                  ) : (
                    <button
                      onClick={() => setIsSearchOpen(true)}
                      className="w-full h-full flex items-center justify-center text-slate-500 hover:text-primary transition-colors"
                      title="Buscar en la carta"
                    >
                      <span className="material-symbols-outlined text-xl">
                        search
                      </span>
                    </button>
                  )}
                </div>

                {/* Botón cerrar búsqueda */}
                {isSearchOpen && (
                  <button
                    onClick={() => setIsSearchOpen(false)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500 transition-colors z-10 w-8 h-8 flex items-center justify-center"
                  >
                    <span className="material-symbols-outlined text-lg font-bold">
                      close
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Muestra mensaje si estamos buscando */}
            {searchQuery && (
              <div className="text-center mb-6 fade-in">
                <p className="text-sm text-slate-500 font-medium">
                  {displayedSections.length > 0
                    ? `Resultados para "${searchQuery}"`
                    : `No se encontraron resultados para "${searchQuery}"`}
                </p>
              </div>
            )}

            {/* LISTA DE CATEGORÍAS (Ocultar si hay búsqueda activa para no liar) */}
            {!searchQuery && (
              <div
                className={`relative max-w-5xl mx-auto mb-6 group/scroll transition-all duration-500 ${
                  isSearchOpen
                    ? "translate-y-4 opacity-50 blur-[2px] pointer-events-none md:pointer-events-auto md:opacity-100 md:blur-0 md:translate-y-0"
                    : ""
                }`}
              >
                {/* Botón Scroll Izquierda */}
                <button
                  onClick={() => scrollMap("left")}
                  className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 md:w-10 md:h-10 bg-white dark:bg-surface-dark shadow-lg rounded-full flex items-center justify-center text-slate-900 dark:text-white opacity-0 group-hover/scroll:opacity-100 hover:bg-primary hover:text-white transition-all disabled:opacity-0 -translate-x-3 md:-translate-x-5 shadow-gray-200 dark:shadow-black/50"
                  aria-label="Scroll left"
                >
                  <span className="material-symbols-outlined text-lg md:text-xl">
                    chevron_left
                  </span>
                </button>

                <div
                  ref={scrollContainerRef}
                  className="flex gap-3 overflow-x-auto no-scrollbar py-2 px-1 scroll-smooth mask-linear-fade"
                >
                  <button
                    onClick={() => setActiveCategory("")}
                    className={`whitespace-nowrap px-4 py-2 rounded-full text-[10px] font-black transition-all flex-shrink-0 border ${
                      activeCategory === ""
                        ? "bg-slate-900 dark:bg-white text-white dark:text-bg-dark border-slate-900 dark:border-white shadow-lg"
                        : "bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-800 text-slate-500 hover:border-primary hover:text-primary"
                    }`}
                  >
                    VER TODO
                  </button>
                  {displayedSections.map((sec) => (
                    <button
                      key={sec.title}
                      onClick={() => setActiveCategory(sec.title)}
                      className={`whitespace-nowrap px-4 py-2 rounded-full text-[10px] font-black transition-all flex-shrink-0 border ${
                        activeCategory === sec.title
                          ? "bg-slate-900 dark:bg-white text-white dark:text-bg-dark border-slate-900 dark:border-white shadow-lg"
                          : "bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-800 text-slate-500 hover:border-primary hover:text-primary"
                      }`}
                    >
                      {sec.title.toUpperCase()}
                    </button>
                  ))}
                </div>

                {/* Botón Scroll Derecha */}
                <button
                  onClick={() => scrollMap("right")}
                  className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 md:w-10 md:h-10 bg-white dark:bg-surface-dark shadow-lg rounded-full flex items-center justify-center text-slate-900 dark:text-white opacity-0 group-hover/scroll:opacity-100 hover:bg-primary hover:text-white transition-all disabled:opacity-0 translate-x-3 md:translate-x-5 shadow-gray-200 dark:shadow-black/50"
                  aria-label="Scroll right"
                >
                  <span className="material-symbols-outlined text-lg md:text-xl">
                    chevron_right
                  </span>
                </button>
              </div>
            )}

            {/* LISTADO DE ITEMS */}
            <div className="flex flex-col gap-1 fade-in max-w-6xl mx-auto min-h-[400px]">
              {displayedSections.length === 0 ? (
                <div className="text-center py-10 opacity-50">
                  <span className="material-symbols-outlined text-5xl mb-4 text-slate-300">
                    search_off
                  </span>
                  <p className="text-lg font-medium italic">
                    {searchQuery
                      ? "No encontramos nada con esa búsqueda."
                      : "No hay productos disponibles."}
                  </p>
                </div>
              ) : activeCategory === "" || searchQuery ? (
                // Si hay búsqueda ignoramos el activeCategory y mostramos todo lo encontrado
                displayedSections.map((section, sIdx) => (
                  <MenuCategory
                    key={`section-${sIdx}`}
                    section={section}
                    onImageClick={setSelectedImage}
                  />
                ))
              ) : (
                displayedSections
                  .filter((s) => s.title === activeCategory)
                  .map((section, sIdx) => (
                    <MenuCategory
                      key={`active-${sIdx}`}
                      section={section}
                      onImageClick={setSelectedImage}
                    />
                  ))
              )}
            </div>

            {/* Image Box Modal */}
            {selectedImage && (
              <div
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in"
                onClick={() => setSelectedImage(null)}
              >
                <button
                  className="absolute top-6 right-6 text-white hover:text-primary transition-colors z-[110]"
                  onClick={() => setSelectedImage(null)}
                >
                  <span className="material-symbols-outlined text-4xl">
                    close
                  </span>
                </button>
                <div
                  className="relative max-w-4xl max-h-[90dvh] w-full flex items-center justify-center animate-scale-up"
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    src={selectedImage}
                    alt="Product"
                    className="max-w-full max-h-[85dvh] object-contain rounded-2xl shadow-2xl"
                  />
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

// Subcomponente simplificado
const MenuCategory: React.FC<{
  section: any;
  onImageClick?: (img: string) => void;
}> = ({ section, onImageClick }) => {
  // Determinar si es sección de bebidas para usar Grid 2 Columnas
  const isDrink = useMemo(() => {
    const title = section.title.toLowerCase();
    return (
      title.includes("bebida") ||
      title.includes("drink") ||
      title.includes("vino") ||
      title.includes("wine") ||
      title.includes("cocktail") ||
      title.includes("cerveza") ||
      title.includes("beer") ||
      title.includes("café") ||
      title.includes("coffee") ||
      title.includes("licor")
    );
  }, [section.title]);

  return (
    <div className="relative">
      <div className="flex items-baseline gap-4 mb-4 border-b border-gray-200 dark:border-gray-800 pb-2 px-1">
        <h3 className="text-xl md:text-2xl font-black italic tracking-tight text-slate-900 dark:text-white uppercase">
          {section.title}
        </h3>
        {section.description && (
          <p className="text-slate-500 dark:text-gray-400 text-[10px] md:text-xs font-medium italic truncate max-w-md hidden sm:block">
            {section.description}
          </p>
        )}
      </div>

      {isDrink ? (
        /* LAYOUT BEBIDAS: 2 Columnas + Divisor */
        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-slate-200 dark:bg-slate-800"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-1">
            {section.items.map((item: any, i: number) => (
              <MenuCard
                key={i}
                item={item}
                isCompact={true}
                onImageClick={onImageClick}
              />
            ))}
          </div>
        </div>
      ) : (
        /* LAYOUT COMIDA: 1 Columna (Lista Vertical) */
        <div className="flex flex-col gap-1 max-w-4xl mx-auto">
          {section.items.map((item: any, i: number) => (
            <MenuCard key={i} item={item} onImageClick={onImageClick} />
          ))}
        </div>
      )}
    </div>
  );
};
