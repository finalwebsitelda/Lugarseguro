import type { CodigoIdioma } from '../data/idiomas'

// Bandeiras desenhadas em SVG (os emojis de bandeira não aparecem no Windows)
function Bandeira({ codigo, className = 'h-4 w-6' }: { codigo: CodigoIdioma; className?: string }) {
  const base = `${className} shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgba(15,58,59,0.15)]`
  switch (codigo) {
    case 'pt':
      return (
        <svg aria-hidden="true" viewBox="0 0 30 20" className={base}>
          <rect width="30" height="20" fill="#ff0000" />
          <rect width="12" height="20" fill="#006600" />
          <circle cx="12" cy="10" r="4" fill="#ffcc00" />
          <circle cx="12" cy="10" r="2.4" fill="#fff" stroke="#ff0000" strokeWidth="0.9" />
        </svg>
      )
    case 'es':
      return (
        <svg aria-hidden="true" viewBox="0 0 30 20" className={base}>
          <rect width="30" height="20" fill="#c60b1e" />
          <rect y="5" width="30" height="10" fill="#ffc400" />
        </svg>
      )
    case 'en':
      return (
        <svg aria-hidden="true" viewBox="0 0 60 40" className={base}>
          <rect width="60" height="40" fill="#012169" />
          <path d="M0 0l60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
          <path d="M0 0l60 40M60 0L0 40" stroke="#c8102e" strokeWidth="3" />
          <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="13" />
          <path d="M30 0v40M0 20h60" stroke="#c8102e" strokeWidth="8" />
        </svg>
      )
    case 'fr':
      return (
        <svg aria-hidden="true" viewBox="0 0 30 20" className={base}>
          <rect width="30" height="20" fill="#fff" />
          <rect width="10" height="20" fill="#002395" />
          <rect x="20" width="10" height="20" fill="#ed2939" />
        </svg>
      )
  }
}

export default Bandeira
