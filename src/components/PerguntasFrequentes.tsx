import type { Pergunta } from '../data/areasNovas'

// Perguntas frequentes: cada uma abre e fecha por si
function PerguntasFrequentes({ perguntas }: { perguntas: Pergunta[] }) {
  return (
    <div className="mt-6 border-t border-espuma">
      {perguntas.map((p) => (
        <details key={p.pergunta} className="group border-b border-espuma">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-abrigo marker:content-none [&::-webkit-details-marker]:hidden">
            {p.pergunta}
            <svg
              aria-hidden="true"
              viewBox="0 0 12 8"
              className="h-2 w-3 shrink-0 text-mare transition-transform group-open:rotate-180"
            >
              <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </summary>
          <p className="pb-5 text-lg leading-relaxed text-tinta">{p.resposta}</p>
        </details>
      ))}
    </div>
  )
}

export default PerguntasFrequentes
