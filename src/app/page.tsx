"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";

const AGE_STORAGE_KEY = "montanaAgeVerified";

// Video fuera de la primera pantalla: no se descarga hasta que está cerca
function LazyVideo({
  src,
  poster,
  className,
  title,
  label,
}: {
  src: string;
  poster: string;
  className: string;
  title: string;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Si el navegador impide la reproducción automática, queda el poster
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      title={title}
      aria-label={label}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

// Componente para números animados (el HTML inicial ya trae el valor final)
function AnimatedNumber({ value, label }: { value: string; label: string }) {
  const target = parseInt(value.replace(/\D/g, ""), 10);
  const isAnimated = !isNaN(target) && /[+%]/.test(value);
  const [count, setCount] = useState(target);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !isAnimated) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const duration = 2000;
    const steps = 60;
    let timer: ReturnType<typeof setInterval> | undefined;

    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();

      let step = 0;
      timer = setInterval(() => {
        step += 1;
        setCount(Math.floor((target * step) / steps));
        if (step >= steps) clearInterval(timer);
      }, duration / steps);
    });

    observer.observe(element);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [isAnimated, target]);

  return (
    <div className="stat-item" ref={ref}>
      <span className="stat-value">
        {value.includes("+") ? `${count}+` : value.includes("%") ? `${count}%` : value}
      </span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

// Componente para rotar imágenes
function RotatingImages({ images, alt }: { images: string[]; alt: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000); // Cambia cada 3 segundos

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div style={{
      width: "100%",
      height: "250px",
      position: "relative",
      borderRadius: "8px",
      overflow: "hidden"
    }}>
      {images.map((image, index) => (
        <Image
          key={image}
          src={image}
          alt={`${alt} - ${index + 1}`}
          fill
          style={{
            objectFit: "cover",
            borderRadius: "8px",
            opacity: index === currentIndex ? 1 : 0,
            transition: "opacity 0.8s ease-in-out",
            position: "absolute"
          }}
        />
      ))}
    </div>
  );
}

// Componente VideoSlider para alternar videos
function VideoSlider() {
  const [activeVideo, setActiveVideo] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video1 = video1Ref.current;
    const video2 = video2Ref.current;

    if (!video1 || !video2) return;

    // Iniciar con video 1, video 2 pausado
    video2.pause();

    const handleVideo1End = () => {
      setActiveVideo(1);
      video1.pause();
      video2.currentTime = 0;
      video2.play();
    };

    const handleVideo2End = () => {
      setActiveVideo(0);
      video2.pause();
      video1.currentTime = 0;
      video1.play();
    };

    video1.addEventListener("ended", handleVideo1End);
    video2.addEventListener("ended", handleVideo2End);

    return () => {
      video1.removeEventListener("ended", handleVideo1End);
      video2.removeEventListener("ended", handleVideo2End);
    };
  }, []);

  const handleMouseEnter = () => {
    setIsHovered(true);
    const video1 = video1Ref.current;
    const video2 = video2Ref.current;
    if (activeVideo === 0 && video1) video1.pause();
    if (activeVideo === 1 && video2) video2.pause();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    const video1 = video1Ref.current;
    const video2 = video2Ref.current;
    if (activeVideo === 0 && video1) video1.play();
    if (activeVideo === 1 && video2) video2.play();
  };

  return (
    <div
      className="hero__video-slider"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="video-indicator">
        <span className={`indicator-dot ${activeVideo === 0 ? "active" : ""}`}></span>
        <span className={`indicator-dot ${activeVideo === 1 ? "active" : ""}`}></span>
      </div>
      <video
        ref={video1Ref}
        className={`hero__video ${activeVideo === 0 ? "active" : ""}`}
        autoPlay
        muted
        playsInline
      >
        <source src="/presentacion.mp4" type="video/mp4" />
      </video>
      <video
        ref={video2Ref}
        className={`hero__video ${activeVideo === 1 ? "active" : ""}`}
        muted
        playsInline
      >
        <source src="/presentacion2.mp4" type="video/mp4" />
      </video>
      {isHovered && (
        <div className="video-pause-overlay">
          <span>Pausado</span>
        </div>
      )}
    </div>
  );
}

