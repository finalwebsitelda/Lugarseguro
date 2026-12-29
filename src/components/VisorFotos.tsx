import { useEffect, useRef } from 'react'
import type { FotoPercurso } from '../data/percurso'

import { tr } from '../i18n/tr'
interface Props {
  fotos: FotoPercurso[]
  indice: number
  aoMudar: (i: number) => void
  aoFechar: () => void
}

// Ampliação a ecrã inteiro. A fotografia aparece à escala do original (nunca maior) e, quando há várias,
// as setas (ou o teclado e o deslize) passam de uma à seguinte
function VisorFotos({ fotos, indice, aoMudar, aoFechar }: Props) {
  const fechar = useRef<HTMLButtonElement>(null)
  const toqueInicio = useRef<number | null>(null)
  const ultimo = fotos.length - 1
  const foto = fotos[indice]

  const anterior = () => indice > 0 && aoMudar(indice - 1)
  const seguinte = () => indice < ultimo && aoMudar(indice + 1)

  // Bloqueia o scroll do fundo, leva o foco para o botão de fechar e devolve-o ao fechar
  useEffect(() => {
    const antes = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    fechar.current?.focus()
    return () => {
      document.body.style.overflow = overflow
      antes?.focus()
    }
  }, [])

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') aoFechar()
      if (e.key === 'ArrowLeft') anterior()
      if (e.key === 'ArrowRight') seguinte()
    }
    document.addEventListener('keydown', tecla)
    return () => document.removeEventListener('keydown', tecla)
  })

  const botao =
    'absolute top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-2xl text-abrigo shadow-lg transition-opacity hover:bg-white disabled:cursor-default disabled:opacity-30 md:h-14 md:w-14'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={tr('Fotografia ampliada')}
      className="fixed inset-0 z-50 flex items-center justify-center bg-abrigo/95"
      onClick={aoFechar}
      onTouchStart={(e) => (toqueInicio.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (toqueInicio.current === null) return
        const dx = e.changedTouches[0].clientX - toqueInicio.current
        toqueInicio.current = null
        if (dx > 60) anterior()
        if (dx < -60) seguinte()
      }}
    >
      <img
        key={foto.src}
        src={foto.src}
        alt={foto.alt}
        width={foto.largura}
        height={foto.altura}
        style={foto.filtro ? { filter: foto.filtro } : undefined}
        onClick={(e) => e.stopPropagation()}
        className="h-auto max-h-[calc(100svh-5.5rem)] w-auto max-w-[calc(100vw-1.5rem)] bg-white object-contain shadow-2xl md:max-w-[calc(100vw-10rem)]"
      />
      <button
        ref={fechar}
        type="button"
        onClick={aoFechar}
        aria-label={tr('Fechar')}
        className="absolute top-3 right-3 z-10 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white/90 text-2xl text-abrigo shadow-lg hover:bg-white"
      >
        <span aria-hidden="true">×</span>
      </button>
      {ultimo > 0 && (
        <>
          <button
            type="button"
            disabled={indice === 0}
            onClick={(e) => (e.stopPropagation(), anterior())}
            aria-label={tr('Fotografia anterior')}
            className={`${botao} left-2 md:left-6`}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            disabled={indice === ultimo}
            onClick={(e) => (e.stopPropagation(), seguinte())}
            aria-label={tr('Fotografia seguinte')}
            className={`${botao} right-2 md:right-6`}
          >
            <span aria-hidden="true">→</span>
          </button>
          <p
            className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-4 py-1 text-sm font-medium text-abrigo"
            aria-live="polite"
          >
            {indice + 1} {tr('de')} {fotos.length}
          </p>
        </>
      )}
    </div>
  )
}

export default VisorFotos
