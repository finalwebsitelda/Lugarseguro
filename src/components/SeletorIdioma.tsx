import { tr } from '../i18n/tr'
import { useEffect, useRef, useState } from 'react'
import Bandeira from './Bandeira'
import { idiomas, seletorVisivel } from '../data/idiomas'
import { useIdioma } from '../hooks/useIdioma'

// Seletor de idioma do computador: botão com o idioma atual e lista por baixo
function SeletorIdioma() {
  const { idioma, trocar } = useIdioma()
  const [aberto, setAberto] = useState(false)
  const caixa = useRef<HTMLDivElement>(null)
  const atual = idiomas.find((i) => i.codigo === idioma) ?? idiomas[0]

  // Fecha com Escape ou com um toque fora da lista
  useEffect(() => {
    if (!aberto) return
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false)
    const toque = (e: PointerEvent) => !caixa.current?.contains(e.target as Node) && setAberto(false)
    document.addEventListener('keydown', tecla)
    document.addEventListener('pointerdown', toque)
    return () => {
      document.removeEventListener('keydown', tecla)
      document.removeEventListener('pointerdown', toque)
    }
  }, [aberto])

  if (!seletorVisivel) return null

  return (
    <div
      ref={caixa}
      className="relative hidden xl:block"
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setAberto(false)}
    >
      <button
        type="button"
        aria-expanded={aberto}
        aria-label={tr('Idioma: {nome}. Mudar de idioma').replace('{nome}', atual.nome)}
        onClick={() => setAberto((a) => !a)}
        className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-2 text-[0.9375rem] font-medium text-abrigo transition-colors hover:text-mare"
      >
        <Bandeira codigo={atual.codigo} />
        <span className="hidden min-[1440px]:inline">{atual.curto}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 8"
          className={`h-2 w-3 transition-transform ${aberto ? 'rotate-180' : ''}`}
        >
          <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
      <ul
        hidden={!aberto}
        className="absolute top-full right-0 min-w-44 rounded-sm border border-espuma bg-papel py-2 shadow-lg shadow-abrigo/10"
      >
        {idiomas.map((i) => (
          <li key={i.codigo}>
            <button
              type="button"
              lang={i.codigo}
              aria-current={i.codigo === idioma ? 'true' : undefined}
              onClick={() => {
                trocar(i.codigo)
                setAberto(false)
              }}
              className={`flex w-full cursor-pointer items-center justify-between gap-6 px-5 py-2.5 text-left whitespace-nowrap hover:bg-espuma hover:text-mare ${i.codigo === idioma ? 'text-mare' : 'text-tinta'}`}
            >
              <span className="inline-flex items-center gap-3">
                <Bandeira codigo={i.codigo} />
                {i.nome}
              </span>
              <span className="text-sm text-pedra">{i.curto}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SeletorIdioma
