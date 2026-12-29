import { useId, useState, type ReactNode } from 'react'

interface Props {
  titulo: ReactNode
  children: ReactNode
}

// Item do menu móvel: um botão que abre para baixo as opções que tem dentro
function AcordeaoMovel({ titulo, children }: Props) {
  const [aberto, setAberto] = useState(false)
  const id = useId()

  return (
    <div className="border-b border-espuma">
      <button
        type="button"
        aria-expanded={aberto}
        aria-controls={id}
        onClick={() => setAberto((a) => !a)}
        className="flex w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left font-serif text-2xl text-abrigo"
      >
        {titulo}
        <svg aria-hidden="true" viewBox="0 0 12 8" className={`h-2 w-3 shrink-0 transition-transform duration-300 ${aberto ? 'rotate-180' : ''}`}>
          <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
      <div
        id={id}
        inert={!aberto}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
          aberto ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0 overflow-hidden">{children}</div>
      </div>
    </div>
  )
}

export default AcordeaoMovel
