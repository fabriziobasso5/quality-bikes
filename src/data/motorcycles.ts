import { siteConfig } from "@/lib/site-config";

export type MotoCategory =
  | "dual-sport"
  | "enduro"
  | "naked"
  | "adventure"
  | "supermotard"
  | "cruiser"
  | "scooter";

// Una combinación de color de fábrica de un modelo/año concreto. Solo se
// declara cuando hay fotos REALES de cada color: media docena de muestras de
// color que al pulsarlas no cambian nada se ve peor que no tenerlas.
export interface MotoColorway {
  // Coincide con la subcarpeta de fotos: /images/inventory/<slug>/<id>/
  id: string;
  // Nombre de fábrica, tal cual aparece en la ficha oficial.
  name: string;
  // Muestra circular del selector. Color CSS o degradado para las bicolor.
  swatch: string;
  photoCount: number;
  // Foto sobre fondo blanco que abre la galería de este color. Solo la hay
  // cuando el fabricante publicó prensa de esa combinación.
  lead?: string;
  // Accesorios montados en la unidad fotografiada — no vienen con la moto.
  accessories?: string[];
  // Edición especial de fábrica (las Black Knight de Voge): la ficha le da un
  // tratamiento visual propio en vez de tratarla como un color más.
  special?: boolean;
}

export interface Motorcycle {
  slug: string;
  brand: string;
  model: string;
  // Opcionales solo para fichas recién llegadas sin hoja técnica todavía: la
  // web muestra "—" en vez de inventar un dato.
  year?: number;
  cc?: number;
  category: MotoCategory;
  condition: "0km" | "seminueva";
  // Kilometraje real, solo aplica a unidades "seminueva".
  mileageKm?: number;
  // "en-stock": la unidad física está en el showroom.
  // "proximo-arribo": ya se puede reservar/consultar, pero aún no llega al país.
  availability: "en-stock" | "proximo-arribo";
  featured: boolean;
  summary: string;
  specs: {
    power: string;
    transmission: string;
    gears: string;
    cylinders: string;
    color: string;
    seatHeight?: string;
    weight?: string;
  };
  // Tres o cuatro argumentos de venta de la moto, en la ficha. Salen de la
  // hoja técnica del fabricante — nada de adjetivos sin dato detrás.
  highlights?: string[];
  // Fotos en public/images/inventory/<slug>/ — reales cuando la unidad ya pasó por
  // el showroom; fotos oficiales de fábrica para modelos de próximo arribo.
  // Cuando hay `colorways`, cada color trae las suyas y este número es el del
  // primer color (el que se muestra al entrar).
  photoCount: number;
  colorways?: MotoColorway[];
}

// Portada de catálogo/mega-menú: foto de prensa oficial del fabricante en
// public/images/catalog/<slug>.webp — perfil derecho sobre fondo blanco puro,
// normalizada a lienzo 4:3 para que todas las motos se vean del mismo tamaño
// (estilo ducati.com). La galería de la ficha sigue usando las fotos reales
// de public/images/inventory/<slug>/.
export function catalogCoverPath(slug: string) {
  return `/images/catalog/${slug}.webp`;
}

/** El color que se muestra al entrar en la ficha, si el modelo tiene varios. */
export function defaultColorway(moto: Motorcycle) {
  return moto.colorways?.[0];
}

/**
 * Rutas de las fotos de la unidad. Con `colorways`, las fotos cuelgan de una
 * subcarpeta por color; sin ellos, directamente de la carpeta del modelo. Todo
 * el sitio pasa por aquí para que las tarjetas y la galería nunca apunten a
 * rutas distintas.
 *
 * Las motos de próximo arribo muestran solo la portada de cada color (pedido
 * del 18 dic 2026): sus demás fotos siguen en el repo y vuelven solas cuando
 * la moto pase a "en-stock".
 */
export function motoPhotoPaths(moto: Motorcycle, colorwayId?: string): string[] {
  if (moto.availability === "proximo-arribo") return [];
  const cw = moto.colorways?.find((c) => c.id === colorwayId) ?? defaultColorway(moto);
  if (cw) {
    return Array.from(
      { length: cw.photoCount },
      (_, i) => `/images/inventory/${moto.slug}/${cw.id}/${i + 1}.webp`
    );
  }
  return Array.from(
    { length: moto.photoCount },
    (_, i) => `/images/inventory/${moto.slug}/${i + 1}.webp`
  );
}

