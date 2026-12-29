import { useState } from 'react'
import { contornosMapa, mapaViewBox, pontosMapa, type PontoMapa } from '../data/mapaPercurso'
import { rolarPara } from '../utils/rolarPara'

import { tr } from '../i18n/tr'
// Dimensões do desenho do mapa (as mesmas do viewBox), para posicionar o nome sobre cada ponto
const larguraMapa = 1360
const alturaMapa = 640

// Mapa do percurso: ao passar o rato (ou o foco do teclado) por um ponto aparece o nome do local, e o clique
// leva à entrada. Por baixo, os mesmos nomes em ligações, para escolher com facilidade no telemóvel
function PercursoMapa() {
  const [ativo, setAtivo] = useState<PontoMapa | null>(null)
  const ir = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    rolarPara(id)
  }
  // Perto das margens, o nome encosta-se para o lado de dentro, para não ser cortado
  const deslocamento = ativo ? (ativo.x > larguraMapa - 200 ? '-100%' : ativo.x < 200 ? '0%' : '-50%') : '-50%'
  return (
    <div className="my-6 text-center md:my-10">
      <p className="text-xs font-semibold tracking-[0.13em] text-[#8a5a2b] uppercase">
        {tr('Explore o percurso por localidade')}
      </p>
      <div className="relative mt-4">
        <svg
          viewBox={mapaViewBox}
          role="group"
          aria-label={tr('Mapa do percurso internacional')}
          className="h-auto w-full rounded-sm border border-contorno/30 bg-[#e2eeed]"
        >
          <path d={contornosMapa} fill="#faf8ef" stroke="#b3cdc7" />
          <text x="800" y="290" textAnchor="middle" fill="#638e8b" fontSize="21" letterSpacing="5">
            {tr('ATLÂNTICO')}
          </text>
          {pontosMapa.map((p) => (
            <a
              key={p.nome}
              href={`#${p.id}`}
              aria-label={tr(p.nome)}
              onClick={ir(p.id)}
              onMouseEnter={() => setAtivo(p)}
              onMouseLeave={() => setAtivo(null)}
              onFocus={() => setAtivo(p)}
              onBlur={() => setAtivo(null)}
              className="group cursor-pointer outline-none"
            >
              {/* Área de toque maior do que o ponto desenhado */}
              <circle cx={p.x} cy={p.y} r="14" fill="transparent" />
              <circle
                cx={p.x}
                cy={p.y}
                r={ativo?.nome === p.nome ? 8 : 6}
                fill={ativo?.nome === p.nome ? '#0f3a3b' : '#b57539'}
                stroke="white"
                strokeWidth="2"
                className="transition-[r,fill]"
              />
            </a>
          ))}
        </svg>
        {ativo && (
          <span
            role="presentation"
            className="pointer-events-none absolute z-10 rounded-sm bg-abrigo px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-white shadow-lg"
            style={{
              left: `${(ativo.x / larguraMapa) * 100}%`,
              top: `${(ativo.y / alturaMapa) * 100}%`,
              transform: `translate(${deslocamento}, calc(-100% - 14px))`,
            }}
          >
            {tr(ativo.nome)}
          </span>
        )}
      </div>
      <ul className="mt-4 flex flex-wrap justify-center gap-x-2">
        {pontosMapa.map((p) => (
          <li key={p.nome}>
            <a
              href={`#${p.id}`}
              onClick={ir(p.id)}
              className="inline-flex min-h-11 items-center px-2 text-[0.9375rem] text-mare underline underline-offset-4 hover:text-abrigo"
            >
              {tr(p.nome)}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default PercursoMapa
