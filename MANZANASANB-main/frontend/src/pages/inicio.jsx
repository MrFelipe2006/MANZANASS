import React from 'react';
import '../assets/css/inicio.css';
import {
  SiteHeader,
  HeroSection,
  ServicesSection,
  MapSection,
  AboutSection,
  ContactSection,
  SiteFooter
} from '../Componentes/inicioController';

import instagram from '../assets/img/2111463.png';
import facebook from '../assets/img/5968764.png';
import bienestar from '../assets/img/bann-que-son-descrip-3_.jpg';
import educacion from '../assets/img/bann-que-son-descrip_.jpg';
import emprendimiento from '../assets/img/claudia.png';
import logo from '../assets/img/download-removebg-preview.png';

function Inicio() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  // Servicios
  const services = [
    {
      image: educacion,
      alt: "Educación",
      title: "Educación",
      description: "Cursos gratuitos para completar tu educación básica, media o técnica profesional."
    },
    {
      image: emprendimiento,
      alt: "Emprendimiento", 
      title: "Emprendimiento",
      description: "Asesoría para iniciar o fortalecer tu negocio, acceso a créditos y capacitación."
    },
    {
      image: bienestar,
      alt: "Bienestar",
      title: "Bienestar", 
      description: "Actividades recreativas, deportivas y culturales para tu descanso y recreación."
    }
  ];

  return (
    <div className='Iniciobody'>
      <SiteHeader logo={logo} scrollToSection={scrollToSection} />
      <HeroSection scrollToSection={scrollToSection} />
      <ServicesSection services={services} />
      <MapSection />
      <AboutSection />
      <ContactSection facebook={facebook} instagram={instagram} />
      <SiteFooter 
        logo={logo} 
        facebook={facebook} 
        instagram={instagram} 
        scrollToSection={scrollToSection} 
      />
    </div>
  );
}

export default Inicio;