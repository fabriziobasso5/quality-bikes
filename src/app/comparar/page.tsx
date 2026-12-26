import type { Metadata } from "next";
import BackLink from "@/components/BackLink";
import Eyebrow from "@/components/Eyebrow";
import Comparador from "@/components/Comparador";
import { motorcycles } from "@/data/motorcycles";

export const metadata: Metadata = {
  title: "Comparar motos",
  description: "Compara hasta tres motos de Quality Bikes lado a lado: cilindrada, potencia, peso, altura de asiento y más.",
  // Lo que muestra depende de lo que eligió cada visitante: no es una página para Google.
  robots: { index: false, follow: true },
};

export default function CompararPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <BackLink className="mb-6" />
      <div className="text-center">
        <Eyebrow className="justify-center">Comparador</Eyebrow>
        <h1 className="mt-2 font-display text-4xl tracking-wide uppercase sm:text-5xl">Compara tus motos</h1>
      </div>
      <Comparador motos={motorcycles} />
    </div>
  );
}
