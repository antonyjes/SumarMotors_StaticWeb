import { SHOP_INFO } from '../data/shopData';
import './Footer.css';
import logoImg from '../assets/logo.png';

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">
            <img src={logoImg} alt={`${SHOP_INFO.name} logo`} className='footer-logo' />
            <span>{SHOP_INFO.name}</span>
          </div>
          <p className="footer-tagline">{SHOP_INFO.tagline}</p>
        </div>

        <div>
          <h3 className="footer-heading">Ubicación &amp; Contacto</h3>
          <ul className="footer-list">
            <li>{SHOP_INFO.address}</li>
            <li>{SHOP_INFO.phone}</li>
            <li>{SHOP_INFO.email}</li>
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">Horario de atención</h3>
          <ul className="footer-list">
            {SHOP_INFO.hours.map((entry) => (
              <li key={entry.days} className="hours-row">
                <span>{entry.days}</span>
                <strong>{entry.time}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {SHOP_INFO.name}.
        </span>
      </div>
    </footer>
  );
}