const navLinks = [
  { href: "#hero", label: "Inicio" },
  { href: "#origen", label: "Origen" },
  { href: "#coleccion", label: "Colección" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#presencia", label: "Presencia" },
  { href: "#contacto", label: "Contacto", cta: true },
];

const productBottles = [
  {
    year: "3 Años",
    name: "Montana Rum 3A",
    description:
      "Blend joven con carácter. Notas de caña fresca, vainilla suave y un toque de roble caribeño.",
    image: "/ron3a.png",
    url: "/productos/montana-rum-3-anos",
  },
  {
    year: "4 Años",
    name: "Montana Rum 4A",
    description:
      "Maduración extendida en barricas selectas. Especias cálidas, miel oscura y final persistente.",
    image: "/ron4a.png",
    url: "/productos/montana-rum-4-anos",
  },
  {
    year: "5 Años",
    name: "Montana Rum 5A",
    description:
      "Nuestra expresión insignia. Complejidad de seis islas, refinamiento británico, alma caribeña.",
    image: "/ron5a.png",
    url: "/productos/montana-rum-5-anos",
  },
];

const experienceCards = [
  {
    number: "01",
    title: "Selección de Islas",
    description:
      "Rones de Barbados, Trinidad, Jamaica y otras islas del Caribe, cada uno aportando su carácter único al blend final.",
  },
  {
    number: "02",
    title: "Influencia Británica",
    description:
      "Protocolos de maduración y ensamblaje bajo estándares británicos que garantizan consistencia y excelencia en cada botella.",
  },
  {
    number: "03",
    title: "Producción en Filiales",
    description:
      "Red de destilerías y filiales que permiten controlar cada etapa del proceso, desde la caña hasta tu copa.",
  },
];

const presenceSites = [
  {
    country: "Caribe",
    type: "Destilería Principal",
    detail: "Donde nace cada gota. Centro de operaciones y laboratorio de blends desde 2012.",
    image: "/desti.jpeg",
  },
  {
    country: "Reino Unido",
    type: "Influencia & Estándares",
    detail: "Supervisión de calidad y protocolos de maduración bajo la escuela británica.",
    image: "/estandares.jpeg",
    images: ["/influ1.jpeg", "/influ2.jpeg"], // Array de imágenes para rotación
  },
  {
    country: "Latinoamérica",
    type: "Franquicias",
    detail: "Sedes administrativas y comerciales expandiendo la experiencia Montana.",
    image: "/franqui.jpeg",
  },
  {
    country: "Europa",
    type: "Distribución",
    detail: "Operaciones de exportación y alianzas estratégicas con bares premium.",
    image: "/distri.jpeg",
  },
];

const statsData = [
  { value: "2012", label: "Año de fundación" },
  { value: "6+", label: "Islas del Caribe" },
  { value: "100%", label: "Ron Premium" },
];

const socialLinks = [
  { name: "Instagram", url: "https://www.instagram.com/ronmontana.pe", icon: "instagram" },
  { name: "TikTok", url: "https://www.tiktok.com/@montanarum", icon: "tiktok" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ageGateOpen, setAgeGateOpen] = useState(true);

  useEffect(() => {
    try {
      const verified = localStorage.getItem(AGE_STORAGE_KEY) === "true";
      if (verified) {
        setAgeGateOpen(false);
      }
    } catch (error) {
      console.warn("No se pudo leer la verificación de edad.", error);
    }
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-animate]");
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || ageGateOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, ageGateOpen]);

  // Efecto Parallax para el video
  useEffect(() => {
    const handleScroll = () => {
      const hero = document.querySelector(".hero__visual");
      if (hero) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;
        (hero as HTMLElement).style.transform = `translateY(${rate}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAgeConfirm = () => {
    try {
      localStorage.setItem(AGE_STORAGE_KEY, "true");
    } catch (error) {
      console.warn("No se pudo guardar la verificación.", error);
    }
    setAgeGateOpen(false);
  };

  const handleAgeDeny = () => {
    alert("Montana Rum es solo para mayores de edad. Vuelve pronto.");
  };

  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* Age Gate */}
      {ageGateOpen && (
        <div className="age-gate" role="dialog" aria-modal="true">
          <div className="age-gate__panel">
            <Image
              className="age-gate__logo"
              src="/logo1.png"
              alt="Montana Rum logo"
              width={120}
              height={120}
              priority
            />
            <p>¿Eres mayor de edad?</p>
            <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
              Debes ser mayor de edad para ingresar
            </p>
            <div className="age-gate__actions">
              <button className="btn btn--primary" onClick={handleAgeConfirm}>
                Sí, soy mayor
              </button>
              <button className="btn btn--ghost" onClick={handleAgeDeny}>
                No
              </button>
            </div>
            <span className="age-gate__note">
              Bebe con responsabilidad.
            </span>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="site-header">
        <div className="site-header__inner">
          <a className="brand" href="#hero" aria-label="Inicio">
            <Image
              src="/logo2.png"
              alt="Montana Rum - Logo Ron premium del Caribe"
              width={100}
              height={40}
              priority
            />
          </a>
          <nav className={`site-nav ${menuOpen ? "is-open" : ""}`} aria-label="Principal">
            {navLinks.map((link) =>
              link.cta ? (
                <a
                  key={link.href}
                  href={link.href}
                  className="btn btn--primary btn--small"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              )
            )}
          </nav>
          <button
            className="menu-toggle"
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section id="hero" className="hero">
          {/* Hashtags Verticales */}
          <div className="hashtags-vertical">
            <div className="hashtags-track">
              <span className="hashtag">#MontanaNights</span>
              <span className="hashtag">#RonDeLaNoche</span>
              <span className="hashtag">#AfterDark</span>
              <span className="hashtag">#UrbanNights</span>
              <span className="hashtag">#NightPremium</span>
              <span className="hashtag">#CaribbeanVibes</span>
              <span className="hashtag">#Nocturnal</span>
              <span className="hashtag">#CityLights</span>
              <span className="hashtag">#MontanaMoment</span>
              <span className="hashtag">#NightMode</span>
              <span className="hashtag">#AfterHours</span>
              <span className="hashtag">#UrbanElegance</span>
              {/* Duplicados para loop infinito */}
              <span className="hashtag">#MontanaNights</span>
              <span className="hashtag">#RonDeLaNoche</span>
              <span className="hashtag">#AfterDark</span>
              <span className="hashtag">#UrbanNights</span>
            </div>
          </div>
          <div className="hero__bg">
            <div className="hero__bg-gradient" />
          </div>

          <div className="hero__content">
            <div className="hero__copy" data-animate>
              <span className="hero__tagline">Caribbean Premium Rum</span>
              <h1 className="hero__title">
                <span className="hero__brand">Ron Montana</span>{" "}
                <span className="hero__typewriter">Enjoy and</span>{" "}
                <span className="accent neon-glow">shine!</span>
              </h1>
              <div className="hero__hashtag-title">
                <span className="hashtag-title">#RUMNIGHT</span>
                <span className="hashtag-title">#GANSTERPARTY</span>
              </div>
              <p className="hero__subtitle">
                Un blend premium que une la elegancia con la actitud.
                Ron Montana de carácter refinado y esencia urbana, creado para
                quienes dejan huella con su estilo y disfrutan cada momento sin límites.
              </p>
              <div className="hero__actions">
                <a className="btn btn--primary btn--hero-cta" href="#coleccion">
                  Descubrir
                </a>
                <a className="btn btn--ghost" href="#origen">
                  Nuestra Historia
                </a>
              </div>
            </div>

            <div className="hero__visual" data-animate data-delay="2">
              <div className="hero__video-container">
                <video
                  className="hero__video"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="/presentacion2-poster.jpg"
                  title="Montana Rum - Video promocional"
                  aria-label="Video promocional de Montana Rum"
                >
                  <source src="/presentacion2.mp4" type="video/mp4" />
                </video>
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

        {/* Pasarela de Fotos */}
        <section className="pasarela">
          <div className="pasarela__track">
            <div className="pasarela__slide">
              <Image src="/pasarela1.JPEG" alt="Montana Rum Lifestyle" width={600} height={400} />
            </div>
            <div className="pasarela__slide">
              <Image src="/pasarela2.jpeg" alt="Montana Rum Experience" width={600} height={400} />
            </div>
            <div className="pasarela__slide">
              <Image src="/pasarela3.jpg" alt="Montana Rum Culture" width={600} height={400} />
            </div>
            <div className="pasarela__slide">
              <Image src="/pasarela4.jpeg" alt="Montana Rum Nights" width={600} height={400} />
            </div>
            {/* Duplicadas para loop continuo */}
            <div className="pasarela__slide">
              <Image src="/pasarela1.JPEG" alt="Montana Rum Lifestyle" width={600} height={400} />
            </div>
            <div className="pasarela__slide">
              <Image src="/pasarela2.jpeg" alt="Montana Rum Experience" width={600} height={400} />
            </div>
            <div className="pasarela__slide">
              <Image src="/pasarela3.jpg" alt="Montana Rum Culture" width={600} height={400} />
            </div>
            <div className="pasarela__slide">
              <Image src="/pasarela4.jpeg" alt="Montana Rum Nights" width={600} height={400} />
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="stats-bar">
          <div className="container">
            <div className="stats-grid">
              {statsData.map((stat) => (
                <AnimatedNumber key={stat.label} value={stat.value} label={stat.label} />
              ))}
            </div>
          </div>
        </section>

        {/* Origen / Historia */}
        <section id="origen" className="section-origin">
          <div className="container">
            <div className="origin-content">
              <div className="origin-text" data-animate>
                <span className="eyebrow">Nuestra Historia</span>
                <h2>Donde el Caribe se encuentra con la tradición británica</h2>
                <p className="lead">
                  En 2012, nació una visión: crear un ron que capturara la esencia
                  de las mejores islas del Caribe, refinado bajo los más altos
                  estándares de la escuela británica.
                </p>
                <p>
                  Ron Montana es el resultado de mezclar rones excepcionales de
                  diversas islas caribeñas —Barbados, Trinidad, Jamaica y más—
                  en nuestras filiales de producción. Cada botella de ron Montana cuenta la
                  historia de un proceso artesanal que combina tradición tropical
                  con precisión europea.
                </p>
                <p>
                  Hoy, con sedes administrativas y franquicias en varios países,
                  llevamos el espíritu del Caribe a cada rincón del mundo.
                </p>
              </div>
              <div className="origin-visual" data-animate data-delay="2">
                <LazyVideo
                  className="origin-video"
                  src="/presentacion.mp4"
                  poster="/presentacion-poster.jpg"
                  title="Montana Rum - Historia y origen"
                  label="Video sobre la historia de Montana Rum"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Slogan Break */}
        <section className="slogan-section">
          <div className="container">
            <div className="slogan-with-pasarela" data-animate>
              {/* Pasarela Izquierda */}
              <div className="slogan-pasarela-vertical">
                <div className="slogan-pasarela-vertical__track">
                  <div className="slogan-pasarela-vertical__slide">
                    <Image src="/diviertete1.JPEG" alt="Montana Rum - Ron premium del Caribe disfrutando" width={200} height={300} />
                  </div>
                  <div className="slogan-pasarela-vertical__slide">
                    <Image src="/diviertete2.JPEG" alt="Montana Rum - Experiencia premium de ron caribeño" width={200} height={300} />
                  </div>
                  <div className="slogan-pasarela-vertical__slide">
                    <Image src="/diviertete1.JPEG" alt="Montana Rum - Ron premium del Caribe disfrutando" width={200} height={300} />
                  </div>
                  <div className="slogan-pasarela-vertical__slide">
                    <Image src="/diviertete2.JPEG" alt="Montana Rum - Experiencia premium de ron caribeño" width={200} height={300} />
                  </div>
                </div>
              </div>

              {/* Slogan Centro */}
              <blockquote className="slogan">
                Rebeldía pura, sé parte de <span className="accent neon-subtle">Montana</span>
              </blockquote>

              {/* Pasarela Derecha */}
              <div className="slogan-pasarela-vertical">
                <div className="slogan-pasarela-vertical__track">
                  <div className="slogan-pasarela-vertical__slide">
                    <Image src="/diviertete1.JPEG" alt="Montana Rum - Ron premium del Caribe disfrutando" width={200} height={300} />
                  </div>
                  <div className="slogan-pasarela-vertical__slide">
                    <Image src="/diviertete2.JPEG" alt="Montana Rum - Experiencia premium de ron caribeño" width={200} height={300} />
                  </div>
                  <div className="slogan-pasarela-vertical__slide">
                    <Image src="/diviertete1.JPEG" alt="Montana Rum - Ron premium del Caribe disfrutando" width={200} height={300} />
                  </div>
                  <div className="slogan-pasarela-vertical__slide">
                    <Image src="/diviertete2.JPEG" alt="Montana Rum - Experiencia premium de ron caribeño" width={200} height={300} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Colección */}
        <section id="coleccion" className="collection-section-neon">
          {/* Rayos de neón decorativos */}
          <div className="neon-rays">
            <div className="neon-ray ray-1"></div>
            <div className="neon-ray ray-2"></div>
            <div className="neon-ray ray-3"></div>
            <div className="neon-ray ray-4"></div>
          </div>

          <div className="container">
            <div className="section-header center" data-animate>
              <span className="eyebrow">La Colección</span>
              <h2 className="neon-title-glow">Tres expresiones, infinitas posibilidades</h2>
              <p>
                Cada botella de ron Montana representa años de maduración,
                blends cuidadosamente seleccionados y el carácter único del Caribe.
              </p>
            </div>

            <div className="collection-carousel-wrapper">
              <div className="collection-carousel">
                {/* Duplicar botellas para loop infinito */}
                {[...productBottles, ...productBottles].map((bottle, index) => (
                  <div
                    className="collection-carousel__item"
                    key={`${bottle.name}-${index}`}
                    aria-hidden={index >= productBottles.length || undefined}
                  >
                    <Link
                      href={bottle.url}
                      className="collection-card neon-card"
                      tabIndex={index >= productBottles.length ? -1 : undefined}
                    >
                      <div className="neon-card-glow"></div>
                      <div className="collection-card__media">
                        <div className="bottle-neon-effect"></div>
                        <div className="bottle-neon-frame">
                          <Image
                            src={bottle.image}
                            alt={bottle.name}
                            width={280}
                            height={500}
                            style={{ width: "auto", height: "320px", margin: "0 auto", position: "relative", zIndex: 2 }}
                          />
                        </div>
                      </div>
                      <div className="collection-card__body">
                        <span className="collection-card__year neon-year">{bottle.year}</span>
                        <h3 className="neon-card-title">{bottle.name}</h3>
                        <p>{bottle.description}</p>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experiencia / Proceso */}
        <section id="experiencia" className="section-experience">
          <div className="container">
            <div className="section-header" data-animate>
              <span className="eyebrow">El Proceso</span>
              <h2>Lo que nos hace únicos</h2>
            </div>

            <div className="experience-grid">
              {experienceCards.map((card, index) => (
                <article
                  className="experience-card"
                  key={card.number}
                  data-animate
                  data-delay={index + 1}
                >
                  <span className="experience-number">{card.number}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>

            {/* Banner Consumo Responsable */}
            <div className="responsibility-banner" style={{ marginTop: "3rem", marginBottom: 0 }}>
              <div className="responsibility-track">
                <span>Tomar bebidas alcohólicas en exceso es dañino</span>
                <span>Consumo responsable</span>
                <span>Tomar bebidas alcohólicas en exceso es dañino</span>
                <span>Consumo responsable</span>
                <span>Tomar bebidas alcohólicas en exceso es dañino</span>
                <span>Consumo responsable</span>
              </div>
            </div>

            {/* Pasarela de Fotos */}
            <div className="pasarela" style={{ marginTop: "2rem" }}>
              <div className="pasarela__track">
                <div className="pasarela__slide">
                  <Image src="/pasarela1.JPEG" alt="Montana Rum Lifestyle" width={600} height={400} />
                </div>
                <div className="pasarela__slide">
                  <Image src="/pasarela2.jpeg" alt="Montana Rum Experience" width={600} height={400} />
                </div>
                <div className="pasarela__slide">
                  <Image src="/pasarela3.jpg" alt="Montana Rum Culture" width={600} height={400} />
                </div>
                <div className="pasarela__slide">
                  <Image src="/pasarela4.jpeg" alt="Montana Rum Nights" width={600} height={400} />
                </div>
                {/* Duplicadas para loop continuo */}
                <div className="pasarela__slide">
                  <Image src="/pasarela1.JPEG" alt="Montana Rum Lifestyle" width={600} height={400} />
                </div>
                <div className="pasarela__slide">
                  <Image src="/pasarela2.jpeg" alt="Montana Rum Experience" width={600} height={400} />
                </div>
                <div className="pasarela__slide">
                  <Image src="/pasarela3.jpg" alt="Montana Rum Culture" width={600} height={400} />
                </div>
                <div className="pasarela__slide">
                  <Image src="/pasarela4.jpeg" alt="Montana Rum Nights" width={600} height={400} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Segundo Slogan */}
        <section className="slogan-section dark">
          <div className="container">
            <div className="slogan-with-pasarela" data-animate>
              {/* Pasarela Izquierda */}
              <div className="slogan-pasarela-vertical">
                <div className="slogan-pasarela-vertical__track">
                  <div className="slogan-pasarela-vertical__slide">
                    <Image src="/botellita.jpg" alt="Botella Montana Rum - Ron premium del Caribe" width={200} height={300} />
                  </div>
                  <div className="slogan-pasarela-vertical__slide">
                    <Image src="/botellita2.jpg" alt="Montana Rum botella - Ron Montana premium" width={200} height={300} />
                  </div>
                  <div className="slogan-pasarela-vertical__slide">
                    <Image src="/botellita.jpg" alt="Botella Montana Rum - Ron premium del Caribe" width={200} height={300} />
                  </div>
                  <div className="slogan-pasarela-vertical__slide">
                    <Image src="/botellita2.jpg" alt="Montana Rum botella - Ron Montana premium" width={200} height={300} />
                  </div>
                </div>
              </div>

              {/* Slogan Centro */}
              <blockquote className="slogan">
                ENCIENDE LA NOCHE CON <span className="accent neon-subtle">RON MONTANA</span>!
              </blockquote>

              {/* Pasarela Derecha */}
              <div className="slogan-pasarela-vertical">
                <div className="slogan-pasarela-vertical__track">
                  <div className="slogan-pasarela-vertical__slide">
                    <Image src="/botellita.jpg" alt="Botella Montana Rum - Ron premium del Caribe" width={200} height={300} />
                  </div>
                  <div className="slogan-pasarela-vertical__slide">
                    <Image src="/botellita2.jpg" alt="Montana Rum botella - Ron Montana premium" width={200} height={300} />
                  </div>
                  <div className="slogan-pasarela-vertical__slide">
                    <Image src="/botellita.jpg" alt="Botella Montana Rum - Ron premium del Caribe" width={200} height={300} />
                  </div>
                  <div className="slogan-pasarela-vertical__slide">
                    <Image src="/botellita2.jpg" alt="Montana Rum botella - Ron Montana premium" width={200} height={300} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Galería */}
        <section id="galeria" className="gallery-section">
          <div className="container">
            <div className="section-header center" data-animate>
              <span className="eyebrow">Galería</span>
              <h2>Momentos Montana</h2>
              <p>
                Una selección de imágenes que capturan la esencia de Ron Montana en acción.
              </p>
            </div>

            <div className="gallery-grid" data-animate data-delay="2">
              {[
                "/galeria1.PNG",
                "/galeria2.PNG",
                "/galeria3.PNG",
                "/galeria4.PNG",
                "/galeria5.PNG",
                "/galeria6.PNG",
              ].map((src, index) => (
                <div className="gallery-grid__item" key={src}>
                  <Image
                    src={src}
                    alt={`Galería Ron Montana ${index + 1}`}
                    width={400}
                    height={250}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Presencia Global */}
        <section id="presencia">
          <div className="container">
            <div className="section-header center" data-animate>
              <span className="eyebrow">Presencia Global</span>
              <h2>Del Caribe al mundo</h2>
              <p>
                Desde nuestra destilería hasta sedes en múltiples continentes,
                el ron Montana conecta culturas a través del sabor.
              </p>
            </div>

            <div className="presence-layout">
              <div className="presence-grid-2x2">
                {presenceSites.map((site, index) => (
                  <article
                    className="presence-card"
                    key={site.country}
                    data-animate
                    data-delay={index + 1}
                    style={{ display: "flex", flexDirection: "column", height: "100%" }}
                  >
                    <div style={{ flex: "1 1 auto", minHeight: "120px" }}>
                      <span className="presence-card__type">{site.type}</span>
                      <h3>{site.country}</h3>
                      <p>{site.detail}</p>
                    </div>
                    {site.images && site.images.length > 0 ? (
                      <div style={{
                        width: "100%",
                        marginTop: "auto",
                        flexShrink: 0
                      }}>
                        <RotatingImages
                          images={site.images}
                          alt={`${site.country} - ${site.type}`}
                        />
                      </div>
                    ) : site.image ? (
                      <div className="presence-card__image" style={{
                        width: "100%",
                        height: "250px",
                        marginTop: "auto",
                        borderRadius: "8px",
                        overflow: "hidden",
                        position: "relative",
                        flexShrink: 0
                      }}>
                        <Image
                          src={site.image}
                          alt={`${site.country} - ${site.type}`}
                          fill
                          style={{
                            objectFit: "cover",
                            borderRadius: "8px"
                          }}
                        />
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>

              {/* Video Global */}
              <div className="presence-video-wrapper" data-animate data-delay="4">
                <LazyVideo
                  className="presence-video"
                  src="/global.mp4"
                  poster="/global-poster.jpg"
                  title="Montana Rum - Presencia global"
                  label="Video sobre la presencia global de Montana Rum"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Redes Sociales */}
        <section className="social-section">
          <div className="container">
            <div className="section-header center" data-animate>
              <span className="eyebrow">Síguenos</span>
              <h2>Conecta con Ron Montana</h2>
              <p>
                Únete a nuestra comunidad y descubre contenido exclusivo,
                eventos y experiencias detrás de escena.
              </p>
            </div>
            <div className="social-grid-enhanced" data-animate data-delay="2">
              {/* Instagram Card */}
              <div className="social-embed-card">
                <div className="social-embed-header">
                  <div className="social-embed-icon instagram-icon">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </div>
                  <div className="social-embed-info">
                    <h3>@ronmontana.pe</h3>
                    <p>Síguenos en Instagram</p>
                  </div>
                </div>
                <div className="social-embed-preview">
                  <iframe
                    src="https://www.instagram.com/ronmontana.pe/embed"
                    width="100%"
                    height="500"
                    frameBorder="0"
                    scrolling="no"

                    style={{ borderRadius: '8px', border: 'none', background: 'transparent' }}
                    title="Instagram Feed"
                  />
                </div>
                <a
                  href="https://www.instagram.com/ronmontana.pe"
                  className="social-embed-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver perfil completo en Instagram →
                </a>
              </div>

              {/* TikTok Card */}
              <div className="social-embed-card">
                <div className="social-embed-header">
                  <div className="social-embed-icon tiktok-icon">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  </div>
                  <div className="social-embed-info">
                    <h3>@montanarum</h3>
                    <p>Síguenos en TikTok</p>
                  </div>
                </div>
                <div className="social-embed-preview tiktok-preview">
                  <div className="tiktok-preview-content">
                    <div className="tiktok-preview-icon">
                      <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                      </svg>
                    </div>
                    <h4>Descubre nuestro contenido</h4>
                    <p>Videos exclusivos, detrás de escena y más contenido sobre Montana Rum</p>
                    <div className="tiktok-stats">
                      <div className="tiktok-stat-item">
                        <span className="stat-icon">🎬</span>
                        <span>Videos exclusivos</span>
                      </div>
                      <div className="tiktok-stat-item">
                        <span className="stat-icon">🔥</span>
                        <span>Contenido fresco</span>
                      </div>
                    </div>
                  </div>
                  <div className="tiktok-preview-overlay">
                    <div className="play-button">
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="white">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <a
                  href="https://www.tiktok.com/@montanarum"
                  className="social-embed-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver perfil completo en TikTok →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CTA / Contacto */}
        <section id="contacto" className="contact-section">
          <div className="container">
            <div className="contact-wrapper">
              <div className="contact-info" data-animate>
                <span className="eyebrow">Contacto</span>
                <h2>¿Listo para la experiencia Montana?</h2>
                <p className="contact-lead">
                  Distribuidores, bares, eventos privados o simplemente
                  quieres saber más. Estamos aquí para ti.
                </p>
                <div className="contact-details">
                  <div className="contact-item">
                    <span className="contact-label">Email</span>
                    <a href="mailto:montanarum2025@gmail.com" className="contact-value">
                      montanarum2025@gmail.com
                    </a>
                  </div>


                </div>
              </div>
              <div className="contact-form-wrapper" data-animate data-delay="2">
                <form className="cta-form" onSubmit={(e) => e.preventDefault()}>
                  <label>
                    Nombre completo
                    <input type="text" name="nombre" placeholder="Tu nombre" required />
                  </label>
                  <label>
                    Email
                    <input type="email" name="email" placeholder="tu@email.com" required />
                  </label>
                  <label>
                    Teléfono
                    <input type="tel" name="telefono" placeholder="+51 999 999 999" />
                  </label>
                  <label>
                    Interés
                    <select name="interes" aria-label="Interés">
                      <option value="">¿Qué te interesa?</option>
                      <option value="distribucion">Distribución</option>
                      <option value="bares">Bares & Restaurantes</option>
                      <option value="eventos">Eventos Privados</option>
                      <option value="colaboraciones">Colaboraciones</option>
                      <option value="prensa">Prensa & Media</option>
                      <option value="otro">Otro</option>
                    </select>
                  </label>
                  <label>
                    Mensaje
                    <textarea
                      name="mensaje"
                      rows={5}
                      placeholder="Cuéntanos sobre tu proyecto, evento o consulta..."
                    />
                  </label>
                  <button className="btn btn--primary" type="submit">
                    Enviar mensaje
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="site-footer__inner">
            <div className="site-footer__brand">
              <Image src="/logo2.png" alt="Montana Rum - Logo Ron premium del Caribe" width={120} height={60} />
              <p>Ron Montana premium del Caribe con influencia británica. Bebe con responsabilidad.</p>
              <div className="footer-social">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    className="footer-social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
            <div className="site-footer__nav">
              <div className="footer-nav-group">
                <h4>Producto</h4>
                <a href="#coleccion">Colección</a>
                <a href="#experiencia">El Proceso</a>
                <a href="#origen">Nuestra Historia</a>
              </div>
              <div className="footer-nav-group">
                <h4>Empresa</h4>
                <a href="#presencia">Presencia Global</a>
                <a href="#contacto">Contacto</a>
                <a href="#">Distribuidores</a>
              </div>
              <div className="footer-nav-group">
                <h4>Legal</h4>
                <a href="#">Privacidad</a>
                <a href="#">Términos</a>
                <a href="#">Cookies</a>
              </div>
            </div>
          </div>
          <div className="site-footer__bottom">
            <span>© {currentYear} Montana Rum. Todos los derechos reservados.</span>
            <span className="footer-age">Solo para mayores de edad</span>
          </div>
        </div>
      </footer>
    </>
  );
}
