import Assinatura from './Assinatura'
import SecaoComFoto from './SecaoComFoto'

import { tr } from '../i18n/tr'
// 02: antes do percurso, a pessoa; termina na pergunta assinada
function CarlosSobreMim() {
  return (
    <SecaoComFoto
      fundo="bg-white"
      ladoFoto="esquerda"
      titulo={
        <h2 className="font-serif text-[2.25rem] leading-[1.1] font-normal text-abrigo md:text-[3rem]">
          {tr('Antes de lhe falar do meu percurso, gostaria de lhe falar de mim.')}
        </h2>
      }
      foto={
        <img
          src="/imagens/carlos/sobre-mim.webp"
          alt={tr('Carlos Castro sentado num sofá, de camisa às riscas, a sorrir')}
          width={1122}
          height={1402}
          loading="lazy"
          className="h-auto w-full shadow-[-10px_10px_0_var(--color-mare)]"
        />
      }
    >
      <div className="max-w-xl space-y-4 text-lg text-tinta">
        <p>
          {tr(
            'Sempre fui curioso. Gosto de compreender o que sentimos, o que nos condiciona e aquilo que somos capazes de transformar em nós próprios.',
          )}
        </p>
        <p>
          {tr(
            'Foi essa curiosidade que, há mais de duas décadas, me levou a estudar a hipnose clínica. Queria perceber como poderia ajudar as pessoas a ultrapassar os obstáculos que encontravam no seu caminho.',
          )}
        </p>
        <p>
          {tr(
            'Mais tarde, a vontade de fazer melhor levou-me a estudar Psicologia. Hoje, sempre que descubro algo novo, volto à mesma pergunta.',
          )}
        </p>
      </div>
      <span aria-hidden="true" className="mt-8 block w-16 border-t-2 border-luz" />
      <blockquote className="mt-6 max-w-xl font-serif text-[1.5rem] leading-snug text-abrigo italic md:text-[1.75rem]">
        {tr('«De que forma poderá aquilo que estou hoje a aprender ajudar alguém amanhã?»')}
      </blockquote>
      <Assinatura className="mt-6 w-52" />
    </SecaoComFoto>
  )
}

export default CarlosSobreMim
