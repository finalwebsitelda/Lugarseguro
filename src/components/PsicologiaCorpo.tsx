import Botao from './Botao'
import {
  psicologiaEtapas,
  psicologiaInformacao,
  psicologiaMomentos,
  psicologiaPassos,
  psicologiaPerguntas,
  psicologiaSituacoes,
} from '../data/psicologia'

import { tr } from '../i18n/tr'
const titulo = 'font-serif text-[1.875rem] leading-tight font-normal text-balance text-abrigo md:text-[2.25rem]'

// Corpo da página de Psicologia: momentos, situações, etapas da vida, passos, perguntas e informação importante
function PsicologiaCorpo() {
  return (
    <div className="space-y-16 md:space-y-20">
      <section>
        <h2 className={titulo}>{psicologiaMomentos.titulo}</h2>
        <div className="mt-6 max-w-[42rem] space-y-4 text-lg leading-relaxed text-tinta">
          {psicologiaMomentos.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="font-serif text-xl text-abrigo italic md:text-[1.375rem]">{psicologiaMomentos.frase}</p>
        </div>
      </section>

      <section>
        <h2 className={titulo}>{psicologiaSituacoes.titulo}</h2>
        <p className="mt-6 max-w-[42rem] text-lg leading-relaxed text-tinta">{psicologiaSituacoes.intro}</p>
        <ul className="mt-6 grid gap-x-10 sm:grid-flow-col sm:grid-rows-8">
          {psicologiaSituacoes.lista.map((s) => (
            <li key={s} className="flex items-start gap-3 border-b border-contorno/25 py-2.5 text-lg text-tinta">
              <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-mare" />
              {s}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[42rem] text-lg leading-relaxed text-tinta">{psicologiaSituacoes.fecho}</p>
        <div className="mt-6">
          <Botao to="/areas-de-intervencao" tom="contorno">
            {tr('Conhecer as áreas de intervenção →')}
          </Botao>
        </div>
      </section>

      <section>
        <h2 className={titulo}>{psicologiaEtapas.titulo}</h2>
        <div className="mt-8 grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {psicologiaEtapas.blocos.map((b) => (
            <div key={b.titulo} className="border-t-2 border-mare pt-5">
              <h3 className="font-serif text-[1.75rem] leading-tight text-abrigo">{b.titulo}</h3>
              <p className="mt-1 text-sm font-semibold tracking-[0.08em] text-[#8a5a2b] uppercase">{b.subtitulo}</p>
              <div className="mt-4 space-y-3 text-[1.0625rem] leading-relaxed text-tinta">
                {b.paragrafos.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className={titulo}>{psicologiaPassos.titulo}</h2>
        <ol className="mt-8 grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {psicologiaPassos.passos.map((p, i) => {
            const ultimo = i === psicologiaPassos.passos.length - 1
            return (
              <li key={p.titulo} className="relative pl-[4.5rem]">
                <span
                  aria-hidden="true"
                  className={`absolute top-0 left-0 flex h-14 w-14 items-center justify-center rounded-full font-serif text-xl ${
                    ultimo ? 'bg-luz text-abrigo' : 'bg-abrigo text-white'
                  }`}
                >
                  0{i + 1}
                </span>
                <h3 className="pt-3 font-sans text-xl font-semibold text-abrigo">{p.titulo}</h3>
                <div className="mt-3 space-y-3 text-[1.0625rem] leading-relaxed text-tinta">
                  {p.paragrafos.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              </li>
            )
          })}
        </ol>
      </section>

      <section>
        <h2 className={titulo}>{psicologiaPerguntas.titulo}</h2>
        <div className="mt-6 border-t border-contorno/30">
          {psicologiaPerguntas.itens.map((q) => (
            <details key={q.pergunta} className="group border-b border-contorno/30">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-sans text-lg font-semibold text-abrigo marker:hidden [&::-webkit-details-marker]:hidden">
                {q.pergunta}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 8"
                  className="h-2 w-3 shrink-0 transition-transform group-open:rotate-180"
                >
                  <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </summary>
              <p className="max-w-[42rem] pb-5 text-[1.0625rem] leading-relaxed text-tinta">{q.resposta}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="rounded-sm bg-espuma p-7 md:p-9">
        <h2 className="font-serif text-[1.75rem] leading-tight text-abrigo md:text-[2rem]">
          {psicologiaInformacao.titulo}
        </h2>
        <div className="mt-4 max-w-[42rem] space-y-3 text-[1.0625rem] leading-relaxed text-tinta">
          {psicologiaInformacao.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="text-pedra italic">{psicologiaInformacao.nota}</p>
        </div>
      </section>
    </div>
  )
}

export default PsicologiaCorpo
