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
          <h1>Falta conectar la base de datos</h1>
          <p className="muted">Copia .env.example como .env y rellena los datos de tu proyecto de Supabase.</p>
        </main>}
  </StrictMode>,
)
