"use client";

import { useState } from "react";

/**
 * "Compartir": en el teléfono abre la hoja de compartir del sistema (WhatsApp, mensajes…) con el
 * enlace de la ficha; donde no existe, copia el enlace y lo avisa.
 */
export default function BotonCompartir({ titulo, className = "" }: { titulo: string; className?: string }) {
  const [copiado, setCopiado] = useState(false);

  async function compartir() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: titulo, url });
      } catch {
        /* el visitante cerró la hoja */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2200);
    } catch {
      /* sin permiso para el portapapeles: no se hace nada */
    }
  }

  return (
    <button type="button" onClick={compartir} className={`inline-flex items-center justify-center gap-2 ${className}`}>
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <path d="M12 15V4M8 7.5 12 3.5l4 4M6 11.5v7a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-7" />
      </svg>
      <span aria-live="polite">{copiado ? "Enlace copiado" : "Compartir"}</span>
    </button>
  );
}
