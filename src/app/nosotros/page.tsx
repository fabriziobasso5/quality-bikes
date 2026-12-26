import Link from "next/link";
import type { Metadata } from "next";
import Foto from "@/components/Foto";
import Eyebrow from "@/components/Eyebrow";
import ExplodedHero from "@/components/hero/ExplodedHero";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/lib/site-config";
import { shareMetadata } from "@/lib/og";

const title = "Nosotros";
const description =
  `Conoce la historia detrás de ${siteConfig.name}: de Moto Accesorios Baró (1981) al showroom de alta gama en el este de Caracas.`;

export const metadata: Metadata = {
  title,
  description,
  ...shareMetadata({
    title: `${title} | Quality Bikes`,
    description,
    path: "/nosotros",
    image: "/og/home.jpg",
    alt: "Quality Bikes — mucho más que solo motos",
  }),
};

// Historia real de la casa (1981 → hoy). Redacción editorial sobre los hechos
// entregados por el cliente. Foto propia (BMW GS Adventure en wheelie), sin
// repetir ninguna otra imagen del sitio.
export default function NosotrosPage() {
  return (
    <>
    <div className="mx-auto max-w-5xl px-6 pt-24 pb-16 sm:pt-32 sm:pb-20">
      <Reveal>
        <Eyebrow tone="red">Nosotros</Eyebrow>
        <h1 className="mt-3 font-display text-4xl leading-tight tracking-wide uppercase sm:text-5xl">
          {siteConfig.name}
        </h1>
        <p className="font-script mt-4 text-3xl text-brand-navy">{siteConfig.slogan}</p>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-5 lg:items-start lg:gap-16">
        <Reveal delay={0.1} className="lg:col-span-3">
          <p className="text-lg leading-relaxed text-brand-text/70">
            Nuestra historia arranca en <span className="text-brand-navy">1981</span> con{" "}
            <span className="text-brand-navy">Moto Accesorios Baró</span>, la primera tienda de
            motos de la familia. Fuimos distribuidores oficiales de Yamaha hasta 2006 y hoy
            seguimos siendo distribuidores de Suzuki.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-brand-text/70">
            En <span className="text-brand-navy">2022</span> abrimos{" "}
            <span className="text-brand-navy">Quality Bikes Venezuela</span> para llevar al este
            de Caracas un showroom de motos de alta gama. Empezamos trayendo unidades nuevas
            desde Estados Unidos —la BMW R 1250 GS Adventure, la BMW F 850 GS Adventure y la
            Honda Africa Twin Adventure Sports— y, moto a moto, fuimos dando forma a este
            showroom.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-brand-text/70">
            Hoy, con <span className="text-brand-navy">45 años en el mundo motero y
            contando</span>, seguimos con la misma pasión: mucho más que solo motos.
          </p>
        </Reveal>

        <Reveal delay={0.2} className="lg:col-span-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-lg shadow-black/10">
            <Foto
              placeholder
              src="/images/lifestyle/bmw-r1300-gsa-wheelie.webp"
              alt="BMW GS Adventure en wheelie sobre camino de montaña — el espíritu de Quality Bikes"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
          <p className="mt-3 text-center font-mono text-xs tracking-[0.15em] text-brand-text/60 uppercase">
            Caracas · Venezuela · desde 1981
          </p>
        </Reveal>
      </div>
    </div>

    {/* El despiece en fases de la R 1300 GS Adventure cierra esta página, no la
        portada: allí competía con el plano de entrada —misma moto, otra
        animación larga— y era lo que más pesaba en la primera impresión. Aquí
        acompaña al relato de la casa y lo ve quien ha entrado a conocerla. */}
    <ExplodedHero />
    {/* Quien llegó hasta aquí ya conoce la casa: lo siguiente es ver las motos o venir. */}
    <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-4 px-6 py-16">
      <Link href="/catalogo/inventario" className="rounded-full bg-brand-navy px-8 py-3 text-sm tracking-widest text-brand-bg uppercase transition hover:bg-brand-navy-soft">
        Ver las motos
      </Link>
      <Link href="/contacto" className="rounded-full border border-brand-navy/30 px-8 py-3 text-sm tracking-widest text-brand-navy uppercase transition hover:bg-brand-navy hover:text-white">
        Visítanos
      </Link>
    </div>
    </>
  );
}