/** Secuencia completa de la galería: la foto sobre blanco y luego las reales. */
export function galleryPaths(moto: Motorcycle, colorwayId?: string): string[] {
  const cw = moto.colorways?.find((c) => c.id === colorwayId) ?? defaultColorway(moto);
  const lead = cw ? cw.lead : catalogCoverPath(moto.slug);
  return [...(lead ? [lead] : []), ...motoPhotoPaths(moto, colorwayId)];
}

// Nov. 2026: se suma la Suzuki V-Strom 250 SX 0 km. La DS 900X 0 km pasa a
// “próximo arribo” tras venderse la unidad. 14 nov 2026: se vendió la DS 900X Black Knight 2025
// usada; su ficha redirige al inventario (vercel.json) y sus fotos quedan en
// _archivo/vendidas/voge-ds900x-usada/.
// Inventario 2026-11: se agregan la BMW F 800 GS 2015 y la Yamaha Super Ténéré
// 1200 2024 con fotos reales. La Voge DS 900X pasa a próximo arribo tras venderse
// la unidad. Se retira la Yamaha WR450F Supermotard.
// Inventario: unidades físicas en showroom (Ducati Monster, Ducati Multistrada V2 S, BMW F 800 GS 2009 y 2015, Yamaha Super
// Ténéré 1200, Voge DS 300X, CU 250 y CU 625). De próximo arribo: Kawasaki
// KLE 500 SE ABS y KLR 650 ABS, Suzuki V-Strom 250 SX (estas dos desde el
// 16 dic 2026, pedido del cliente), Voge DS 900X, DS 800X Rally,
// DS 625X, DS 525X y SR 450X. Se retiraron Kymco, los scooters Voge SR3/SR4,
// la BMW G 310 GS y la Ducati Multistrada V4 S. El precio nunca se muestra
// (decisión de negocio): "consultar disponibilidad y precio" fuerza contacto
// directo.
export const motorcycles: Motorcycle[] = [
  {
    // Datos de la ficha oficial Kawasaki 2027 (kawasaki-la.com, 2027-kle500-se-abs):
    // las medidas vienen en pulgadas y libras, aquí van convertidas. La toma
    // USB-C es accesorio, no viene de serie.
    slug: "kawasaki-kle-500",
    brand: "Kawasaki",
    model: "KLE 500 SE ABS",
    year: 2027,
    cc: 451,
    category: "dual-sport",
    condition: "0km",
    availability: "proximo-arribo",
    featured: true,
    summary:
      "El regreso del nombre KLE: bicilíndrico paralelo de 451 cc con rueda delantera de 21\", chasis trellis y equipamiento SE de serie. La adventure de acceso que no se siente de acceso.",
    highlights: [
      "Bicilíndrico paralelo de 451 cc con 51 hp a 10.000 rpm y 43 Nm a 7.500 rpm",
      "Rueda delantera de 21\" y horquilla invertida de 43 mm con 211 mm de recorrido",
      "185 mm de despeje al suelo sobre chasis trellis de acero de alta resistencia",
      "Acabado SE de serie: pantalla regulable en altura, cubremanos y cubrecárter de aluminio",
      "Cuadro TFT a color de 4,3\" con conectividad al móvil e iluminación full LED",
      "ABS de serie en los dos discos — 300 mm delante, 230 mm detrás",
    ],
    specs: {
      power: "51 hp",
      transmission: "Sincrónica",
      gears: "6",
      cylinders: "2 cilindros (paralelo)",
      color: "Pearl Blizzard White / Metallic Bluish Green",
      seatHeight: "871 mm",
      weight: "194 kg",
    },
    photoCount: 10,
    colorways: [
      {
        id: "blanco",
        name: "Pearl Blizzard White",
        swatch: "#EDEFF1",
        photoCount: 10,
        // Única de las dos con foto de prensa sobre blanco publicada por
        // Kawasaki, así que es también la portada del catálogo.
        lead: "/images/catalog/kawasaki-kle-500.webp",
        accessories: ["Escape Akrapovič", "Barras laterales", "Center stand"],
      },
      {
        id: "verde",
        name: "Metallic Bluish Green",
        swatch: "#2C3E3B",
        photoCount: 10,
        lead: "/images/catalog/kawasaki-kle-500-verde.webp",
      },
    ],
  },
  {
    slug: "kawasaki-klr-650-abs",
    brand: "Kawasaki",
    model: "KLR 650 ABS",
    year: 2027,
    cc: 650,
    category: "enduro",
    condition: "0km",
    availability: "proximo-arribo",
    featured: true,
    summary: "El enduro de largo recorrido más legendario de Kawasaki, ahora con ABS de fábrica.",
    highlights: [
      "Monocilíndrico de 650 cc y 40 hp, la mecánica más probada del segmento",
      "ABS de fábrica en los dos discos — 300 mm delante, 240 mm detrás",
      "870 mm de altura de asiento y 209 kg listos para cargar equipaje",
    ],
    specs: { power: "40 hp", transmission: "Sincrónica", gears: "5", cylinders: "1 cilindro", color: "Negro (Metallic Spark Black)", seatHeight: "870 mm", weight: "209 kg" },
    photoCount: 5,
  },
  {
    slug: "ducati-monster",
    brand: "Ducati",
    model: "Monster",
    year: 2025,
    cc: 937,
    category: "naked",
    condition: "seminueva",
    mileageKm: 500,
    availability: "en-stock",
    featured: true,
    summary: "La naked italiana por excelencia: motor Testastretta 11° de 111 hp, 166 kg en seco y la agilidad que hizo leyenda al nombre Monster.",
    highlights: [
      "Testastretta 11° de 937 cc con 111 hp — potencia de superbike en formato naked",
      "166 kg en seco: de las naked medias más ligeras que se pueden comprar",
      "Cambio de 6 marchas con Quick Shift subida y bajada",
      "820 mm de altura de asiento, accesible sin renunciar a nada",
    ],
    specs: { power: "111 hp", transmission: "Sincrónica", gears: "6 + Quick Shift", cylinders: "2 cilindros (L-Twin)", color: "Rojo Ducati", seatHeight: "820 mm", weight: "188 kg" },
    photoCount: 10,
  },
  {
    // Ficha oficial Ducati MY2024 (Testastretta 11°, 113 hp a 9.000 rpm y
    // 96 Nm a 7.750 rpm). Librea Thrilling Black & Street Grey, la de rines rojos.
    slug: "ducati-multistrada-v2-s",
    brand: "Ducati",
    model: "Multistrada V2 S",
    year: 2024,
    cc: 937,
    category: "adventure",
    condition: "seminueva",
    availability: "en-stock",
    featured: true,
    summary: "La Multistrada más ligera y accesible: Testastretta 11° de 113 hp, suspensión semiactiva Skyhook y la electrónica de la familia Multistrada en un paquete pensado para el día a día y los viajes largos.",
    highlights: [
      "Testastretta 11° de 937 cc con 113 hp a 9.000 rpm y 96 Nm a 7.750 rpm",
      "Suspensión semiactiva Ducati Skyhook y Vehicle Hold Control de serie en la versión S",
      "Cambio de 6 marchas con Quick Shift subida y bajada, control de crucero y luces de curva",
      "Unidad seminueva en el showroom, lista para entrega inmediata",
    ],
    specs: { power: "113 hp", transmission: "Sincrónica", gears: "6 + Quick Shift", cylinders: "2 cilindros (L-Twin)", color: "Thrilling Black & Street Grey", seatHeight: "830 mm", weight: "225 kg" },
    // Galería con las 9 fotos reales de la unidad (sesión de septiembre 2026),
    // en el orden que numeró el cliente.
    photoCount: 9,
  },
  {
    // Ficha oficial BMW Motorrad 2009: bicilíndrico paralelo de 798 cc, 85 hp
    // a 7.500 rpm y 83 Nm a 5.750 rpm; 207 kg en orden de marcha. Portada
    // recortada de la foto real de la unidad (no hay prensa de calidad).
    slug: "bmw-f-800-gs",
    brand: "BMW",
    model: "F 800 GS",
    year: 2009,
    cc: 798,
    category: "adventure",
    condition: "seminueva",
    availability: "en-stock",
    featured: true,
    summary: "La GS mediana que convirtió a toda una generación al off-road: bicilíndrico paralelo de 798 cc, rueda delantera de 21\" y la robustez de la familia GS. Esta unidad viene equipada con maletas laterales y baúl.",
    highlights: [
      "Bicilíndrico paralelo de 798 cc con 85 hp a 7.500 rpm y 83 Nm a 5.750 rpm",
      "Rueda delantera de 21\" y trasera de 17\" con rines de radios, pensada para salir del asfalto",
      "207 kg en orden de marcha y tanque de 16 litros",
    ],
    specs: { power: "85 hp", transmission: "Sincrónica", gears: "6", cylinders: "2 cilindros (paralelo)", color: "Gris y negro", seatHeight: "880 mm", weight: "207 kg" },
    // Galería con las 12 fotos reales de la unidad (sesión de septiembre 2026).
    photoCount: 12,
  },
  {
    // BMW Motorrad F 800 GS 2015: 798 cc, 85 hp a 7.500 rpm, 83 Nm a 5.750 rpm,
    // caja de 6 velocidades y altura de asiento de 880 mm según BMW Motorrad.
    // Peso y kilometraje de esta unidad no publicados en los materiales disponibles.
    slug: "bmw-f-800-gs-2015",
    brand: "BMW",
    model: "F 800 GS",
    year: 2015,
    cc: 798,
    category: "adventure",
    condition: "seminueva",
    availability: "en-stock",
    featured: true,
    summary: "BMW F 800 GS 2015 con motor bicilíndrico de 798 cc, caja de seis velocidades y fotos reales de la unidad.",
    highlights: [
      "Motor bicilíndrico de 798 cc con 85 hp a 7.500 rpm y 83 Nm a 5.750 rpm",
      "Caja de cambios de seis velocidades y tracción final por cadena",
      "Rueda delantera de 21 pulgadas y altura de asiento de 880 mm",
    ],
    specs: { power: "85 hp", transmission: "Sincrónica", gears: "6", cylinders: "2 cilindros (paralelo)", color: "Negro, blanco y rojo", seatHeight: "880 mm" },
    photoCount: 10,
  },
  {
    // Yamaha Super Ténéré ES 2024: especificaciones de Yamaha Motorsports.
    // Yamaha no publica potencia máxima en su ficha oficial consultada.
    slug: "yamaha-super-tenere-1200",
    brand: "Yamaha",
    model: "Super Ténéré 1200",
    year: 2024,
    cc: 1199,
    category: "adventure",
    condition: "seminueva",
    availability: "en-stock",
    featured: true,
    summary: "Adventure de gran cilindrada con motor bicilíndrico de 1.199 cc, transmisión de seis velocidades y transmisión final por eje.",
    highlights: [
      "Motor bicilíndrico de 1.199 cc, refrigerado por líquido, DOHC y ocho válvulas",
      "Transmisión de seis velocidades y transmisión final por eje",
      "Suspensión electrónica y frenos con ABS y sistema de frenado unificado",
      "Altura de asiento de 846 o 871 mm y peso húmedo de 265 kg",
    ],
    specs: { power: "—", transmission: "Sincrónica", gears: "6", cylinders: "2 cilindros (paralelo)", color: "Gris oscuro y rojo", seatHeight: "846 / 871 mm", weight: "265 kg" },
    photoCount: 11,
  },
    // 0 km 2027, próximo arribo desde el 16 dic 2026, en negro (fotos reales del 23 oct 2026) y en
    // azul. Portadas de las dos: fotos de perfil sobre blanco de la carpeta
    // del cliente (IMG_1098.PNG negra, IMG_1101.PNG azul). Datos de la ficha
    // oficial de Suzuki Japón (modelo 2026; el cliente confirma que la 2027
    // es igual): monocilíndrico de 249 cc refrigerado por aceite,
    // 19 kW (26 PS ≈ 25,5 hp) a 9.300 rpm, 22 Nm a 7.300 rpm, 6 marchas,
    // asiento a 835 mm, 164 kg en orden de marcha, tanque de 12 L, ruedas
    // 19"/17" y ABS de serie.
  {
    slug: "suzuki-v-strom-250-sx",
    brand: "Suzuki",
    model: "V-Strom 250 SX",
    year: 2027,
    cc: 249,
    category: "adventure",
    condition: "0km",
    availability: "proximo-arribo",
    featured: true,
    summary:
      "La trail de entrada de Suzuki: monocilíndrico de 249 cc refrigerado por aceite, rueda delantera de 19\", ABS de serie y un asiento de 835 mm para viajar y moverse en ciudad con soltura. 0 km 2027, en negro y en azul.",
    highlights: [
      "Monocilíndrico de 249 cc, SOHC de 4 válvulas y refrigeración por aceite SOCS: 26 PS a 9.300 rpm y 22 Nm a 7.300 rpm",
      "Rueda delantera de 19\" y trasera de 17\" en rines de aleación de 10 radios",
      "ABS de serie, con disco delantero de 310 mm y trasero de 240 mm",
      "835 mm de asiento, 164 kg en orden de marcha y tanque de 12 litros",
    ],
    specs: { power: "25,5 hp", transmission: "Sincrónica", gears: "6", cylinders: "1 cilindro", color: "Negra · Azul", seatHeight: "835 mm", weight: "164 kg" },
    photoCount: 8,
    colorways: [
      {
        id: "negra",
        name: "Negra",
        swatch: "#16181A",
        photoCount: 8,
        lead: "/images/catalog/suzuki-v-strom-250-sx.webp",
      },
      {
        // Suzuki la llama Pearl Fresh Blue / Glass Sparkle Black.
        id: "azul",
        name: "Azul",
        swatch: "linear-gradient(135deg, #2338A8 50%, #16181A 50%)",
        photoCount: 0,
        lead: "/images/catalog/suzuki-v-strom-250-sx-azul.webp",
      },
    ],
  },
  {
    slug: "voge-ds-900x",
    brand: "Voge",
    model: "DS 900X",
    year: 2027,
    cc: 895,
    category: "dual-sport",
    condition: "0km",
    availability: "proximo-arribo",
    featured: true,
    summary: "Utiliza el motor 895cc fabricado por Loncin, la misma planta que provee el motor del BMW F 900 GS — mismo bloque, tornillería BMW-compatible, a un precio muy inferior.",
    highlights: [
      "Bicilíndrico de 895 cc y 94 hp: el mismo bloque que fabrica Loncin para el BMW F 900 GS",
      "Tornillería y despieces compatibles con BMW, a una fracción del precio",
      "825 mm de altura de asiento, la más accesible de la gama grande",
    ],
    specs: { power: "94 hp", transmission: "Sincrónica", gears: "6", cylinders: "2 cilindros", color: "Gris Verde", seatHeight: "825 mm", weight: "238 kg" },
    // Solo queda disponible la Gris Verde (nov. 2026): su foto de prensa sobre
    // blanco es la portada y la única de la ficha. Las Black Knight y Gris
    // Azul 0 km se retiraron de la página.
    photoCount: 0,
  },
  {
    slug: "voge-ds-800x-rally",
    brand: "Voge",
    model: "DS 800X Rally",
    year: 2027,
    cc: 798,
    category: "dual-sport",
    condition: "0km",
    availability: "proximo-arribo",
    featured: true,
    summary: "Bicilíndrico de 798cc con ABS y control de tracción conmutables, pensado para quienes exigen presencia y carácter off-road de verdad.",
    highlights: [
      "Bicilíndrico de 798 cc y 94 hp con ABS y control de tracción conmutables",
      "850 mm de asiento y cotas de rally: la más off-road de la gama DS",
      "213 kg, 25 menos que la DS 900X con la misma potencia",
    ],
    specs: { power: "94 hp", transmission: "Sincrónica", gears: "6", cylinders: "2 cilindros", color: "Blanco Azul · Black Knight", seatHeight: "850 mm", weight: "213 kg" },
    photoCount: 0,
    colorways: [
      {
        id: "blanco-azul",
        name: "Blanco Azul",
        swatch: "linear-gradient(135deg, #F2F4F6 50%, #1B3D7A 50%)",
        photoCount: 0,
        lead: "/images/catalog/voge-ds-800x-rally.webp",
      },
      {
        id: "black-knight",
        name: "Black Knight",
        swatch: "#16181A",
        photoCount: 0,
        lead: "/images/catalog/voge-ds-800x-rally-negro.webp",
        special: true,
      },
    ],
  },
  {
    slug: "voge-ds-625x",
    brand: "Voge",
    model: "DS 625X",
    year: 2027,
    cc: 581,
    category: "dual-sport",
    condition: "0km",
    availability: "proximo-arribo",
    featured: false,
    summary: "Bicilíndrico de cigüeñal a 270° con dos modos de manejo (Eco/Sport), ABS y control de tracción conmutables — el punto medio ideal entre agilidad y presencia.",
    highlights: [
      "Cigüeñal a 270°: el tacto y el sonido de una gran trail en 581 cc",
      "Dos modos de manejo, Eco y Sport, con ABS y control de tracción conmutables",
      "63 hp a 9.000 rpm y 57 Nm a 6.500 rpm, con doble disco delantero y pinzas Nissin",
    ],
    specs: { power: "63 hp", transmission: "Sincrónica", gears: "6", cylinders: "2 cilindros", color: "Beige · Black Knight", seatHeight: "835 mm", weight: "206 kg" },
    // Galería con las 9 fotos reales de la unidad Beige en el showroom (sesión
    // de septiembre 2026; no hay toma de perfil, abre en tres cuartos).
    photoCount: 9,
    colorways: [
      {
        id: "beige",
        name: "Beige",
        swatch: "#E5C9A6",
        photoCount: 9,
        lead: "/images/catalog/voge-ds-625x.webp",
      },
      {
        id: "black-knight",
        name: "Black Knight",
        swatch: "#16181A",
        photoCount: 0,
        lead: "/images/catalog/voge-ds-625x-negra.webp",
        special: true,
      },
    ],
  },
  {
    slug: "voge-ds-525x",
    brand: "Voge",
    model: "DS 525X",
    year: 2026,
    cc: 494,
    category: "dual-sport",
    condition: "0km",
    availability: "proximo-arribo",
    featured: false,
    summary: "Dual sport bicilíndrico de cilindrada intermedia con ABS Bosch desconectable, ideal para quien busca versatilidad sin sacrificar carácter.",
    highlights: [
      "Bicilíndrico de 494 cc y 47 hp — dentro del límite del carné A2",
      "ABS Bosch desconectable para salir del asfalto sin pelear con la moto",
      "810 mm de asiento: pies en el suelo con toda la pinta de una trail grande",
    ],
    specs: { power: "47 hp", transmission: "Sincrónica", gears: "6", cylinders: "2 cilindros", color: "Azul · Amarilla · Black Knight", seatHeight: "810 mm", weight: "206 kg" },
    photoCount: 0,
    colorways: [
      {
        id: "azul",
        name: "Azul",
        swatch: "linear-gradient(135deg, #DCE0E4 50%, #1F5BB5 50%)",
        photoCount: 0,
        lead: "/images/catalog/voge-ds-525x.webp",
      },
      {
        id: "amarilla",
        name: "Amarilla",
        swatch: "linear-gradient(135deg, #D7DADD 50%, #E8C21C 50%)",
        photoCount: 0,
        lead: "/images/catalog/voge-ds-525x-amarilla.webp",
      },
      {
        id: "black-knight",
        name: "Black Knight",
        swatch: "#16181A",
        photoCount: 0,
        lead: "/images/catalog/voge-ds-525x-negra.webp",
        special: true,
      },
    ],
  },
  {
    slug: "voge-ds-300x",
    brand: "Voge",
    model: "DS 300X",
    year: 2026,
    cc: 292,
    category: "dual-sport",
    condition: "0km",
    availability: "en-stock",
    featured: false,
    summary: "La puerta de entrada de la gama dual sport Voge: monocilíndrico ágil y liviano, perfecto para dar el salto a las motos de alta cilindrada.",
    highlights: [
      "155 kg: la más ligera del catálogo, se maneja parada y en ciudad sin esfuerzo",
      "Monocilíndrico de 292 cc y 28 hp, pensado para hacer kilómetros sin dramas",
      "810 mm de asiento — el escalón natural antes de una alta cilindrada",
    ],
    specs: { power: "28 hp", transmission: "Sincrónica", gears: "6", cylinders: "1 cilindro", color: "Gris", seatHeight: "810 mm", weight: "155 kg" },
    // Sin fotos del showroom todavía: solo la de prensa, que ya es la portada.
    photoCount: 0,
  },
  {
    // Ficha oficial vogeglobal.com/cu250: V2 de 249,9 cc refrigerado por
    // líquido, 26,8 hp a 9.000 rpm y 23 Nm a 7.000 rpm; 163 kg netos.
    // Voge solo la publica en negro y con una única foto de perfil.
    slug: "voge-cu-250",
    brand: "Voge",
    model: "CU 250",
    year: 2027,
    cc: 250,
    category: "cruiser",
    condition: "0km",
    availability: "en-stock",
    featured: false,
    summary:
      "Una cruiser deportiva de cola corta y postura relajada: bicilíndrico en V de 250 cc con eje de balance, transmisión final por correa y un asiento de 720 mm que pone los pies de cualquiera en el suelo.",
    highlights: [
      "Bicilíndrico en V de 249,9 cc, 8 válvulas y refrigeración líquida: 26,8 hp a 9.000 rpm y 23 Nm a 7.000 rpm",
      "Eje de balance que filtra las vibraciones y transmisión final por correa, limpia y silenciosa",
      "720 mm de altura de asiento y 1.460 mm de distancia entre ejes para moverse con soltura en ciudad",
      "Frenos de disco delante y detrás con ABS y control de tracción, iluminación full LED",
    ],
    specs: { power: "26,8 hp", transmission: "Sincrónica", gears: "6", cylinders: "2 cilindros (V)", color: "Negra", seatHeight: "720 mm", weight: "163 kg" },
    // Solo la foto de prensa sobre blanco, que ya es la portada.
    photoCount: 0,
  },
  {
    // Ficha oficial vogeglobal.com/cu625: V2 de 578,2 cc, 60,3 hp a 8.500 rpm
    // y 61 Nm a 5.500 rpm; 199 kg netos. Fotos de prensa de los dos colores
    // que publica Voge (Black y Red), cada uno con perfil, tres cuartos,
    // frente y trasera.
    slug: "voge-cu-625",
    brand: "Voge",
    model: "CU 625",
    year: 2027,
    cc: 578,
    category: "cruiser",
    condition: "0km",
    availability: "en-stock",
    featured: false,
    summary:
      "La cruiser de carácter de Voge: bicilíndrico en V de 578 cc con vibración casi nula, correa de transmisión, ABS y control de tracción, y un asiento de 710 mm para rodar a lo grande sin esfuerzo.",
    highlights: [
      "Bicilíndrico en V de 578,2 cc y refrigeración líquida: 60,3 hp a 8.500 rpm y 61 Nm a 5.500 rpm",
      "Eje de balance y pistones aligerados para una vibración casi nula a cualquier régimen",
      "ABS de doble canal y control de tracción desconectable",
      "710 mm de asiento, cuadro TFT con presión de neumáticos y desvío lateral del aire caliente del motor",
    ],
    specs: { power: "60,3 hp", transmission: "Sincrónica", gears: "6", cylinders: "2 cilindros (V)", color: "Negra · Roja", seatHeight: "710 mm", weight: "199 kg" },
    photoCount: 5,
    colorways: [
      {
        id: "negra",
        name: "Negra",
        swatch: "#16181A",
        photoCount: 5,
        lead: "/images/catalog/voge-cu-625.webp",
      },
      {
        id: "roja",
        name: "Roja",
        swatch: "linear-gradient(135deg, #16181A 50%, #6E2A22 50%)",
        photoCount: 5,
        lead: "/images/catalog/voge-cu-625-roja.webp",
      },
    ],
  },
  {
    // Ficha oficial de Voge Francia (vogefrance.fr/product/sr-450-x), traducida:
    // scooter de aventura con bicilíndrico de 398 cc, 42 CV a 8.000 rpm (≈ 41 hp)
    // y 44 Nm a 5.750 rpm, caja automática CVT, 198 kg y asiento a 795 mm.
    // La foto de prensa del negro sale a 3000 px; la del azul y la del gris
    // solo existen a 1200 px, por eso esas portadas no se amplían.
    slug: "voge-sr-450x",
    brand: "Voge",
    model: "SR 450X",
    year: 2027,
    cc: 398,
    category: "scooter",
    condition: "0km",
    availability: "proximo-arribo",
    featured: false,
    summary:
      "Un scooter de aventura sin rival en su segmento: bicilíndrico de 398 cc, suspensiones Kayaba, rines de radios y equipamiento de gran turismo — radar de punto ciego, cámaras delantera y trasera, pantalla eléctrica y asiento y puños calefactables.",
    highlights: [
      "Bicilíndrico de 398 cc, 8 válvulas y refrigeración líquida: 42 CV a 8.000 rpm y 44 Nm a 5.750 rpm, con dos modos de motor",
      "Suspensiones Kayaba regulables, pinza radial J.Juan de cuatro pistones y ABS de doble canal desconectable atrás",
      "Rines de radios tubeless 17\"/14\" con cauchos mixtos y estriberas para manejar de pie fuera del asfalto",
      "Radar de punto ciego, cámaras delantera y trasera, TFT de 7\" con Bluetooth y presión de neumáticos",
      "Pantalla regulable eléctricamente, asiento y puños calefactables, arranque sin llave y espacio para dos cascos",
    ],
    specs: { power: "41 hp", transmission: "Automática (CVT)", gears: "Variador continuo", cylinders: "2 cilindros", color: "Negra · Azul · Gris", seatHeight: "795 mm", weight: "198 kg" },
    // Galería del negro: los siete ángulos de estudio y siete detalles de
    // prensa. Azul y gris solo tienen la foto de perfil.
    photoCount: 14,
    colorways: [
      {
        id: "negra",
        name: "Negra",
        swatch: "#16181A",
        photoCount: 14,
        lead: "/images/catalog/voge-sr-450x.webp",
      },
      {
        id: "azul",
        name: "Azul",
        swatch: "#1E2A44",
        photoCount: 0,
        lead: "/images/catalog/voge-sr-450x-azul.webp",
      },
      {
        id: "gris",
        name: "Gris",
        swatch: "#A9ACAE",
        photoCount: 0,
        lead: "/images/catalog/voge-sr-450x-gris.webp",
      },
    ],
  },
];

