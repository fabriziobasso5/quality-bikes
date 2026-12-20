import { estadoDe, tipoDe, type Motorcycle } from "@/data/motorcycles";

/**
 * "Encuentra tu moto": tres respuestas → las tres motos del catálogo que más
 * se acercan. Solo usa datos que ya están en la ficha (tipo, cilindrada y
 * estado); al sumar o quitar motos del catálogo, el resultado cambia solo.
 */
export const preguntas = [
  {
    id: "uso",
    titulo: "¿Para qué la quieres?",
    opciones: [
      { id: "ciudad", label: "Moverme por la ciudad", frase: "moverme por la ciudad" },
      { id: "viajes", label: "Viajar por carretera", frase: "viajar por carretera" },
      { id: "tierra", label: "Carretera y tierra", frase: "carretera y tierra" },
      { id: "estilo", label: "Pasear con estilo", frase: "pasear con estilo" },
    ],
  },
  {
    id: "experiencia",
    titulo: "¿Cuánta experiencia tienes?",
    opciones: [
      { id: "primera", label: "Es mi primera moto", frase: "es mi primera moto" },
      { id: "algo", label: "Ya he tenido moto", frase: "ya he tenido moto" },
      { id: "mucha", label: "Tengo mucha experiencia", frase: "tengo mucha experiencia" },
    ],
  },
  {
    id: "estado",
    titulo: "¿Nueva o usada?",
    opciones: [
      { id: "nueva", label: "Nueva", frase: "la quiero nueva" },
      { id: "usada", label: "Usada", frase: "la quiero usada" },
      { id: "igual", label: "Me da igual", frase: "me da igual nueva o usada" },
    ],
  },
] as const;

export type Respuestas = Partial<Record<(typeof preguntas)[number]["id"], string>>;

function porUso(m: Motorcycle, uso?: string) {
  const tipo = tipoDe(m);
  const cc = m.cc ?? 0;
  if (uso === "ciudad") return { scooter: 4, naked: 3, cruiser: 2, supermotard: 3, aventura: cc <= 400 ? 3 : 1 }[tipo];
  if (uso === "viajes") return { scooter: 1, naked: 1, cruiser: cc >= 500 ? 2 : 1, supermotard: 0, aventura: cc >= 700 ? 4 : cc >= 400 ? 3 : 1 }[tipo];
  if (uso === "tierra") return tipo !== "aventura" ? 0 : m.category === "adventure" ? 3 : 4;
  return { scooter: 1, naked: 4, cruiser: 4, supermotard: 2, aventura: 1 }[tipo];
}

function porExperiencia(m: Motorcycle, exp?: string) {
  const cc = m.cc ?? 0;
  if (exp === "primera") return cc <= 300 ? 3 : cc <= 500 ? 2 : 0;
  if (exp === "algo") return cc < 300 ? 1 : cc <= 700 ? 2 : 0;
  return cc >= 790 ? 3 : cc >= 550 ? 2 : 0;
}

export function recomendar(todas: Motorcycle[], r: Respuestas): { motos: Motorcycle[]; sinUsadas: boolean } {
  // A quien empieza no se le propone una moto grande, aunque sea lo único usado que haya.
  const aptas = todas.filter((m) => r.experiencia !== "primera" || (m.cc ?? 0) <= 650);
  const pedidas = aptas.filter((m) => r.estado === "igual" || (r.estado === "usada") === (m.condition === "seminueva"));
  const motos = (pedidas.length ? pedidas : aptas)
    .map((m) => ({ m, puntos: 1.5 * porUso(m, r.uso) + porExperiencia(m, r.experiencia) + (estadoDe(m) === "proximo-arribo" ? 0 : 0.5) }))
    .sort((a, b) => b.puntos - a.puntos)
    .slice(0, 3)
    .map(({ m }) => m);
  return { motos, sinUsadas: !pedidas.length };
}

export function resumen(r: Respuestas) {
  return preguntas.flatMap((p) => p.opciones.filter((o) => o.id === r[p.id]).map((o) => o.frase));
}
