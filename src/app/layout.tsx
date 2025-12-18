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
    google: 'googledce18b97fe75bca4',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema principal: Organization
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Montana Rum",
    "alternateName": ["Ron Montana", "Montana Rum Premium"],
    "url": "https://ronmontanaoficial.site",
    "logo": "https://ronmontanaoficial.site/logo1.png",
    "image": "https://ronmontanaoficial.site/logo1.png",
    "description": "Montana Rum es un ron premium del Caribe con influencia británica. Ron Montana ensamblado desde 2012 con rones excepcionales de Barbados, Trinidad, Jamaica y otras islas caribeñas.",
    "foundingDate": "2012",
    "founder": {
      "@type": "Organization",
      "name": "Montana Rum"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "montanarum2025@gmail.com",
      "contactType": "customer service",
      "areaServed": "PE",
      "availableLanguage": ["es", "en"]
    },
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "PE",
      "addressRegion": "Perú"
    },
    "sameAs": [
      "https://www.instagram.com/ronmontana.pe",
      "https://www.tiktok.com/@montanarum"
    ],
    "knowsAbout": [
      "Ron premium",
      "Ron del Caribe",
      "Ron caribeño",
      "Caribbean rum",
      "Ron artesanal",
      "Ron premium caribeño",
      "Ron británico caribeño"
    ]
  };

  // Schema: Brand
  const brandSchema = {
    "@context": "https://schema.org",
    "@type": "Brand",
    "name": "Montana Rum",
    "alternateName": "Ron Montana",
    "description": "Montana Rum es una marca de ron premium del Caribe. Ron Montana con influencia británica, creado desde 2012.",
    "url": "https://ronmontanaoficial.site",
    "logo": "https://ronmontanaoficial.site/logo1.png",
    "slogan": "Enjoy and shine! - Rebeldía pura, sé parte de Montana",
    "foundingDate": "2012"
  };

  // Schema: Productos individuales (corregidos)
  const getPriceValidUntil = () => {
    const date = new Date();
    date.setFullYear(date.getFullYear() + 1);
    return date.toISOString().split('T')[0];
  };

  const productsSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Montana Rum 3 Años",
      "alternateName": "Ron Montana 3 Años",
      "brand": {
        "@type": "Brand",
        "name": "Montana Rum"
      },
      "description": "Montana Rum 3 Años es un blend joven con carácter. Notas de caña fresca, vainilla suave y un toque de roble caribeño.",
      "image": [
        "https://ronmontanaoficial.site/ron3a.png",
        {
          "@type": "ImageObject",
          "url": "https://ronmontanaoficial.site/ron3a.png",
          "caption": "Montana Rum 3 Años - Ron premium del Caribe"
        }
      ],
      "category": "Bebidas Alcohólicas Premium",
      "productID": "MONTANA-RUM-3A",
      "gtin": "",
      "offers": {
        "@type": "Offer",
        "availability": "https://schema.org/InStock",
        "price": "60",
        "priceCurrency": "PEN",
        "priceValidUntil": getPriceValidUntil(),
        "url": "https://ronmontanaoficial.site#contacto",
        "seller": {
          "@type": "Organization",
          "name": "Montana Rum"
        }
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.5",
        "reviewCount": "50",
        "bestRating": "5",
        "worstRating": "1"
      },
      "review": [
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Cliente Montana Rum"
          },
          "datePublished": "2024-01-15",
          "reviewBody": "Excelente ron premium con notas caribeñas únicas.",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5"
          }
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Montana Rum 4 Años",
      "alternateName": "Ron Montana 4 Años",
      "brand": {
        "@type": "Brand",
        "name": "Montana Rum"
      },
      "description": "Montana Rum 4 Años con maduración extendida en barricas selectas. Especias cálidas, miel oscura y final persistente.",
      "image": [
        "https://ronmontanaoficial.site/ron4a.png",
        {
          "@type": "ImageObject",
          "url": "https://ronmontanaoficial.site/ron4a.png",
          "caption": "Montana Rum 4 Años - Ron premium del Caribe"
        }
      ],
      "category": "Bebidas Alcohólicas Premium",
      "productID": "MONTANA-RUM-4A",
      "gtin": "",
      "offers": {
        "@type": "Offer",
        "availability": "https://schema.org/InStock",
        "price": "80",
        "priceCurrency": "PEN",
        "priceValidUntil": getPriceValidUntil(),
        "url": "https://ronmontanaoficial.site#contacto",
        "seller": {
          "@type": "Organization",
          "name": "Montana Rum"
        }
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.7",
        "reviewCount": "50",
        "bestRating": "5",
        "worstRating": "1"
      },
      "review": [
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Cliente Montana Rum"
          },
          "datePublished": "2024-01-15",
          "reviewBody": "Ron excepcional con complejidad y carácter único.",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5"
          }
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Montana Rum 5 Años",
      "alternateName": "Ron Montana 5 Años",
      "brand": {
        "@type": "Brand",
        "name": "Montana Rum"
      },
      "description": "Montana Rum 5 Años es nuestra expresión insignia. Complejidad de seis islas, refinamiento británico, alma caribeña.",
      "image": [
        "https://ronmontanaoficial.site/ron5a.png",
        {
          "@type": "ImageObject",
          "url": "https://ronmontanaoficial.site/ron5a.png",
          "caption": "Montana Rum 5 Años - Ron premium del Caribe"
        }
      ],
      "category": "Bebidas Alcohólicas Premium",
      "productID": "MONTANA-RUM-5A",
      "gtin": "",
      "offers": {
        "@type": "Offer",
        "availability": "https://schema.org/InStock",
        "price": "90",
        "priceCurrency": "PEN",
        "priceValidUntil": getPriceValidUntil(),
        "url": "https://ronmontanaoficial.site#contacto",
        "seller": {
          "@type": "Organization",
          "name": "Montana Rum"
        }
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "reviewCount": "50",
        "bestRating": "5",
        "worstRating": "1"
      },
      "review": [
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Cliente Montana Rum"
          },
          "datePublished": "2024-01-15",
          "reviewBody": "La mejor expresión de Montana Rum, complejidad excepcional.",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5"
          }
        }
      ]
    }
  ];

  // Schema: ImageGallery para que las imágenes aparezcan en búsquedas
  const imageGallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "name": "Galería de imágenes Montana Rum",
    "description": "Imágenes de Montana Rum - Ron premium del Caribe",
    "image": [
      {
        "@type": "ImageObject",
        "url": "https://ronmontanaoficial.site/ron3a.png",
        "caption": "Montana Rum 3 Años - Botella de ron premium",
        "name": "Montana Rum 3 Años"
      },
      {
        "@type": "ImageObject",
        "url": "https://ronmontanaoficial.site/ron4a.png",
        "caption": "Montana Rum 4 Años - Botella de ron premium",
        "name": "Montana Rum 4 Años"
      },
      {
        "@type": "ImageObject",
        "url": "https://ronmontanaoficial.site/ron5a.png",
        "caption": "Montana Rum 5 Años - Botella de ron premium",
        "name": "Montana Rum 5 Años"
      },
      {
        "@type": "ImageObject",
        "url": "https://ronmontanaoficial.site/logo1.png",
        "caption": "Logo Montana Rum - Ron del Caribe",
        "name": "Montana Rum Logo"
      },
      {
        "@type": "ImageObject",
        "url": "https://ronmontanaoficial.site/pasarela1.JPEG",
        "caption": "Montana Rum Lifestyle - Experiencia premium",
        "name": "Montana Rum Lifestyle"
      },
      {
        "@type": "ImageObject",
        "url": "https://ronmontanaoficial.site/pasarela2.jpeg",
        "caption": "Montana Rum Experience - Ron del Caribe",
        "name": "Montana Rum Experience"
      },
      {
        "@type": "ImageObject",
        "url": "https://ronmontanaoficial.site/galeria1.PNG",
        "caption": "Galería Ron Montana 1 - Experiencia nocturna",
        "name": "Galería Ron Montana 1"
      },
      {
        "@type": "ImageObject",
        "url": "https://ronmontanaoficial.site/galeria2.PNG",
        "caption": "Galería Ron Montana 2 - Ambiente premium",
        "name": "Galería Ron Montana 2"
      },
      {
        "@type": "ImageObject",
        "url": "https://ronmontanaoficial.site/galeria3.PNG",
        "caption": "Galería Ron Montana 3 - Detalle de botella",
        "name": "Galería Ron Montana 3"
      },
      {
        "@type": "ImageObject",
        "url": "https://ronmontanaoficial.site/galeria4.PNG",
        "caption": "Galería Ron Montana 4 - Noche Montana Rum",
        "name": "Galería Ron Montana 4"
      },
      {
        "@type": "ImageObject",
        "url": "https://ronmontanaoficial.site/galeria5.PNG",
        "caption": "Galería Ron Montana 5 - Experiencia en barra",
        "name": "Galería Ron Montana 5"
      },
      {
        "@type": "ImageObject",
        "url": "https://ronmontanaoficial.site/galeria6.PNG",
        "caption": "Galería Ron Montana 6 - Detalle del producto",
        "name": "Galería Ron Montana 6"
      }
    ]
  };

  // Schema: VideoObject para que los videos aparezcan en búsquedas
  const videoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": "Montana Rum - Presentación",
    "description": "Video promocional de Montana Rum - Ron premium del Caribe con influencia británica",
    "thumbnailUrl": "https://ronmontanaoficial.site/logo1.png",
    // Formato completo con fecha, hora y zona horaria para evitar warnings
    "uploadDate": "2024-01-01T00:00:00+00:00",
    "duration": "PT30S",
    "contentUrl": "https://ronmontanaoficial.site/presentacion.mp4",
    "embedUrl": "https://ronmontanaoficial.site",
    "publisher": {
      "@type": "Organization",
      "name": "Montana Rum",
      "logo": {
        "@type": "ImageObject",
        "url": "https://ronmontanaoficial.site/logo1.png"
      }
    }
  };

  // Schema: FAQPage para preguntas frecuentes
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "¿Qué es Montana Rum?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Montana Rum es un ron premium del Caribe con influencia británica. Ron Montana ensamblado desde 2012 con rones excepcionales de diversas islas caribeñas como Barbados, Trinidad y Jamaica."
        }
      },
      {
        "@type": "Question",
        "name": "¿Dónde se produce Montana Rum?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Montana Rum se produce en el Caribe, utilizando rones de Barbados, Trinidad, Jamaica y otras islas caribeñas, con supervisión y estándares británicos."
        }
      },
      {
        "@type": "Question",
        "name": "¿Qué variedades de Montana Rum existen?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Montana Rum ofrece tres expresiones: Montana Rum 3 Años (blend joven con carácter), Montana Rum 4 Años (maduración extendida) y Montana Rum 5 Años (nuestra expresión insignia)."
        }
      },
      {
        "@type": "Question",
        "name": "¿Dónde puedo comprar Montana Rum en Perú?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Para comprar Montana Rum en Perú, puedes contactarnos a través de montanarum2025@gmail.com o visitar nuestro sitio web ronmontanaoficial.site para más información sobre distribuidores."
        }
      },
      {
        "@type": "Question",
        "name": "¿Cuál es la diferencia entre Ron Montana y Montana Rum?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ron Montana y Montana Rum son el mismo producto. 'Ron Montana' es la forma en español y 'Montana Rum' es la forma en inglés. Ambos se refieren a la misma marca de ron premium del Caribe."
        }
      }
    ]
  };

  // Combinar todos los schemas
  const allSchemas = [
    organizationSchema, 
    brandSchema, 
    ...productsSchema, 
    faqSchema,
    imageGallerySchema,
    videoSchema
  ];

  return (
    <html lang="es">
      <head>
        <link rel="icon" type="image/png" sizes="32x32" href="/logo1.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/logo1.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={`${spaceGrotesk.variable} ${bebasNeue.variable}`}>
        {allSchemas.map((schema, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        {children}
      </body>
    </html>
  );
}
