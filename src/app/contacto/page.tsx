import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Eyebrow from "@/components/Eyebrow";
import { RevealGroup, RevealItem } from "@/components/Reveal";
import { buildWhatsAppLink, siteConfig } from "@/lib/site-config";
import { shareMetadata } from "@/lib/og";

const title = "Contacto";
const description =
  `Visita nuestro showroom en Caracas o contáctanos por WhatsApp. ${siteConfig.name}, motos de alta cilindrada.`;

export const metadata: Metadata = {
  title,
  description,
  ...shareMetadata({
    title: `${title} | Quality Bikes`,
    description,
    path: "/contacto",
    image: "/og/home.jpg",
    alt: "Showroom de Quality Bikes en Caracas",
  }),
};

export default function ContactoPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <Eyebrow>Contacto</Eyebrow>
      <h1 className="mt-2 font-display text-4xl uppercase tracking-wide">
        Hablemos de tu próxima moto
      </h1>

      <RevealGroup className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <RevealItem>
          <h2 className="font-display text-xl uppercase tracking-wide text-brand-navy">
            Escríbenos
          </h2>
          <div className="mt-6">
            <ContactForm />
          </div>

          {/* Cada dato hace algo al tocarlo: llamar, abrir WhatsApp o escribir un correo. */}
          <div className="mt-10 space-y-2 text-sm text-brand-text/70">
            <p>{siteConfig.contact.address}</p>
            <p>
              WhatsApp:{" "}
              <a href={buildWhatsAppLink("Hola, vengo de la web de Quality Bikes.")} target="_blank" rel="noopener noreferrer" className="text-brand-navy underline-offset-4 hover:underline">
                {siteConfig.contact.whatsappDisplay}
              </a>
            </p>
            <p>
              Tel:{" "}
              <a href={`tel:${siteConfig.contact.phoneAltDisplay.replace(/\s/g, "")}`} className="text-brand-navy underline-offset-4 hover:underline">
                {siteConfig.contact.phoneAltDisplay}
              </a>
            </p>
            <p>
              <a href={`mailto:${siteConfig.contact.email}`} className="text-brand-navy underline-offset-4 hover:underline">
                {siteConfig.contact.email}
              </a>
            </p>
            <p>{siteConfig.contact.hours}</p>
          </div>
        </RevealItem>

        <RevealItem>
          <h2 className="font-display text-xl uppercase tracking-wide text-brand-navy">
            Nuestro showroom
          </h2>
          <div className="mt-6 aspect-video w-full overflow-hidden border border-black/10">
            <iframe
              src={siteConfig.contact.mapsEmbedUrl}
              className="h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Quality Bikes en Caracas"
            />
          </div>
          <a
            href={siteConfig.contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block rounded-full border border-brand-navy/30 px-7 py-3 text-xs tracking-widest text-brand-navy uppercase transition hover:bg-brand-navy hover:text-white"
          >
            Cómo llegar ↗
          </a>
        </RevealItem>
      </RevealGroup>
    </div>
  );
}
