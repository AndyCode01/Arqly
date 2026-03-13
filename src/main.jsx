import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './scroll-animations.css'
import App from './App.jsx'
import { LanguageProvider } from './contexts/LanguageContext'
import SEOHelmet from './components/SEOHelmet'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <SEOHelmet />
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
)
