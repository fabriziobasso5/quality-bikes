"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { anotar, anotarWhatsApp } from "@/lib/medicion";

/** Cuenta visitas, toques a WhatsApp y uso de el buscador de motos (ver src/lib/medicion.ts). */
export default function Medicion() {
  const ruta = usePathname() ?? "/";

  useEffect(() => {
    // En local no hay a quién contarle nada.
    if (/^(localhost|127\.|\[::1\])/.test(window.location.hostname)) return;
    const s = document.createElement("script");
    s.src = "/_vercel/insights/script.js";
    s.defer = true;
    s.dataset.disableAutoTrack = "1";
    document.head.appendChild(s);
    return () => s.remove();
  }, []);

  useEffect(() => {
    anotar(ruta);
    const configurador = /^\/(encuentra-tu-moto|llego-al-piso)(\/|$)/.exec(ruta)?.[1] ?? null;
    let usado = false;
    const alTocar = (e: MouseEvent) => {
      const el = e.target instanceof Element ? e.target : null;
      if (!el) return;
      if (el.closest('a[href*="wa.me/"]')) anotarWhatsApp();
      const medido = el.closest<HTMLElement>("[data-medir]")?.dataset.medir;
      if (medido) anotar(`/clic/${medido}`);
      if (configurador && !usado && el.closest("main button, main input")) {
        usado = true;
        anotar(`/uso/configurador/${configurador}`);
      }
    };
    document.addEventListener("click", alTocar, true);
    return () => document.removeEventListener("click", alTocar, true);
  }, [ruta]);

  return null;
}
