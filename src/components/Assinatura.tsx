import { tr } from '../i18n/tr'
// Assinatura manuscrita de Carlos Castro, só nas mensagens pessoais indicadas por ele
interface AssinaturaProps {
  // Nos fundos escuros a assinatura passa a dourado ou a branco
  dourada?: boolean
  branca?: boolean
  className?: string
}

const ficheiro = '/marca/assinatura-carlos-castro.png'

function Assinatura({ dourada = false, branca = false, className = '' }: AssinaturaProps) {
  if (dourada || branca) {
    // O desenho do traço serve de máscara; a cor vem do fundo do elemento
    return (
      <span
        role="img"
        aria-label={tr('Assinatura de Carlos Castro')}
        className={`block aspect-[214/69] w-44 ${branca ? 'bg-white' : 'bg-luz'} [mask-size:100%_100%] ${className}`}
        style={{ maskImage: `url(${ficheiro})`, WebkitMaskImage: `url(${ficheiro})` }}
      />
    )
  }
  return (
    <img
      src={ficheiro}
      alt={tr('Assinatura de Carlos Castro')}
      width={214}
      height={69}
      loading="lazy"
      className={`h-auto w-44 ${className}`}
    />
  )
}

export default Assinatura
