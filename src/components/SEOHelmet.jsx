import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const SEOHelmet = () => {
  const { language } = useLanguage();
  const location = useLocation();
  const baseUrl = 'https://www.arqly.co';

  // Configuración de meta tags por página
  const pageConfig = {
    home: {
      en: {
        title: 'Arqly - Technical Revit Modeling Support | Scan to BIM Specialists',
        description: 'High-precision BIM modelers ready to integrate with your team. Specialists in Scan to BIM services for architectural projects.'
      },
      es: {
        title: 'Arqly - Soporte Técnico en Modelado Revit | Especialistas en Scan to BIM',
        description: 'Modeladores BIM de alta precisión listos para integrarse con tu equipo. Especialistas en servicios Scan to BIM para proyectos arquitectónicos.'
      }
    },
    'scan-to-bim': {
      en: {
        title: 'Scan to BIM Services | Point Cloud to Revit Modeling | Arqly',
        description: 'Professional Scan to BIM services. Transform laser scan data into accurate Revit models. Fast delivery, millimetric precision, MEP coordination ready.'
      },
      es: {
        title: 'Servicios Scan to BIM | Nube de Puntos a Revit | Arqly',
        description: 'Servicios profesionales de Scan to BIM. Transforma datos de escaneo láser en modelos Revit precisos. Entrega rápida, precisión milimétrica, listo para coordinación MEP.'
      }
    }
  };

  useEffect(() => {
    // Detectar la página actual
    const pathParts = location.pathname.split('/').filter(Boolean);
    const currentPage = pathParts.length > 1 ? pathParts[1] : 'scan-to-bim';
    
    // Obtener configuración de la página (scan-to-bim es el default)
    const config = pageConfig[currentPage] || pageConfig['scan-to-bim'];
    const meta = config[language];

    // Actualizar título
    document.title = meta.title;

    // Actualizar meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = meta.description;

    // Actualizar Open Graph tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.content = meta.title;

    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (!ogDescription) {
      ogDescription = document.createElement('meta');
      ogDescription.setAttribute('property', 'og:description');
      document.head.appendChild(ogDescription);
    }
    ogDescription.content = meta.description;

    // Construir la URL completa de la página actual
    const currentUrl = `${baseUrl}${location.pathname}`;

    // Actualizar og:url
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = currentUrl;

    // Limpiar hreflangs existentes
    const existingHreflangs = document.querySelectorAll('link[rel="alternate"]');
    existingHreflangs.forEach(link => link.remove());

    // Crear URLs con el idioma correcto manteniendo la ruta
    const pathWithoutLang = pathParts.length > 1 ? pathParts.slice(1).join('/') : 'scan-to-bim';
    const enPath = `/en/${pathWithoutLang}`;
    const esPath = `/es/${pathWithoutLang}`;

    // Crear nuevos hreflangs
    const hreflangs = [
      { lang: 'en', url: `${baseUrl}${enPath}` },
      { lang: 'es', url: `${baseUrl}${esPath}` },
      { lang: 'x-default', url: `${baseUrl}${enPath}` } // x-default apunta al inglés
    ];

    // Agregar todas las etiquetas hreflang
    hreflangs.forEach(({ lang, url }) => {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = lang;
      link.href = url;
      document.head.appendChild(link);
    });

    // Actualizar canonical
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = currentUrl;

    // Actualizar meta tags de idioma
    let ogLocale = document.querySelector('meta[property="og:locale"]');
    if (!ogLocale) {
      ogLocale = document.createElement('meta');
      ogLocale.setAttribute('property', 'og:locale');
      document.head.appendChild(ogLocale);
    }
    ogLocale.content = language === 'en' ? 'en_US' : 'es_ES';

    // Agregar og:locale:alternate
    let ogLocaleAlternate = document.querySelector('meta[property="og:locale:alternate"]');
    if (ogLocaleAlternate) {
      ogLocaleAlternate.remove();
    }
    ogLocaleAlternate = document.createElement('meta');
    ogLocaleAlternate.setAttribute('property', 'og:locale:alternate');
    ogLocaleAlternate.content = language === 'en' ? 'es_ES' : 'en_US';
    document.head.appendChild(ogLocaleAlternate);

  }, [language, location.pathname]);

  return null;
};

export default SEOHelmet;
