import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Pagina } from '../data/tipos'

// Lista lateral de outras páginas da mesma secção
interface ListaRelacionadaProps {
  titulo: string
  itens: Pagina[]
  base: string
  atual: string
  // Se dado, mostra só estes endereços (slugs), pela ordem indicada, e a ligação final
  apenas?: string[]
  ligacao?: { texto: string; to: string }
  // No telemóvel e no tablet a lista fica recolhida (abre ao toque); no computador fica aberta
  recolhidaNoTelemovel?: boolean
}

function ListaRelacionada({
  titulo,
  itens,
  base,
  atual,
  apenas,
  ligacao,
  recolhidaNoTelemovel,
}: ListaRelacionadaProps) {
  const [aberta] = useState(() => !recolhidaNoTelemovel || window.matchMedia('(min-width: 1024px)').matches)
  const lista = (
    <ul className="mt-3">
      {(apenas ? apenas.flatMap((s) => itens.filter((i) => i.slug === s)) : itens)
        .filter((i) => i.slug !== atual)
        .map((i) => (
          <li key={i.slug} className="border-b border-espuma">
            <Link to={`${base}/${i.slug}`} className="block py-2.5 text-[0.9375rem] text-tinta hover:text-mare">
              {i.titulo}
            </Link>
          </li>
        ))}
    </ul>
  )
  const ligacaoFinal = ligacao && (
    <Link
      to={ligacao.to}
      className="mt-4 inline-block text-[0.9375rem] font-medium text-mare underline-offset-4 hover:underline"
    >
      {ligacao.texto}
    </Link>
  )
  if (recolhidaNoTelemovel) {
    return (
      <nav aria-label={titulo}>
        <details open={aberta} className="rounded-sm border border-mare-claro px-5 lg:border-0 lg:px-0">
          <summary className="min-h-12 cursor-pointer py-3 font-sans text-sm font-semibold text-pedra lg:pointer-events-none lg:list-none lg:py-0 lg:[&::-webkit-details-marker]:hidden">
            {titulo}
          </summary>
          {lista}
          {ligacaoFinal}
          <div className="h-3 lg:hidden" />
        </details>
      </nav>
    )
  }
  return (
    <nav aria-label={titulo}>
      <h2 className="font-sans text-sm font-semibold text-pedra">{titulo}</h2>
      {lista}
      {ligacaoFinal}
    </nav>
  )
}

export default ListaRelacionada
