/**
 * Las motos elegidas para comparar (25 dic 2026). Vive fuera de React, en localStorage: solo los
 * slugs, tres como mucho. Una moto que sale del catálogo deja de verse sola, porque el comparador
 * busca cada slug en la lista que recibe.
 */
export const MAX_COMPARAR = 3;
const KEY = "qb-comparar";

const oyentes = new Set<() => void>();
let crudo: string | null = null;
let cache: string[] = [];
const VACIO: string[] = [];

function leer(raw: string | null): string[] {
  if (!raw) return VACIO;
  try {
    const v: unknown = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((s): s is string => typeof s === "string").slice(0, MAX_COMPARAR) : VACIO;
  } catch {
    return VACIO;
  }
}

export function subscribe(alCambiar: () => void) {
  oyentes.add(alCambiar);
  window.addEventListener("storage", alCambiar);
  return () => {
    oyentes.delete(alCambiar);
    window.removeEventListener("storage", alCambiar);
  };
}

/** Devuelve la misma referencia mientras el valor no cambie (useSyncExternalStore). */
export function getSnapshot(): string[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return cache;
  }
  if (raw !== crudo) {
    crudo = raw;
    cache = leer(raw);
  }
  return cache;
}

export const getServerSnapshot = (): string[] => VACIO;

function guardar(slugs: string[]) {
  const raw = JSON.stringify(slugs);
  try {
    window.localStorage.setItem(KEY, raw);
  } catch {
    /* sin almacenamiento: sigue valiendo durante la visita */
  }
  crudo = raw;
  cache = slugs;
  for (const avisar of oyentes) avisar();
}

/** Pone o quita una moto. Si ya hay tres, la nueva reemplaza a la más antigua. */
export function alternar(slug: string) {
  const actual = getSnapshot();
  guardar(actual.includes(slug) ? actual.filter((s) => s !== slug) : [...actual, slug].slice(-MAX_COMPARAR));
}

export const vaciar = () => guardar([]);
