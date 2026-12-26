"use client";

import { useEffect, useSyncExternalStore } from "react";

/**
 * El WhatsApp de la página en pantalla. El botón flotante vive en el armazón del sitio y no sabe
 * qué moto se está viendo: la ficha de cada moto anuncia aquí su enlace (con el modelo, el año y
 * la dirección de la ficha) y el flotante lo usa mientras esa ficha esté abierta.
 */
let actual: string | null = null;
const oyentes = new Set<() => void>();
const poner = (href: string | null) => {
  actual = href;
  oyentes.forEach((o) => o());
};
const suscribir = (o: () => void) => {
  oyentes.add(o);
  return () => {
    oyentes.delete(o);
  };
};

/** Null si la página no anunció enlace propio (entonces va el mensaje general). */
export const useWhatsAppDePagina = () => useSyncExternalStore(suscribir, () => actual, () => null);

/** Lo pinta la ficha de una moto: mientras esté en pantalla, su enlace es el del flotante. */
export function WhatsAppDePagina({ href }: { href: string }) {
  useEffect(() => {
    poner(href);
    return () => poner(null);
  }, [href]);
  return null;
}
