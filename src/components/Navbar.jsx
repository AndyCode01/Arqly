import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogoClick = () => {
    navigate(`/${language}/scan-to-bim`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Título */}
          <div className="flex-shrink-0">
            <button
              onClick={handleLogoClick}
              className="cursor-pointer focus:outline-none"
            >
              <img
                src="/images/logo.png"
                alt="Arqly"
                className="h-20 w-auto max-h-24"
                style={{ margin: 0, padding: 0 }}
              />
            </button>
          </div>

          {/* Menú Desktop */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-6">
              <a
                href="#nosotros"
                className="text-gray-700 hover:text-blue-600 px-3 py-2 text-base font-medium font-sans transition-colors duration-300"
              >
                {t.nav.about}
              </a>
              <a
                href="#servicios"
                className="text-gray-700 hover:text-blue-600 px-3 py-2 text-base font-medium font-sans transition-colors duration-300"
              >
                {t.nav.services}
              </a>
              <a
                href="#geolocalizacion"
                className="text-gray-700 hover:text-blue-600 px-3 py-2 text-base font-medium font-sans transition-colors duration-300"
              >
                {t.nav.contact}
              </a>
              <LanguageSwitcher />
            </div>
          </div>

          {/* Botón hamburguesa para móvil */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              className="text-gray-700 hover:text-blue-600 focus:outline-none focus:text-blue-600"
            >
              <svg
                className="h-6 w-6"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Menú móvil */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
            <a
              href="#nosotros"
              className="text-gray-700 hover:text-blue-600 block px-3 py-2 text-base font-medium font-sans transition-colors duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              {t.nav.about}
            </a>
            <a
              href="#servicios"
              className="text-gray-700 hover:text-blue-600 block px-3 py-2 text-base font-medium font-sans transition-colors duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              {t.nav.services}
            </a>
            <a
              href="#geolocalizacion"
              className="text-gray-700 hover:text-blue-600 block px-3 py-2 text-base font-medium font-sans transition-colors duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              {t.nav.contact}
            </a>
            <div className="px-3 py-2">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
