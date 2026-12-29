import {
  desenvolvimentoAcompanhamento,
  desenvolvimentoDuvidas,
  desenvolvimentoMomento,
  desenvolvimentoSim,
} from '../data/desenvolvimento'

import { tr } from '../i18n/tr'
const titulo = 'font-serif text-[1.875rem] leading-tight font-normal text-balance text-abrigo md:text-[2.25rem]'
const texto = 'max-w-[42rem] space-y-4 text-lg leading-relaxed text-tinta'

// Segunda parte do corpo de Desenvolvimento Pessoal: dizer sim a si, acompanhamento, momento para si e perguntas
function DesenvolvimentoCorpoFinal() {
  return (
    <div className="space-y-16 md:space-y-20">
      <section>
        <h2 className={titulo}>{desenvolvimentoSim.titulo}</h2>
        <div className={`mt-6 ${texto}`}>
          {desenvolvimentoSim.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="font-serif text-xl text-abrigo italic md:text-[1.375rem]">{desenvolvimentoSim.frase}</p>
        </div>
      </section>

      <section>
        <h2 className={titulo}>{desenvolvimentoAcompanhamento.titulo}</h2>
        <img
          src="/imagens/desenvolvimento/acompanhamento.webp"
          alt={tr('Carlos Castro, de blazer azul, sentado à secretária, a escutar uma pessoa numa consulta')}
          loading="lazy"
          className="mt-8 aspect-4/3 w-full max-w-[42rem] rounded-sm object-cover"
        />
        <ol className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {desenvolvimentoAcompanhamento.passos.map((p, i) => {
            const ultimo = i === desenvolvimentoAcompanhamento.passos.length - 1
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

      <section className="rounded-sm bg-espuma p-7 md:p-10">
        <h2 className="font-serif text-[1.75rem] leading-tight text-abrigo md:text-[2rem]">
          {desenvolvimentoMomento.titulo}
        </h2>
        <div className="mt-5 max-w-[42rem] space-y-3 font-serif text-xl text-abrigo/90 italic">
          {desenvolvimentoMomento.introducao.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ul className="mt-6 max-w-[42rem] space-y-4">
          {desenvolvimentoMomento.perguntas.map((q) => (
            <li key={q} className="flex items-start gap-3 text-lg text-tinta">
              <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-mare" />
              {q}
            </li>
          ))}
        </ul>
        <p className="mt-6 font-serif text-xl text-abrigo/90 italic">{desenvolvimentoMomento.nota}</p>
        <p className="mt-4 text-lg font-semibold text-abrigo">{desenvolvimentoMomento.frase}</p>
      </section>

      <section>
        <h2 className={titulo}>{desenvolvimentoDuvidas.titulo}</h2>
        <div className="mt-6 border-t border-contorno/30">
          {desenvolvimentoDuvidas.itens.map((q) => (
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
        <p className="mt-6 max-w-[42rem] text-sm text-pedra">{desenvolvimentoDuvidas.nota}</p>
      </section>
    </div>
  )
}

export default DesenvolvimentoCorpoFinal
