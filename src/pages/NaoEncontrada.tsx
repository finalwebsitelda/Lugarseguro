import Botao from '../components/Botao'
import { useMeta } from '../hooks/useMeta'

import { tr } from '../i18n/tr'
function NaoEncontrada() {
  useMeta('Página não encontrada')
  return (
    <section className="bg-espuma">
      <div className="site-container py-24 md:py-32">
        <h1 className="font-serif text-[2.75rem] leading-tight font-light text-abrigo md:text-[4rem]">
          {tr('Esta página não existe')}
        </h1>
        <p className="mt-6 max-w-prose text-lg text-pedra">
          {tr('O endereço pode ter mudado com o novo site. Volte ao início ou veja as áreas em que podemos ajudar.')}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Botao to="/">{tr('Voltar ao início')}</Botao>
          <Botao to="/areas-de-intervencao" tom="contorno">
            {tr('Áreas de intervenção')}
          </Botao>
        </div>
      </div>
    </section>
  )
}

export default NaoEncontrada
