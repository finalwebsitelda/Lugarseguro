import { tr } from './i18n/tr'
import { lazy } from 'react'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import Inicio from './pages/Inicio'

// As páginas internas carregam só quando são abertas, para a página inicial abrir depressa
const Area = lazy(() => import('./pages/Area'))
const Areas = lazy(() => import('./pages/Areas'))
const CarlosCastro = lazy(() => import('./pages/CarlosCastro'))
const Contactos = lazy(() => import('./pages/Contactos'))
const Especialidade = lazy(() => import('./pages/Especialidade'))
const Eventos = lazy(() => import('./pages/Eventos'))
const NaoEncontrada = lazy(() => import('./pages/NaoEncontrada'))
const PaginaSimples = lazy(() => import('./pages/PaginaSimples'))
const QuemSomos = lazy(() => import('./pages/QuemSomos'))
const Revistas = lazy(() => import('./pages/Revistas'))
const Testemunhos = lazy(() => import('./pages/Testemunhos'))

// Rotas do site (as páginas do site antigo que estavam na navegação)
const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Inicio /> },
      { path: '/quem-somos', element: <QuemSomos /> },
      { path: '/carlos-castro', element: <CarlosCastro /> },
      // A página geral de especialidades e duas especialidades antigas deixaram de existir: seguem para as abordagens
      { path: '/especialidades', element: <Navigate to="/#abordagens" replace /> },
      { path: '/especialidades/orientacao-vocacional', element: <Navigate to="/#abordagens" replace /> },
      { path: '/especialidades/treino-fisico-personalizado', element: <Navigate to="/#abordagens" replace /> },
      { path: '/especialidades/:slug', element: <Especialidade /> },
      { path: '/areas-de-intervencao', element: <Areas /> },
      // As abordagens não são áreas de intervenção: quem usar um destes endereços segue para a página certa
      { path: '/areas-de-intervencao/psicologia', element: <Navigate to="/especialidades/psicologia" replace /> },
      { path: '/areas-de-intervencao/hipnose-clinica', element: <Navigate to="/especialidades/hipnose-clinica" replace /> },
      { path: '/areas-de-intervencao/desenvolvimento-pessoal', element: <Navigate to="/especialidades/desenvolvimento-pessoal" replace /> },
      { path: '/areas-de-intervencao/espiritualidade', element: <Navigate to="/especialidades/espiritualidade" replace /> },
      { path: '/areas-de-intervencao/:slug', element: <Area /> },
      { path: '/testemunhos', element: <Testemunhos /> },
      { path: '/eventos', element: <Eventos /> },
      { path: '/revistas', element: <Revistas /> },
      { path: '/contactos', element: <Contactos /> },
      {
        path: '/politica-de-privacidade',
        element: <PaginaSimples slug="politica-de-privacidade" titulo={tr('Política de privacidade')} />,
      },
      {
        path: '/termos-e-condicoes',
        element: <PaginaSimples slug="termos-e-condicoes" titulo={tr('Termos e condições')} />,
      },
      { path: '*', element: <NaoEncontrada /> },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
