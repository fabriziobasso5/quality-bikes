"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { getServerSnapshot, getSnapshot, subscribe, vaciar } from "@/lib/comparar-store";

/**
 * Píldora fija abajo, al centro, mientras haya motos elegidas: lleva al comparador. Va entre el
 * botón de WhatsApp (derecha) y el del pedido (izquierda, solo en Productos), sin tapar ninguno.
 */
export default function BarraComparar() {
  const elegidas = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const ruta = usePathname();
  // En el propio comparador sobra.
  if (elegidas.length === 0 || ruta?.startsWith("/comparar")) return null;
  return (
    <div
      className="fixed left-1/2 z-40 flex -translate-x-1/2 items-center overflow-hidden rounded-full bg-brand-navy text-white shadow-lg shadow-black/25"
      style={{ bottom: "calc(1.25rem + env(safe-area-inset-bottom))" }}
    >
      <Link href="/comparar" className="flex h-12 items-center gap-2.5 pr-3 pl-5 text-xs tracking-widest whitespace-nowrap uppercase transition hover:bg-brand-navy-soft">
        Comparar
        <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 font-mono text-xs font-bold text-brand-navy">{elegidas.length}</span>
      </Link>
      <button type="button" onClick={vaciar} aria-label="Vaciar el comparador" className="flex h-12 w-11 items-center justify-center border-l border-white/20 transition hover:bg-brand-navy-soft">
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="m4 4 8 8M12 4l-8 8" />
        </svg>
      </button>
    </div>
  );
}
