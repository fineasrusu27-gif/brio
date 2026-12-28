import { lazy, Suspense } from 'react'
import { Link, Outlet, ScrollRestoration, type RouteObject } from 'react-router-dom'
import { Loading, ToastProvider } from './components/ui'
import ClientCard from './pages/ClientCard'
import Home from './pages/Home'

const AdminLayout = lazy(() => import('./pages/admin/Layout'))
const Login = lazy(() => import('./pages/admin/Login'))
const Dashboard = lazy(() => import('./pages/admin/Dashboard'))
const Scan = lazy(() => import('./pages/admin/Scan'))
const Customers = lazy(() => import('./pages/admin/Customers'))
const CustomerPage = lazy(() => import('./pages/admin/Customer'))

function Root() {
  return (
    <ToastProvider>
      <ScrollRestoration />
      <Suspense fallback={<Loading />}><Outlet /></Suspense>
    </ToastProvider>
  )
}

function NotFound() {
  return (
    <main className="narrow center">
      <h1>Esta página no existe</h1>
      <Link className="btn" to="/">Ir al inicio</Link>
    </main>
  )
}

function Crash() {
  return (
    <main className="narrow center">
      <h1>No se ha podido abrir la página</h1>
      <p className="muted">Comprueba la conexión y vuelve a cargarla.</p>
      <button className="btn" onClick={() => location.reload()}>Volver a cargar</button>
    </main>
  )
}

export const routes: RouteObject[] = [
  {
    element: <Root />,
    errorElement: <Crash />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/cliente/:id', element: <ClientCard /> },
      { path: '/admin', element: <Login /> },
      {
        path: '/admin',
        element: <AdminLayout />,
        children: [
          { path: 'dashboard', element: <Dashboard /> },
          { path: 'escanear', element: <Scan /> },
          { path: 'clientes', element: <Customers /> },
          { path: 'clientes/:id', element: <CustomerPage /> },
        ],
      },
      { path: '*', element: <NotFound /> },
    ],
  },
]
