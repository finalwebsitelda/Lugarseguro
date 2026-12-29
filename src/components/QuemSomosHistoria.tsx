import Assinatura from './Assinatura'
import SecaoMetade from './SecaoMetade'
import Sobretitulo from './Sobretitulo'

import { tr } from '../i18n/tr'
// 02: a origem do nome, contada na primeira pessoa e assinada
function QuemSomosHistoria() {
  return (
    <SecaoMetade
      id="historia"
      fundo="bg-white"
      ladoFoto="esquerda"
      imagem="/imagens/quem-somos/farol.webp"
      alt={tr('Farol sobre as rochas ao amanhecer')}
      largura={1122}
      altura={1402}
      corte="aspect-[4/3] object-[50%_30%]"
      titulo={
        <>
          <Sobretitulo>{tr('A nossa história')}</Sobretitulo>
          <h2 className="mt-6 font-serif text-[2.25rem] leading-[1.1] font-normal text-abrigo md:text-[3.25rem]">
            {tr('Porque nos chamamos')} <em>{tr('Lugar Seguro')}</em>
          </h2>
        </>
      }
    >
      <div className="max-w-xl space-y-4 text-lg text-tinta">
        <p>
          {tr(
            'No início da minha formação em hipnose clínica, uma das primeiras técnicas que aprendi foi a do «lugar seguro». Consistia em convidar a pessoa a imaginar um lugar onde se sentisse tranquila e em segurança.',
          )}
        </p>
        <p>
          {tr(
            'Quando chegou a altura de dar um nome a este espaço, soube que era isso que queria para quem aqui entrasse.',
          )}
        </p>
      </div>
      <blockquote className="mt-8 max-w-xl border-l-2 border-luz pl-6 font-serif text-[1.375rem] leading-snug text-abrigo italic md:text-[1.625rem]">
        {tr('Queria que cada pessoa pensasse, ao chegar… «Aqui posso ser eu. Aqui posso reencontrar-me.»')}
      </blockquote>
      <Assinatura className="mt-6 w-52" />
    </SecaoMetade>
  )
}

export default QuemSomosHistoria
