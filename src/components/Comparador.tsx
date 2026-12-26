"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import MotoCover from "./MotoCover";
import { alternar, getServerSnapshot, getSnapshot, MAX_COMPARAR, subscribe, vaciar } from "@/lib/comparar-store";
import { estadoDe, estadoLabels, tipoDe, tipoLabels, type Motorcycle } from "@/data/motorcycles";
import { buildWhatsAppLink, siteConfig } from "@/lib/site-config";

const filas: { label: string; valor: (m: Motorcycle) => string | undefined }[] = [
  { label: "Estado", valor: (m) => `${estadoLabels[estadoDe(m)]}${m.mileageKm ? ` · ${m.mileageKm} km` : ""}` },
  { label: "Año", valor: (m) => (m.year ? String(m.year) : undefined) },
  { label: "Tipo", valor: (m) => tipoLabels[tipoDe(m)] },
  { label: "Cilindrada", valor: (m) => (m.cc ? `${m.cc} cc` : undefined) },
  { label: "Potencia", valor: (m) => m.specs.power },
  { label: "Peso", valor: (m) => m.specs.weight },
  { label: "Altura de asiento", valor: (m) => m.specs.seatHeight },
  { label: "Cilindros", valor: (m) => m.specs.cylinders },
  { label: "Transmisión", valor: (m) => m.specs.transmission },
  { label: "Marchas", valor: (m) => m.specs.gears },
  { label: "Color", valor: (m) => m.specs.color },
];

/**
 * El comparador (25 dic 2026): hasta tres motos lado a lado, con los mismos datos de la ficha, y
 * un solo botón que pide el precio de todas por WhatsApp. Sin precios, como todo el sitio. En el
 * teléfono cada dato lleva su nombre encima y los valores van en columnas, así caben tres.
 */
export default function Comparador({ motos }: { motos: Motorcycle[] }) {
  const slugs = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const elegidas = slugs.map((s) => motos.find((m) => m.slug === s)).filter((m): m is Motorcycle => Boolean(m));

  if (elegidas.length === 0) {
    return (
      <div className="mx-auto mt-12 max-w-md rounded-2xl border border-black/[0.07] bg-brand-bg-soft px-6 py-10 text-center">
        <p className="font-display text-xl tracking-wide uppercase">Todavía no elegiste motos</p>
        <p className="mt-3 text-sm text-brand-text/65">
          En el inventario, toca “Comparar” en las motos que te interesan (hasta {MAX_COMPARAR}) y vuelve aquí.
        </p>
        <Link href="/catalogo/inventario" className="mt-6 inline-flex items-center justify-center rounded-full bg-brand-navy px-7 py-3 text-xs tracking-widest text-white uppercase transition hover:bg-brand-navy-soft">
          Ver el inventario
        </Link>
      </div>
    );
  }

  const columnas = { gridTemplateColumns: `repeat(${elegidas.length}, minmax(0, 1fr))` };
  const lista = elegidas.map((m) => `• ${m.brand} ${m.model}${m.year ? ` ${m.year}` : ""}: ${siteConfig.url}/catalogo/${m.slug}`).join("\n");
  const mensaje =
    elegidas.length === 1
      ? `Hola, me interesa esta moto de Quality Bikes:\n${lista}`
      : `Hola, estoy comparando estas motos en Quality Bikes y quisiera precio y disponibilidad:\n${lista}`;

  return (
    <div className="mt-10">
      <div className="grid gap-3 sm:gap-6" style={columnas}>
        {elegidas.map((m) => (
          <div key={m.slug} className="min-w-0">
            <Link href={`/catalogo/${m.slug}`} className="group block">
              <div className="overflow-hidden rounded-lg border border-black/[0.06] bg-white shadow-[0_10px_30px_-18px_rgba(0,0,0,0.35)]">
                <MotoCover moto={m} className="aspect-[4/3] w-full" sizes="(max-width: 640px) 33vw, 400px" priority />
              </div>
              <p className="mt-3 font-mono text-[10px] tracking-[0.16em] text-brand-text/65 uppercase">{m.brand}</p>
              <h2 className="mt-0.5 font-display text-[14px] leading-snug tracking-wide uppercase group-hover:text-brand-red sm:text-xl">{m.model}</h2>
            </Link>
            <button type="button" onClick={() => alternar(m.slug)} className="mt-2 text-[10px] tracking-[0.12em] text-brand-text/65 uppercase hover:text-brand-red sm:text-[11px]">
              Quitar
            </button>
          </div>
        ))}
      </div>

      <dl className="mt-8 border-t border-black/10">
        {filas
          .filter((f) => elegidas.some((m) => f.valor(m)))
          .map((f) => (
            <div key={f.label} className="border-b border-black/[0.07] py-3.5">
              <dt className="font-mono text-[10px] tracking-[0.18em] text-brand-text/65 uppercase">{f.label}</dt>
              <div className="mt-1.5 grid gap-3 sm:gap-6" style={columnas}>
                {elegidas.map((m) => (
                  <dd key={m.slug} className="min-w-0 font-mono text-[13px] leading-snug break-words sm:text-base">
                    {f.valor(m) ?? "—"}
                  </dd>
                ))}
              </div>
            </div>
          ))}
      </dl>

      <p className="mt-6 text-sm text-brand-text/60">Precio disponible por consulta directa con un asesor.</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
        <a href={buildWhatsAppLink(mensaje)} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-brand-navy px-8 py-3 text-sm tracking-widest text-brand-bg uppercase transition hover:bg-brand-navy-soft">
          {elegidas.length === 1 ? "Pedir precio por WhatsApp" : `Pedir precio de las ${elegidas.length} por WhatsApp`}
        </a>
        {elegidas.length < MAX_COMPARAR && (
          <Link href="/catalogo/inventario" className="text-[11px] tracking-[0.12em] text-brand-navy uppercase hover:text-brand-red">
            + Agregar otra moto
          </Link>
        )}
        <button type="button" onClick={vaciar} className="text-[11px] tracking-[0.12em] text-brand-text/65 uppercase hover:text-brand-red">
          Vaciar
        </button>
      </div>
    </div>
  );
}
