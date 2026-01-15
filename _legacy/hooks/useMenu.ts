
import { useState, useEffect } from 'react';
import { supabase } from '../supabase';
import { MenuSection } from '../types';
import { APP_CONTENT } from '../data/content';
import { ENV } from '../config/env';

export const useMenu = () => {
  const [sections, setSections] = useState<MenuSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchMenu() {
      try {
        setLoading(true);
        // Usamos el ID del restaurante definido en la configuración
        const restId = ENV.RESTAURANT_ID;

        const [catRes, prodRes] = await Promise.all([
          supabase.from('categories').select('*').eq('restaurant_id', restId).order('created_at'),
          supabase.from('products').select('*').eq('restaurant_id', restId).eq('is_available', true)
        ]);

        if (catRes.error) throw catRes.error;
        if (prodRes.error) throw prodRes.error;

        const transformed: MenuSection[] = catRes.data.map(cat => ({
          title: cat.name,
          items: prodRes.data
            .filter(p => p.category_id === cat.id)
            .map(p => ({
              name: p.name,
              description: p.description || '',
              price: p.price ? parseFloat(p.price) : null,
              image: p.image_url || undefined,
              popular: p.price > 20 // Lógica simple de ejemplo
            }))
        })).filter(s => s.items.length > 0);

        setSections(transformed.length > 0 ? transformed : APP_CONTENT.menu.sections);
      } catch (err: any) {
        console.error("Fetch error:", err);
        setError(err.message);
        setSections(APP_CONTENT.menu.sections);
      } finally {
        setLoading(false);
      }
    }
    fetchMenu();
  }, []);

  return { sections, loading, error };
};
