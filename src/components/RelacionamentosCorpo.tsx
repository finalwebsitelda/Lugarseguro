import {
  relacionamentosAjuda,
  relacionamentosDuvidas,
  relacionamentosMomentos,
  relacionamentosOnde,
  relacionamentosPausa,
  relacionamentosSeguranca,
} from '../data/relacionamentos'

const titulo = 'font-serif text-[1.875rem] leading-tight font-normal text-balance text-abrigo md:text-[2.25rem]'
const texto = 'max-w-[42rem] space-y-4 text-lg leading-relaxed text-tinta'

// Corpo da página «Relacionamentos e dependência emocional»: reflexão, momentos, pausa, ajuda, segurança e perguntas
function RelacionamentosCorpo() {
  const s = relacionamentosSeguranca
  return (
    <div className="space-y-16 md:space-y-20">
      <section>
        <h2 className={titulo}>{relacionamentosOnde.titulo}</h2>
        <div className={`mt-6 ${texto}`}>
          {relacionamentosOnde.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section>
        <h2 className={titulo}>{relacionamentosMomentos.titulo}</h2>
        <ul className="mt-6 max-w-[42rem]">
          {relacionamentosMomentos.lista.map((s) => (
            <li key={s} className="flex items-start gap-3 border-b border-contorno/25 py-3 text-lg text-tinta">
              <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-mare" />
              {s}
            </li>
          ))}
        </ul>
        <p className={`mt-6 ${texto}`}>{relacionamentosMomentos.fecho}</p>
      </section>

      <section className="rounded-sm bg-espuma p-7 md:p-10">
        <p className="text-sm font-semibold tracking-[0.08em] text-[#8a5a2b] uppercase">
          {relacionamentosPausa.rotulo}
        </p>
        <h2 className="mt-2 font-serif text-[1.75rem] leading-tight text-abrigo md:text-[2rem]">
          {relacionamentosPausa.titulo}
        </h2>
        <div className="mt-4 max-w-[42rem] space-y-3 text-[1.0625rem] leading-relaxed text-tinta">
          {relacionamentosPausa.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p className="mt-5 max-w-[42rem] font-serif text-xl leading-snug text-abrigo italic md:text-[1.5rem]">
          {relacionamentosPausa.frase}
        </p>
        <p className="mt-5 max-w-[42rem] text-[1.0625rem] text-tinta">{relacionamentosPausa.nota}</p>
      </section>

      <section>
        <h2 className={titulo}>{relacionamentosAjuda.titulo}</h2>
        <div className={`mt-6 ${texto}`}>
          {relacionamentosAjuda.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="seguranca" className="border-l-4 border-[#a47742] bg-[#fcf7ee] p-6 md:p-8">
        <h2 id="seguranca" className="font-serif text-[1.625rem] leading-tight text-abrigo md:text-[1.875rem]">
          {s.titulo}
        </h2>
        <p className="mt-4 max-w-[42rem] text-[1.0625rem] leading-relaxed text-tinta">{s.paragrafo}</p>
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">
          {s.contactos.map((c) => (
            <li key={c.texto} className="rounded-sm bg-white p-4 shadow-[0_0_0_1px_rgba(164,119,66,0.25)]">
              <p className="text-sm leading-snug text-pedra">{c.rotulo}</p>
              <a
                href={c.href}
                className="mt-1 inline-block font-serif text-2xl font-semibold text-abrigo underline-offset-4 hover:underline"
              >
                {c.texto}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-[42rem] text-[1.0625rem] leading-relaxed text-tinta">{s.nota}</p>
        <p className="mt-3 text-[1.0625rem]">
          <a
            href={s.ligacao}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-mare underline underline-offset-4"
          >
            {s.ligacaoTexto}
          </a>
        </p>
      </section>

      <section>
        <h2 className={titulo}>{relacionamentosDuvidas.titulo}</h2>
        <div className="mt-6 border-t border-contorno/30">
          {relacionamentosDuvidas.itens.map((q) => (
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

export default RelacionamentosCorpo
