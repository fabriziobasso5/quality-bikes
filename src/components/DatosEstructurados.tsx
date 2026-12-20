import { catalogCoverPath, type Motorcycle } from "@/data/motorcycles";
import { siteConfig } from "@/lib/site-config";

const abs = (ruta: string) => `${siteConfig.url}${ruta}`;
const negocio = abs("/#negocio");

function JsonLd({ datos }: { datos: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }} />;
}

/** La tienda, para Google (portada). Todo sale de siteConfig. */
export function DatosTienda() {
  const { contact, social } = siteConfig;
  return (
    <JsonLd
      datos={{
        "@context": "https://schema.org",
        "@type": "MotorcycleDealer",
        "@id": negocio,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: abs("/assets/logo/quality-bikes-logo-venezuela.svg"),
        image: abs("/og/home.jpg"),
        description: siteConfig.description,
        telephone: contact.whatsappDisplay,
        email: contact.email,
        address: { "@type": "PostalAddress", streetAddress: "C. Comercio", addressLocality: "Caracas", postalCode: "1080", addressRegion: "Miranda", addressCountry: "VE" },
        hasMap: contact.mapsUrl,
        openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" },
        sameAs: [social.instagram],
      }}
    />
  );
}

/** Una moto, para Google (ficha). Sin precio, a propósito. */
export function DatosMoto({ moto }: { moto: Motorcycle }) {
  const nombre = `${moto.brand} ${moto.model}`;
  const url = abs(`/catalogo/${moto.slug}`);
  return (
    <JsonLd
      datos={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Motorcycle",
            "@id": `${url}#moto`,
            name: nombre,
            brand: { "@type": "Brand", name: moto.brand },
            model: moto.model,
            ...(moto.year ? { vehicleModelDate: String(moto.year) } : {}),
            ...(moto.cc ? { vehicleEngine: { "@type": "EngineSpecification", engineDisplacement: { "@type": "QuantitativeValue", value: moto.cc, unitCode: "CMQ" } } } : {}),
            ...(moto.mileageKm ? { mileageFromOdometer: { "@type": "QuantitativeValue", value: moto.mileageKm, unitCode: "KMT" } } : {}),
            itemCondition: `https://schema.org/${moto.condition === "0km" ? "NewCondition" : "UsedCondition"}`,
            color: moto.specs.color,
            description: moto.summary,
            image: abs(catalogCoverPath(moto.slug)),
            url,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Inicio", item: siteConfig.url },
              { "@type": "ListItem", position: 2, name: "Inventario", item: abs("/catalogo/inventario") },
              { "@type": "ListItem", position: 3, name: nombre, item: url },
            ],
          },
        ],
      }}
    />
  );
}
