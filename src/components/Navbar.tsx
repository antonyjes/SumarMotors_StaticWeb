import { useState } from 'react';
import { SHOP_INFO } from '../data/shopData';
import './Navbar.css';
import logoImg from '../assets/logo.png';

const NAV_LINKS = [
  { label: 'Servicios', href: '#services' },
  { label: '¿Por qué nosotros?', href: '#why-us' },
  { label: 'Reseñas', href: '#reviews' },
  { label: 'Contacto', href: '#contact' },
];

export function Navbar() {
  // React state controls whether the mobile drawer is open or closed
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand" aria-label={SHOP_INFO.name}>
          <img src={logoImg} alt={`${SHOP_INFO.name} logo`} className='brand-logo' />
          <span className="brand-name">{SHOP_INFO.name}</span>
        </a>

        <nav
          className={`nav-links ${menuOpen ? 'is-open' : ''}`}
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#booking"
            className="btn btn-primary nav-cta"
            onClick={handleLinkClick}
          >
            Reservar servicio
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="menu-bar" />
          <span className="menu-bar" />
          <span className="menu-bar" />
        </button>
      </div>
    </header>
  );
}
