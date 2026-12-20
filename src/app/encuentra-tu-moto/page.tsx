import type { Metadata } from "next";
import BuscadorMoto from "@/components/BuscadorMoto";
import Eyebrow from "@/components/Eyebrow";
import { shareMetadata } from "@/lib/og";

const title = "Encuentra tu moto";
const description =
  "Responde tres preguntas y te mostramos las motos de nuestro catálogo que más se acercan a lo que buscas. Quality Bikes, Caracas.";

export const metadata: Metadata = {
  title,
  description,
  ...shareMetadata({ title: `${title} | Quality Bikes`, description, path: "/encuentra-tu-moto", image: "/og/home.jpg", alt: "Motos de Quality Bikes en Caracas" }),
};

export default function EncuentraTuMotoPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <Eyebrow>Tres preguntas</Eyebrow>
      <h1 className="mt-2 font-display text-4xl tracking-wide uppercase">Encuentra tu moto</h1>
      <p className="mt-4 max-w-xl text-brand-text/70">Cuéntanos cómo la vas a usar y te mostramos las que más se acercan. Después un asesor te ayuda a decidir.</p>
      <BuscadorMoto />
    </div>
  );
}
