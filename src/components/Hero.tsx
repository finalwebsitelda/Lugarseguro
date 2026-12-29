import { contacto } from '../data/clinica'
import Botao from './Botao'

import { tr } from '../i18n/tr'
/*
  Abertura da página inicial: o céu, o mar e a terra ocupam todo o fundo,
  e o feixe do farol ilumina o lema.
  A "cena" é uma caixa com a proporção exata da fotografia, por isso a lâmpada
  (posicionada em %) fica no sítio certo em qualquer largura:
  - telemóvel: fotografia vertical em cima, com o título no céu; o resto do texto
    vem a seguir, sobre fundo liso, para o farol se ver inteiro e sem véu;
    a partir de 540px a fotografia vertical ficaria alta demais: passa a panorama, ainda em cima;
  - tablet: panorama numa faixa em baixo;
  - computador: panorama a cobrir toda a abertura, com a lâmpada a 74% da largura.
*/
function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#02275d] text-white lg:h-[clamp(38rem,calc(100svh-6rem),48rem)] lg:[container-type:size]">
      <div className="absolute top-12 left-0 aspect-[1284/1920] w-full min-[540px]:top-0 min-[540px]:aspect-[2/1] md:top-auto md:bottom-0 md:left-[calc((100%-max(100%,60rem))*0.74)] md:aspect-[2/1] md:w-[max(100%,60rem)] lg:top-[calc((100cqh-max(50cqw,100cqh))*0.6)] lg:bottom-auto lg:left-[calc((100cqw-max(100cqw,200cqh))*0.74)] lg:w-[max(100cqw,200cqh)]">
        <picture>
          <source media="(min-width: 540px)" srcSet="/imagens/farol-panorama.webp" />
          <img
            src="/imagens/farol.webp"
            alt={tr('Farol aceso ao anoitecer')}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover max-[539px]:[mask-image:linear-gradient(transparent,#000_12%,#000_78%,transparent)] min-[540px]:max-md:[mask-image:linear-gradient(#000_78%,transparent)] md:max-lg:[mask-image:linear-gradient(transparent,#000_22%)]"
          />
        </picture>
        {/* Ponto da lâmpada na fotografia: o feixe nasce aqui e aponta para a frase */}
        <span
          aria-hidden="true"
          className="absolute top-[43.75%] left-[51.4%] z-[2] [--feixe:313deg] min-[540px]:top-[35.3%] min-[540px]:left-[74%] min-[540px]:[--feixe:285deg] lg:[--feixe:261deg]"
        >
          <span className="feixe" />
          <span className="absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-luz/40 blur-2xl" />
        </span>
      </div>

      {/* Escurece o céu atrás do texto, para o contraste não depender da fotografia */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] hidden bg-[linear-gradient(90deg,rgb(2_20_48/0.82)_0%,rgb(2_20_48/0.68)_38%,rgb(2_20_48/0)_66%)] lg:block"
      />

      <div className="site-container relative z-10 pt-8 pb-16 md:pt-16 md:pb-[25rem] lg:flex lg:h-full lg:items-center lg:py-0">
        <div className="max-w-[40rem] [text-shadow:0_1px_16px_rgb(2_20_48/0.55)]">
          {/* No telemóvel, assinatura e título ocupam a altura da fotografia: o texto seguinte começa onde ela acaba */}
          <div className="max-[539px]:min-h-[136vw] min-[540px]:max-md:min-h-[calc(45vw-3rem)]">
            {/* Assinatura da clínica, por cima do título */}
            <p className="text-sm font-semibold tracking-[0.14em] text-luz uppercase">
              {tr('Lugar Seguro · O seu porto de abrigo')}
            </p>
            <h1 className="mt-5 max-w-[20ch] font-serif text-[min(2.5rem,10.4vw)] leading-[1.02] font-light tracking-[-0.015em] min-[540px]:max-md:max-w-[66vw] min-[540px]:max-md:text-[2.25rem] md:text-[4rem] lg:text-[clamp(3rem,7svh,4.5rem)]">
              {tr('Um lugar seguro para se reencontrar, cuidar de si e crescer.')}
            </h1>
          </div>
          <p className="mt-7 text-lg leading-relaxed text-white md:text-xl lg:mt-5 lg:text-lg">
            {tr(
              'Se a ansiedade, a tristeza, os medos ou os desafios da vida estão a pesar, estamos aqui para o ouvir.',
            )}
          </p>
          <p className="mt-4 leading-relaxed text-white/85 md:text-lg lg:text-base">
            {tr(
              'No Lugar Seguro, encontra um espaço onde pode ser quem é, compreender o que sente e descobrir novos caminhos para a sua vida.',
            )}
          </p>
          <p className="mt-3 leading-relaxed text-white/85 md:text-lg lg:text-base">
            {tr(
              'Através da psicologia, da hipnose clínica e do desenvolvimento pessoal, acompanhamos cada pessoa ao seu ritmo, respeitando a sua história e a sua individualidade.',
            )}
          </p>
          <p className="mt-6 font-medium text-white lg:mt-5">
            {tr('Mais de 20 anos de experiência · Porto, Paredes e online')}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 [text-shadow:none] lg:mt-6">
            <Botao to="/contactos">{tr('Marcar a minha consulta')}</Botao>
            <Botao href={contacto.telemovelLink} tom="claro">
              {tr('Ligar')} {contacto.telemovel}
            </Botao>
          </div>
          <p className="mt-5 font-serif text-xl text-white/90 italic lg:mt-4">
            {tr('Às vezes, tudo começa com alguém que nos escuta.')}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero
