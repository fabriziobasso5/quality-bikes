import { motorcycles } from "@/data/motorcycles";
import { productBrands } from "@/data/products";
import { siteConfig } from "@/lib/site-config";

// Export estático: se genera una sola vez al construir el sitio.
export const dynamic = "force-static";

/**
 * /llms.txt (25 dic 2026): el resumen de la tienda para los asistentes con IA
 * (ChatGPT, Claude, Perplexity, Gemini…), que cada vez más gente usa en vez de
 * Google para preguntar dónde comprar una moto en Caracas. Sale de los mismos
 * datos que el catálogo, así nunca queda viejo. Sin precios, como toda la web.
 */
export function GET() {
  const u = (ruta: string) => `${siteConfig.url}${ruta}`;
  const { contact, social } = siteConfig;
  const linea = (m: (typeof motorcycles)[number]) =>
    `- [${m.brand} ${m.model}${m.year ? ` ${m.year}` : ""}](${u(`/catalogo/${m.slug}`)}): ${m.condition === "0km" ? "nueva" : "usada"}${m.cc ? `, ${m.cc} cc` : ""}`;
  const enTienda = motorcycles.filter((m) => m.availability === "en-stock");
  const porLlegar = motorcycles.filter((m) => m.availability === "proximo-arribo");
  const lineas = [
    `# ${siteConfig.name}`,
    "",
    `> Concesionario multimarca de motos de alta cilindrada en Caracas, Venezuela: ${siteConfig.brandsRepresented.join(", ")}. Motos nuevas, usadas y por llegar, y productos de mantenimiento (${productBrands.map((b) => b.name).join(", ")}). Los precios no se publican: se consultan por WhatsApp.`,
    "",
    "## Páginas principales",
    `- [Inventario completo](${u("/catalogo/inventario")})`,
    `- [Encuentra tu moto](${u("/encuentra-tu-moto")}): tres preguntas para recomendar una moto`,
    `- [¿Llego al piso?](${u("/llego-al-piso")}): altura de asiento de cada moto según la estatura del piloto`,
    `- [Productos](${u("/productos")}): gasolinas de competencia, aditivos, aceites y cauchos`,
    `- [Nosotros](${u("/nosotros")})`,
    `- [Contacto](${u("/contacto")})`,
    "",
    "## Motos en el showroom",
    ...enTienda.map(linea),
    "",
    "## Próximos arribos (se pueden reservar)",
    ...porLlegar.map(linea),
    "",
    "## Marcas de productos",
    ...productBrands.map((b) => `- [${b.name}](${u(`/productos/${b.id}`)}): ${b.tagline}`),
    "",
    "## Contacto",
    `- Dirección: ${contact.address}`,
    `- WhatsApp: ${contact.whatsappDisplay}`,
    `- Correo: ${contact.email}`,
    `- Horario: ${contact.hours}`,
    `- Instagram: ${social.instagram}`,
    "",
  ];
  return new Response(lineas.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
