import Assinatura from './Assinatura'
import CarrosselTestemunhos from './CarrosselTestemunhos'

import { tr } from '../i18n/tr'
// O momento de noite da página: a luz do farol incide sobre a voz de quem foi acompanhado
function SecaoTestemunho() {
  return (
    <section className="relative overflow-hidden bg-abrigo text-white">
      {/* Lâmpada e feixe, parados, vindos do canto direito */}
      <span aria-hidden="true" className="absolute top-14 right-[8%] md:top-24">
        <span className="feixe-parado" />
        <span className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-luz" />
      </span>
      <div className="site-container relative py-16 md:py-24">
        <h2 className="max-w-[28ch] text-sm font-semibold tracking-[0.14em] text-luz uppercase sm:max-w-none">
          {tr('Nas palavras de quem nos confiou a sua história')}
        </h2>
        <CarrosselTestemunhos />

        {/* Mensagem pessoal de gratidão: fica fixa, seja qual for o testemunho em cima */}
        <figure className="mt-12 border-t border-white/10 pt-10 text-center">
          <blockquote className="mx-auto max-w-[60ch] space-y-3 font-serif text-xl leading-relaxed text-[#f7d9ab] italic md:text-[1.375rem]">
            <p>
              {tr(
                '«Acreditamos que somos nós que ajudamos os outros a crescer. E, tantas vezes, são as suas histórias que nos fazem crescer também.',
              )}
            </p>
            <p>
              {tr(
                'A todos os que me confiaram um pouco das suas vidas e me permitiram fazer parte das suas histórias, a minha profunda gratidão.»',
              )}
            </p>
          </blockquote>
          <figcaption className="mt-6 flex justify-center">
            <Assinatura dourada />
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

export default SecaoTestemunho
