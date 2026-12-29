import Assinatura from './Assinatura'

import { tr } from '../i18n/tr'
/*
  Despedida da página inicial: o mesmo farol, agora ao amanhecer. Só a mensagem, sem botões.
  No computador o texto pousa sobre o céu, à esquerda do farol; abaixo de 1024px vem primeiro,
  sobre a cor do céu, e a fotografia segue-se-lhe, para o farol nunca ficar tapado.
*/
function SecaoAmanhecer() {
  return (
    <section className="relative overflow-hidden bg-[#275165] text-white">
      <div className="relative z-10 lg:flex lg:min-h-[clamp(32rem,40vw,44rem)] lg:items-center">
        <div className="site-container pt-16 md:pt-20 lg:py-16">
          <div className="max-w-[33rem] [text-shadow:0_1px_16px_rgb(2_30_45/0.6)]">
            <p className="font-serif text-[2rem] leading-[1.15] font-light text-balance md:text-[2.75rem]">
              {tr(
                'Há momentos na vida em que precisamos apenas de um lugar para parar, respirar e voltar a acreditar.',
              )}
            </p>
            <p className="mt-8 font-serif text-2xl font-light md:text-[1.75rem]">
              {tr('Que encontre aqui esse lugar.')}
            </p>
            <p className="mt-3 font-serif text-[2.25rem] leading-tight text-[#ffd48f] md:text-[3.25rem]">
              {tr('O seu Lugar Seguro.')}
            </p>
            <Assinatura dourada className="mt-6" />
          </div>
        </div>
      </div>
      <img
        src="/imagens/farol-amanhecer.webp"
        alt={tr('O farol ao amanhecer, sobre as rochas, com o sol a nascer no mar')}
        width={1983}
        height={793}
        loading="lazy"
        className="h-[22rem] w-full object-cover object-[78%_center] max-lg:[mask-image:linear-gradient(transparent,#000_30%)] md:h-[26rem] lg:absolute lg:inset-0 lg:h-full"
      />
    </section>
  )
}

export default SecaoAmanhecer
