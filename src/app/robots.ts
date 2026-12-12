import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

// Export estático: robots.txt se genera una sola vez al construir el sitio.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
