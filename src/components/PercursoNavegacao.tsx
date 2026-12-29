import { useEffect, useState } from 'react'
import { atalhosPercurso } from '../data/atalhosPercurso'
import { rolarPara } from '../utils/rolarPara'

import { tr } from '../i18n/tr'
// Cinco atalhos para os segmentos, sempre todos à vista (sem deslizar para o lado). No computador ficam fixos
// por baixo do menu; em ecrãs pequenos ficam em duas colunas. Marcam o segmento que se está a ler
function PercursoNavegacao() {
  const [ativo, setAtivo] = useState<string | null>(null)

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => e.isIntersecting && setAtivo(e.target.id))
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    atalhosPercurso.forEach((a) => {
      const el = document.getElementById(a.id)
      if (el) observador.observe(el)
    })
    return () => observador.disconnect()
  }, [])

  return (
    <nav aria-label={tr('Segmentos do percurso')} className="z-30 bg-abrigo-2 lg:sticky lg:top-24">
      <ul className="site-container grid grid-cols-2 gap-x-2 py-2 md:flex md:flex-wrap md:justify-center md:gap-x-1 md:py-0">
        {atalhosPercurso.map((a) => (
          <li key={a.id} className="min-w-0">
            <a
              href={`#${a.id}`}
              aria-current={ativo === a.id ? 'true' : undefined}
              onClick={(e) => {
                e.preventDefault()
                rolarPara(a.id)
              }}
              className={`inline-flex min-h-11 items-center gap-2 px-1 py-1 text-sm leading-tight text-white md:min-h-12 md:whitespace-nowrap md:px-2 lg:px-3 underline-offset-8 hover:underline ${
                ativo === a.id ? 'font-semibold underline decoration-luz decoration-2' : ''
              }`}
            >
              <span className="text-mare-claro">{a.numero}</span>
              {a.nome}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default PercursoNavegacao
