import React, { useState, useEffect } from "react";
import { navLinks, siteConfig } from "../data/portfolio.config";

interface NavbarProps {
  onThemeToggle: (isDark: boolean) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onThemeToggle }) => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem("theme") === "dark";
  });
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute("data-bs-theme", "dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.setAttribute("data-bs-theme", "light");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  useEffect(() => {
    onThemeToggle(isDarkMode);
  }, [isDarkMode, onThemeToggle]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`navbar navbar-expand-lg sticky-top p-0 transition-all duration-300 ${isScrolled ? 'scrolled shadow-sm' : ''}`}
      style={{ backgroundColor: isScrolled ? 'var(--bg-primary)' : 'rgba(0,0,0,0.5)', transition: 'all 0.3s ease' }}
    >
      <div className="container-fluid-narrow">
        {/* Brand */}
        <a 
          className={`navbar-brand fw-bold px-2 ${isScrolled ? 'text-dark' : 'text-light'}`}
          href="#home"
          style={{ color: isScrolled ? 'var(--text-primary)' : 'white', transition: 'all 0.3s ease' }}
        >
          <span className="fw-bold">{siteConfig.siteName}</span>
        </a>

        {/* Mobile Toggle */}
        <button
          className={`navbar-toggler border-0 p-2 ${isScrolled ? 'text-dark' : 'text-light'}`}
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
          style={{ color: isScrolled ? 'var(--text-primary)' : 'white', transition: 'all 0.3s ease' }}
        >
          <span className={`navbar-toggler-icon`}></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul 
            className="navbar-nav ms-auto align-items-center gap-3 ms-lg-4"
            style={{ listStyle: 'none', padding: 0, margin: 0 }}
          >
            {navLinks.map((link) => (
              <li key={link.href} className="nav-item">
                <a
                  className={`nav-link px-3 ${link.label === "Home" ? 'text-primary fw-semibold' : ''}`}
                  href={link.href}
                  style={{ 
                    textDecoration: 'none',
                    color: isScrolled ? 'var(--text-primary)' : 'white',
                    fontWeight: link.label === "Home" ? '600' : '500',
                    transition: 'all 0.3s ease',
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}

            {/* Theme Toggle */}
            <li className="nav-item">
              <button
                className={`btn btn-sm rounded-circle p-2 ${isDarkMode ? 'btn-outline-light' : 'btn-outline-dark'} border`}
                onClick={toggleTheme}
                aria-label="Toggle dark mode"
                style={{ 
                  border: isScrolled ? '1px solid var(--border-color)' : 'none',
                  transition: 'all 0.3s ease',
                }}
              >
                {isDarkMode ? (
                  <i className="bi bi-sun-fill" style={{ fontSize: '1rem' }}></i>
                ) : (
                  <i className="bi bi-moon-stars-fill" style={{ fontSize: '1rem' }}></i>
                )}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
