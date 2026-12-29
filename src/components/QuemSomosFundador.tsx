import Assinatura from './Assinatura'
import Botao from './Botao'
import SecaoMetade from './SecaoMetade'
import Sobretitulo from './Sobretitulo'

import { tr } from '../i18n/tr'
// 06: Carlos Castro, só com o nome; o percurso profissional fica na página pessoal
function QuemSomosFundador() {
  return (
    <SecaoMetade
      fundo="bg-white"
      ladoFoto="direita"
      imagem="/imagens/quem-somos/carlos.webp"
      alt={tr('Carlos Castro sorridente no consultório')}
      largura={1122}
      altura={1402}
      corte="aspect-[4/5] object-[50%_20%]"
      titulo={
        <>
          <Sobretitulo>{tr('Quem está por detrás do Lugar Seguro')}</Sobretitulo>
          <h2 className="mt-6 font-serif text-[2.25rem] leading-[1.1] font-normal text-abrigo md:text-[3.25rem]">
            {tr('Antes de ser um projeto,')} <em>{tr('foi um desejo.')}</em>
          </h2>
        </>
      }
    >
      <div className="max-w-xl space-y-4 text-lg text-tinta">
        <p>
          {tr(
            'O desejo genuíno de ajudar foi o que me levou a estudar Psicologia. Já tinha formação em hipnose e queria compreender melhor as pessoas que me procuravam.',
          )}
        </p>
        <p>{tr('Foi com esse mesmo desejo que criei o Lugar Seguro.')}</p>
        <p>
          {tr(
            'Ainda hoje, quando alguém que acompanho recupera a alegria de viver, fico imensamente feliz por essa pessoa. E sinto que, há mais de vinte anos, escolhi o caminho certo.',
          )}
        </p>
      </div>
      <Assinatura className="mt-6 w-52" />
      <div className="mt-8">
        <Botao to="/carlos-castro">{tr('Conhecer Carlos Castro →')}</Botao>
      </div>
    </SecaoMetade>
  )
}

export default QuemSomosFundador
