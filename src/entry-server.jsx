import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { LanguageProvider } from './contexts/LanguageContext.jsx';
import SEOHelmet from './components/SEOHelmet.jsx';

export function render(url) {
  const html = renderToString(
    <StaticRouter location={url}>
      <LanguageProvider>
        <SEOHelmet />
        <App />
      </LanguageProvider>
    </StaticRouter>
  );
  return { html };
}
