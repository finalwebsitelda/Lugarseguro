import { Suspense } from 'react'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import BotaoWhatsapp from './BotaoWhatsapp'
import Footer from './Footer'
import Header from './Header'

// Estrutura comum a todas as páginas
function Layout() {
  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main id="conteudo" className="flex-1">
        <Suspense fallback={<div className="min-h-[60vh] bg-espuma" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <BotaoWhatsapp />
      <ScrollRestoration />
    </div>
  )
}

export default Layout
