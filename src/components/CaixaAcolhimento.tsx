import type { ReactNode } from 'react'
import Botao from './Botao'

import { tr } from '../i18n/tr'
interface Props {
  titulo: string
  children: ReactNode
}

// Caixa bege de acolhimento, com o texto centrado e o botão para conversar
function CaixaAcolhimento({ titulo, children }: Props) {
  return (
    <div className="rounded-sm border border-luz/40 bg-[#fdf6e9] px-6 py-10 text-center md:px-12 md:py-14">
      <h2 className="mx-auto max-w-[30ch] font-serif text-[1.75rem] leading-tight font-light text-balance text-abrigo md:text-[2.25rem]">
        {titulo}
      </h2>
      <div className="mx-auto mt-5 max-w-[58ch] space-y-3 text-lg text-pedra">{children}</div>
      <div className="mt-8">
        <Botao to="/contactos">{tr('Quero conversar convosco')}</Botao>
      </div>
    </div>
  )
}

export default CaixaAcolhimento
