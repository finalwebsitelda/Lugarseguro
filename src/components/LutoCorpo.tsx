import { lutoAcompanhamento, lutoApoio, lutoCalendario, lutoDuvidas, lutoMudou, lutoPausa } from '../data/luto'

const titulo = 'font-serif text-[1.875rem] leading-tight font-normal text-balance text-abrigo md:text-[2.25rem]'
const texto = 'max-w-[42rem] space-y-4 text-lg leading-relaxed text-tinta'

// Corpo da página «Luto e perdas emocionais»: perdas, calendário, apoio, acompanhamento, pausa e perguntas
function LutoCorpo() {
  return (
    <div className="space-y-16 md:space-y-20">
      <section>
        <h2 className={titulo}>{lutoMudou.titulo}</h2>
        <div className={`mt-6 ${texto}`}>
          {lutoMudou.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="font-serif text-xl text-abrigo italic md:text-[1.375rem]">{lutoMudou.frase}</p>
        </div>
      </section>

      <section>
        <h2 className={titulo}>{lutoCalendario.titulo}</h2>
        <div className={`mt-6 ${texto}`}>
          {lutoCalendario.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section>
        <h2 className={titulo}>{lutoApoio.titulo}</h2>
        <p className={`mt-6 ${texto}`}>{lutoApoio.intro}</p>
        <ul className="mt-4 max-w-[42rem]">
          {lutoApoio.lista.map((s) => (
            <li key={s} className="flex items-start gap-3 border-b border-contorno/25 py-3 text-lg text-tinta">
              <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-mare" />
              {s}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className={titulo}>{lutoAcompanhamento.titulo}</h2>
        <ol className="mt-8 space-y-10">
          {lutoAcompanhamento.passos.map((p, i) => {
            const ultimo = i === lutoAcompanhamento.passos.length - 1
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
                <p className="mt-3 max-w-[42rem] text-[1.0625rem] leading-relaxed text-tinta">{p.texto}</p>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="rounded-sm bg-espuma p-7 md:p-10">
        <h2 className="font-serif text-[1.75rem] leading-tight text-abrigo md:text-[2rem]">{lutoPausa.titulo}</h2>
        <div className="mt-4 max-w-[42rem] space-y-3 text-[1.0625rem] leading-relaxed text-tinta">
          {lutoPausa.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p className="mt-5 max-w-[42rem] font-serif text-xl leading-snug text-abrigo italic md:text-[1.5rem]">
          {lutoPausa.frase}
        </p>
      </section>

      <section>
        <h2 className={titulo}>{lutoDuvidas.titulo}</h2>
        <div className="mt-6 border-t border-contorno/30">
          {lutoDuvidas.itens.map((q) => (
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

export default LutoCorpo
