import type { Metadata, Viewport } from "next";
import BarraComparar from "@/components/BarraComparar";
// Fonts live in ./fonts (latin subset) and load with next/font/local since
// 29 Dec 2026: with next/font/google every build downloaded them from Google
// and a failed download failed the whole deploy. Do not go back.
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import InstagramFloat from "@/components/InstagramFloat";
import { CartProvider } from "@/components/cart/CartContext";
import CartFloat from "@/components/cart/CartFloat";
import MotionProvider from "@/components/MotionProvider";
import IntroLoader from "@/components/IntroLoader";
import Medicion from "@/components/Medicion";
import CustomCursor from "@/components/CustomCursor";
import { siteConfig } from "@/lib/site-config";
import { withBasePath } from "@/lib/base-path";
import { shareMetadata } from "@/lib/og";

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  style: "normal",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

const spaceMono = localFont({
  src: [
    { path: "./fonts/space-mono-400-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/space-mono-700-latin.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-space-mono",
  display: "swap",
});

// Eslogan de la casa (portada y Nosotros): serif itálica de lujo, legible a
// cualquier tamaño — sustituye a las caligrafías Beau Rivage y Alex Brush.
const cormorant = localFont({
  src: "./fonts/cormorant-garamond-italic-latin.woff2",
  variable: "--font-slogan",
  weight: "300 700",
  style: "italic",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

// Título de la portada: sans geométrica moderna (elegida como equivalente de
// licencia limpia a "Moderne Sans") — solo para la marca grande del hero.
const montserrat = localFont({
  src: "./fonts/montserrat-latin.woff2",
  variable: "--font-title-sans",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#003462",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Motos de Lujo en Caracas`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "motos de lujo Caracas",
    "motos alta cilindrada Venezuela",
    "concesionario motos multimarca Caracas",
    "BMW R 1250 GS Adventure Venezuela",
    "Honda Africa Twin Venezuela",
    "Ducati Multistrada Venezuela",
    "Ducati Monster Venezuela",
    "Yamaha Ténéré Venezuela",
    "Suzuki DR650 Venezuela",
    "Kawasaki KLR 650 Venezuela",
    "Kawasaki KLE 500 Venezuela",
    "Voge DS 900X Venezuela",
    "Suzuki V-Strom 250 SX Venezuela",
    "Voge Venezuela",
  ],
  ...shareMetadata({
    title: `${siteConfig.name} | Motos de Lujo en Caracas`,
    description: siteConfig.description,
    path: "/",
    image: "/og/home.jpg",
    alt: "Quality Bikes — mucho más que solo motos",
  }),
  icons: {
    icon: withBasePath("/assets/logo/quality-bikes-isotipo-qb.svg"),
    shortcut: withBasePath("/assets/logo/quality-bikes-isotipo-qb.svg"),
    // iPhone no acepta SVG como icono de pantalla de inicio: va en PNG (25 dic 2026).
    apple: { url: withBasePath("/assets/logo/icono-180.png"), sizes: "180x180", type: "image/png" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${inter.variable} ${spaceMono.variable} ${cormorant.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-brand-bg text-brand-text">
        <MotionProvider>
          <CartProvider>
            <IntroLoader />
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <InstagramFloat />
            <WhatsAppFloat />
            <CartFloat />
            <BarraComparar />
            <CustomCursor />
            <Medicion />
          </CartProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
