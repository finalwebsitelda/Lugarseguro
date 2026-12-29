import SecaoMetade from './SecaoMetade'
import Sobretitulo from './Sobretitulo'

import { tr } from '../i18n/tr'
// 01: o sorriso à porta do consultório abre a página
function QuemSomosAbertura() {
  return (
    <SecaoMetade
      fundo="bg-espuma"
      ladoFoto="direita"
      imagem="/imagens/quem-somos/boas-vindas.webp"
      alt={tr('Carlos Castro a abrir a porta do consultório, a sorrir')}
      largura={1254}
      altura={1254}
      corte="aspect-square object-[50%_20%]"
      prioridade
      titulo={
        <>
          <Sobretitulo>{tr('Quem somos')}</Sobretitulo>
          <h1 className="mt-6 font-serif text-[2.75rem] leading-[1.05] font-light text-abrigo md:text-[4.25rem] lg:text-[3.5rem] xl:text-[4.25rem]">
            {tr('Tudo começa com um')} <em>{tr('sorriso.')}</em>
          </h1>
        </>
      }
    >
      <div className="max-w-md space-y-4 text-lg text-tinta">
        <p>
          {tr(
            'No Lugar Seguro, acreditamos que cada pessoa merece um espaço onde possa sentir-se acolhida, escutada e compreendida.',
          )}
        </p>
        <p>
          {tr(
            'Um espaço onde possa reencontrar a sua força, reconhecer os seus recursos e descobrir novos caminhos para a sua vida.',
          )}
        </p>
      </div>
      <a
        href="#historia"
        className="mt-8 inline-flex min-h-11 items-center gap-3 text-lg font-medium text-mare underline-offset-4 hover:underline"
      >
        {tr('Conheça a nossa história')} <span aria-hidden="true">↓</span>
      </a>
    </SecaoMetade>
  )
}

export default QuemSomosAbertura
