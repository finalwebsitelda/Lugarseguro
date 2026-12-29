import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ancora } from '../utils/markdown'

import { tr } from '../i18n/tr'
// Índice do artigo: aberto no computador, recolhido no telemóvel
interface IndiceArtigoProps {
  titulos: string[]
  rotulo?: string
}

function IndiceArtigo({ titulos, rotulo = tr('Neste artigo') }: IndiceArtigoProps) {
  const [aberto] = useState(() => window.matchMedia('(min-width: 1024px)').matches)
  return (
    <nav aria-label={tr('Índice do artigo')} className="mb-12">
      <details open={aberto} className="rounded-sm border border-mare-claro px-5">
        <summary className="min-h-12 cursor-pointer py-3 font-semibold text-abrigo">{rotulo}</summary>
        <ul className="border-t border-espuma py-2">
          {titulos.map((t) => (
            <li key={t}>
              {/* Link do router: assim o ScrollRestoration leva até à secção */}
              <Link
                to={{ hash: ancora(t) }}
                className="block py-2 text-[0.9375rem] text-mare underline-offset-4 hover:underline"
              >
                {t}
              </Link>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  )
}

export default IndiceArtigo
