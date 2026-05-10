import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { translations } from '../i18n/translations';
import * as contentEn from '../data/content.en';
import * as contentEs from '../data/content.es';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Detectar idioma inicial desde la URL o navegador
  const getInitialLanguage = () => {
    // Usar location del hook para compatibilidad con SSR (no depende de window)
    const pathLanguage = location.pathname.split('/')[1];
    if (pathLanguage === 'es' || pathLanguage === 'en') {
      return pathLanguage;
    }
    // Detectar idioma del navegador como fallback (solo en cliente)
    if (typeof window !== 'undefined') {
      const browserLang = navigator.language || navigator.userLanguage;
      return browserLang.startsWith('es') ? 'es' : 'en';
    }
    return 'en'; // fallback SSR
  };

  const [language, setLanguage] = useState(getInitialLanguage);

  // Sincronizar el idioma cuando cambia la URL
  useEffect(() => {
    const pathParts = location.pathname.split('/').filter(Boolean);
    const langFromPath = pathParts[0];
    
    if ((langFromPath === 'en' || langFromPath === 'es') && langFromPath !== language) {
      setLanguage(langFromPath);
    }
  }, [location.pathname, language]);

  // Cambiar idioma y actualizar URL con React Router
  const changeLanguage = (newLang) => {
    if (newLang !== language) {
      setLanguage(newLang);
      
      const pathParts = location.pathname.split('/').filter(Boolean);
      
      // Si ya hay un código de idioma, reemplazarlo
      if (pathParts[0] === 'es' || pathParts[0] === 'en') {
        pathParts[0] = newLang;
      } else {
        // Si no hay código de idioma, agregarlo y mantener scan-to-bim
        pathParts.unshift(newLang);
        if (pathParts.length === 1) {
          pathParts.push('scan-to-bim');
        }
      }
      
      const newPath = '/' + pathParts.join('/');
      navigate(newPath, { replace: true });
    }
  };

  // Obtener traducciones y contenido según el idioma actual
  const t = translations[language];
  const content = language === 'en' ? contentEn : contentEs;

  // Actualizar el atributo lang del HTML
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = {
    language,
    changeLanguage,
    t,
    content
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
