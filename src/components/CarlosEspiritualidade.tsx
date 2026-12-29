import SecaoComFoto from './SecaoComFoto'

import { tr } from '../i18n/tr'
// 06: a espiritualidade, deixando claro que falar dela é escolha de quem procura a clínica
function CarlosEspiritualidade() {
  return (
    <SecaoComFoto
      fundo="bg-marfim"
      ladoFoto="esquerda"
      titulo={
        <h2 className="font-serif text-[2.25rem] leading-[1.1] font-normal text-abrigo md:text-[3.25rem]">
          {tr('A espiritualidade na minha vida')}
        </h2>
      }
      foto={
        <img
          src="/imagens/carlos/atlantico.webp"
          alt={tr('Carlos Castro junto ao mar à luz da manhã')}
          width={1122}
          height={1402}
          loading="lazy"
          className="h-auto w-full shadow-[-10px_10px_0_var(--color-abrigo-2)]"
        />
      }
    >
      <div className="max-w-xl space-y-4 text-lg text-tinta">
        <p>
          {tr(
            'Foi através do meu trabalho que descobri a espiritualidade. Algumas das experiências que vivi levaram-me a refletir sobre o sentido da vida e sobre o que poderá existir para além dela.',
          )}
        </p>
        <p>
          {tr(
            'Ainda hoje me surpreendo com o que vou aprendendo. Sinto que esses ensinamentos me ajudam a ser uma pessoa melhor e mais feliz.',
          )}
        </p>
        <p>
          {tr(
            'Se estas questões também fazem parte da sua história, podemos conversar sobre elas. Se não fazem, quero que saiba que não precisa de partilhar as minhas crenças para se sentir à vontade comigo.',
          )}
        </p>
      </div>
      <span aria-hidden="true" className="mt-8 block w-24 border-t-2 border-luz" />
      <blockquote className="mt-6 max-w-xl font-serif text-[1.5rem] leading-snug text-abrigo italic md:text-[1.875rem]">
        {tr('«Quanto mais procuro compreender a vida, mais me fascina o mistério de existir.»')}
      </blockquote>
    </SecaoComFoto>
  )
}

export default CarlosEspiritualidade
