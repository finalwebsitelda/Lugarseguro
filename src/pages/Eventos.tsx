import { useMemo, useState } from 'react'
import Assinatura from '../components/Assinatura'
import PercursoAbertura from '../components/PercursoAbertura'
import PercursoEncerramento from '../components/PercursoEncerramento'
import PercursoEntrada from '../components/PercursoEntrada'
import PercursoMapa from '../components/PercursoMapa'
import PercursoNavegacao from '../components/PercursoNavegacao'
import VisorFotos from '../components/VisorFotos'
import { segmentosPercurso, type FotoPercurso } from '../data/percurso'
import { useMeta } from '../hooks/useMeta'

import { tr } from '../i18n/tr'
// Nitidez suave que a clínica definiu para algumas fotografias (referida em cada filtro como #ls-detalhe)
function FiltroNitidez() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true" className="absolute">
      <defs>
        <filter id="ls-detalhe" colorInterpolationFilters="sRGB">
          <feConvolveMatrix order="3" kernelMatrix="0 -0.07 0 -0.07 1.28 -0.07 0 -0.07 0" preserveAlpha="true" />
        </filter>
      </defs>
    </svg>
  )
}

// A entrada depois da qual aparece o mapa
const entradaDoMapa = 'a1'

// Aguarela que abre o segmento da solidariedade
const aguarelaSolidariedade = {
  src: '/imagens/percurso/aguarela-maos-planta.webp',
  largura: 1536,
  altura: 1024,
}

function Eventos() {
  useMeta(
    'Um percurso com propósito',
    tr(
      'Congressos internacionais, formação, comunicação social, solidariedade e portas abertas: o percurso de Carlos Castro e do Lugar Seguro.',
    ),
  )
  const [ampliada, setAmpliada] = useState<{ fotos: FotoPercurso[]; indice: number } | null>(null)

  // Nas entradas com fotografia, alterna o lado em que a fotografia aparece
  const fotosAEsquerda = useMemo(() => {
    const lados: Record<string, boolean> = {}
    let n = 0
    segmentosPercurso
      .flatMap((s) => s.entradas)
      .forEach((e) => {
        if (e.fotos.length === 0) return
        lados[e.id] = n % 2 === 1
        n += 1
      })
    return lados
  }, [])

  return (
    <>
      <FiltroNitidez />
      <PercursoAbertura />
      <PercursoNavegacao />
      <div className="site-container">
        <div>
          {segmentosPercurso.map((seg) => {
            const [primeiro, ...resto] = seg.intro
            return (
              <section key={seg.id} id={seg.id} className="scroll-mt-32 pt-8 md:pt-12">
                <div className="mx-auto max-w-[50rem] pb-4 text-center md:pb-6">
                  <p className="text-xs font-semibold tracking-[0.13em] text-[#8a5a2b] uppercase">
                    {seg.numero} &nbsp;/&nbsp; {seg.rotulo}
                  </p>
                  <h2 className="mx-auto mt-3 max-w-[18ch] font-serif text-[2.25rem] leading-[1.1] font-normal text-balance text-abrigo md:text-[3.5rem]">
                    {seg.titulo}
                  </h2>
                  <p className="mt-6 font-serif text-xl leading-relaxed text-tinta italic md:text-[1.375rem]">
                    {primeiro}
                  </p>
                  <div className="mt-4 space-y-4 text-lg leading-relaxed text-tinta">
                    {resto.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>

                {seg.id === 's4' && (
                  <img
                    src={aguarelaSolidariedade.src}
                    alt=""
                    width={aguarelaSolidariedade.largura}
                    height={aguarelaSolidariedade.altura}
                    loading="lazy"
                    className="mx-auto mb-4 h-auto w-full max-w-[34rem] rounded-sm"
                  />
                )}
                {seg.entradas.map((e) => (
                  <div key={e.id}>
                    <PercursoEntrada
                      entrada={e}
                      fotosAEsquerda={fotosAEsquerda[e.id] ?? false}
                      aoAmpliar={(fotos, indice) => setAmpliada({ fotos, indice })}
                    />
                    {e.id === entradaDoMapa && <PercursoMapa />}
                  </div>
                ))}

                {seg.citacao && (
                  <blockquote className="mt-6 mb-2 rounded-sm bg-espuma px-6 py-10 text-center md:px-[7%] md:py-12">
                    <p className="font-serif text-2xl leading-snug text-abrigo md:text-4xl">«{seg.citacao.texto}»</p>
                    <footer className="mt-5">
                      <Assinatura className="mx-auto w-32!" />
                    </footer>
                  </blockquote>
                )}
              </section>
            )
          })}
        </div>
      </div>
      <PercursoEncerramento />

      {ampliada && (
        <VisorFotos
          fotos={ampliada.fotos}
          indice={ampliada.indice}
          aoMudar={(indice) => setAmpliada({ ...ampliada, indice })}
          aoFechar={() => setAmpliada(null)}
        />
      )}
    </>
  )
}

export default Eventos
