import React from 'react';
import { Link } from 'react-router-dom';

//Logo
export const Logo = ({ src, alt, title, className = "logo" }) => {
  return (
    <div className={className}>
      <img src={src} alt={alt} className={`${className}-img`} />
      <h1 className={`${className}-title`}>{title}</h1>
    </div>
  );
};

//Navegación Principal
export const NavLinks = ({ scrollToSection }) => {
  const navItems = [
    { id: 'hero', label: 'Inicio' },
    { id: 'servicios', label: 'Servicios' },
    { id: 'manzanas', label: 'Manzanas' },
    { id: 'nosotros', label: 'Sobre Nosotros' },
    { id: 'contacto', label: 'Contacto' }
  ];

  return (
    <div className="nav-links-container">
      <ul className="nav-links" role="menubar">
        {navItems.map((item) => (
          <li key={item.id} className="nav-item" role="none">
            <button 
              onClick={() => scrollToSection(item.id)} 
              className="nav-link" 
              role="menuitem"
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

//Botones de Autenticación
export const AuthButtons = () => {
  return (
    <div className="auth-buttons-container">
      <ul className="auth-buttons nav-menu" role="menu">
        <li className="auth-item" role="none">
          <Link to="/ingresar" className="login-btn auth-link" role="menuitem">
            Iniciar Sesión
          </Link>
        </li>
        <li className="auth-item" role="none">
          <Link to="/registrarse" className="register-btn auth-link" role="menuitem">
            Registrarse
          </Link>
        </li>
      </ul>
    </div>
  );
};

//Header Principal
export const SiteHeader = ({ logo, scrollToSection }) => {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Navegación principal">
        <Logo 
          src={logo} 
          alt="Logo Manzanas del Cuidado" 
          title="Manzanas del Cuidado"
        />
        <NavLinks scrollToSection={scrollToSection} />
        <AuthButtons />
      </nav>
    </header>
  );
};

//Botones del Hero
export const HeroButtons = ({ scrollToSection }) => {
  return (
    <div className="hero-buttons">
      <button 
        onClick={() => scrollToSection('servicios')} 
        className="btn btn-primary hero-button"
      >
        Conocer más
      </button>
      <button 
        onClick={() => scrollToSection('manzanas')} 
        className="btn btn-outline hero-button"
      >
        Ubicar manzanas
      </button>
    </div>
  );
};

//Sección Hero
export const HeroSection = ({ scrollToSection }) => {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-heading">
      <div className="hero-content">
        <h2 id="hero-heading" className="hero-title">
          Bienestar y apoyo para mujeres cuidadoras
        </h2>
        <p className="hero-description">
          Las Manzanas del Cuidado son espacios de la ciudad en los que se brinda tiempo y servicios gratuitos a las mujeres cuidadoras y a sus familias.
        </p>
        <HeroButtons scrollToSection={scrollToSection} />
      </div>
    </section>
  );
};

//Header de Sección
export const SectionHeader = ({ id, title, subtitle }) => {
  return (
    <div className="section-header">
      <h2 id={id} className="section-title">{title}</h2>
      <p className="section-subtitle">{subtitle}</p>
    </div>
  );
};

//Tarjeta de Servicio
export const ServiceCard = ({ image, alt, title, description }) => {
  return (
    <article className="service-card">
      <img src={image} alt={alt} className="service-image" />
      <div className="service-content">
        <h3 className="service-title">{title}</h3>
        <p className="service-description">{description}</p>
      </div>
    </article>
  );
};

//Sección de Servicios
export const ServicesSection = ({ services }) => {
  return (
    <section id="servicios" className="features" aria-labelledby="services-heading">
      <SectionHeader 
        id="services-heading"
        title="Nuestros Servicios"
        subtitle="Descubre todos los servicios gratuitos que tenemos para ti y tu familia"
      />
      <div className="services-grid">
        {services.map((service, index) => (
          <ServiceCard 
            key={index}
            image={service.image}
            alt={service.alt}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </section>
  );
};

//Mapa
export const MapFrame = () => {
  return (
    <div className="map-iframe-container">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7953.886069030175!2d-74.06825842137448!3d4.604223202993216!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9996ab64be87%3A0x866665ef9787eebb!2sManzana%20del%20Cuidado%20del%20Centro%20de%20Bogot%C3%A1!5e0!3m2!1ses!2sco!4v1747778387312!5m2!1ses!2sco"
        width="100%"
        height="100%"
        className="map-iframe"
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Mapa Manzana del Cuidado"
        aria-label="Mapa interactivo de Manzanas del Cuidado"
      />
    </div>
  );
};

//Overlay del Mapa
export const MapOverlay = () => {
  return (
    <div className="map-overlay">
      <h3 className="map-location-title">Manzana Central</h3>
      <address className="map-location-info">
        <p><strong>Localidad:</strong> Santa Fe</p>
        <p><strong>Dirección:</strong> Cra. 6 #14-98 Piso 4, Santa Fé, Bogotá, Cundinamarca</p>
        <p><strong>Servicios:</strong> Manzana del cuidado ubicada en la Oficina del Gobierno del Distrito</p>
      </address>
      <Link to="#" className="btn btn-primary map-link">Ver detalles</Link>
    </div>
  );
};

//Sección de Mapa
export const MapSection = () => {
  return (
    <section id="manzanas" className="map-section" aria-labelledby="map-heading">
      <div className="map-container">
        <SectionHeader 
          id="map-heading"
          title="Encuentra tu Manzana más cercana"
          subtitle="Ubica la manzana del cuidado más cercana a tu domicilio"
        />
        <div className="manzana-map">
          <MapFrame />
          <MapOverlay />
        </div>
      </div>
    </section>
  );
};

//Estadísticas
export const StatsGrid = ({ stats }) => {
  return (
    <div className="about-stats">
      {stats.map((stat, index) => (
        <div key={index} className="stat-item">
          <h4>{stat.number}</h4>
          <p>{stat.label}</p>
        </div>
      ))}
    </div>
  );
};

//Sección Sobre Nosotros
export const AboutSection = () => {
  const stats = [
    { number: "20+", label: "Manzanas en Bogotá" },
    { number: "50,000+", label: "Mujeres beneficiadas" },
    { number: "100+", label: "Servicios disponibles" }
  ];

  return (
    <section id="nosotros" className="about-section" aria-labelledby="about-heading">
      <SectionHeader 
        id="about-heading"
        title="Sobre Nosotros"
        subtitle="Conoce más sobre las Manzanas del Cuidado"
      />
      <div className="about-content">
        <div className="about-text">
          <h3>Nuestra Misión</h3>
          <p>
            Las Manzanas del Cuidado son espacios donde las mujeres que dedican su tiempo al cuidado de otros pueden acceder a servicios gratuitos y tiempo para ellas mismas.
          </p>
          <h3>Nuestra Visión</h3>
          <p>
            Crear una red de apoyo integral que reconozca y valore el trabajo de cuidado, proporcionando espacios de desarrollo personal y profesional para las mujeres cuidadoras.
          </p>
        </div>
        <StatsGrid stats={stats} />
      </div>
    </section>
  );
};

//Item de Contacto
export const ContactItem = ({ icon, label, children }) => {
  return (
    <div className="contact-item">
      {icon && <span className="contact-icon">{icon}</span>}
      {label && <strong>{label}</strong>}
      {typeof children === 'string' ? <p>{children}</p> : children}
    </div>
  );
};

//Redes Sociales
export const SocialLinks = ({ facebook, instagram, className = "social-links" }) => {
  return (
    <div className={className}>
      <a 
        href="https://www.facebook.com/groups/350023832768158" 
        className="social-icon" 
        target="_blank" 
        rel="noopener noreferrer" 
        aria-label="Facebook"
      >
        <img src={facebook} alt="" className="social-icon-img" />
      </a>
      <a 
        href="https://www.instagram.com/" 
        className="social-icon" 
        target="_blank" 
        rel="noopener noreferrer" 
        aria-label="Instagram"
      >
        <img src={instagram} alt="" className="social-icon-img" />
      </a>
    </div>
  );
};

//Sección de Contacto
export const ContactSection = ({ facebook, instagram }) => {
  return (
    <section id="contacto" className="contact-section" aria-labelledby="contact-heading">
      <SectionHeader 
        id="contact-heading"
        title="Contacto"
        subtitle="Ponte en contacto con nosotros"
      />
      <div className="contact-content">
        <div className="contact-info">
          <h3>Información de Contacto</h3>
          <ContactItem label="Dirección:">
            Alcaldía Mayor de Bogotá, Distrito Capital
          </ContactItem>
          <ContactItem label="Teléfono:">
            +57 1 381 3000
          </ContactItem>
          <ContactItem label="Email:">
            manzanasdelcuidado@bogota.gov.co
          </ContactItem>
          <ContactItem label="Horarios:">
            Lunes a Viernes: 8:00 AM - 5:00 PM
          </ContactItem>
        </div>
        <div className="social-media">
          <h3>Síguenos en Redes Sociales</h3>
          <SocialLinks facebook={facebook} instagram={instagram} />
        </div>
      </div>
    </section>
  );
};

//Wave SVG
export const FooterWave = () => {
  return (
    <div className="footer-wave">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
        <path 
          fill="var(--morado-oscuro)" 
          fillOpacity="1" 
          d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        />
      </svg>
    </div>
  );
};

//Sección del Footer
export const FooterSection = ({ title, children, className = "footer-section" }) => {
  return (
    <div className={className}>
      {title && <h4 className="footer-section-title">{title}</h4>}
      {children}
    </div>
  );
};

//Links del Footer
export const FooterLinks = ({ links, scrollToSection }) => {
  return (
    <ul className="footer-links">
      {links.map((link, index) => (
        <li key={index}>
          {link.action === 'scroll' ? (
            <button 
              onClick={() => scrollToSection(link.target)} 
              className="footer-link"
            >
              {link.label}
            </button>
          ) : (
            <Link to={link.target} className="footer-link">
              {link.label}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
};

//Principal del Footer
export const SiteFooter = ({ logo, facebook, instagram, scrollToSection }) => {
  const serviceLinks = [
    { label: 'Educación', action: 'scroll', target: 'servicios' },
    { label: 'Emprendimiento', action: 'scroll', target: 'servicios' },
    { label: 'Bienestar', action: 'scroll', target: 'servicios' },
    { label: 'Recreación', action: 'scroll', target: 'servicios' }
  ];

  const infoLinks = [
    { label: 'Sobre Nosotros', action: 'scroll', target: 'nosotros' },
    { label: 'Ubicar Manzanas', action: 'scroll', target: 'manzanas' },
    { label: 'Contacto', action: 'scroll', target: 'contacto' },
    { label: 'Iniciar Sesión', action: 'link', target: '/ingresar' }
  ];

  return (
    <footer className="site-footer" aria-label="Pie de página">
      <FooterWave />
      
      <div className="footer-content">
        <div className="footer-main">
          <FooterSection>
            <Logo 
              src={logo} 
              alt="Logo Manzanas del Cuidado" 
              title="Manzanas del Cuidado"
              className="footer-logo"
            />
            <p className="footer-description">
              Espacios de bienestar y desarrollo para mujeres cuidadoras en Bogotá. 
              Brindamos servicios gratuitos y tiempo de calidad para el autocuidado.
            </p>
            <div className="footer-social">
              <h4>Síguenos</h4>
              <SocialLinks facebook={facebook} instagram={instagram} />
            </div>
          </FooterSection>

          <FooterSection title="Servicios">
            <FooterLinks links={serviceLinks} scrollToSection={scrollToSection} />
          </FooterSection>

          <FooterSection title="Información">
            <FooterLinks links={infoLinks} scrollToSection={scrollToSection} />
          </FooterSection>

          <FooterSection title="Contacto">
            <div className="footer-contact">
              <ContactItem icon="📍">Alcaldía Mayor de Bogotá</ContactItem>
              <ContactItem icon="📞">+57 1 381 3000</ContactItem>
              <ContactItem icon="✉️">manzanasdelcuidado@bogota.gov.co</ContactItem>
              <ContactItem icon="🕒">Lun - Vie: 8:00 AM - 5:00 PM</ContactItem>
            </div>
          </FooterSection>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              &copy; 2025 <strong>Las Manzanas del Cuidado</strong>. Todos los derechos reservados.
            </p>
            <div className="footer-bottom-links">
              <Link to="/" className="footer-bottom-link">Política de Privacidad</Link>
              <span className="separator">•</span>
              <Link to="/" className="footer-bottom-link">Términos de Uso</Link>
              <span className="separator">•</span>
              <Link to="/" className="footer-bottom-link">Mapa del Sitio</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
