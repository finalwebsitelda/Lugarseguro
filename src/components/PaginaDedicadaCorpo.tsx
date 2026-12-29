import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { BlocoDedicado, PaginaDedicada } from '../data/paginaDedicada'
import { ancora } from '../utils/markdown'
import Botao from './Botao'
import CicloEtapas from './CicloEtapas'
import IndiceArtigo from './IndiceArtigo'
import TextoComApoio from './TextoComApoio'

import { tr } from '../i18n/tr'
const titulo =
  'scroll-mt-28 font-serif text-[1.875rem] leading-tight font-normal text-balance text-abrigo md:text-[2.25rem]'
const texto = 'max-w-[42rem] text-lg leading-relaxed text-tinta'

// Lista de acordeões (perguntas frequentes e informação recolhível).
// Um acordeão com «id» abre-se (e fica à vista) quando o endereço termina em #id
function Acordeoes({
  itens,
  className = 'mt-6',
}: {
  itens: { titulo: string; texto: string; id?: string; rotulo?: string }[]
  className?: string
}) {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const el = document.getElementById(hash.slice(1))
    if (el instanceof HTMLDetailsElement) {
      el.open = true
      el.scrollIntoView({ block: 'start' })
    }
  }, [hash])
  return (
    <div className={`${className} border-t border-espuma`}>
      {itens.map((p) => (
        <details key={p.titulo} id={p.id} className="group scroll-mt-28 border-b border-espuma">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-abrigo marker:content-none [&::-webkit-details-marker]:hidden">
            <span>
              {p.rotulo && <span className="block font-sans text-sm font-normal text-pedra">{p.rotulo}</span>}
              {p.titulo}
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 12 8"
              className="h-2 w-3 shrink-0 text-mare transition-transform group-open:rotate-180"
            >
              <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </summary>
          <p className="pb-5 text-lg leading-relaxed whitespace-pre-line text-tinta">
            <TextoComApoio texto={p.texto} />
          </p>
        </details>
      ))}
    </div>
  )
}

