import heroImage from '../assets/workshop-hero.jpg';
import { SHOP_INFO } from '../data/shopData';
import './Hero.css';

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div>
          <span className="hero-badge">Experiencia Certificada</span>
          <h1 className="hero-title">
            Reparación automotriz honesta.{' '}
            <span className="hero-highlight">Sin conjeturas.</span>
          </h1>
          <p className="hero-subtitle">
            {SHOP_INFO.tagline} Desde diagnósticos de nivel de fábrica hasta frenos,
            alineación y mantenimiento rutinario; todo ello respaldado por una
            garantía de 3 años o 36,000 millas.
          </p>

          <div className="hero-actions">
            <a href="#booking" className="btn btn-primary">
              Programa una cita
            </a>
            <a href="#services" className="btn btn-secondary">
              Explora nuestros servicios
            </a>
          </div>

          <div className="hero-trust">
            <span className="hero-trust-item">
              <span className="hero-trust-dot" aria-hidden="true" />
              Inspecciones mediante fotografías digitales
            </span>
            <span className="hero-trust-item">
              <span className="hero-trust-dot" aria-hidden="true" />
              Presupuestos entregados por escrito de antemano
            </span>
            <span className="hero-trust-item">
              <span className="hero-trust-dot" aria-hidden="true" />
              Servicio rutinario realizado el mismo día
            </span>
          </div>
        </div>

        <div className="hero-media">
          <img
            src={heroImage}
            alt="Modern automotive repair bay with a sedan on a hydraulic lift"
            className="hero-image"
          />
          <div className="hero-caption">
            <span>
              <strong>Abierto días:</strong> Lun-Vier 8:00 AM – 6:00 PM
            </span>
            <span>Sábado 8:00 AM - 3:00 PM</span>
          </div>
        </div>
      </div>
    </section>
  );
}
