import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { withBasePath } from "@/lib/base-path";

// Export estático: se genera una sola vez al construir el sitio.
export const dynamic = "force-static";

/**
 * Al guardar la web en la pantalla de inicio del teléfono sale con su icono y
 * su nombre, sin la barra del navegador (25 dic 2026).
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: "Motos de alta cilindrada en Caracas. Mucho más que solo motos.",
    start_url: withBasePath("/"),
    display: "standalone",
    lang: "es",
    background_color: "#ffffff",
    theme_color: "#003462",
    icons: [
      { src: withBasePath("/assets/logo/icono-192.png"), sizes: "192x192", type: "image/png" },
      { src: withBasePath("/assets/logo/icono-512.png"), sizes: "512x512", type: "image/png" },
    ],
  };
}
