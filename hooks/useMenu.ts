"use client";

import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import { MenuSection } from "../types";
import { APP_CONTENT } from "../data/content";
import { ENV } from "../config/env";
import { BUSINESS_CONFIG } from "../config/business";

export const useMenu = (restaurantId?: string) => {
  const [sections, setSections] = useState<MenuSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchMenu() {
      try {
        setLoading(true);
        // Usamos el ID pasado o el default de la config
        const restId = restaurantId || ENV.RESTAURANT_ID;

        if (!restId) {
          setSections(APP_CONTENT.menu.sections);
          setLoading(false);
          return;
        }

        const [catRes, prodRes] = await Promise.all([
          supabase
            .from("categories")
            .select("*")
            .eq("restaurant_id", restId)
            .order("created_at"),
          supabase
            .from("products")
            .select("*, product_variants(*)")
            .eq("restaurant_id", restId)
            .eq("is_available", true),
        ]);

        if (catRes.error) throw catRes.error;
        if (prodRes.error) throw prodRes.error;

        const getPriority = (title: string, type: string) => {
          const priorityList =
            BUSINESS_CONFIG.disposition.category_order_priority;
          const index = priorityList.indexOf(title);

          if (index !== -1) return index;

          const t = title.toLowerCase();
          const isMenu = type === "menu";
          const isDrink = type === "drink";
          const isFood = type === "food";

          if (t.includes("día")) return -1; // Menú del día siempre primero si no está en la lista
          if (isFood && (t.includes("entrante") || t.includes("picar")))
            return 100;
          if (isFood && (t.includes("postre") || t.includes("dulce")))
            return 102;
          if (isFood) return 101;
          if (isMenu) return 103;
          if (
            isDrink ||
            t.includes("bebida") ||
            t.includes("vino") ||
            t.includes("cerveza") ||
            t.includes("copa") ||
            t.includes("refresco")
          )
            return 104;
          return 105;
        };

        const transformed: MenuSection[] = catRes.data
          .map((cat: any) => ({
            title: cat.name,
            description: cat.description,
            type: cat.type,
            items: prodRes.data
              .filter((p: any) => p.category_id === cat.id)
              .map((p: any) => ({
                id: p.id,
                name: p.name,
                description: p.description || "",
                price: p.price ? parseFloat(p.price) : null,
                image: p.image_url || undefined,
                popular: p.price > 20,
                type: p.type,
                variants: p.product_variants
                  ? p.product_variants
                      .map((v: any) => ({
                        id: v.id,
                        name: v.name,
                        price: parseFloat(v.price),
                      }))
                      .sort((a: any, b: any) => a.price - b.price)
                  : [],
              })),
          }))
          .filter((s: any) => s.items.length > 0)
          .sort(
            (a, b) =>
              getPriority(a.title, (a as any).type) -
              getPriority(b.title, (b as any).type)
          );

        setSections(
          transformed.length > 0 ? transformed : APP_CONTENT.menu.sections
        );
      } catch (err: any) {
        console.error("Fetch error:", err);
        setError(err.message);
        setSections(APP_CONTENT.menu.sections);
      } finally {
        setLoading(false);
      }
    }
    fetchMenu();
  }, [restaurantId]);

  return { sections, loading, error };
};
