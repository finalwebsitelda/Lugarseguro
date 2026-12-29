import SecaoComFoto from './SecaoComFoto'

import { tr } from '../i18n/tr'
// 04: o que aprendeu sobre o ser humano
function CarlosSerHumano() {
  return (
    <SecaoComFoto
      fundo="bg-white"
      ladoFoto="esquerda"
      titulo={
        <>
          <p className="text-sm font-semibold tracking-[0.18em] text-mare uppercase">
            {tr('Aquilo que aprendi sobre o ser humano')}
          </p>
          <h2 className="mt-4 font-serif text-[2.25rem] leading-[1.1] font-normal text-abrigo md:text-[3.25rem]">
            {tr('O ser humano é simplesmente fantástico.')}
          </h2>
          <span aria-hidden="true" className="mt-6 block w-24 border-t-2 border-luz" />
        </>
      }
      foto={
        <img
          src="/imagens/carlos/poltrona-azul.webp"
          alt={tr('Carlos Castro a conversar, sentado numa poltrona azul')}
          width={1122}
          height={1402}
          loading="lazy"
          className="h-auto w-full border-l-4 border-abrigo-2"
        />
      }
    >
      <div className="max-w-xl space-y-4 text-lg text-tinta">
        <p>
          {tr(
            'Por vezes, complicamos a vida. Seguimos por atalhos, perdemos a direção e acabamos por esquecer capacidades que sempre fizeram parte de nós.',
          )}
        </p>
        <p>
          {tr(
            'Ao longo destes anos, tenho visto pessoas surpreenderem-se com a sua própria coragem ao darem um passo que julgavam impossível.',
          )}
        </p>
        <p>
          {tr(
            'É assim que entendo o meu papel enquanto terapeuta. Escutar, fazer perguntas e ajudar cada pessoa a reconhecer e a usar os seus próprios recursos, para que possa seguir o seu caminho com autonomia.',
          )}
        </p>
      </div>
    </SecaoComFoto>
  )
}

export default CarlosSerHumano
