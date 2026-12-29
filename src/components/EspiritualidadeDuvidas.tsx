import { espiritualidadeDuvidas } from '../data/espiritualidade'

// Perguntas frequentes de Espiritualidade, em acordeão
function EspiritualidadeDuvidas() {
  return (
    <section className="site-container py-14 md:py-20">
      <div className="max-w-[52rem]">
        <h2 className="font-serif text-[1.875rem] leading-tight text-balance text-abrigo md:text-[2.25rem]">
          {espiritualidadeDuvidas.titulo}
        </h2>
        <div className="mt-6 border-t border-contorno/30">
          {espiritualidadeDuvidas.itens.map((q) => (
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
      </div>
    </section>
  )
}

export default EspiritualidadeDuvidas
