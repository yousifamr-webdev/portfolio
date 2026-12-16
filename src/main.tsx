import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App'
import { ThemeProvider } from './context/ThemeContext'
import { LanguageProvider } from './context/LanguageContext'
import { PersonaProvider } from './context/PersonaContext'
import { getLanguageFromPathname } from './utils/routes'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element not found')
}

const initialLanguage =
  typeof window !== 'undefined'
    ? getLanguageFromPathname(window.location.pathname)
    : 'en'

const app = (
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider initialLanguage={initialLanguage}>
          <PersonaProvider>
            <App />
          </PersonaProvider>
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
)

function normalizePath(path: string | undefined): string {
  if (!path) return ''
  const trimmed = path.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

const canHydrate =
  rootElement.hasChildNodes() &&
  normalizePath(rootElement.dataset.prerenderedPath) ===
    normalizePath(window.location.pathname)

if (canHydrate) {
  hydrateRoot(rootElement, app)
} else {
  createRoot(rootElement).render(app)
}
