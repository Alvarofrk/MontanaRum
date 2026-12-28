import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import "../product.css";
import { ProductAnimations } from "../ProductAnimations";

export const metadata: Metadata = {
  title: "Montana Rum 4 Años | Ron Premium Caribeño con Maduración Extendida",
  description: "Montana Rum 4 Años con maduración extendida en barricas selectas. Especias cálidas, miel oscura y final persistente. Ron premium del Caribe a S/ 80.",
  keywords: ["Montana Rum 4 años", "Ron Montana 4 años", "ron premium 4 años", "ron caribeño añejado", "Montana Rum 4A"],
  openGraph: {
    title: "Montana Rum 4 Años | Ron Premium con Maduración Extendida",
    description: "Maduración extendida en barricas selectas. Especias cálidas, miel oscura y final persistente. S/ 80",
    url: "https://ronmontana.site/productos/montana-rum-4-anos",
    siteName: "Montana Rum",
    locale: "es_ES",
    images: [{ url: "/ron4a.png", alt: "Botella de Montana Rum 4 Años" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Montana Rum 4 Años | Ron Premium con Maduración Extendida",
    description: "Maduración extendida en barricas selectas. Especias cálidas, miel oscura y final persistente. S/ 80",
    images: ["/ron4a.png"],
  },
  alternates: {
    canonical: "https://ronmontana.site/productos/montana-rum-4-anos",
  },
};

export default function MontanaRum4Anos() {
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Montana Rum 4 Años",
    "alternateName": "Ron Montana 4 Años",
    "brand": {
      "@type": "Brand",
      "name": "Montana Rum"
    },
    "description": "Montana Rum 4 Años con maduración extendida en barricas selectas. Especias cálidas, miel oscura y final persistente. Ron premium del Caribe con mayor complejidad.",
    "image": [
      "https://ronmontana.site/ron4a.png"
    ],
    "category": "Bebidas Alcohólicas Premium",
    "productID": "MONTANA-RUM-4A",
    "offers": {
      "@type": "Offer",
      "availability": "https://schema.org/InStock",
      "price": "80",
      "priceCurrency": "PEN",
      "url": "https://ronmontana.site/productos/montana-rum-4-anos",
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
    }
  };

  const relatedProducts = [
    {
      name: "Montana Rum 3 Años",
      year: "3 Años",
      price: "S/ 60",
      image: "/ron3a.png",
      url: "/productos/montana-rum-3-anos",
      description: "Blend joven con carácter"
    },
    {
      name: "Montana Rum 5 Años",
      year: "5 Años",
      price: "S/ 90",
      image: "/ron5a.png",
      url: "/productos/montana-rum-5-anos",
      description: "Nuestra expresión insignia"
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <ProductAnimations />

      {/* Header */}
      <header className="site-header">
        <div className="site-header__inner">
          <Link className="brand" href="/" aria-label="Inicio">
            <Image
              src="/logo2.png"
              alt="Montana Rum - Logo"
              width={100}
              height={40}
              priority
            />
          </Link>
          <nav className="site-nav" aria-label="Principal">
            <Link href="/">Inicio</Link>
            <Link href="/#coleccion">Colección</Link>
            <Link href="/#contacto" className="btn btn--primary btn--small">
              Contacto
            </Link>
          </nav>
        </div>
      </header>

      <main className="product-page">
        {/* Breadcrumbs */}
        <section className="breadcrumbs">
          <div className="container">
            <nav aria-label="Breadcrumb">
              <Link href="/">Inicio</Link>
              <span className="separator">/</span>
              <Link href="/#coleccion">Productos</Link>
              <span className="separator">/</span>
              <span className="current">Montana Rum 4 Años</span>
            </nav>
          </div>
        </section>

        {/* Hero Product */}
        <section className="product-hero">
          <div className="container">
            <div className="product-hero__grid">
              <div className="product-hero__image" data-animate>
                <div className="product-image-wrapper">
                  <div className="bottle-neon-effect"></div>
                  <Image
                    src="/ron4a.png"
                    alt="Montana Rum 4 Años - Botella de ron premium con maduración extendida"
                    width={400}
                    height={700}
                    priority
                    className="product-bottle"
                  />
                </div>
              </div>
              <div className="product-hero__content" data-animate data-delay="1">
                <span className="eyebrow">Ron Premium del Caribe</span>
                <div className="product-badge">4 Años</div>
                <h1 className="product-title">Montana Rum 4 Años</h1>
                <p className="product-tagline">Maduración extendida en barricas selectas</p>
                <p className="product-intro">
                  Especias cálidas, miel oscura y un final persistente que revela la complejidad del Caribe. Un ron para paladares exigentes que buscan mayor profundidad sin perder elegancia.
                </p>
                <div className="product-price">
                  <span className="price-amount">S/ 80</span>
                  <span className="price-label">PEN</span>
                </div>
                <div className="product-actions">
                  <Link href="/#contacto" className="btn btn--primary">
                    Contactar para comprar
                  </Link>
                  <a href="mailto:montanarum2025@gmail.com" className="btn btn--ghost">
                    Consultar
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Descripción y Notas de Cata */}
        <section className="product-description">
          <div className="container">
            <div className="description-grid">
              <div className="description-content" data-animate>
                <h2>Sobre este Ron</h2>
                <p className="lead">
                  Montana Rum 4 Años representa el equilibrio perfecto entre juventud y madurez. Un año adicional en barricas de roble seleccionadas permite desarrollar una complejidad aromática superior, manteniendo la frescura característica del Caribe.
                </p>
                <p>
                  Este blend incorpora rones cuidadosamente escogidos de destilerías centenarias en Barbados, Trinidad y Jamaica, combinando los métodos tradicionales caribeños con la precisión de los estándares británicos de maduración y ensamblaje.
                </p>
                <p>
                  Con notas de especias más pronunciadas y un final más persistente que su hermano menor, el Montana Rum 4 Años es ideal para disfrutar solo, con un cubo de hielo grande, o en cócteles premium que requieran un ron con mayor cuerpo y carácter.
                </p>
              </div>

              <div className="tasting-notes" data-animate data-delay="1">
                <h3>Notas de Cata</h3>
                <div className="note-item">
                  <span className="note-label">Vista</span>
                  <p>Ámbar oscuro con reflejos cobrizo. Mayor intensidad y profundidad visual.</p>
                </div>
                <div className="note-item">
                  <span className="note-label">Nariz</span>
                  <p>Miel oscura, especias cálidas (canela, nuez moscada), vainilla bourbon y un toque de roble tostado. Notas de frutas secas y caramelo.</p>
                </div>
                <div className="note-item">
                  <span className="note-label">Boca</span>
                  <p>Entrada rica y sedosa. Especias dulces, miel de melaza, roble caramelizado y un toque de cacao. Cuerpo medio-alto con excelente estructura.</p>
                </div>
                <div className="note-item">
                  <span className="note-label">Final</span>
                  <p>Largo y persistente. Especias secas, roble tostado y un dulzor natural que perdura elegantemente.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Especificaciones */}
        <section className="product-specs">
          <div className="container">
            <h2 className="section-center-title" data-animate>Especificaciones Técnicas</h2>
            <div className="specs-grid" data-animate data-delay="1">
              <div className="spec-card">
                <span className="spec-icon">🥃</span>
                <span className="spec-label">Edad</span>
                <span className="spec-value">4 Años</span>
              </div>
              <div className="spec-card">
                <span className="spec-icon">🌡️</span>
                <span className="spec-label">ABV</span>
                <span className="spec-value">40%</span>
              </div>
              <div className="spec-card">
                <span className="spec-icon">🏝️</span>
                <span className="spec-label">Origen</span>
                <span className="spec-value">Caribe</span>
              </div>
              <div className="spec-card">
                <span className="spec-icon">🛢️</span>
                <span className="spec-label">Barrica</span>
                <span className="spec-value">Roble Selecto</span>
              </div>
              <div className="spec-card">
                <span className="spec-icon">📦</span>
                <span className="spec-label">Volumen</span>
                <span className="spec-value">750ml</span>
              </div>
              <div className="spec-card">
                <span className="spec-icon">🌍</span>
                <span className="spec-label">Islas</span>
                <span className="spec-value">Barbados, Trinidad, Jamaica</span>
              </div>
            </div>
          </div>
        </section>

        {/* Maridaje y Cócteles */}
        <section className="product-pairing">
          <div className="container">
            <div className="pairing-grid">
              <div className="pairing-section" data-animate>
                <h2>Cómo Disfrutarlo</h2>
                <div className="pairing-list">
                  <div className="pairing-item">
                    <span className="pairing-icon">🧊</span>
                    <div>
                      <h4>Solo o con Hielo Grande</h4>
                      <p>Disfruta solo o con un cubo grande de hielo para apreciar su complejidad y profundidad.</p>
                    </div>
                  </div>
                  <div className="pairing-item">
                    <span className="pairing-icon">🍊</span>
                    <div>
                      <h4>Old Fashioned Caribeño</h4>
                      <p>Perfecto para un Old Fashioned premium: bitter de angostura, azúcar y cáscara de naranja.</p>
                    </div>
                  </div>
                  <div className="pairing-item">
                    <span className="pairing-icon">☕</span>
                    <div>
                      <h4>Ron con Café</h4>
                      <p>Excelente con café espresso para un digestivo sofisticado después de la cena.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pairing-section" data-animate data-delay="1">
                <h2>Maridaje Sugerido</h2>
                <div className="pairing-list">
                  <div className="pairing-item">
                    <span className="pairing-icon">🍫</span>
                    <div>
                      <h4>Chocolate Semi-amargo</h4>
                      <p>El dulzor del ron complementa perfectamente el chocolate con 60-70% cacao.</p>
                    </div>
                  </div>
                  <div className="pairing-item">
                    <span className="pairing-icon">🍰</span>
                    <div>
                      <h4>Postres con Cítricos</h4>
                      <p>Tartas de limón, naranja o maracuyá realzan las notas frutales del ron.</p>
                    </div>
                  </div>
                  <div className="pairing-item">
                    <span className="pairing-icon">🧀</span>
                    <div>
                      <h4>Quesos Suaves</h4>
                      <p>Brie o camembert contrastan con las notas dulces y especiadas.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Productos Relacionados */}
        <section className="related-products">
          <div className="container">
            <h2 className="section-center-title" data-animate>Explora Otros Productos</h2>
            <div className="related-grid" data-animate data-delay="1">
              {relatedProducts.map((product) => (
                <Link href={product.url} key={product.name} className="related-card">
                  <div className="related-card__image">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={200}
                      height={350}
                    />
                  </div>
                  <span className="related-card__year">{product.year}</span>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <span className="related-card__price">{product.price}</span>
                  <span className="related-card__cta">Ver producto →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="product-cta">
          <div className="container">
            <div className="cta-box" data-animate>
              <h2>¿Listo para probar Montana Rum 4 Años?</h2>
              <p>Contacta con nosotros para realizar tu pedido o conocer puntos de venta.</p>
              <div className="cta-actions">
                <Link href="/#contacto" className="btn btn--primary">
                  Contactar ahora
                </Link>
                <a href="mailto:montanarum2025@gmail.com" className="btn btn--ghost">
                  montanarum2025@gmail.com
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Banner Consumo Responsable */}
        <section className="responsibility-banner">
          <div className="responsibility-track">
            <span>Tomar bebidas alcohólicas en exceso es dañino</span>
            <span>Consumo responsable</span>
            <span>Tomar bebidas alcohólicas en exceso es dañino</span>
            <span>Consumo responsable</span>
            <span>Tomar bebidas alcohólicas en exceso es dañino</span>
            <span>Consumo responsable</span>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="site-footer__inner">
            <div className="site-footer__brand">
              <Image src="/logo2.png" alt="Montana Rum - Logo" width={120} height={60} />
              <p>Ron Montana premium del Caribe con influencia británica. Bebe con responsabilidad.</p>
            </div>
            <div className="site-footer__nav">
              <div className="footer-nav-group">
                <h4>Producto</h4>
                <Link href="/#coleccion">Colección</Link>
                <Link href="/#experiencia">El Proceso</Link>
                <Link href="/#origen">Nuestra Historia</Link>
              </div>
              <div className="footer-nav-group">
                <h4>Empresa</h4>
                <Link href="/#presencia">Presencia Global</Link>
                <Link href="/#contacto">Contacto</Link>
              </div>
            </div>
          </div>
          <div className="site-footer__bottom">
            <span>© {new Date().getFullYear()} Montana Rum. Todos los derechos reservados.</span>
            <span className="footer-age">Solo para mayores de edad</span>
          </div>
        </div>
      </footer>
    </>
  );
}
