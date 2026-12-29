import NotaTraducao from './NotaTraducao'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { destaques } from '../data/destaques'
import { ancora } from '../utils/markdown'

import { tr } from '../i18n/tr'
/*
  Seis testemunhos que se sucedem por dissolução. A rotação para quando o rato ou o foco estão
  sobre eles, quando a pessoa usa um controlo e quando o sistema pede menos movimento.
  Todos os excertos ocupam a mesma célula: a secção fica com a altura do maior e nada salta.
*/
const total = destaques.length

// Entre 10 e 12 segundos, conforme a extensão do texto
const duracao = (texto: string) => Math.min(12000, Math.max(10000, texto.length * 45))

const ligacao =
  'group inline-flex min-h-11 items-center gap-2 text-lg font-medium text-luz underline decoration-luz/50 underline-offset-[6px] transition-colors hover:decoration-luz'

const botao =
  'inline-flex h-11 w-11 items-center justify-center rounded-full border border-luz/40 text-luz transition-colors hover:border-luz hover:bg-luz/10'

function CarrosselTestemunhos() {
  const [ativo, setAtivo] = useState(0)
  const [parado, setParado] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [sobre, setSobre] = useState(false)
  const [comFoco, setComFoco] = useState(false)
  const toque = useRef<number | null>(null)
  const aRodar = !parado && !sobre && !comFoco

  useEffect(() => {
    if (!aRodar) return
    const espera = window.setTimeout(() => setAtivo((i) => (i + 1) % total), duracao(destaques[ativo].excerto))
    return () => window.clearTimeout(espera)
  }, [aRodar, ativo])

  // Escolher um testemunho à mão suspende a rotação
  const ir = (i: number) => {
    setAtivo((i + total) % total)
    setParado(true)
  }

  return (
    <div
      role="group"
      aria-roledescription="carrossel"
      aria-label={tr('Testemunhos em destaque')}
      className="mt-8"
      onMouseEnter={() => setSobre(true)}
      onMouseLeave={() => setSobre(false)}
      onFocus={(e) => setComFoco(e.target.matches(':focus-visible'))}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setComFoco(false)}
    >
      <div
        className="grid max-w-4xl touch-pan-y"
        aria-live={aRodar ? 'off' : 'polite'}
        onTouchStart={(e) => (toque.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (toque.current === null) return
          const desvio = e.changedTouches[0].clientX - toque.current
          toque.current = null
          if (Math.abs(desvio) > 50) ir(ativo + (desvio < 0 ? 1 : -1))
        }}
      >
        {destaques.map((d, i) => (
          <blockquote
            key={d.titulo}
            aria-hidden={i !== ativo}
            className={`col-start-1 row-start-1 self-center font-serif text-[1.5rem] leading-[1.35] font-light transition-[opacity,visibility] duration-700 motion-reduce:transition-none md:text-[2.25rem] md:leading-[1.3] ${
              i === ativo ? 'visible opacity-100' : 'invisible opacity-0'
            }`}
          >
            «{d.excerto}»
          </blockquote>
        ))}
      </div>

      <NotaTraducao className="mt-4 text-white/70" />

      <p className="mt-8 font-medium text-white/85">
        {tr('Testemunho partilhado com autorização, preservando o anonimato.')}
      </p>
      <p className="mt-2 max-w-xl text-[0.9375rem] text-white/70">
        {tr(
          'Cada pessoa tem o seu próprio percurso. As experiências e os resultados podem variar de pessoa para pessoa.',
        )}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-3 sm:gap-x-4">
        <button type="button" className={botao} onClick={() => ir(ativo - 1)} aria-label={tr('Testemunho anterior')}>
          <span aria-hidden="true">←</span>
        </button>
        <div className="flex items-center">
          {destaques.map((d, i) => (
            <button
              key={d.titulo}
              type="button"
              onClick={() => ir(i)}
              aria-label={tr('Testemunho {n} de {total}')
                .replace('{n}', String(i + 1))
                .replace('{total}', String(total))}
              aria-current={i === ativo}
              className="flex h-11 w-6 items-center justify-center sm:w-7"
            >
              <span
                className={`h-2.5 w-2.5 rounded-full border border-luz transition-colors ${i === ativo ? 'bg-luz' : ''}`}
              />
            </button>
          ))}
        </div>
        <button type="button" className={botao} onClick={() => ir(ativo + 1)} aria-label={tr('Testemunho seguinte')}>
          <span aria-hidden="true">→</span>
        </button>
        <button
          type="button"
          className={botao}
          onClick={() => setParado((p) => !p)}
          aria-label={parado ? tr('Retomar a rotação') : tr('Parar a rotação')}
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
            <path d={parado ? 'M4 2.5 13 8l-9 5.5Z' : 'M3.5 2.5h3v11h-3Zm6 0h3v11h-3Z'} />
          </svg>
        </button>
      </div>

      <div className="mt-8 flex flex-wrap gap-x-10 gap-y-2">
        <Link to={`/testemunhos#${ancora(destaques[ativo].titulo)}`} className={ligacao}>
          {tr('Ler o testemunho completo')}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
        <Link to="/testemunhos" className={ligacao}>
          {tr('Conhecer outras histórias')}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </div>
  )
}

export default CarrosselTestemunhos
