import type { Metadata } from "next";
import { Space_Grotesk, Bebas_Neue } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://ronmontanaoficial.site"),
  title: "Montana Rum | Ron Montana | Ron del Caribe Premium",
  description:
    "Montana Rum - Ron premium del Caribe. Ron Montana con influencia británica. Descubre nuestro ron del Caribe, ron caribeño premium desde 2012. Ron artesanal de Barbados, Trinidad y Jamaica.",
  keywords: [
    "Montana Rum",
    "Ron Montana",
    "ron montana",
    "Ron del Caribe",
    "Ron Caribe",
    "Ron premium",
    "Ron caribeño",
    "Caribbean rum",
    "Barbados rum",
    "Ron artesanal",
    "Ron premium caribeño",
    "Montana Rum 3 años",
    "Montana Rum 4 años",
    "Montana Rum 5 años",
    "Ron Montana 3 años",
    "Ron Montana 4 años",
    "Ron Montana 5 años",
    "Ron de calidad",
    "Ron para cócteles",
    "Cócteles premium",
    "Ron británico caribeño",
    "Ron de las islas",
    "Ron premium latino",
    "Ron exportación",
    "Ron destilería",
    "Ron franquicia",
    "ron montana oficial",
    "montana rum oficial",
  ],
  authors: [{ name: "Montana Rum" }],
  creator: "Montana Rum",
  publisher: "Montana Rum",
  category: "Bebidas Alcohólicas Premium",
  icons: {
    icon: [
      { url: "/logo1.png", type: "image/png", sizes: "32x32" },
      { url: "/logo1.png", type: "image/png", sizes: "16x16" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/logo1.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Montana Rum | Ron Montana | Ron del Caribe Premium",
    description:
      "Ron premium del Caribe con influencia británica. Ron Montana - Ron del Caribe desde 2012. Descubre nuestra colección de ron caribeño premium.",
    type: "website",
    locale: "es_ES",
    siteName: "Montana Rum",
    images: [
      {
        url: "/logo1.png",
        width: 1200,
        height: 630,
        alt: "Montana Rum - Ron del Caribe Premium",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Montana Rum | Ron Montana | Ron del Caribe",
    description:
      "Ron premium caribeño. Nacido en el Caribe, forjado para la noche. Ron Montana desde 2012.",
    images: ["/logo1.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://ronmontanaoficial.site",
  },
  verification: {
    google: undefined, // Agregar cuando tengas el código de verificación de Google Search Console
  },
  other: {
    'google-site-verification': '', // Agregar código de verificación aquí
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Brand",
    "name": "Montana Rum",
    "description": "Ron premium del Caribe con influencia británica. Ron Montana desde 2012.",
    "url": "https://ronmontanaoficial.site",
    "logo": "https://ronmontanaoficial.site/logo1.png",
    "sameAs": [
      "https://www.instagram.com/ronmontana.pe",
      "https://www.tiktok.com/@montanarum",
    ],
    "foundingDate": "2012",
    "knowsAbout": [
      "Ron premium",
      "Ron del Caribe",
      "Ron caribeño",
      "Caribbean rum",
      "Ron artesanal",
    ],
    "makesOffer": {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Product",
        "name": "Montana Rum",
        "category": "Bebidas Alcohólicas Premium",
        "brand": {
          "@type": "Brand",
          "name": "Montana Rum",
        },
        "description": "Ron premium del Caribe ensamblado bajo la precisión británica",
        "offers": [
          {
            "@type": "Offer",
            "name": "Montana Rum 3 Años",
            "description": "Blend joven con carácter. Notas de caña fresca, vainilla suave y un toque de roble caribeño.",
          },
          {
            "@type": "Offer",
            "name": "Montana Rum 4 Años",
            "description": "Maduración extendida en barricas selectas. Especias cálidas, miel oscura y final persistente.",
          },
          {
            "@type": "Offer",
            "name": "Montana Rum 5 Años",
            "description": "Nuestra expresión insignia. Complejidad de seis islas, refinamiento británico, alma caribeña.",
          },
        ],
      },
    },
  };

  return (
    <html lang="es">
      <head>
        <link rel="icon" type="image/png" sizes="32x32" href="/logo1.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/logo1.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={`${spaceGrotesk.variable} ${bebasNeue.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
