import '@fontsource-variable/schibsted-grotesk'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { configured } from './lib/api'
import { routes } from './routes'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {configured
      ? <RouterProvider router={createBrowserRouter(routes)} />
      : <main className="narrow center">
          <h1>Baza de date nu este conectată</h1>
          <p className="muted">Copiază .env.example ca .env și completează datele proiectului Supabase.</p>
        </main>}
  </StrictMode>,
)
