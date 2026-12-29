import SecaoComFoto from './SecaoComFoto'

import { tr } from '../i18n/tr'
// 03: a origem do nome, com o consultório de Paredes e a citação numa faixa própria
function CarlosPorqueNasceu() {
  return (
    <>
      <SecaoComFoto
        fundo="bg-espuma"
        ladoFoto="direita"
        formato="paisagem"
        titulo={
          <h2 className="font-serif text-[2.25rem] leading-[1.1] font-normal text-abrigo md:text-[3rem]">
            {tr('Porque nasceu o Lugar Seguro?')}
          </h2>
        }
        foto={
          <img
            src="/imagens/carlos/paredes.webp"
            alt={tr('Consultório de Paredes, com sofá amarelo, poltrona azul e uma janela grande')}
            width={1448}
            height={1086}
            loading="lazy"
            className="h-auto w-full border-4 border-abrigo-2"
          />
        }
      >
        <div className="max-w-xl space-y-4 text-lg text-tinta">
          <p>
            {tr(
              'Uma das primeiras técnicas que aprendi em hipnose foi ajudar cada pessoa a imaginar um lugar onde se sentisse tranquila e protegida. Chamávamos-lhe o lugar seguro.',
            )}
          </p>
          <p>
            {tr(
              'Quando chegou a altura de dar um nome a este espaço, a escolha foi natural. Queria que, ao entrar, cada pessoa pudesse sentir que aqui podia falar sem receio de ser julgada, reencontrar-se e descobrir os seus próprios recursos.',
            )}
          </p>
        </div>
      </SecaoComFoto>
      <div className="bg-abrigo-2">
        <div className="site-container py-10 text-center md:py-14">
          <span aria-hidden="true" className="mx-auto block w-24 border-t-2 border-luz" />
          <blockquote className="mx-auto mt-8 max-w-4xl font-serif text-[1.5rem] leading-snug text-white italic md:text-[2rem]">
            {tr(
              '«Que cada pessoa que encontra no Lugar Seguro um porto de abrigo possa, um dia, descobrir dentro de si o seu próprio lugar seguro.»',
            )}
          </blockquote>
        </div>
      </div>
    </>
  )
}

export default CarlosPorqueNasceu
