import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

// /robots.txt: Google puede leer todo el sitio y aquí sabe dónde está la lista de páginas.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