function Bloco({ b }: { b: BlocoDedicado }) {
  switch (b.t) {
    case 'p':
      return (
        <p className={`mt-4 whitespace-pre-line ${texto}`}>
          <TextoComApoio texto={b.texto} />
        </p>
      )
    case 'aviso':
      // Aviso de segurança: sempre visível, antes das sugestões
      return (
        <p className={`mt-6 border-l-4 border-luz bg-[#fdf0d9] px-5 py-4 ${texto}`}>
          <TextoComApoio texto={b.texto} />
        </p>
      )
    case 'lista':
      return (
        <ol className={`mt-4 list-decimal space-y-3 pl-6 marker:font-semibold marker:text-mare ${texto}`}>
          {b.itens.map((i) => (
            <li key={i} className="pl-1">
              <TextoComApoio texto={i} />
            </li>
          ))}
        </ol>
      )
    case 'ciclo':
      return <CicloEtapas etapas={b.etapas} centro={b.centro} voltarA={b.voltarA} />
    case 'acordeoes':
      return <Acordeoes itens={b.itens} />
    case 'quadro':
      return (
        <blockquote className="mt-8 max-w-[42rem] rounded-sm bg-espuma px-6 py-7 font-serif text-[1.375rem] leading-snug text-mare italic md:px-8 md:text-[1.625rem]">
          {b.texto}
        </blockquote>
      )
    case 'caixa':
      return (
        <div className={`mt-6 space-y-4 rounded-sm bg-espuma px-6 py-6 md:px-8 ${texto}`}>
          {b.itens.map((i) => (
            <p key={i}>
              <TextoComApoio texto={i} />
            </p>
          ))}
        </div>
      )
    case 'destaqueCaixa':
      return (
        <div className="mt-8 rounded-sm bg-espuma px-6 py-6 md:px-8 [&>:first-child]:mt-0">
          {b.blocos.map((x, i) => (
            <Bloco key={i} b={x} />
          ))}
        </div>
      )
    case 'pontos':
      return (
        <ul className={`mt-4 list-disc space-y-3 pl-6 marker:text-mare ${texto}`}>
          {b.itens.map((i) => (
            <li key={i} className="pl-1">
              <TextoComApoio texto={i} />
            </li>
          ))}
        </ul>
      )
    case 'subtitulo':
      return (
        <h3 id={ancora(b.texto)} className="mt-8 scroll-mt-28 font-sans text-xl font-semibold text-abrigo">
          {b.texto}
        </h3>
      )
    case 'irPara':
      return (
        <div className="mt-8">
          <Link
            to={{ hash: ancora(b.destino) }}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-mare px-6 font-sans text-base font-medium text-white transition-colors hover:bg-abrigo"
          >
            {b.texto}
          </Link>
        </div>
      )
    case 'cartoes':
      return (
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {b.cartoes.map((c, i) => {
            const ultimo = i === b.cartoes.length - 1 && b.cartoes.length % 2 === 1
            return (
              <div key={c.titulo} className={`rounded-sm p-5 ${ultimo ? 'bg-[#fbf3e1] md:col-span-2' : 'bg-espuma'}`}>
                {!b.semNumeracao && (
                  <p className="text-xs font-semibold tracking-wider text-[#8a5a2b]">
                    0{i + 1} / 0{b.cartoes.length}
                  </p>
                )}
                <h3 className="mt-1 font-serif text-2xl text-abrigo">{c.titulo}</h3>
                <p className="mt-2 text-[1.0625rem] leading-relaxed text-tinta">{c.texto}</p>
              </div>
            )
          })}
        </div>
      )
    case 'tabela':
      return (
        <table className="mt-6 w-full table-fixed border-collapse border border-mare-claro text-left text-base text-tinta">
          <thead>
            <tr className="bg-espuma">
              {b.cabecalho.map((h) => (
                <th
                  key={h}
                  scope="col"
                  className="border border-mare-claro px-3 py-3 font-semibold text-abrigo md:px-4"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.linhas.map((l) => (
              <tr key={l[0]}>
                {l.map((c) => (
                  <td key={c} className="border border-mare-claro px-3 py-2.5 align-top break-words hyphens-auto max-[359px]:text-sm md:px-4">
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )
    case 'pares':
      return (
        <div className="mt-4">
          {b.pares.map((p) => (
            <div key={p.de} className="grid gap-1 border-t border-mare-claro py-4 md:grid-cols-[1fr_1.6fr] md:gap-6">
              <p className="text-base text-pedra">{p.de}</p>
              <p className="font-medium text-abrigo">{p.para}</p>
            </div>
          ))}
        </div>
      )
    case 'botao':
      return (
        <div className="mt-8">
          <Botao to="/contactos#marcar">{b.texto}</Botao>
        </div>
      )
    case 'passos':
      return (
        <ol className="mt-8 space-y-10">
          {b.passos.map((p, i) => (
            <li key={p.titulo} className="relative pl-[4.5rem]">
              <span
                aria-hidden="true"
                className={`absolute top-0 left-0 flex h-14 w-14 items-center justify-center rounded-full font-serif text-xl ${
                  i === b.passos.length - 1 ? 'bg-luz text-abrigo' : 'bg-abrigo text-white'
                }`}
              >
                0{i + 1}
              </span>
              <h3 className="pt-3 font-sans text-xl font-semibold text-abrigo">{p.titulo}</h3>
              <p className="mt-3 max-w-[42rem] text-[1.0625rem] leading-relaxed text-tinta">{p.texto}</p>
            </li>
          ))}
        </ol>
      )
  }
}

// Corpo das páginas dedicadas das áreas: resumo, índice, secções, perguntas frequentes e nota
function PaginaDedicadaCorpo({ pagina }: { pagina: PaginaDedicada }) {
  const titulos = [...pagina.seccoes.map((s) => s.titulo), pagina.tituloPerguntas ?? tr('Perguntas frequentes')]
  return (
    <>
      <section aria-labelledby="em-resumo" className="mb-8 rounded-sm bg-espuma p-6 md:p-8">
        <h2 id="em-resumo" className="font-serif text-2xl text-abrigo">
          {tr('Em resumo')}
        </h2>
        {pagina.resumo.some((r) => r.titulo) ? (
          <dl className="mt-4 space-y-4">
            {pagina.resumo.map((r) => (
              <div key={r.texto}>
                <dt className="font-semibold text-abrigo">{r.titulo}</dt>
                <dd className="whitespace-pre-line">
                  <TextoComApoio texto={r.texto} />
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <div className="mt-4 space-y-4">
            {pagina.resumo.map((r) => (
              <p key={r.texto}>
                <TextoComApoio texto={r.texto} />
              </p>
            ))}
          </div>
        )}
      </section>
      <IndiceArtigo titulos={titulos} rotulo={tr('Nesta página')} />
      <div className="space-y-16 md:space-y-20">
        {pagina.seccoes.map((s) => (
          <section key={s.titulo} className={s.destaque ? 'rounded-sm bg-espuma p-6 md:p-10' : undefined}>
            <h2 id={ancora(s.titulo)} className={titulo}>
              {s.titulo}
            </h2>
            {s.blocos.map((b, i) => (
              <Bloco key={i} b={b} />
            ))}
          </section>
        ))}
        <section>
          <h2 id={ancora(pagina.tituloPerguntas ?? tr('Perguntas frequentes'))} className={titulo}>
            {pagina.tituloPerguntas ?? tr('Perguntas frequentes')}
          </h2>
          <Acordeoes itens={pagina.perguntas.map((p) => ({ titulo: p.pergunta, texto: p.resposta }))} />
        </section>
      </div>
      {pagina.citacaoFinal && (
        <blockquote className="mt-16 max-w-[42rem] border-l-2 border-luz pl-5 font-serif text-[1.375rem] leading-snug text-mare italic md:text-[1.625rem]">
          <span className="whitespace-pre-line">{pagina.citacaoFinal.texto}</span>
          {pagina.citacaoFinal.autor && (
            <footer className="mt-2 font-sans text-sm text-pedra not-italic">{pagina.citacaoFinal.autor}</footer>
          )}
        </blockquote>
      )}
      <p className="mt-16 rounded-sm border border-contorno p-5 text-[0.9375rem] text-tinta">{pagina.nota}</p>
    </>
  )
}

export default PaginaDedicadaCorpo
