import type { ReactNode } from 'react'
import Sobretitulo from './Sobretitulo'

import { tr } from '../i18n/tr'
// 03: os três valores, com o veleiro, a bússola e o sol desenhados nas maquetes
const valores: { nome: string; texto: string; desenho: ReactNode }[] = [
  {
    nome: tr('Coragem'),
    texto: tr('Por vezes, a coragem começa com uma frase dita baixinho. «Preciso de ajuda.»'),
    desenho: (
      <>
        <path d="M-68-11Q0-2 65-11L44 7H-44Z" />
        <path d="M-7-24V-100Q-22-62-57-21ZM4-89Q44-57 53-24L4-21Q20-50 4-89Z" />
        <path d="M-7-100l-20 5 13 5M-31 24h54" />
      </>
    ),
  },
  {
    nome: tr('Verdade'),
    texto: tr('Poder dizer o que sentimos, mesmo quando é difícil, sem ter de fingir que está tudo bem.'),
    desenho: (
      <g transform="translate(0 -44)">
        <circle r="50" />
        <circle r="41" strokeWidth="1" />
        <path d="M0-50v13M0 50v-13M-50 0h13M50 0h-13M-28 68h56" />
        <path d="M-18 29L-8-5 18-29 8 5ZM-8-5L8 5" />
        <path d="M-8-5L18-29 8 5Z" fill="currentColor" />
      </g>
    ),
  },
  {
    nome: tr('Luz'),
    texto: tr('Olhar para nós com mais carinho e começar a ver possibilidades onde antes só víamos obstáculos.'),
    desenho: (
      <g transform="translate(0 -4)">
        <path d="M-44 0a44 44 0 0 1 88 0M-65 0H65M-32 14h64M-19 27h38M-8 39H8" />
        <path d="M0-58v-31M-29-50l-11-19M29-50l11-19M-50-29l-22-13M50-29l22-13" />
      </g>
    ),
  },
]

function QuemSomosFilosofia() {
  return (
    <section className="bg-abrigo text-white">
      <div className="site-container py-14 text-center md:py-20">
        <Sobretitulo centrado claro>
          {tr('A nossa filosofia')}
        </Sobretitulo>
        <h2 className="mt-6 font-serif text-[2.25rem] leading-[1.1] font-normal md:text-[3.5rem]">
          {tr('Aquilo em que')} <em>{tr('acreditamos')}</em>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/85">
          {tr(
            'Por vezes, o que estamos a viver torna difícil reconhecer a força que temos. Acreditamos que, com tempo e apoio, podemos voltar a confiar em nós.',
          )}
        </p>
        <ul className="mt-14 grid gap-14 md:grid-cols-3 md:gap-8">
          {valores.map((v) => (
            <li key={v.nome}>
              <svg
                aria-hidden="true"
                viewBox="-80 -110 160 150"
                className="mx-auto h-28 text-luz"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {v.desenho}
              </svg>
              <h3 className="mt-6 font-serif text-[2rem] leading-tight">{v.nome}</h3>
              <p className="mx-auto mt-4 max-w-xs text-lg text-white/85">{v.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default QuemSomosFilosofia
