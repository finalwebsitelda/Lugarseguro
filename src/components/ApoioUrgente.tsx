import { useEffect, useId, useRef, useState } from 'react'
import { contactosCrise } from '../data/crise'

import { tr } from '../i18n/tr'
// Evento que as ligações «ajuda urgente» no corpo do texto disparam para abrir o painel
export const ABRIR_APOIO_URGENTE = 'abrir-apoio-urgente'

// Acesso discreto ao apoio urgente, logo no início da página: um botão que abre os contactos.
// Também abre por pedido (ligações no texto ou #ajuda no endereço) e leva a pessoa aos contactos
function ApoioUrgente() {
  const [aberto, setAberto] = useState(false)
  // Conta os pedidos de abertura vindos de fora, para levar o foco aos contactos depois de abrir
  const [pedido, setPedido] = useState(0)
  const id = useId()
  const botao = useRef<HTMLButtonElement>(null)
  const lista = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const abrir = () => {
      setAberto(true)
      setPedido((n) => n + 1)
    }
    window.addEventListener(ABRIR_APOIO_URGENTE, abrir)
    if (window.location.hash === '#ajuda') abrir()
    return () => window.removeEventListener(ABRIR_APOIO_URGENTE, abrir)
  }, [])

  useEffect(() => {
    if (!pedido) return
    // O painel só aceita foco depois de deixar de estar inerte
    const t = window.setTimeout(() => {
      botao.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
      lista.current?.querySelector('a')?.focus({ preventScroll: true })
    }, 60)
    return () => window.clearTimeout(t)
  }, [pedido])

  return (
    <aside
      aria-label={tr('Apoio urgente')}
      className="bg-[#fdf0d9]"
      onKeyDown={(e) => {
        // Esc fecha o painel e devolve o foco ao botão
        if (e.key === 'Escape' && aberto) {
          setAberto(false)
          botao.current?.focus()
        }
      }}
    >
      <div className="site-container">
        <button
          ref={botao}
          type="button"
          aria-expanded={aberto}
          aria-controls={id}
          onClick={() => setAberto((a) => !a)}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-[0.9375rem] font-semibold text-tinta"
        >
          {tr('Precisa de ajuda urgente?')}
          <svg
            aria-hidden="true"
            viewBox="0 0 12 8"
            className={`h-2 w-3 transition-transform ${aberto ? 'rotate-180' : ''}`}
          >
            <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
        <div
          id={id}
          inert={!aberto}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
            aberto ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <ul ref={lista} className="min-h-0 gap-x-8 overflow-hidden text-[0.9375rem] text-tinta sm:flex sm:flex-wrap">
            {contactosCrise.map((c) => (
              <li key={c.numero} className="pb-3">
                <a href={c.link} className="inline-flex min-h-11 items-center gap-2 sm:min-h-8">
                  {c.nome}
                  <span className="font-semibold whitespace-nowrap text-abrigo underline underline-offset-4">
                    {c.numero}
                  </span>
                </a>
                <span className="block text-sm text-pedra">{c.nota}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  )
}

export default ApoioUrgente
