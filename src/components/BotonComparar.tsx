"use client";

import { useSyncExternalStore } from "react";
import { alternar, getServerSnapshot, getSnapshot, subscribe } from "@/lib/comparar-store";

/** Pone o quita una moto del comparador. `corto` para las tarjetas del catálogo. */
export default function BotonComparar({ slug, label, corto = false, className = "" }: { slug: string; label: string; corto?: boolean; className?: string }) {
  const elegidas = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const dentro = elegidas.includes(slug);
  return (
    <button
      type="button"
      onClick={() => alternar(slug)}
      aria-pressed={dentro}
      aria-label={dentro ? `Quitar la ${label} del comparador` : `Comparar la ${label}`}
      className={`inline-flex items-center gap-1.5 ${dentro ? "text-brand-red" : ""} ${className}`}
    >
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        {dentro ? <path d="m3 8.5 3.2 3L13 4.5" /> : <path d="M8 3v10M3 8h10" />}
      </svg>
      {dentro ? (corto ? "Comparando" : "En el comparador") : "Comparar"}
    </button>
  );
}
