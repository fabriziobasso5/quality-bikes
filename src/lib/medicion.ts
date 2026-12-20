/**
 * Medición de uso con Vercel Web Analytics (sin cookies ni datos personales).
 *
 * El plan gratuito solo cuenta páginas vistas, no "eventos". Por eso cada
 * acción que interesa se anota como una página con nombre propio, que en el
 * panel de Vercel (proyecto → Analytics → Pages) sale junto a las demás:
 *   /clic/whatsapp/<página donde se tocó>
 *   /clic/<lo que diga data-medir en el botón>
 *   /uso/configurador/<cuál>   (una vez por visita a la página, al tocar algo)
 */
type Va = (evento: "pageview", datos: { route: string; path: string }) => void;
type Ventana = Window & { va?: Va; vaq?: unknown[][] };

export function anotar(ruta: string, detalle = "") {
  const w = window as Ventana;
  w.va ??= (...p) => void (w.vaq ??= []).push(p);
  w.va("pageview", { route: ruta, path: `${ruta}${detalle === "/" ? "/inicio" : detalle}` });
}

export const anotarWhatsApp = () => anotar("/clic/whatsapp", window.location.pathname);
