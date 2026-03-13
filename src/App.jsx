import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useLanguage } from './contexts/LanguageContext';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import FloatingButtons from './components/FloatingButtons';
import HomePage from './pages/HomePage';

function App() {
  const { language } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <FloatingButtons />
      
      {/* Contenido principal con padding-top para compensar el navbar fijo */}
      <div className="pt-16">
        <Routes>
          {/* Redirect root to scan-to-bim with language */}
          <Route path="/" element={<Navigate to={`/${language}/scan-to-bim`} replace />} />
          
          {/* Main landing pages - URLs SEO-optimized */}
          <Route path="/en/scan-to-bim" element={<HomePage />} />
          <Route path="/es/scan-to-bim" element={<HomePage />} />
          
          {/* Legacy routes - redirect to new structure */}
          <Route path="/en/" element={<Navigate to="/en/scan-to-bim" replace />} />
          <Route path="/es/" element={<Navigate to="/es/scan-to-bim" replace />} />
          <Route path="/en" element={<Navigate to="/en/scan-to-bim" replace />} />
          <Route path="/es" element={<Navigate to="/es/scan-to-bim" replace />} />
          
          {/* Catch all - redirect to scan-to-bim with language */}
          <Route path="*" element={<Navigate to={`/${language}/scan-to-bim`} replace />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
