import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';
import logo from '../assets/enginuitylogo.png';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/impact', label: 'Impact' },
    { to: '/united-nations', label: 'United Nations' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/siblings-keeper', label: 'Siblings Keeper' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="navbar" aria-label="Primary navigation">
      <div className="nav-content">
        <NavLink to="/" className="logo">
          <img src={logo} alt="Enginuity logo" className="logo-img" />
          <span>Enginuity</span>
        </NavLink>
        <button
          className="mobile-toggle"
          aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(v => !v)}
        >
          <span className="hamburger" aria-hidden="true"></span>
        </button>

        <ul className={`nav-links ${mobileOpen ? 'open' : ''}`}>
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
