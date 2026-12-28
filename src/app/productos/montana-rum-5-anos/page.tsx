import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import "../product.css";
import { ProductAnimations } from "../ProductAnimations";

export const metadata: Metadata = {
  title: "Montana Rum 5 Años | Expresión Insignia de Ron Premium del Caribe",
  description: "Montana Rum 5 Años, nuestra expresión insignia. Complejidad de seis islas, refinamiento británico, alma caribeña. Ron premium ultra premium a S/ 90.",
  keywords: ["Montana Rum 5 años", "Ron Montana 5 años", "ron premium 5 años", "ron caribeño añejo", "Montana Rum insignia", "mejor ron Montana"],
  openGraph: {
    title: "Montana Rum 5 Años | Expresión Insignia Premium",
    description: "Nuestra expresión insignia. Complejidad de seis islas, refinamiento británico, alma caribeña. S/ 90",
    url: "https://ronmontana.site/productos/montana-rum-5-anos",
    siteName: "Montana Rum",
    locale: "es_ES",
    images: [{ url: "/ron5a.png", alt: "Botella de Montana Rum 5 Años" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Montana Rum 5 Años | Expresión Insignia Premium",
    description: "Nuestra expresión insignia. Complejidad de seis islas, refinamiento británico, alma caribeña. S/ 90",
    images: ["/ron5a.png"],
  },
  alternates: {
    canonical: "https://ronmontana.site/productos/montana-rum-5-anos",
  },
};

export default function MontanaRum5Anos() {
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Montana Rum 5 Años",
    "alternateName": "Ron Montana 5 Años",
    "brand": {
      "@type": "Brand",
      "name": "Montana Rum"
    },
    "description": "Montana Rum 5 Años es nuestra expresión insignia. Complejidad de seis islas del Caribe, refinamiento británico y alma caribeña. El mejor ron Montana para los conocedores más exigentes.",
    "image": [
      "https://ronmontana.site/ron5a.png"
    ],
    "category": "Bebidas Alcohólicas Premium",
    "productID": "MONTANA-RUM-5A",
    "offers": {
      "@type": "Offer",
      "availability": "https://schema.org/InStock",
      "price": "90",
      "priceCurrency": "PEN",
      "url": "https://ronmontana.site/productos/montana-rum-5-anos",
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
      name: "Montana Rum 4 Años",
      year: "4 Años",
      price: "S/ 80",
      image: "/ron4a.png",
      url: "/productos/montana-rum-4-anos",
      description: "Maduración extendida en barricas selectas"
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
              <span className="current">Montana Rum 5 Años</span>
            </nav>
          </div>
        </section>

        {/* Hero Product */}
        <section className="product-hero">
          <div className="container">
            <div className="product-hero__grid">
              <div className="product-hero__image" data-animate>
                <div className="product-image-wrapper">
                  <div className="bottle-neon-effect-premium"></div>
                  <Image
                    src="/ron5a.png"
                    alt="Montana Rum 5 Años - Expresión insignia de ron premium del Caribe"
                    width={400}
                    height={700}
                    priority
                    className="product-bottle"
                  />
                </div>
              </div>
              <div className="product-hero__content" data-animate data-delay="1">
                <span className="eyebrow">Ron Ultra Premium del Caribe</span>
                <div className="product-badge product-badge--premium">5 Años ⭐</div>
                <h1 className="product-title">Montana Rum 5 Años</h1>
                <p className="product-tagline">Nuestra Expresión Insignia</p>
                <p className="product-intro">
                  La cumbre de nuestra maestría. Complejidad de seis islas caribeñas ensambladas con el refinamiento británico más exigente. Un ron excepcional que captura el alma del Caribe en cada sorbo.
                </p>
                <div className="product-price">
                  <span className="price-amount">S/ 90</span>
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
                  Montana Rum 5 Años representa la máxima expresión de nuestra maestría en el arte del blend caribeño. Cinco años de paciencia, seis islas de origen, infinitas posibilidades de sabor.
                </p>
                <p>
                  Este ron excepcional reúne lo mejor de Barbados, Trinidad, Jamaica, Guyana, República Dominicana y Santa Lucía, cada destilado aportando su carácter único al ensamblaje final.
                </p>
                <p>
                  Con cinco años de maduración en barricas de roble americano ex-bourbon, Montana Rum 5 Años desarrolla una profundidad aromática extraordinaria, un paladar rico y sedoso, y un final excepcionalmente largo. Es el ron perfecto para degustar solo, apreciando cada matiz que el tiempo y el Caribe han esculpido.
                </p>
              </div>

              <div className="tasting-notes" data-animate data-delay="1">
                <h3>Notas de Cata</h3>
                <div className="note-item">
                  <span className="note-label">Vista</span>
                  <p>Ámbar profundo con reflejos rojizos-cobrizos. Color intenso y brillante que refleja su madurez.</p>
                </div>
                <div className="note-item">
                  <span className="note-label">Nariz</span>
                  <p>Complejidad aromática excepcional: roble tostado, vainilla bourbon rica, miel oscura, frutas tropicales maduras, especias dulces, cacao fino y un toque de tabaco cubano.</p>
                </div>
                <div className="note-item">
                  <span className="note-label">Boca</span>
                  <p>Entrada sedosa y opulenta. Capas de sabor que se revelan gradualmente: caramelo oscuro, roble especiado, chocolate 70% cacao, frutos secos tostados. Cuerpo pleno con textura aterciopelada.</p>
                </div>
                <div className="note-item">
                  <span className="note-label">Final</span>
                  <p>Extraordinariamente largo y complejo. Especias secas, roble tostado, un dulzor natural persistente con toques de tabaco y cacao que perduran elegantemente.</p>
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
                <span className="spec-value">5 Años</span>
              </div>
              <div className="spec-card">
                <span className="spec-icon">🌡️</span>
                <span className="spec-label">ABV</span>
                <span className="spec-value">40%</span>
              </div>
              <div className="spec-card">
                <span className="spec-icon">🏝️</span>
                <span className="spec-label">Origen</span>
                <span className="spec-value">Multi-Isla</span>
              </div>
              <div className="spec-card">
                <span className="spec-icon">🛢️</span>
                <span className="spec-label">Barrica</span>
                <span className="spec-value">Roble Ex-Bourbon</span>
              </div>
              <div className="spec-card">
                <span className="spec-icon">📦</span>
                <span className="spec-label">Volumen</span>
                <span className="spec-value">750ml</span>
              </div>
              <div className="spec-card">
                <span className="spec-icon">🌍</span>
                <span className="spec-label">Islas</span>
                <span className="spec-value">6 Islas: Barbados, Trinidad, Jamaica, Guyana, RD, St. Lucia</span>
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
                      <h4>Neat (Solo)</h4>
                      <p>La mejor manera de apreciar toda su complejidad. En copa de degustación a temperatura ambiente.</p>
                    </div>
                  </div>
                  <div className="pairing-item">
                    <span className="pairing-icon">💎</span>
                    <div>
                      <h4>Con Hielo Premium</h4>
                      <p>Un solo cubo de hielo grande y puro para refrescar sin diluir excesivamente.</p>
                    </div>
                  </div>
                  <div className="pairing-item">
                    <span className="pairing-icon">🍊</span>
                    <div>
                      <h4>Old Fashioned de Lujo</h4>
                      <p>Para los cócteles: un Old Fashioned con bitter de naranja y cereza luxardo.</p>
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
                      <h4>Carnes Premium</h4>
                      <p>Cortes premium como ribeye, lomo wagyu o pato confitado realzan su complejidad.</p>
                    </div>
                  </div>
                  <div className="pairing-item">
                    <span className="pairing-icon">🍫</span>
                    <div>
                      <h4>Chocolate Fino</h4>
                      <p>Chocolate belga con 70-85% cacao o trufas de chocolate negro.</p>
                    </div>
                  </div>
                  <div className="pairing-item">
                    <span className="pairing-icon">🧀</span>
                    <div>
                      <h4>Quesos Añejos</h4>
                      <p>Quesos curados como manchego, parmigiano reggiano o stilton inglés.</p>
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
              <h2>Experimenta la Excelencia de Montana Rum 5 Años</h2>
              <p>Nuestra expresión más refinada te espera. Contacta para conocer disponibilidad y puntos de venta exclusivos.</p>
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
