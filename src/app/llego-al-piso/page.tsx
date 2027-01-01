import type { Metadata } from "next";
import BackLink from "@/components/BackLink";
import Eyebrow from "@/components/Eyebrow";
import LlegoAlPiso from "@/components/LlegoAlPiso";
import { motorcycles } from "@/data/motorcycles";
import { motosPorAsiento } from "@/lib/llego-al-piso";
import { shareMetadata } from "@/lib/og";

const title = "¿Llego al piso? Altura de asiento de cada moto";
const description =
  "Ponga su estatura y vea, moto por moto, cómo apoya los pies estando parado: pies planos, media planta o puntas. Quality Bikes, Caracas.";

export const metadata: Metadata = {
  title,
  description,
  ...shareMetadata({ title: "¿Llego al piso? | Quality Bikes", description, path: "/llego-al-piso", image: "/og/home.jpg", alt: "Motos de Quality Bikes en Caracas" }),
};

export default function LlegoAlPisoPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <BackLink className="mb-6" fallbackHref="/catalogo/inventario" />
      <Eyebrow>A tu medida</Eyebrow>
      <h1 className="mt-2 font-display text-4xl tracking-wide uppercase sm:text-5xl">¿Llego al piso?</h1>
      <p className="mt-4 max-w-xl text-brand-text/70">Ponga su estatura y vea, moto por moto, cómo apoya los pies estando parado.</p>
      <LlegoAlPiso motos={motosPorAsiento(motorcycles)} />
    </div>
  );
}
