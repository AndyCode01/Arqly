import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './scroll-animations.css'
import App from './App.jsx'
import { LanguageProvider } from './contexts/LanguageContext'
import SEOHelmet from './components/SEOHelmet'

hydrateRoot(
  document.getElementById('root'),
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <SEOHelmet />
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
)
