import { tr } from '../i18n/tr'
// Países onde houve docência e formação. Bandeiras desenhadas: os emojis de bandeira não aparecem no Windows
const paises = [
  {
    nome: tr('Portugal'),
    desenho: (
      <>
        <path fill="#da291c" d="M0 0h30v20H0z" />
        <path fill="#046a38" d="M0 0h12v20H0z" />
        <circle cx="12" cy="10" r="4" fill="#ffe900" />
        <path fill="#da291c" d="M10.3 8h3.4v2.8a1.7 1.7 0 0 1-3.4 0Z" />
      </>
    ),
  },
  {
    nome: tr('México'),
    desenho: (
      <>
        <path fill="#006847" d="M0 0h10v20H0z" />
        <path fill="#fff" d="M10 0h10v20H10z" />
        <path fill="#ce1126" d="M20 0h10v20H20z" />
        <circle cx="15" cy="10" r="2.6" fill="#8c6239" />
      </>
    ),
  },
  {
    nome: tr('Colômbia'),
    desenho: (
      <>
        <path fill="#fcd116" d="M0 0h30v10H0z" />
        <path fill="#003893" d="M0 10h30v5H0z" />
        <path fill="#ce1126" d="M0 15h30v5H0z" />
      </>
    ),
  },
  {
    nome: tr('Reino Unido'),
    desenho: (
      <>
        <path fill="#012169" d="M0 0h30v20H0z" />
        <path stroke="#fff" strokeWidth="4" d="m0 0 30 20M30 0 0 20" />
        <path stroke="#c8102e" strokeWidth="1.6" d="m0 0 30 20M30 0 0 20" />
        <path stroke="#fff" strokeWidth="6.5" d="M15 0v20M0 10h30" />
        <path stroke="#c8102e" strokeWidth="4" d="M15 0v20M0 10h30" />
      </>
    ),
  },
]

function Bandeiras() {
  return (
    <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
      {paises.map((p) => (
        <li key={p.nome} className="flex items-center gap-2 text-[0.9375rem] text-tinta">
          <svg aria-hidden="true" viewBox="0 0 30 20" className="h-4 w-6 rounded-[2px] ring-1 ring-black/10">
            {p.desenho}
          </svg>
          {p.nome}
        </li>
      ))}
    </ul>
  )
}

export default Bandeiras
