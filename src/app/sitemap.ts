import type { MetadataRoute } from "next";
import { motorcycles } from "@/data/motorcycles";
import { productBrands } from "@/data/products";
import { siteConfig } from "@/lib/site-config";

// Lista de páginas para Google (/sitemap.xml). Sale de los mismos datos que
// las páginas, así que una moto o marca nueva entra sola.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (ruta: string) => `${siteConfig.url}${ruta}`;
  return [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    { url: url("/catalogo/inventario"), changeFrequency: "weekly", priority: 0.9 },
    ...motorcycles.map((m) => ({ url: url(`/catalogo/${m.slug}`), changeFrequency: "weekly" as const, priority: 0.8 })),
    { url: url("/productos"), changeFrequency: "monthly", priority: 0.7 },
    ...productBrands.map((b) => ({ url: url(`/productos/${b.id}`), changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: url("/nosotros"), changeFrequency: "yearly", priority: 0.5 },
    { url: url("/contacto"), changeFrequency: "yearly", priority: 0.6 },
  ];
}
