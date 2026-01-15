Este proyecto ha sido refactorizado a **Next.js (App Router)** y preparado como un template multi-restaurante conectado a Supabase.

## 🚀 Inicio Rápido

1.  **Instalar dependencias**:
    ```bash
    npm install
    ```

2.  **Configurar Variables de Entorno**:
    Crea un archivo `.env.local` en la raíz del proyecto y añade tus credenciales de Supabase:
    ```env
    NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
    NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key
    NEXT_PUBLIC_RESTAURANT_ID=id_por_defecto_uuid
    ```

3.  **Ejecutar en desarrollo**:
    ```bash
    npm run dev
    ```

## 📋 Uso del Template

### URL Dinámica
La aplicación soporta múltiples restaurantes mediante la URL. Simplemente navega a:
`http://localhost:3000/[ID-DEL-RESTAURANTE]`
para cargar la carta específica de ese restaurante.

Si visitas la raíz (`/`), serás redirigido al `NEXT_PUBLIC_RESTAURANT_ID` configurado.

### Estructura de Base de Datos (Supabase)
Para que el menú funcione, necesitas las siguientes tablas en Supabase:

**Tabla `categories`**:
- `id` (uuid, pk)
- `created_at` (timestamp)
- `name` (text) - Ejemplo: "Entrantes", "Principales"
- `restaurant_id` (uuid) - Para filtrar por restaurante

**Tabla `products`**:
- `id` (uuid, pk)
- `created_at` (timestamp)
- `name` (text)
- `description` (text)
- `price` (numeric)
- `image_url` (text, opcional)
- `category_id` (uuid, fk -> categories.id)
- `restaurant_id` (uuid)
- `is_available` (boolean)

## 🎨 Personalización
- **Tema y Colores**: Edita `config/theme.ts` o `app/globals.css`.
- **Textos Estáticos**: Edita `data/content.ts`.

## 🛠 Tecnologías
- Next.js 14+ (App Router)
- React
- Tailwind CSS
- Supabase
- TypeScript
