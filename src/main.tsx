import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { inject } from '@vercel/analytics'
import { AppRoutes } from './routes'
import './styles/index.css'

const container = document.getElementById('root')!

const app = (
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>
)

// Vercel Web Analytics: cookieless page views (switch on under the project's Analytics tab).
inject()

// Prerendered pages (/en/, /de/) arrive with markup → hydrate; dev server → render.
if (container.firstElementChild) hydrateRoot(container, app)
else createRoot(container).render(app)
