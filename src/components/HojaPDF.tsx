import qrcode from "qrcode-generator";
import { fotoInfo } from "@/components/Foto";
import { withBasePath } from "@/lib/base-path";
import { siteConfig } from "@/lib/site-config";
import { galleryPaths, type Motorcycle } from "@/data/motorcycles";

/** El QR como un solo trazo SVG: se calcula al compilar y no añade nada al navegador. */
function trazoQR(texto: string) {
  const qr = qrcode(0, "M");
  qr.addData(texto);
  qr.make();
  const n = qr.getModuleCount();
  let d = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
  return { n, d };
}

const foto = (src: string, ancho: number) => fotoInfo(src)?.at(ancho) ?? withBasePath(src);

/**
 * La ficha en una hoja (25 dic 2026): lo que sale al pulsar "Guardar ficha en PDF" o al imprimir
 * la página de una moto. En pantalla no existe (`hidden`); al imprimir es lo ÚNICO que se ve
 * (regla en globals.css). Una hoja A4 justa: la foto sobre blanco ocupa el alto que sobre, luego
 * los datos, las bondades, tres fotos reales y un QR que trae de vuelta a esta página. Sin precio.
 * Las fotos van `loading="lazy"` para que nadie las descargue si no imprime: `BotonFichaPDF` las
 * pide antes de abrir la impresión.
 */
export default function HojaPDF({ moto, filas }: { moto: Motorcycle; filas: (readonly [string, string])[] }) {
  const url = `${siteConfig.url}/catalogo/${moto.slug}`;
  const { n, d } = trazoQR(url);
  const [portada, ...resto] = galleryPaths(moto);
  const minis = resto.slice(0, 3);
  const estrella = [
    { valor: moto.cc ? `${moto.cc} cc` : "—", label: "Cilindrada" },
    { valor: moto.specs.power, label: "Potencia" },
    { valor: moto.specs.weight ?? "—", label: "Peso" },
  ];

  return (
    <div id="hoja-pdf" className="hidden h-[273mm] flex-col bg-white text-brand-text">
      <div className="flex items-end justify-between border-b border-black/15 pb-[3mm]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={withBasePath("/assets/logo/quality-bikes-logo-color.svg")} alt="Quality Bikes" className="h-[11mm] w-auto" />
        <p className="font-mono text-[7.5pt] tracking-[0.16em] uppercase">{siteConfig.url.replace("https://", "")}</p>
      </div>

      {portada && (
        <div className="relative mt-[3mm] min-h-[55mm] flex-1 basis-0 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={foto(portada, 1200)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
        </div>
      )}

      <div className="mt-[3mm] flex items-end justify-between gap-[6mm]">
        <div className="min-w-0">
          <p className="font-mono text-[7.5pt] tracking-[0.22em] text-brand-red uppercase">{moto.brand}</p>
          <p className="mt-[1mm] font-display text-[24pt] leading-none tracking-wide uppercase">{moto.model}</p>
        </div>
        <p className="shrink-0 pb-[1mm] font-mono text-[7pt] tracking-[0.16em] text-brand-text/65 uppercase">
          {[moto.year, moto.condition === "0km" ? "0 km" : "Seminueva", moto.availability === "proximo-arribo" ? "Próximo arribo" : null]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </div>

      <dl className="mt-[4mm] flex border-y border-black/15">
        {estrella.map((c, i) => (
          <div key={c.label} className={`flex-1 py-[2.5mm] ${i ? "border-l border-black/10 pl-[4mm]" : ""}`}>
            <dd className="font-mono text-[15pt] leading-none tracking-tight">{c.valor}</dd>
            <dt className="mt-[1.5mm] font-mono text-[6pt] tracking-[0.2em] text-brand-text/65 uppercase">{c.label}</dt>
          </div>
        ))}
      </dl>

      <div className="mt-[4mm] grid grid-cols-[1.1fr_1fr] gap-[8mm]">
        <div>
          <p className="line-clamp-[7] text-[9pt] leading-[1.5] text-brand-text/80">{moto.summary}</p>
          {moto.highlights && moto.highlights.length > 0 && (
            <ul className="mt-[3mm] border-t border-black/10">
              {moto.highlights.slice(0, 4).map((h, i) => (
                <li key={h} className="flex gap-[2.5mm] border-b border-black/10 py-[1.4mm] text-[8pt] leading-snug text-brand-text/80">
                  <span className="font-mono text-[6.5pt] text-brand-red">{String(i + 1).padStart(2, "0")}</span>
                  <span className="line-clamp-3">{h}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <dl className="self-start border-t border-black/15">
          {filas.map(([label, valor]) => (
            <div key={label} className="flex items-baseline justify-between gap-[4mm] border-b border-black/10 py-[1.3mm]">
              <dt className="shrink-0 font-mono text-[6.5pt] tracking-[0.12em] text-brand-text/65 uppercase">{label}</dt>
              <dd className="text-right font-mono text-[8pt]">{valor}</dd>
            </div>
          ))}
        </dl>
      </div>

      {minis.length > 0 && (
        <div className="mt-[4mm] grid grid-cols-3 gap-[2mm]">
          {minis.map((f) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={f} src={foto(f, 640)} alt="" loading="lazy" className="h-[36mm] w-full object-cover" />
          ))}
        </div>
      )}

      <div className="mt-[4mm] flex items-center gap-[5mm] border-t border-black/15 pt-[4mm]">
        <svg viewBox={`-2 -2 ${n + 4} ${n + 4}`} className="h-[24mm] w-[24mm] shrink-0" shapeRendering="crispEdges" aria-hidden>
          <path d={d} fill="#003462" />
        </svg>
        <div className="min-w-0">
          <p className="font-display text-[12pt] leading-none tracking-wide uppercase">Precio por consulta</p>
          <p className="mt-[1.5mm] max-w-[120mm] text-[8.5pt] leading-snug text-brand-text/75">
            Escanea el código para ver todas las fotos y escribirnos por WhatsApp al <span className="whitespace-nowrap">{siteConfig.contact.whatsappDisplay}</span>.
          </p>
          <p className="mt-[1.5mm] font-mono text-[6.5pt] tracking-[0.06em] break-all text-brand-text/65">{url.replace("https://", "")}</p>
        </div>
      </div>
    </div>
  );
}
