import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { contacto, navegacao } from '../data/clinica'
import AcordeaoMovel from './AcordeaoMovel'
import Logo from './Logo'
import MenuSuspenso from './MenuSuspenso'
import SeletorIdioma from './SeletorIdioma'
import SeletorIdiomaMovel from './SeletorIdiomaMovel'

import { idiomaAtual, tr } from '../i18n/tr'
// Cabeçalho fixo: logo, navegação e atalho para marcar consulta
function Header() {
  const [aberto, setAberto] = useState(false)
  const { pathname } = useLocation()

  // Fecha o menu ao mudar de página
  const [rotaAnterior, setRotaAnterior] = useState(pathname)
  if (rotaAnterior !== pathname) {
    setRotaAnterior(pathname)
    setAberto(false)
  }

  useEffect(() => {
    if (!aberto) return
    const fechar = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false)
    document.addEventListener('keydown', fechar)
    return () => document.removeEventListener('keydown', fechar)
  }, [aberto])

  // Em espanhol e francês o menu é mais comprido: entre 1280 e 1439px aperta e o telefone sai da barra
  const menuLongo = ['es', 'fr'].includes(idiomaAtual())

  const classeLink = ({ isActive }: { isActive: boolean }) =>
    `py-2 whitespace-nowrap transition-colors hover:text-mare ${isActive ? 'text-mare' : 'text-tinta'}`

  return (
    <header className="sticky top-0 z-40 border-b border-espuma bg-papel/95 backdrop-blur">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-white focus:px-4 focus:py-2"
      >
        {tr('Saltar para o conteúdo')}
      </a>
      <div className="site-container flex h-20 items-center justify-between gap-2 sm:h-24 sm:gap-4">
        <Link to="/" aria-label={tr('Lugar Seguro, página inicial')} className="shrink-0">
          {/* 15% maior a pedido da clínica, para se ler «o seu porto de abrigo» */}
          <Logo className="w-[9.25rem] sm:w-[11.5rem]" />
        </Link>

        <nav aria-label={tr('Principal')} className="hidden xl:block">
          <ul
            className={`flex items-center ${menuLongo ? 'gap-3 text-[0.875rem] min-[1440px]:gap-5 min-[1440px]:text-[0.9375rem]' : 'gap-5 text-[0.9375rem]'}`}
          >
            {navegacao.map((item) =>
              item.submenu ? (
                <MenuSuspenso key={item.to} label={item.label} itens={item.submenu} />
              ) : (
                <li key={item.to}>
                  <NavLink to={item.to} className={classeLink}>
                    {item.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2 whitespace-nowrap sm:gap-3">
          <SeletorIdioma />
          <a
            href={contacto.telemovelLink}
            className={`hidden text-[0.9375rem] font-medium text-abrigo hover:text-mare md:inline ${menuLongo ? 'xl:hidden min-[1440px]:inline' : ''}`}
          >
            {contacto.telemovel}
          </a>
          <Link
            to="/contactos"
            className="hidden min-h-11 items-center rounded-full bg-mare px-5 text-[0.9375rem] font-medium text-white transition-colors hover:bg-abrigo sm:inline-flex"
          >
            {tr('Marcar consulta')}
          </Link>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-mare-claro px-3 sm:px-4 text-[0.9375rem] font-medium text-abrigo xl:hidden"
            aria-expanded={aberto}
            aria-controls="menu-movel"
            onClick={() => setAberto((a) => !a)}
          >
            <span aria-hidden="true" className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-0.5 w-4 bg-current transition-transform ${aberto ? 'top-1.5 rotate-45' : 'top-0'}`}
              />
              <span
                className={`absolute top-1.5 left-0 h-0.5 w-4 bg-current transition-opacity ${aberto ? 'opacity-0' : ''}`}
              />
              <span
                className={`absolute left-0 h-0.5 w-4 bg-current transition-transform ${aberto ? 'top-1.5 -rotate-45' : 'top-3'}`}
              />
            </span>
            <span className="max-[359px]:sr-only">{aberto ? tr('Fechar') : tr('Menu')}</span>
          </button>
        </div>
      </div>

      {/*
        Só no telemóvel: uma faixa fixa por baixo da navegação com as duas formas de marcar,
        ligar ou deixar mensagem (há quem prefira não telefonar). Esconde-se com o menu aberto,
        que já tem os mesmos botões.
      */}
      {!aberto && (
        <div className="border-t border-espuma sm:hidden">
          <div className="site-container grid grid-cols-2 gap-2 py-2">
            <a
              href={contacto.telemovelLink}
              aria-label={tr('Ligar para {numero}').replace('{numero}', contacto.telemovel)}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-mare text-[0.9375rem] font-medium text-mare transition-colors hover:bg-mare hover:text-white"
            >
              {tr('Ligar')}
            </a>
            <Link
              to="/contactos"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-mare text-center text-[0.9375rem] leading-tight font-medium text-white transition-colors hover:bg-abrigo max-[399px]:text-sm max-[359px]:px-0.5 max-[359px]:text-[0.8125rem] max-[359px]:whitespace-nowrap"
            >
              {tr('Marcar consulta')}
            </Link>
          </div>
        </div>
      )}

      {/* O menu abre e fecha deslizando (a altura vai de 0 ao tamanho do conteúdo) */}
      <nav
        id="menu-movel"
        aria-label={tr('Principal')}
        inert={!aberto}
        className={`grid bg-papel transition-[grid-template-rows,opacity,visibility] duration-300 ease-out motion-reduce:transition-none xl:hidden ${
          aberto ? 'visible grid-rows-[1fr] border-t border-espuma opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="max-h-[calc(100svh-5rem)] overflow-y-auto sm:max-h-[calc(100svh-6rem)]">
            <ul className="site-container py-4">
              {navegacao.map((item) => (
                <li key={item.to}>
                  {item.submenu ? (
                    <AcordeaoMovel titulo={item.label}>
                      <ul className="mb-3 border-l-2 border-mare-claro pl-4">
                        {item.submenu.map((s) => (
                          <li key={s.to}>
                            <NavLink
                              to={s.to}
                              className={({ isActive }) =>
                                `block py-2.5 text-lg ${isActive ? 'text-mare' : 'text-tinta'}`
                              }
                            >
                              {s.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </AcordeaoMovel>
                  ) : (
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `block border-b border-espuma py-3.5 font-serif text-2xl ${isActive ? 'text-mare' : 'text-abrigo'}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
              <SeletorIdiomaMovel />
              <li className="flex flex-wrap gap-3 pt-6">
                <Link
                  to="/contactos"
                  className="inline-flex min-h-12 items-center rounded-full bg-mare px-6 font-medium text-white"
                >
                  {tr('Marcar consulta')}
                </Link>
                <a
                  href={contacto.telemovelLink}
                  className="inline-flex min-h-12 items-center rounded-full border border-mare px-6 font-medium text-mare"
                >
                  {tr('Ligar')} {contacto.telemovel}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
