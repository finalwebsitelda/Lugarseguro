import { useEffect, useId, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { Testemunho } from '../data/tipos'
import { ancora } from '../utils/markdown'

import { tr } from '../i18n/tr'
// Um testemunho: mostra o início e abre o resto a pedido
interface CartaoTestemunhoProps {
  testemunho: Testemunho
}

function CartaoTestemunho({ testemunho }: CartaoTestemunhoProps) {
  const { hash } = useLocation()
  const ancoraPropria = ancora(testemunho.titulo)
  const pedido = decodeURIComponent(hash.slice(1)) === ancoraPropria
  const [aberto, setAberto] = useState(pedido)
  const id = useId()
  const artigo = useRef<HTMLElement>(null)

  // A página carrega a pedido: só depois de o artigo existir é que se pode deslocar até ele
  useEffect(() => {
    if (pedido) artigo.current?.scrollIntoView({ block: 'start' })
  }, [pedido])
  const paragrafos = testemunho.texto
    .split(/\n+/)
    .map((p) => p.replace(/\*\*/g, '').trim())
    .filter(Boolean)
  // Fechado, mostra o excerto escolhido (se existir); aberto, o texto completo
  const excerto = testemunho.excerto?.split(/\n+/).filter(Boolean)
  const visiveis = aberto ? paragrafos : (excerto ?? paragrafos.slice(0, 2))
  const temMais = excerto ? true : paragrafos.length > 2

  return (
    <article ref={artigo} id={ancoraPropria} className="scroll-mt-40 sm:scroll-mt-28 border-t-2 border-mare pt-6">
      {/* Título com as palavras da própria pessoa; o motivo da consulta fica como etiqueta discreta */}
      <h2 className="font-serif text-[1.75rem] leading-tight text-abrigo md:text-[2rem]">«{testemunho.titulo}»</h2>
      <p className="mt-2 text-sm text-pedra">{testemunho.perturbacao}</p>
      <div id={id} className="mt-4 space-y-5 font-serif text-[1.1875rem] leading-[1.7] text-tinta md:text-[1.25rem]">
        {visiveis.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {temMais && (
        <button
          type="button"
          aria-expanded={aberto}
          aria-controls={id}
          onClick={() => {
            // Ao fechar, se o início do testemunho já saiu do ecrã, volta a ele
            if (aberto && artigo.current && artigo.current.getBoundingClientRect().top < 0) {
              artigo.current.scrollIntoView({ block: 'start' })
            }
            setAberto((a) => !a)
          }}
          className="mt-4 font-medium text-mare underline decoration-mare-claro underline-offset-4 hover:decoration-mare"
        >
          {aberto ? tr('Fechar o testemunho') : tr('Ler o testemunho completo')}
        </button>
      )}
    </article>
  )
}

export default CartaoTestemunho
