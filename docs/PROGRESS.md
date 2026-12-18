# Quality Bikes — progreso

Registro corto de lo hecho y lo pendiente. El detalle de cada revisión está en
los reportes de esta carpeta.

## Estado actual (14 nov 2026)

- Producción: https://qualitybikesvzla.com (Vercel; cada push a `main` publica).
- Catálogo: 15 motos — 6 nuevas, 4 usadas, 5 de próximo arribo. Marcas:
  BMW, Ducati, Kawasaki, Suzuki, Voge y Yamaha.
- Productos: VP Racing, Mobil, BK3, Falken y EWAY, con pedido por WhatsApp.
- Fotos servidas con versiones propias generadas al compilar (nunca `/_next/image`).

## Historial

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

- 🔴 www.qualitybikesvzla.com da error de seguridad (certificado vencido). Causa: "www" está agregado al proyecto en Vercel pero sin verificar. Falta en Wix (DNS del dominio) un registro TXT: nombre `_vercel`, valor `vc-domain-verify=www.qualitybikesvzla.com,c21fd0e6ce619e8253ee`, SIN borrar el TXT `_vercel` que ya existe. Después, verificar en Vercel y dejar "www" redirigiendo a la dirección sin www.
- 🔴 Crear sitemap.xml y robots.txt.
- 🟡 Mensaje de WhatsApp de las motos usadas (no dice "usada").
- 🟡 Página de error 404 en español.
- 🟡 Marcas (Honda/Triumph, "8 marcas") y dirección del showroom por confirmar.
- 🟡 Datos estructurados para Google, H1 de la portada y contraste de textos pequeños.
- 🟡 Repositorio de GitHub público: decidir si pasa a privado.
- 🟡 Fotos de poca resolución (portada V-Strom negra, wheelie de Nosotros, Monster usada).
- 🟢 Ideas menores (textos de productos, "Sincrónica", "SCROLL", etc.).

## Pendiente — fotos del dueño

- Fotos reales de la V-Strom 250 SX azul (galería).
- Reemplazo de las fotos que no son propias (lista en `docs/REPORTE-RENDIMIENTO.md`).
