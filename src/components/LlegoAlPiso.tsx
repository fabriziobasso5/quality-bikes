"use client";

import Link from "next/link";
import { useState } from "react";
import {
  alcanceMm,
  ENTREPIERNA_MAX,
  ENTREPIERNA_MIN,
  enCm,
  enMetros,
  entrepiernaPorEstatura,
  leQuedaBien,
  textoSobra,
  veredictoDe,
  veredictos,
  type MotoAsiento,
  type Veredicto,
} from "@/lib/llego-al-piso";
import { buildWhatsAppLink } from "@/lib/site-config";

// La escala es fija: al mover la estatura solo se mueve la línea, nunca las barras.
const DESDE = 680;
const HASTA = 900;
const enEscala = (mm: number) => `${Math.min(100, Math.max(0, ((mm - DESDE) / (HASTA - DESDE)) * 100))}%`;
const REGLA = [700, 750, 800, 850, 900];
const FILA = "sm:grid sm:grid-cols-[230px_minmax(0,1fr)] sm:gap-x-8";

/**
 * "¿Llego al piso?" (1 ene 2027): la estatura del cliente contra la altura de asiento de cada moto
 * del catálogo. Las alturas llegan de los datos de las fichas (`motosPorAsiento`), nunca a mano.
 */
export default function LlegoAlPiso({ motos }: { motos: MotoAsiento[] }) {
  const [estatura, setEstatura] = useState(175);
  const [escrita, setEscrita] = useState("");
  const [soloBuenas, setSoloBuenas] = useState(false);

  const calculada = entrepiernaPorEstatura(estatura);
  const numero = Number(escrita.trim().replace(",", "."));
  const vacia = escrita.trim() === "";
  const valida = !vacia && numero >= ENTREPIERNA_MIN && numero <= ENTREPIERNA_MAX;
  const alcance = alcanceMm(valida ? numero : calculada);

  const filas = motos.map((m) => {
    const sobra = alcance - m.asientoMm;
    return { ...m, sobra, veredicto: veredictoDe(sobra) };
  });
  const buenas = filas.filter((f) => leQuedaBien(f.veredicto));
  const planas = filas.filter((f) => f.veredicto === "planos").length;
  const visibles = soloBuenas ? buenas : filas;

  // La lista va de baja a alta: la última que le queda bien es la más alta.
  const masAlta = buenas.at(-1);
  // Una moto por llegar no se puede probar: se invita a sentarse en la más alta que sí está en la tienda.
  const probar = masAlta?.enTienda ? masAlta : buenas.findLast((m) => m.enTienda);
  const nombre = (m: MotoAsiento) => `${m.brand} ${m.model}`;
  const saludo = `Hola, mido ${enMetros(estatura)} y usé "¿Llego al piso?" en la web.`;
  const mensaje = probar
    ? `${saludo} Quiero probar la ${nombre(probar)}.`
    : masAlta
      ? `${saludo} Me interesa la ${nombre(masAlta)}. ¿Me avisan cuando llegue?`
      : `${saludo} ¿Qué moto me recomiendan para mi estatura?`;

  return (
    <>
      <div className="mt-10 grid gap-8 rounded-2xl border border-black/[0.07] bg-brand-bg-soft p-6 sm:p-8 md:grid-cols-2 md:gap-12">
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="estatura" className="font-mono text-[11px] tracking-[0.15em] text-brand-text/70 uppercase">
              Tu estatura
            </label>
            <output htmlFor="estatura" className="font-mono text-3xl tracking-tight sm:text-4xl">
              {enMetros(estatura)}
            </output>
          </div>
          <input
            id="estatura"
            type="range"
            min={150}
            max={200}
            step={1}
            value={estatura}
            aria-valuetext={enMetros(estatura)}
            onChange={(e) => setEstatura(Number(e.target.value))}
            className="mt-3 h-11 w-full cursor-pointer accent-brand-navy"
          />
          <div aria-hidden className="flex justify-between font-mono text-[11px] text-brand-text/65">
            <span>1,50 m</span>
            <span>2,00 m</span>
          </div>
        </div>

        <div>
          <label htmlFor="entrepierna" className="font-mono text-[11px] tracking-[0.15em] text-brand-text/70 uppercase">
            Entrepierna (cm) · opcional
          </label>
          <input
            id="entrepierna"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder={String(calculada)}
            value={escrita}
            onChange={(e) => setEscrita(e.target.value)}
            aria-describedby="entrepierna-nota"
            aria-invalid={!vacia && !valida}
            className="mt-3 block h-12 w-full rounded-lg border border-black/15 bg-white px-4 font-mono text-base placeholder:text-brand-text/40 focus:border-brand-navy focus:outline-none"
          />
          <p id="entrepierna-nota" className="mt-3 text-sm leading-relaxed text-brand-text/70">
            {vacia
              ? `Calculada por tu estatura: ${calculada} cm. Si la sabes, escríbela: se mide del piso a la entrepierna, descalzo.`
              : valida
                ? "Usamos la entrepierna que escribiste."
                : `Escribe un número entre ${ENTREPIERNA_MIN} y ${ENTREPIERNA_MAX}. Mientras tanto usamos la calculada: ${calculada} cm.`}
          </p>
          {!vacia && (
            <button
              type="button"
              onClick={() => setEscrita("")}
              className="mt-1 min-h-11 text-left text-sm text-brand-navy underline underline-offset-4 hover:text-brand-red"
            >
              Volver a calcularla por mi estatura
            </button>
          )}
        </div>
      </div>

      <h2 aria-live="polite" className="mt-12 max-w-3xl font-display text-2xl leading-snug tracking-wide sm:text-3xl">
        De {motos.length} motos, {buenas.length} {buenas.length === 1 ? "te queda bien" : "te quedan bien"} y en {planas} apoyas los pies planos.
      </h2>

      <label className="mt-5 inline-flex min-h-11 cursor-pointer items-center gap-3 text-[15px]">
        <input type="checkbox" checked={soloBuenas} onChange={(e) => setSoloBuenas(e.target.checked)} className="h-5 w-5 accent-brand-navy" />
        Ver solo las que me quedan
      </label>

      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5 text-[13px] text-brand-text/80">
        {(Object.keys(veredictos) as Veredicto[]).map((v) => (
          <li key={v} className="flex items-center gap-2">
            <span aria-hidden className="h-3 w-3 rounded-[3px]" style={{ background: veredictos[v].color }} />
            {veredictos[v].label}
          </li>
        ))}
        <li className="flex items-center gap-2">
          <span aria-hidden className="h-4 border-l-2 border-dashed border-brand-navy" />
          Tu alcance con botas: {enCm(alcance)}
        </li>
      </ul>

      {visibles.length > 0 && (
        <div aria-hidden className={`mt-8 border-b border-black/10 pb-2 ${FILA}`}>
          <span className="hidden font-mono text-[10px] tracking-[0.15em] text-brand-text/65 uppercase sm:block">Altura de asiento, mm</span>
          <div className="relative h-4 font-mono text-[11px] text-brand-text/65">
            {REGLA.map((mm) => (
              <span key={mm} className={`absolute ${mm === HASTA ? "-translate-x-full" : "-translate-x-1/2"}`} style={{ left: enEscala(mm) }}>
                {mm}
              </span>
            ))}
          </div>
        </div>
      )}

      <ul>
        {visibles.map((m) => {
          const { color, label } = veredictos[m.veredicto];
          return (
            <li key={m.slug} className={`border-b border-black/[0.07] py-5 sm:items-center ${FILA}`}>
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.16em] text-brand-text/65 uppercase">{m.brand}</p>
                <Link href={`/catalogo/${m.slug}`} className="mt-0.5 block font-display text-lg leading-snug tracking-wide uppercase hover:text-brand-red">
                  {m.model}
                </Link>
                <p className="mt-0.5 text-[13px] text-brand-text/65">
                  {m.estado} · {m.tipo}
                </p>
              </div>
              <div className="mt-3 min-w-0 sm:mt-0">
                <div className="relative h-8 bg-black/[0.035]">
                  <div
                    className="absolute inset-y-0 left-0 border-r-4"
                    style={{ width: enEscala(m.asientoMm), borderColor: color, background: `color-mix(in srgb, ${color} 24%, white)` }}
                  />
                  <span
                    aria-hidden
                    className="absolute -inset-y-1.5 border-l-2 border-dashed border-brand-navy motion-safe:transition-[left] motion-safe:duration-150"
                    style={{ left: `min(${enEscala(alcance)}, calc(100% - 2px))` }}
                  />
                  <span className="absolute inset-y-0 left-1 flex items-center font-mono text-[10px] sm:left-2 sm:text-[12px] font-bold whitespace-nowrap text-brand-text">{m.asientoMm} mm</span>
                </div>
                <p className="mt-2.5 text-sm">
                  {/* El gris de "Muy alta" no se lee como texto: se oscurece solo en la palabra. */}
                  <span className="font-medium" style={{ color: m.veredicto === "alta" ? "#5f6670" : color }}>
                    {label}
                  </span>
                  <span className="text-brand-text/70">
                    {" "}
                    · {textoSobra(m.sobra)}
                    {m.nota && ` · ${m.nota}`}
                  </span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
      {visibles.length === 0 && <p className="mt-6 border-y border-black/10 py-8 text-brand-text/70">Con esa medida ninguna te queda bien con el asiento de serie. Muchas admiten asiento bajo: pregúntanos.</p>}

      <section className="mt-14 rounded-2xl bg-brand-text px-6 py-10 text-white sm:px-10 sm:py-12">
        <p className="max-w-2xl font-display text-xl leading-snug tracking-wide sm:text-2xl">
          {!masAlta
            ? "Con el asiento de serie ninguna te queda bien, pero muchas motos admiten asiento bajo. Escríbenos y lo vemos contigo."
            : masAlta.enTienda
              ? `La más alta que te queda bien es la ${nombre(masAlta)}. Ven a sentarte en ella: es la única prueba que no falla.`
              : probar
                ? `La más alta que te queda bien es la ${nombre(masAlta)}, que está por llegar. De las que ya están en la tienda, es la ${nombre(probar)}. Ven a sentarte en ella: es la única prueba que no falla.`
                : `La más alta que te queda bien es la ${nombre(masAlta)}, que está por llegar. Te avisamos para que vengas a sentarte en ella: es la única prueba que no falla.`}
        </p>
        <a
          href={buildWhatsAppLink(mensaje)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-white px-8 text-xs font-medium tracking-widest text-brand-text uppercase transition hover:bg-white/85"
        >
          {probar ? "Quiero probarla" : masAlta ? "Avísame cuando llegue" : "Pedir consejo"}
        </a>
      </section>

      <p className="mt-10 max-w-3xl text-sm leading-relaxed text-brand-text/70">
        <strong className="font-medium text-brand-text">Cómo se calcula.</strong> El resultado es aproximado. Se compara la altura del asiento que publica cada fábrica con tu
        entrepierna más 3 cm de suela de bota. Si no pones la entrepierna, se toma el 45 % de la estatura, que es el promedio. Es una guía: el ancho del asiento, la suspensión y el
        peso del piloto cambian el resultado, y muchas motos admiten asiento bajo. La prueba definitiva es sentarte en la moto.
      </p>
    </>
  );
}
