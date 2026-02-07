import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/" onClick={closeMenu}>
            <span className="logo-text">رواد</span>
          </Link>
        </div>

        <ul className="nav-links">
          <li>
            <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>
              الرئيسية
            </NavLink>
          </li>
          <li>
            <NavLink to="/services" className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>
              خدماتنا
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>
              من نحن
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>
              تواصل معنا
            </NavLink>
          </li>
        </ul>

        <div className="nav-action">
          <Link to="/consultation" className="btn-consult">استشارة مجاناً !</Link>
        </div>

        <button 
          className={`hamburger ${isOpen ? 'active' : ''}`} 
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>

      <div className={`mobile-overlay ${isOpen ? 'active' : ''}`} onClick={closeMenu}></div>

      <div className={`mobile-menu ${isOpen ? 'active' : ''}`}>
        <div className="mobile-menu-header">
          <span className="mobile-logo">رواد</span>
          <button className="close-btn" onClick={closeMenu} aria-label="Close menu">
            <span></span>
            <span></span>
          </button>
        </div>

        <ul className="mobile-nav-links">
          <li>
            <NavLink to="/" className={({ isActive }) => isActive ? "mobile-link active-link" : "mobile-link"} onClick={closeMenu}>
              الرئيسية
            </NavLink>
          </li>
          <li>
            <NavLink to="/services" className={({ isActive }) => isActive ? "mobile-link active-link" : "mobile-link"} onClick={closeMenu}>
              خدماتنا
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => isActive ? "mobile-link active-link" : "mobile-link"} onClick={closeMenu}>
              من نحن
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => isActive ? "mobile-link active-link" : "mobile-link"} onClick={closeMenu}>
              تواصل معنا
            </NavLink>
          </li>
        </ul>

        <div className="mobile-cta">
          <Link to="/consultation" className="mobile-btn-consult" onClick={closeMenu}>
            استشارة مجاناً !
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;