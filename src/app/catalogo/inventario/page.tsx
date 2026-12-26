import type { Metadata } from "next";
import BackLink from "@/components/BackLink";
import Eyebrow from "@/components/Eyebrow";
import CatalogoMotos from "@/components/CatalogoMotos";
import OpenCatalogButton from "@/components/OpenCatalogButton";
import { Reveal } from "@/components/Reveal";
import { motorcycles } from "@/data/motorcycles";
import { shareMetadata } from "@/lib/og";

const title = "Inventario completo";
const description =
  "Todo el inventario de motocicletas de Quality Bikes en Caracas, filtrable por marca, tipo y estado: BMW, Ducati, Kawasaki, Suzuki, Voge y Yamaha.";

export const metadata: Metadata = {
  title,
  description,
  ...shareMetadata({
    title: `${title} | Quality Bikes`,
    description,
    path: "/catalogo/inventario",
    image: "/og/home.jpg",
    alt: "Inventario de motos de Quality Bikes",
  }),
};

// Página de inventario completo con filtro por marca. Solo se llega desde el
// botón "Ver inventario completo"; Catálogo / Ver catálogo abren el mega-menú
// con todas las motos sobre blanco.
export default function InventoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <BackLink className="mb-6" />
      <nav aria-label="Migas de pan" className="mb-8 flex items-center gap-2 font-mono text-xs tracking-[0.08em] text-brand-text/60 uppercase">
        <span aria-hidden className="text-brand-red">
          ›
        </span>
        <span>
          <OpenCatalogButton className="hover:text-brand-red">Catálogo</OpenCatalogButton>{" "}
          / Inventario completo
        </span>
      </nav>

      <Reveal className="text-center">
        <Eyebrow className="justify-center">Inventario completo</Eyebrow>
        <h1 className="mt-2 font-display text-4xl uppercase tracking-wide sm:text-5xl">
          Todas las motos
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-brand-text/70">
          Filtra por marca, tipo o estado, o busca por modelo. Los precios se manejan por
          asesoría directa — escríbenos para conocer disponibilidad y valor.
        </p>
      </Reveal>

      <div className="mt-12">
        <CatalogoMotos motos={motorcycles} />
      </div>
    </div>
  );
}
