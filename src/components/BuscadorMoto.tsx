"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import MotoCover from "./MotoCover";
import { estadoDe, estadoLabels, motorcycles, type Motorcycle } from "@/data/motorcycles";
import { preguntas, recomendar, resumen, type Respuestas } from "@/lib/recomendar";
import { buildWhatsAppLink, siteConfig } from "@/lib/site-config";

const mensaje = (r: Respuestas, motos: Motorcycle[]) =>
  [
    `Hola, usé el buscador de la web. Busco una moto para ${resumen(r).join("; ")}.`,
    "Me salieron estas:",
    ...motos.map((m) => `• ${m.brand} ${m.model}${m.year ? ` ${m.year}` : ""} (${estadoLabels[estadoDe(m)].toLowerCase()}): ${siteConfig.url}/catalogo/${m.slug}`),
    "¿Cuál me recomiendan?",
  ].join("\n");

/** Tres preguntas, tres motos del catálogo y un WhatsApp ya escrito. */
export default function BuscadorMoto() {
  const [r, setR] = useState<Respuestas>({});
  const resultado = useRef<HTMLElement>(null);
  const listo = preguntas.every((p) => r[p.id]);
  const { motos, sinUsadas } = listo ? recomendar(motorcycles, r) : { motos: [], sinUsadas: false };

  function elegir(id: keyof Respuestas, valor: string) {
    const nuevo = { ...r, [id]: valor };
    const completa = !listo && preguntas.every((p) => nuevo[p.id]);
    setR(nuevo);
    if (completa) requestAnimationFrame(() => resultado.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  return (
    <>
      <div className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-8">
        {preguntas.map((p, i) => (
          <fieldset key={p.id}>
            <legend className="font-display text-xl tracking-wide">
              <span className="mr-2 font-mono text-sm text-brand-red">{i + 1}</span>
              {p.titulo}
            </legend>
            <div className="mt-4 grid gap-2">
              {p.opciones.map((o) => {
                const activo = r[p.id] === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={activo}
                    onClick={() => elegir(p.id, o.id)}
                    className={`min-h-12 rounded-lg border px-4 py-3 text-left text-[15px] transition ${
                      activo ? "border-brand-navy bg-brand-navy text-white" : "border-black/15 bg-white text-brand-text hover:border-brand-navy"
                    }`}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <section ref={resultado} aria-live="polite" className="mt-14 scroll-mt-28 border-t border-black/10 pt-10">
        {!listo ? (
          <p className="text-brand-text/70">Responde las tres preguntas y aquí te mostramos las motos que más se acercan.</p>
        ) : (
          <>
            <h2 className="font-display text-2xl tracking-wide uppercase sm:text-3xl">Las que más se acercan</h2>
            {sinUsadas && <p className="mt-3 max-w-xl text-brand-text/70">Hoy no tenemos una usada cómoda para empezar. Estas nuevas sí lo son.</p>}
            <ul className="mt-8 grid gap-6 sm:grid-cols-3">
              {motos.map((m) => (
                <li key={m.slug}>
                  <Link href={`/catalogo/${m.slug}`} className="group block">
                    <MotoCover moto={m} className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-black/10" sizes="(max-width: 640px) 90vw, 380px" />
                    <p className="mt-4 font-mono text-[11px] tracking-[0.12em] text-brand-text/70 uppercase">
                      {m.brand} · {estadoLabels[estadoDe(m)]}
                    </p>
                    <h3 className="mt-1 font-display text-lg tracking-wide uppercase group-hover:text-brand-red">{m.model}</h3>
                    <p className="mt-1 text-sm text-brand-text/70">
                      {[m.cc && `${m.cc} cc`, m.specs.power !== "—" && m.specs.power, m.specs.seatHeight && `asiento a ${m.specs.seatHeight}`].filter(Boolean).join(" · ")}
                    </p>
                    <p className="mt-2 text-xs tracking-[0.12em] text-brand-navy uppercase">Ver ficha →</p>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={buildWhatsAppLink(mensaje(r, motos))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand-navy px-8 text-xs tracking-widest text-white uppercase transition hover:bg-brand-navy-soft"
              >
                Pedir consejo por WhatsApp
              </a>
              <Link
                href="/catalogo/inventario"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-brand-navy/40 px-8 text-xs tracking-widest text-brand-navy uppercase transition hover:border-brand-navy"
              >
                Ver todas las motos
              </Link>
            </div>
          </>
        )}
      </section>
    </>
  );
}
