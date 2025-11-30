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
  title: "Montana Rum | Caribbean Premium Rum",
  description:
    "Ron premium caribeño ensamblado bajo la precisión británica. Diseñado para barras visionarias y experiencias nocturnas inmersivas. Desde 2012.",
  keywords: [
    "Montana Rum",
    "Ron premium",
    "Ron caribeño",
    "Caribbean rum",
    "Barbados rum",
    "Ron artesanal",
    "Cócteles premium",
  ],
  authors: [{ name: "Montana Rum" }],
  icons: {
    icon: [
      { url: "/logo1.png", type: "image/png" },
    ],
    shortcut: "/logo1.png",
    apple: "/logo1.png",
  },
  openGraph: {
    title: "Montana Rum | Caribbean Premium Rum",
    description:
      "Ron premium caribeño ensamblado bajo la precisión británica. Diseñado para barras visionarias y experiencias nocturnas.",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Montana Rum | Caribbean Premium Rum",
    description:
      "Ron premium caribeño. Nacido en el Caribe, forjado para la noche.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${spaceGrotesk.variable} ${bebasNeue.variable}`}>
        {children}
      </body>
    </html>
  );
}
