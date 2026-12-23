# Quality Bikes — progreso

Registro corto de lo hecho y lo pendiente. El detalle de cada revisión está en
los reportes de esta carpeta.

## Estado actual (19 dic 2026)

- Producción: https://qualitybikesvzla.com (Vercel; cada push a `main` publica).
- Catálogo: 15 motos — 6 nuevas, 4 usadas, 5 de próximo arribo. Marcas:
  BMW, Ducati, Kawasaki, Suzuki, Voge y Yamaha.
- Productos: VP Racing, Mobil, BK3, Falken y EWAY, con pedido por WhatsApp.
- Fotos servidas con versiones propias generadas al compilar (nunca `/_next/image`).

## Historial

- **22 dic 2026** — Pasan de 2026 a **2027** (confirmado por Daniel): Voge DS 900X,
  DS 800X Rally y DS 625X, Kawasaki KLE 500 SE ABS y KLR 650 ABS. La DS 525X sigue
  en 2026. Datos ajustados con la ficha del fabricante: peso de la DS 900X (238 kg)
  y la DS 625X (206 kg), KLR con 5 marchas y color Metallic Spark Black, y la toma
  USB-C de la KLE es accesorio. La suspensión electrónica de las DS 900X y 625X 2027
  solo la anuncia el importador del Reino Unido: no se publica hasta confirmarla.
  Imágenes para compartir de las cinco, actualizadas.
- **19 dic 2026** — Pedido por Daniel ("aplica todas las sugerencias"): página
  `/encuentra-tu-moto` (tres preguntas → tres motos del catálogo; las reglas están
  en `src/lib/recomendar.ts`) con botón en la portada y el menú, página de error en
  español, datos estructurados para Google, y mensaje de WhatsApp que dice si la
  moto es nueva o usada, con el año y el enlace a la ficha. Medición con Vercel Web
  Analytics (`src/lib/medicion.ts`). Activada el 19 dic 2026 y comprobada en vivo.
- **18 dic 2026** — Arreglado `www.qualitybikesvzla.com`: faltaba en Wix el
  registro TXT `_vercel` que verifica el "www" en Vercel (proyecto
  quality-bikes, equipo QUALITY). Ahora lleva a la dirección sin www. No borrar
  los dos registros TXT `_vercel`.
- **18 dic 2026** — El mensaje de WhatsApp de todas las motos por llegar dice
  "(próximo arribo)" en vez de "disponible". Daniel confirmó que ninguna ha llegado.
- **18 dic 2026** — Las motos de **próximo arribo** muestran solo la portada
  (una por color) en su ficha. Las demás fotos no se borraron: vuelven solas
  cuando la moto pase a disponible.
- **16 dic 2026** — Suzuki V-Strom 250 SX y Kawasaki KLR 650 ABS pasan a
  **próximo arribo** en todo el sitio (catálogo, menú, fichas, carrusel de la
  portada, imagen para compartir y mensaje de WhatsApp de esas dos).
- **14 nov 2026** — Se retira la Voge DS 900X Black Knight 2025 **usada**
  (vendida). Su dirección redirige (301) al inventario y sus fotos se guardan
  en `_archivo/vendidas/voge-ds900x-usada/`. Chequeo general de la web:
  `docs/CHEQUEO-NOV-2026.md`.
- **3 nov 2026** — Web más rápida en el teléfono, catálogo con filtros, Suzuki
  V-Strom 250 SX, DS 900X nueva solo en Gris Verde. Ver
  `docs/REPORTE-RENDIMIENTO.md`.

## Pendiente — esperando decisión del dueño

Sugerencias del chequeo del 14 nov (detalle en `docs/CHEQUEO-NOV-2026.md`).
**No se aplica ninguna hasta que el dueño elija.**

- 🟡 Marcas (Honda/Triumph, "8 marcas") y dirección del showroom por confirmar.
- 🟡 H1 de la portada y contraste de textos pequeños.
- 🟡 Repositorio de GitHub público: decidir si pasa a privado.
- 🟡 Fotos de poca resolución (portada V-Strom negra, wheelie de Nosotros, Monster usada).
- 🟢 Ideas menores (textos de productos, "Sincrónica", "SCROLL", etc.).

## Pendiente — fotos del dueño

- Fotos reales de la V-Strom 250 SX azul (galería).
- Reemplazo de las fotos que no son propias (lista en `docs/REPORTE-RENDIMIENTO.md`).
