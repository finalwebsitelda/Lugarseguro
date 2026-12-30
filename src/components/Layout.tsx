import { Suspense, useState } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import BotaoWhatsapp from './BotaoWhatsapp'
import Footer from './Footer'
import Header from './Header'

// Estrutura comum a todas as páginas
function Layout() {
  const { pathname } = useLocation()

  // A entrada suave só acontece ao mudar de página, não na primeira abertura do site
  const [rotaAnterior, setRotaAnterior] = useState(pathname)
  const [mudouDePagina, setMudouDePagina] = useState(false)
  if (rotaAnterior !== pathname) {
    setRotaAnterior(pathname)
    setMudouDePagina(true)
  }

  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main id="conteudo" className="flex-1">
        <Suspense fallback={<div className="min-h-[60vh] bg-espuma" aria-busy="true" />}>
          {/* A «key» recomeça a animação em cada página; mudar só a âncora (#) não a repete */}
          <div key={pathname} className={mudouDePagina ? 'transicao-pagina' : undefined}>
            <Outlet />
          </div>
        </Suspense>
      </main>
      <Footer />
      <BotaoWhatsapp />
      <ScrollRestoration />
    </div>
  )
}

export default Layout
