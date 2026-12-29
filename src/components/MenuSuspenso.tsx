import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

// Entrada da navegação com submenu: abre ao passar o rato, ao tocar ou pelo teclado
interface MenuSuspensoProps {
  label: string
  itens: { label: string; to: string }[]
}

function MenuSuspenso({ label, itens }: MenuSuspensoProps) {
  const [aberto, setAberto] = useState(false)
  const caixa = useRef<HTMLLIElement>(null)
  const { pathname } = useLocation()
  const ativo = itens.some((i) => i.to === pathname)

  // Fecha com Escape ou com um toque fora do menu
  useEffect(() => {
    if (!aberto) return
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false)
    const toque = (e: PointerEvent) => !caixa.current?.contains(e.target as Node) && setAberto(false)
    document.addEventListener('keydown', tecla)
    document.addEventListener('pointerdown', toque)
    return () => {
      document.removeEventListener('keydown', tecla)
      document.removeEventListener('pointerdown', toque)
    }
  }, [aberto])

  return (
    <li
      ref={caixa}
      className="relative"
      onMouseEnter={() => setAberto(true)}
      onMouseLeave={() => setAberto(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setAberto(false)}
    >
      <button
        type="button"
        aria-expanded={aberto}
        onClick={() => setAberto(true)}
        className={`flex cursor-pointer items-center gap-1.5 py-2 whitespace-nowrap transition-colors hover:text-mare ${ativo ? 'text-mare' : 'text-tinta'}`}
      >
        {label}
        <svg aria-hidden="true" viewBox="0 0 12 8" className={`h-2 w-3 transition-transform ${aberto ? 'rotate-180' : ''}`}>
          <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
      <ul
        hidden={!aberto}
        className="absolute top-full left-0 min-w-52 rounded-sm border border-espuma bg-papel py-2 shadow-lg shadow-abrigo/10"
      >
        {itens.map((i) => (
          <li key={i.to}>
            <Link
              to={i.to}
              onClick={() => setAberto(false)}
              aria-current={i.to === pathname ? 'page' : undefined}
              className={`block px-5 py-2.5 whitespace-nowrap hover:bg-espuma hover:text-mare ${i.to === pathname ? 'text-mare' : 'text-tinta'}`}
            >
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  )
}

export default MenuSuspenso
