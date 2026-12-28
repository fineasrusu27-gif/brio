import { onNavigate, role } from './bridge'
import '@fontsource-variable/schibsted-grotesk'
import { createRoot } from 'react-dom/client'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { routes } from '../src/routes'
import '../src/styles.css'

const router = createMemoryRouter(routes, { initialEntries: [role === 'taller' ? '/admin/dashboard' : '/cliente/CARMEN24'] })
onNavigate.go = (path) => void router.navigate(path)
createRoot(document.getElementById('root')!).render(<RouterProvider router={router} />)
parent.postMessage({ type: 'ready' }, '*')
