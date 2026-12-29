import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import { tr } from '../i18n/tr'
// Abertura das páginas internas: caminho, título, introdução e imagem opcional
interface Migalha {
  label: string
  to: string
}

interface CabecalhoPaginaProps {
  titulo: string
  // Título em linhas fixas, com a letra a ajustar-se à largura do ecrã
  tituloEmLinhas?: string[]
  intro?: ReactNode
  imagem?: string | null
  migalhas?: Migalha[]
  // Nas fotografias de pessoas, o corte preserva o topo (a cabeça)
  retrato?: boolean
  // Texto centrado na vertical em relação à fotografia
  centrado?: boolean
  // Imagem que se funde no fundo, à direita (40% da largura), sem texto por cima; no telemóvel fica por baixo do texto
  imagemFundida?: string
  // Enquadramento da imagem fundida (object-position), por exemplo '85% 40%'
  posicaoImagem?: string
  // Classes da altura da faixa no telemóvel e no tablet (por omissão h-44 md:h-56)
  alturaFaixa?: string
  // Menos espaço acima e abaixo do conteúdo
  compacto?: boolean
}

function CabecalhoPagina({
  titulo,
  tituloEmLinhas,
  intro,
  imagem,
  migalhas = [],
  retrato = false,
  centrado = false,
  imagemFundida,
  posicaoImagem = '72% 30%',
  alturaFaixa = 'h-44 md:h-56',
  compacto = false,
}: CabecalhoPaginaProps) {
  return (
    <section className={`bg-espuma ${imagemFundida ? 'relative isolate overflow-hidden' : ''}`}>
      {imagemFundida && (
        <>
          {/* Computador: a imagem ocupa os 40% da direita (até à borda do ecrã) e desvanece-se para a esquerda */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 -z-10 hidden lg:block"
            style={{
              width: 'calc(0.4 * min(100vw - 96px, 1376px) + (100vw - min(100vw - 96px, 1376px)) / 2)',
              maskImage: 'linear-gradient(to right, transparent 0%, #000 38%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, #000 38%)',
            }}
          >
            <img
              src={imagemFundida}
              alt=""
              className="h-full w-full object-cover"
              style={{ objectPosition: posicaoImagem }}
            />
          </div>
        </>
      )}
      <div
        className={`site-container grid gap-10 ${imagemFundida || compacto ? 'py-8 md:py-12' : 'py-12 md:py-16'} ${imagem ? `lg:grid-cols-12 ${centrado ? 'lg:items-center' : 'lg:items-end'}` : ''}`}
      >
        <div className={imagem ? 'lg:col-span-7' : imagemFundida ? 'lg:max-w-[60%]' : ''}>
          {migalhas.length > 0 && (
            <nav aria-label={tr('Caminho')} className="mb-6 text-sm text-pedra">
              <ol className="flex flex-wrap gap-x-2">
                <li>
                  <Link to="/" className="hover:text-mare hover:underline">
                    {tr('Início')}
                  </Link>
                </li>
                {migalhas.map((m) => (
                  <li key={m.to} className="before:mr-2 before:content-['/']">
                    <Link to={m.to} className="hover:text-mare hover:underline">
                      {m.label}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          {tituloEmLinhas ? (
            <h1
              aria-label={titulo}
              className="font-serif text-[1.875rem] leading-[1.08] font-light text-abrigo min-[400px]:text-[2.25rem] md:text-[3.25rem] lg:text-[2.75rem] xl:text-[3.5rem] 2xl:text-[4rem]"
            >
              {tituloEmLinhas.map((l) => (
                <span key={l} aria-hidden="true" className="block">
                  {l}
                </span>
              ))}
            </h1>
          ) : (
            <h1 className="max-w-[18ch] font-serif text-[2.25rem] leading-[1.05] font-light break-words text-abrigo min-[400px]:text-[2.75rem] md:text-[4rem]">
              {titulo}
            </h1>
          )}
          {intro && <div className="mt-6 max-w-prose text-lg text-pedra md:text-xl">{intro}</div>}
        </div>
        {imagemFundida && (
          // Telemóvel e tablet: imagem baixa, por baixo do texto, a desvanecer-se no topo
          <div
            aria-hidden="true"
            className={`-mx-5 -mb-8 md:-mx-12 md:-mb-12 ${alturaFaixa} lg:hidden`}
            style={{
              maskImage: 'linear-gradient(to bottom, transparent 0%, #000 45%)',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 45%)',
            }}
          >
            <img
              src={imagemFundida}
              alt=""
              className="h-full w-full object-cover"
              style={{ objectPosition: posicaoImagem }}
            />
          </div>
        )}
        {imagem && (
          <div className="lg:col-span-5">
            <img
              src={imagem}
              alt=""
              className={`aspect-[4/3] w-full rounded-sm object-cover ${retrato ? 'object-top' : ''}`}
            />
          </div>
        )}
      </div>
    </section>
  )
}

export default CabecalhoPagina
