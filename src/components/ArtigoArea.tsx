import { Link } from 'react-router-dom'
import type { AreaNova, Bloco } from '../data/areasNovas'
import { ancora } from '../utils/markdown'
import IndiceArtigo from './IndiceArtigo'
import PerguntasFrequentes from './PerguntasFrequentes'
import TextoComNegrito from './TextoComNegrito'

import { tr } from '../i18n/tr'
// Um bloco do artigo: parágrafo, lista, frase em destaque, quadro, fotografia ou ligação
function BlocoArtigo({ b }: { b: Bloco }) {
  switch (b.t) {
    case 'p':
      return (
        <p className="mt-4 text-lg leading-relaxed text-tinta">
          <TextoComNegrito texto={b.texto} />
        </p>
      )
    case 'lista':
      return (
        <ul className="mt-4 space-y-2 pl-5 text-lg leading-relaxed text-tinta marker:text-mare [&>li]:list-disc">
          {b.itens.map((i) => (
            <li key={i}>
              <TextoComNegrito texto={i} />
            </li>
          ))}
        </ul>
      )
    case 'destaque':
      return (
        <blockquote className="mt-8 border-l-2 border-luz pl-5 font-serif text-[1.375rem] leading-snug text-mare italic md:text-[1.625rem]">
          {b.texto}
        </blockquote>
      )
    case 'subtitulo':
      return <h3 className="mt-8 text-lg font-semibold text-abrigo">{b.texto}</h3>
    case 'quadro': {
      // Computador: tabela com linhas de separação, tal como no desenho da clínica.
      // Telemóvel: três blocos, um a seguir ao outro
      const linhas = Math.max(...b.colunas.map((c) => c.itens.length))
      return (
        <>
          <table className="mt-6 hidden w-full border-collapse border border-mare-claro text-left text-base text-tinta md:table">
            <caption className="sr-only">{b.colunas.map((c) => c.titulo).join(', ')}</caption>
            <thead>
              <tr className="bg-espuma">
                {b.colunas.map((c) => (
                  <th
                    key={c.titulo}
                    scope="col"
                    className="w-1/3 border border-mare-claro px-4 py-3 font-serif text-xl font-normal text-abrigo"
                  >
                    {c.titulo}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: linhas }, (_, i) => (
                <tr key={i}>
                  {b.colunas.map((c) => (
                    <td key={c.titulo} className="border border-mare-claro px-4 py-2.5">
                      {c.itens[i]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-6 grid gap-4 md:hidden">
            {b.colunas.map((c) => (
              <section key={c.titulo} className="rounded-sm border border-mare-claro bg-espuma/50">
                <h3 className="border-b border-mare-claro bg-espuma px-4 py-3 font-serif text-xl text-abrigo">
                  {c.titulo}
                </h3>
                <ul className="text-[1.0625rem] text-tinta">
                  {c.itens.map((i) => (
                    <li key={i} className="border-b border-mare-claro px-4 py-2.5 last:border-b-0">
                      {i}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </>
      )
    }
    case 'imagem':
      return <img src={b.src} alt={b.alt} loading="lazy" className="mt-8 aspect-[3/2] w-full rounded-sm object-cover" />
    case 'caixa':
      return (
        <div className="mt-8 rounded-sm border border-luz/40 bg-[#fdf6e9] px-6 py-8 md:px-10 md:py-10 [&>:first-child]:mt-0">
          {b.blocos.map((x, i) => (
            <BlocoArtigo key={i} b={x} />
          ))}
        </div>
      )
    case 'ligacao':
      return (
        <Link
          to={b.to}
          className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-mare underline-offset-4 hover:underline"
        >
          {b.texto} <span aria-hidden="true">→</span>
        </Link>
      )
  }
}

// Corpo da página no formato novo: índice, secções e perguntas frequentes
function ArtigoArea({ area }: { area: AreaNova }) {
  const seccoes = area.seccoes ?? []
  const perguntas = area.perguntas ?? []
  const titulos = [...seccoes.map((s) => s.titulo), ...(perguntas.length ? [tr('Perguntas frequentes')] : [])]
  return (
    <>
      <IndiceArtigo titulos={titulos} rotulo={tr('O que vai encontrar nesta página')} />
      {seccoes.map((s) => (
        <section key={s.titulo} className="mt-14 first:mt-0">
          <h2
            id={ancora(s.titulo)}
            className="scroll-mt-28 font-serif text-[2rem] leading-tight font-normal text-balance text-abrigo md:text-[2.25rem]"
          >
            {s.titulo}
          </h2>
          {s.blocos.map((b, i) => (
            <BlocoArtigo key={i} b={b} />
          ))}
        </section>
      ))}
      {perguntas.length > 0 && (
        <section className="mt-14">
          <h2
            id={ancora(tr('Perguntas frequentes'))}
            className="scroll-mt-28 font-serif text-[2rem] leading-tight font-normal text-abrigo md:text-[2.25rem]"
          >
            {tr('Perguntas frequentes')}
          </h2>
          <PerguntasFrequentes perguntas={perguntas} />
        </section>
      )}
    </>
  )
}

export default ArtigoArea
