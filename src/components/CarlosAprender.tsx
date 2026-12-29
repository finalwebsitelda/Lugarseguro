import SecaoComFoto from './SecaoComFoto'

import { tr } from '../i18n/tr'
// 07: docência, com a fotografia original do México sem recorte
function CarlosAprender() {
  return (
    <SecaoComFoto
      fundo="bg-papel"
      ladoFoto="direita"
      formato="paisagem"
      titulo={
        <>
          <p className="text-sm font-semibold tracking-[0.18em] text-mare uppercase">{tr('Docência e formação')}</p>
          <h2 className="mt-4 font-serif text-[2.25rem] leading-[1.1] font-normal text-abrigo md:text-[3.25rem]">
            {tr('Continuo a aprender')}
          </h2>
          <span aria-hidden="true" className="mt-6 block w-16 border-t-2 border-luz" />
        </>
      }
      foto={
        <figure>
          <img
            src="/imagens/carlos/mexico.webp"
            alt={tr('Sala de formação no México, com os alunos sentados e três pessoas de pé junto ao ecrã')}
            width={1600}
            height={900}
            loading="lazy"
            className="h-auto w-full shadow-[10px_10px_0_var(--color-abrigo-2)]"
          />
          <figcaption className="mt-5 text-sm text-pedra">{tr('Sessão de formação no México')}</figcaption>
        </figure>
      }
      rodape={
        <blockquote className="mx-auto mt-12 max-w-4xl border-t border-mare-claro pt-8 text-center font-serif text-[1.375rem] leading-snug text-abrigo italic md:mt-16 md:text-[1.75rem]">
          {tr(
            '«Continuo a sentir o mesmo entusiasmo de quem tem muito para descobrir e a mesma vontade de partilhar aquilo que a vida me vai ensinando.»',
          )}
        </blockquote>
      }
    >
      <div className="max-w-xl space-y-4 text-lg text-tinta">
        <p>
          {tr(
            'Há uma pergunta que levo comigo para cada sala de aula, mesmo quando sou eu quem vai ensinar. O que vou aprender hoje?',
          )}
        </p>
        <p>
          {tr(
            'Por vezes, basta uma pergunta de um aluno para me fazer olhar de outra forma para um assunto que estudo há anos.',
          )}
        </p>
        <p>
          {tr(
            'Foi com essa curiosidade que dei aulas e formação em universidades de várias cidades do México, na Colômbia e em Manchester, em Inglaterra.',
          )}
        </p>
      </div>
    </SecaoComFoto>
  )
}

export default CarlosAprender
