"use client";

import { useState } from "react";

/**
 * "Guardar ficha en PDF": pide las fotos de la hoja (`HojaPDF`, que en pantalla no existe y por
 * eso no las ha descargado), espera a que estén y abre la impresión del navegador, donde se
 * guarda como PDF o se imprime.
 */
export default function BotonFichaPDF({ className = "" }: { className?: string }) {
  const [cargando, setCargando] = useState(false);

  async function imprimir() {
    if (cargando) return;
    setCargando(true);
    const fotos = Array.from(document.querySelectorAll<HTMLImageElement>("#hoja-pdf img"));
    await Promise.race([
      Promise.all(
        fotos.map((img) => {
          img.loading = "eager";
          // Una foto oculta no se descarga sola: se pide aparte y, ya en caché, la hoja la pinta al instante.
          const previa = new Image();
          previa.src = img.currentSrc || img.src;
          return previa.decode().catch(() => undefined);
        }),
      ),
      new Promise((ok) => window.setTimeout(ok, 6000)),
    ]);
    setCargando(false);
    window.print();
  }

  return (
    <button type="button" onClick={imprimir} aria-busy={cargando} className={`inline-flex items-center justify-center gap-2 ${className}`}>
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14" />
      </svg>
      <span>{cargando ? "Preparando la ficha…" : "Guardar ficha en PDF"}</span>
    </button>
  );
}
