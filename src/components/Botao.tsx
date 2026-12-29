import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

// Botão-link com quatro tons: cheio, contorno, claro e luz (os dois últimos para fundos escuros)
interface BotaoProps {
  to?: string
  href?: string
  tom?: 'cheio' | 'contorno' | 'claro' | 'luz'
  children: ReactNode
}

const tons = {
  cheio: 'bg-mare text-white hover:bg-abrigo',
  contorno: 'border border-mare text-mare hover:bg-mare hover:text-white',
  luz: 'bg-luz text-abrigo hover:bg-white',
  claro: 'border border-white/40 text-white hover:border-white hover:bg-white/10',
}

function Botao({ to, href, tom = 'cheio', children }: BotaoProps) {
  const classe = `inline-flex min-h-12 items-center justify-center rounded-full px-6 font-sans text-base font-medium transition-colors ${tons[tom]}`
  if (to) {
    return (
      <Link to={to} className={classe}>
        {children}
      </Link>
    )
  }
  return (
    <a
      href={href}
      className={classe}
      {...(href?.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {children}
    </a>
  )
}

export default Botao
