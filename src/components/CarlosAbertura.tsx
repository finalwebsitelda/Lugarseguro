import SecaoComFoto from './SecaoComFoto'

import { tr } from '../i18n/tr'
// 01: abertura da página, com o nome e o retrato
function CarlosAbertura() {
  return (
    <SecaoComFoto
      fundo="bg-espuma"
      ladoFoto="direita"
      titulo={
        <>
          <p className="text-sm font-semibold tracking-[0.18em] text-abrigo uppercase">
            {tr('Conheça-me um pouco melhor')}
          </p>
          <h1 className="mt-5 font-serif text-[3.25rem] leading-none font-light text-abrigo md:text-[5rem]">
            {tr('Carlos Castro')}
          </h1>
          <p className="mt-4 text-xl text-abrigo md:text-2xl">{tr('Hipnoterapeuta, formador e autor')}</p>
          <p className="mt-2 text-pedra">
            {tr('Licenciado e Mestre em Psicologia Clínica pela Universidade Lusíada.')}
          </p>
        </>
      }
      foto={
        <img
          src="/imagens/carlos/abertura.webp"
          alt={tr('Carlos Castro sorridente, sentado num sofá claro')}
          width={1122}
          height={1402}
          fetchPriority="high"
          className="h-auto w-full shadow-[-10px_10px_0_var(--color-mare)]"
        />
      }
    >
      <span aria-hidden="true" className="block w-16 border-t-2 border-luz" />
      <blockquote className="mt-6 max-w-xl font-serif text-[1.375rem] leading-snug text-pretty text-tinta italic md:text-[1.625rem]">
        {tr(
          '«Ao longo de mais de duas décadas a acompanhar pessoas, aprendi algo que continuo a testemunhar todos os dias. A extraordinária capacidade do ser humano de se superar, de se reinventar e de voltar a acreditar em si.»',
        )}
      </blockquote>
    </SecaoComFoto>
  )
}

export default CarlosAbertura
