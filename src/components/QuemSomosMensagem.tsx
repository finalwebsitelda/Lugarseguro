import Assinatura from './Assinatura'
import Botao from './Botao'
import SecaoMetade from './SecaoMetade'
import Sobretitulo from './Sobretitulo'

import { tr } from '../i18n/tr'
// 08: o sorriso de quem sai fecha a página
function QuemSomosMensagem() {
  return (
    <SecaoMetade
      fundo="bg-abrigo-2 text-white"
      ladoFoto="esquerda"
      imagem="/imagens/quem-somos/sorriso.webp"
      alt={tr('Mulher de olhos fechados, a sorrir junto ao mar')}
      largura={1122}
      altura={1402}
      corte="aspect-[4/5] object-[50%_25%]"
      titulo={
        <>
          <Sobretitulo claro>{tr('Uma mensagem para si')}</Sobretitulo>
          <h2 className="mt-6 font-serif text-[2.25rem] leading-[1.1] font-normal md:text-[3.25rem]">
            {tr('O sorriso que queremos que leve consigo')}
          </h2>
        </>
      }
    >
      <div className="max-w-xl space-y-4 text-lg">
        <p>{tr('Quando chega ao Lugar Seguro, é a si que cabe decidir por onde começar e o que quer partilhar.')}</p>
        <p>
          {tr('Da nossa parte, há um sorriso à sua espera e tempo para escutar, mesmo quando as palavras demoram.')}
        </p>
        <p>
          {tr(
            'Gostaríamos que, ao sair, sentisse que algo já começou. E que levasse consigo o sorriso que encontrou à chegada.',
          )}
        </p>
      </div>
      <p className="mt-6 font-serif text-[1.875rem] leading-snug text-luz italic md:text-[2.25rem]">
        {tr('Desta vez, já seu.')}
      </p>
      <p className="mt-8">{tr('Com carinho e presença,')}</p>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-6">
        <Assinatura branca className="w-52" />
        <Botao to="/contactos" tom="luz">
          {tr('Falar connosco →')}
        </Botao>
      </div>
    </SecaoMetade>
  )
}

export default QuemSomosMensagem