export const brands = Array.from(new Set(motorcycles.map((m) => m.brand)));

export const categories: { value: MotoCategory; label: string }[] = [
  { value: "dual-sport", label: "Dual Sport" },
  { value: "enduro", label: "Enduro" },
  { value: "naked", label: "Naked" },
  { value: "adventure", label: "Adventure" },
  { value: "supermotard", label: "Supermotard" },
  { value: "cruiser", label: "Cruiser" },
  { value: "scooter", label: "Scooter" },
];

// Estado comercial tal como lo lee el cliente en el catálogo.
export type Estado = "nueva" | "usada" | "proximo-arribo";
export const estadoLabels: Record<Estado, string> = {
  nueva: "Nueva",
  usada: "Usada",
  "proximo-arribo": "Próximo arribo",
};
export function estadoDe(m: Motorcycle): Estado {
  if (m.availability === "proximo-arribo") return "proximo-arribo";
  return m.condition === "0km" ? "nueva" : "usada";
}

// Tipo de moto para el filtro del catálogo. Agrupa las categorías finas en
// las que un cliente reconoce: adventure, dual sport y enduro son todas
// "Aventura" (motos de viaje con rueda grande delante y algo de tierra).
export type Tipo = "aventura" | "naked" | "supermotard" | "cruiser" | "scooter";
export const tipoLabels: Record<Tipo, string> = {
  aventura: "Aventura",
  naked: "Naked",
  supermotard: "Supermotard",
  cruiser: "Cruiser",
  scooter: "Scooter",
};
export function tipoDe(m: Motorcycle): Tipo {
  switch (m.category) {
    case "naked":
      return "naked";
    case "supermotard":
      return "supermotard";
    case "cruiser":
      return "cruiser";
    case "scooter":
      return "scooter";
    default:
      return "aventura";
  }
}

export function getMotoBySlug(slug: string) {
  return motorcycles.find((m) => m.slug === slug);
}

/**
 * Mensaje que abre el chat de WhatsApp desde la tarjeta o la ficha. Una moto
 * por llegar no se anuncia como "disponible".
 */
export function mensajeWhatsApp(m: Motorcycle) {
  const estado = { nueva: "nueva disponible", usada: "usada disponible", "proximo-arribo": "(próximo arribo)" }[estadoDe(m)];
  // El enlace va al final: quien atiende abre la ficha exacta (hay modelos repetidos con otro año o estado).
  // Si todavía no llegó, el mensaje ya pide lo que el cliente quiere saber: cuándo llega.
  const pregunta = estadoDe(m) === "proximo-arribo" ? " ¿Me avisan cuando llegue y la fecha estimada?" : "";
  return `Hola, me interesa la ${m.brand} ${m.model}${m.year ? ` ${m.year}` : ""} ${estado} en Quality Bikes.${pregunta}\n${siteConfig.url}/catalogo/${m.slug}`;
}
