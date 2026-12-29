import {
  hipnoseAbordagem,
  hipnoseCiencia,
  hipnoseDuvidas,
  hipnoseOQueE,
  hipnoseOlhar,
  hipnoseSessao,
  hipnoseSituacoes,
} from '../data/hipnose'

import { tr } from '../i18n/tr'
const titulo = 'font-serif text-[1.875rem] leading-tight font-normal text-balance text-abrigo md:text-[2.25rem]'
const texto = 'max-w-[42rem] space-y-4 text-lg leading-relaxed text-tinta'

// Corpo da página de Hipnose Clínica: olhar, definição, abordagem, situações, ciência, sessão e perguntas
function HipnoseCorpo() {
  return (
    <div className="space-y-16 md:space-y-20">
      <section>
        <h2 className={titulo}>{hipnoseOlhar.titulo}</h2>
        <div className={`mt-6 ${texto}`}>
          {hipnoseOlhar.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="font-serif text-xl text-abrigo italic md:text-[1.375rem]">{hipnoseOlhar.frase}</p>
        </div>
      </section>

      <section>
        <h2 className={titulo}>{hipnoseOQueE.titulo}</h2>
        <div className={`mt-6 ${texto}`}>
          {hipnoseOQueE.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section>
        <h2 className={titulo}>{hipnoseAbordagem.titulo}</h2>
        <div className="mt-8 grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {hipnoseAbordagem.blocos.map((b, i) => (
            <div key={b.titulo} className={`border-t-2 border-mare pt-5 ${i === 2 ? 'sm:col-span-2' : ''}`}>
              <h3 className="font-serif text-[1.5rem] leading-tight text-abrigo md:text-[1.75rem]">{b.titulo}</h3>
              <div className="mt-4 max-w-[42rem] space-y-3 text-[1.0625rem] leading-relaxed text-tinta">
                {b.paragrafos.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className={titulo}>{hipnoseSituacoes.titulo}</h2>
        <p className={`mt-6 ${texto}`}>{hipnoseSituacoes.intro}</p>
        <ul className="mt-6 grid gap-x-10 sm:grid-flow-col sm:grid-rows-5">
          {hipnoseSituacoes.lista.map((s) => (
            <li key={s} className="flex items-start gap-3 border-b border-contorno/25 py-2.5 text-lg text-tinta">
              <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-mare" />
              {s}
            </li>
          ))}
        </ul>
        <p className={`mt-6 ${texto}`}>{hipnoseSituacoes.fecho}</p>
      </section>

      <section>
        <h2 className={titulo}>{hipnoseCiencia.titulo}</h2>
        <p className="mt-4 font-serif text-xl text-abrigo italic md:text-[1.375rem]">{hipnoseCiencia.frase}</p>
        <dl className="mt-8 grid grid-cols-3 gap-2 rounded-sm bg-espuma px-3 py-5 text-center md:gap-4 md:p-8">
          {hipnoseCiencia.numeros.map((n) => (
            <div key={n.rotulo} className="flex min-w-0 flex-col-reverse justify-end">
              <dt className="mt-1 text-xs leading-snug text-tinta md:text-base">{n.rotulo}</dt>
              <dd className="font-serif text-[1.625rem] leading-none font-semibold text-mare md:text-[3.5rem]">
                {n.valor}
              </dd>
            </div>
          ))}
        </dl>
        <div className={`mt-6 ${texto}`}>
          {hipnoseCiencia.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p className="mt-4 text-sm text-pedra">
          {hipnoseCiencia.referencia}{' '}
          <a
            href={hipnoseCiencia.ligacao}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-abrigo"
          >
            {hipnoseCiencia.ligacaoTexto}
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className={titulo}>{hipnoseSessao.titulo}</h2>
        <figure className="mt-8 max-w-[42rem]">
          <img
            src="/imagens/hipnose/sessao.webp"
            alt={tr(
              'Ilustração de uma sessão de Hipnose Clínica: uma mulher reclinada, de olhos fechados, e um homem sentado numa poltrona florida',
            )}
            loading="lazy"
            className="aspect-4/3 w-full rounded-sm object-cover"
          />
          <figcaption className="mt-2 text-sm text-pedra">{hipnoseSessao.legenda}</figcaption>
        </figure>
        <ol className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {hipnoseSessao.passos.map((p, i) => {
            const ultimo = i === hipnoseSessao.passos.length - 1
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
        <h2 className={titulo}>{hipnoseDuvidas.titulo}</h2>
        <div className="mt-6 border-t border-contorno/30">
          {hipnoseDuvidas.itens.map((q) => (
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
    </div>
  )
}

export default HipnoseCorpo
