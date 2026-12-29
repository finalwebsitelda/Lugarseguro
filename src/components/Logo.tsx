import { tr } from '../i18n/tr'
// Logo do cliente (PNG original). Em fundo escuro fica todo branco.
interface LogoProps {
  claro?: boolean
  className?: string
}

function Logo({ claro = false, className = '' }: LogoProps) {
  return (
    <img
      src="/marca/200_c_lugar-seguro_logo.png"
      alt={tr('Lugar Seguro, clínica de psicologia e hipnose clínica')}
      width={200}
      height={98}
      className={`h-auto ${claro ? 'brightness-0 invert' : ''} ${className}`}
    />
  )
}

export default Logo
