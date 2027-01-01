import { estadoDe, estadoLabels, tipoDe, tipoLabels, type Motorcycle } from "@/data/motorcycles";

/** Todo lo que se mide va en milímetros enteros: así "justo a tu medida" no depende de decimales. */
export const SUELA_CM = 3;
export const ENTREPIERNA_MIN = 60;
export const ENTREPIERNA_MAX = 100;

export interface MotoAsiento {
  slug: string;
  brand: string;
  model: string;
  /** "Nueva", "Usada · 2009" o "Próximo arribo". */
  estado: string;
  tipo: string;
  enTienda: boolean;
  asientoMm: number;
  /** Solo si la fábrica publica dos alturas. */
  nota?: string;
}

/** Las alturas salen del mismo texto que enseñan la ficha y el comparador ("846 / 871 mm"). */
export function alturasDeAsiento(m: Motorcycle): number[] {
  return [...new Set((m.specs.seatHeight?.match(/\d{3,4}/g) ?? []).map(Number))].sort((a, b) => a - b);
}

/** Las motos con altura de asiento publicada, de la más baja a la más alta. */
export function motosPorAsiento(motos: Motorcycle[]): MotoAsiento[] {
  return motos
    .flatMap((m) => {
      const alturas = alturasDeAsiento(m);
      if (alturas.length === 0) return [];
      const estado = estadoDe(m);
      return [
        {
          slug: m.slug,
          brand: m.brand,
          model: m.model,
          estado: `${estadoLabels[estado]}${estado === "usada" && m.year ? ` · ${m.year}` : ""}`,
          tipo: tipoLabels[tipoDe(m)],
          enTienda: m.availability === "en-stock",
          asientoMm: alturas[0],
          nota: alturas.length > 1 ? `asiento regulable, ${alturas.join(" o ")} mm` : undefined,
        },
      ];
    })
    .sort((a, b) => a.asientoMm - b.asientoMm);
}

export const entrepiernaPorEstatura = (estaturaCm: number) => Math.round(estaturaCm * 0.45);
export const alcanceMm = (entrepiernaCm: number) => Math.round((entrepiernaCm + SUELA_CM) * 10);

export const veredictos = {
  planos: { label: "Pies planos", color: "#1d7a4f", minMm: 0 },
  media: { label: "Media planta", color: "#a86500", minMm: -40 },
  puntas: { label: "Puntas de los pies", color: "#b4531b", minMm: -90 },
  alta: { label: "Muy alta", color: "#9aa1aa", minMm: -Infinity },
} as const;
export type Veredicto = keyof typeof veredictos;

/** `sobraMm`: lo que le sobra de pierna (negativo, lo que le falta) con las botas puestas. */
export function veredictoDe(sobraMm: number): Veredicto {
  return (Object.keys(veredictos) as Veredicto[]).find((v) => sobraMm >= veredictos[v].minMm) ?? "alta";
}
export const leQuedaBien = (v: Veredicto) => v === "planos" || v === "media";

const coma = (n: number) => String(n).replace(".", ",");
export const enMetros = (cm: number) => `${(cm / 100).toFixed(2).replace(".", ",")} m`;
export const enCm = (mm: number) => `${coma(Math.abs(mm) / 10)} cm`;
export const textoSobra = (sobraMm: number) =>
  sobraMm === 0 ? "justo a tu medida" : `${sobraMm > 0 ? "te sobran" : "te faltan"} ${enCm(sobraMm)}`;
