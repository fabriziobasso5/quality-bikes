import type { Metadata } from "next";
import Link from "next/link";
import { buildWhatsAppLink } from "@/lib/site-config";

export const metadata: Metadata = { title: "Página no encontrada", robots: { index: false } };

export default function NotFound() {
  const boton = "inline-flex min-h-12 items-center justify-center rounded-full px-8 text-xs tracking-widest uppercase transition";
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-6 py-28 text-center">
      <p className="font-mono text-sm tracking-[0.2em] text-brand-red">404</p>
      <h1 className="mt-4 font-display text-3xl tracking-wide uppercase sm:text-4xl">Esta página no existe</h1>
      <p className="mt-4 text-brand-text/70">Puede que la moto ya se haya vendido o que la dirección tenga un error. Mira lo que hay hoy en el catálogo.</p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link href="/catalogo/inventario" className={`${boton} bg-brand-navy text-white hover:bg-brand-navy-soft`}>Ver todas las motos</Link>
        <a href={buildWhatsAppLink("Hola, quiero información sobre el inventario de Quality Bikes.")} target="_blank" rel="noopener noreferrer" className={`${boton} border border-brand-navy/40 text-brand-navy hover:border-brand-navy`}>
          Escribir por WhatsApp
        </a>
      </div>
    </div>
  );
}
