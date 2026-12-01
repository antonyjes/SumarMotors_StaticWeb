import { useState } from 'react';
import {
  SERVICE_CATEGORIES,
  type ServiceCategory,
  type ServiceItem,
} from '../data/shopData';
import './Services.css';

interface ServiceCardProps {
  service: ServiceItem;
}

interface ServicesProps {
  services: ServiceItem[];
}

function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="service-card">
      <div className="service-card-top">
        <span className="service-category">{service.category}</span>
        {service.popular && <span className="service-popular">Popular</span>}
      </div>

      <h3 className="service-title">{service.title}</h3>
      <p className="service-desc">{service.description}</p>

      <div className="service-meta">
        <div>
          <span className="meta-label">Precio estimado</span>
          <strong className="meta-value">{service.priceRange}</strong>
        </div>
        <div>
          <span className="meta-label">Tiempo aproximado</span>
          <strong className="meta-value">{service.turnaround}</strong>
        </div>
      </div>

      <a href="#booking" className="service-link">
        Solicita presupuesto →
      </a>
    </article>
  );
}

export function Services({ services }: ServicesProps ) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('Todo');

  const filteredServices =
    activeCategory === 'Todo'
      ? services
      : services.filter((service) => service.category === activeCategory);

  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Que ofrecemos</span>
          <h2 className="section-title">Atención integral en cada kilómetro</h2>
          <p className="section-subtitle">
            Filtra por categoría para explorar nuestras reparaciones más frecuentes, 
            los plazos de entrega y los rangos de precios transparentes.
          </p>
        </div>

        <div
          className="filter-bar"
          role="tablist"
          aria-label="Filter services by category"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-pill ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="services-grid">
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}