import type { MetadataRoute } from "next";
import { motorcycles } from "@/data/motorcycles";
import { productBrands } from "@/data/products";
import { siteConfig } from "@/lib/site-config";

// Export estático: el sitemap se genera una sola vez al construir el sitio.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const lastModified = new Date();

  const fijas: MetadataRoute.Sitemap = [
    { url: base, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/catalogo/inventario`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/encuentra-tu-moto`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/llego-al-piso`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/productos`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/nosotros`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/contacto`, lastModified, changeFrequency: "yearly", priority: 0.7 },
  ];

  const motos: MetadataRoute.Sitemap = motorcycles.map((moto) => ({
    url: `${base}/catalogo/${moto.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const marcas: MetadataRoute.Sitemap = productBrands.map((b) => ({
    url: `${base}/productos/${b.id}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...fijas, ...motos, ...marcas];
}
