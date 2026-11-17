import { SHOP_STATS, TESTIMONIALS } from '../data/shopData';
import './AboutStats.css';

export function AboutStats() {
  return (
    <>
      <section className="stats-band" id="why-us" aria-label="Workshop highlights">
        <div className="container">
          <div className="stats-grid">
            {SHOP_STATS.map((stat) => (
              <div key={stat.label} className="stat-card">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="reviews">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Evaluación de clientes</span>
            <h2 className="section-title">Confianza por los conductores locales</h2>
            <p className="section-subtitle">
              Opiniones reales de propietarios de vehículos que valoran una comunicación clara
              y un trabajo bien hecho.
            </p>
          </div>

          <div className="reviews-grid">
            {TESTIMONIALS.map((item) => (
              <blockquote key={item.id} className="review-card">
                <div className="review-stars" aria-label={`${item.rating} out of 5 stars`}>
                  {'★'.repeat(item.rating)}
                </div>
                <p className="review-quote">“{item.quote}”</p>
                <footer className="review-author">
                  <strong>{item.author}</strong>
                  <span>{item.vehicle}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
