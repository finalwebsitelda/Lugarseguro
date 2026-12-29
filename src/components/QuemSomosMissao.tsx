import SecaoMetade from './SecaoMetade'
import Sobretitulo from './Sobretitulo'

import { tr } from '../i18n/tr'
// 04: a missão, com o passadiço junto ao mar
function QuemSomosMissao() {
  return (
    <SecaoMetade
      fundo="bg-marfim"
      ladoFoto="direita"
      imagem="/imagens/quem-somos/passadico.webp"
      alt={tr('Duas pessoas a caminhar lado a lado num passadiço junto ao mar')}
      largura={1122}
      altura={1402}
      corte="aspect-[4/3] object-[50%_60%]"
      titulo={
        <>
          <Sobretitulo>{tr('A nossa missão')}</Sobretitulo>
          <h2 className="mt-6 font-serif text-[2.25rem] leading-[1.1] font-normal text-abrigo md:text-[3.25rem]">
            <span className="block">{tr('Caminhar ao seu lado,')}</span>{' '}
            <em className="block">{tr('ao seu ritmo.')}</em>
          </h2>
        </>
      }
    >
      <div className="max-w-xl space-y-4 text-lg text-tinta">
        <p>
          {tr(
            'Talvez saiba o que gostaria de mudar. Ou talvez só consiga dizer «não sei por onde começar». Também podemos começar por aí.',
          )}
        </p>
        <p>
          {tr(
            'Primeiro, escutamos. Depois, procuramos consigo perceber o que lhe faz falta, o que já ajudou noutras alturas da sua vida e o que pode experimentar agora.',
          )}
        </p>
      </div>
      <blockquote className="mt-8 max-w-xl border-l-2 border-luz pl-6 font-serif text-[1.375rem] leading-snug text-abrigo italic md:text-[1.625rem]">
        {tr('Queremos que sinta cada vez mais confiança em si para decidir o seu próximo passo.')}
      </blockquote>
    </SecaoMetade>
  )
}

export default QuemSomosMissao
