import { ancora } from '../utils/markdown'
import TextoComApoio from './TextoComApoio'

import { tr } from '../i18n/tr'
interface Etapa {
  titulo: string
  // Nome curto, para a caixa do diagrama
  curto: string
  texto: string
}

// Posição de cada caixa do diagrama (centro) e rotação da seta que a antecede, em volta do círculo
const posicoes = [
  { x: 200, y: 45, seta: 36 },
  { x: 333, y: 142, seta: 108 },
  { x: 282, y: 298, seta: 180 },
  { x: 118, y: 298, seta: 252 },
  { x: 67, y: 142, seta: 324 },
]

// Diagrama circular em que cada etapa leva à sua explicação, seguido da explicação de cada etapa
function CicloEtapas({
  etapas,
  centro = [tr('O ciclo'), tr('Escolha uma etapa')],
  voltarA,
}: {
  etapas: Etapa[]
  centro?: [string, string]
  voltarA?: string
}) {
  return (
    <>
      <svg
        viewBox="0 0 400 350"
        role="group"
        aria-label={tr('O ciclo: escolha uma etapa para ler a explicação')}
        className="mx-auto mt-8 block w-full max-w-[510px] font-sans text-sm"
        textAnchor="middle"
      >
        <circle cx="200" cy="185" r="140" stroke="#ba883e" strokeWidth="2" fill="none" />
        <text x="200" y="185" fill="#0f3a3b" fontSize="24" className="font-serif">
          {centro[0]}
        </text>
        <text x="200" y="210" fill="#0f3a3b">
          {centro[1]}
        </text>
        {etapas.map((e, i) => {
          const p = posicoes[i]
          return (
            <g key={e.titulo}>
              <path transform={`rotate(${p.seta} 200 185)`} d="M194 38L208 45L194 52Z" fill="#ba883e" />
              <g transform={`translate(${p.x} ${p.y})`}>
                <a href={`#etapa-${i + 1}`} className="group cursor-pointer">
                  <rect
                    x="-62"
                    y="-29"
                    width="124"
                    height="58"
                    rx="14"
                    className="fill-[#114b48] group-hover:fill-[#217b77] group-focus:fill-[#217b77]"
                  />
                  <text y="-5" fill="#ffda91">
                    0{i + 1}
                  </text>
                  <text y="15" fill="white">
                    {e.curto}
                  </text>
                </a>
              </g>
            </g>
          )
        })}
      </svg>
      <div className="mt-8 space-y-6">
        {etapas.map((e, i) => (
          <div key={e.titulo} id={`etapa-${i + 1}`} className="scroll-mt-28 rounded-sm p-3 target:bg-[#ffedc9]">
            <h3 className="font-sans text-xl font-semibold text-abrigo">{e.titulo}</h3>
            <p className="mt-2 max-w-[42rem] text-lg leading-relaxed text-tinta">
              <TextoComApoio texto={e.texto} />
            </p>
            {voltarA && (
              <a
                href={`#${ancora(voltarA)}`}
                className="mt-2 inline-flex min-h-11 items-center font-sans text-sm font-semibold text-mare underline underline-offset-4"
              >
                {tr('↑ Voltar ao ciclo')}
              </a>
            )}
          </div>
        ))}
      </div>
    </>
  )
}

export default CicloEtapas
