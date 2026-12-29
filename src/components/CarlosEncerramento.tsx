import Assinatura from './Assinatura'
import Botao from './Botao'

import { tr } from '../i18n/tr'
// 09: última palavra, antes do rodapé
function CarlosEncerramento() {
  return (
    <section className="relative isolate overflow-hidden bg-abrigo-2 text-center text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <span className="feixe-parado top-[3%] left-[90%] md:top-[9%] md:left-[88%]" />
        <span className="absolute top-[3%] left-[90%] md:top-[9%] md:left-[88%] h-3 w-3 -translate-1/2 rounded-full bg-luz" />
      </div>
      <div className="site-container py-20 md:py-28">
        <p className="text-sm font-semibold tracking-[0.18em] text-luz uppercase">{tr('Uma última palavra para si')}</p>
        <p className="mx-auto mt-8 max-w-3xl text-lg md:text-xl">
          {tr('Há um ensinamento que recebi de um dos meus mestres e que guardo com muito carinho.')}
        </p>
        <h2 className="mt-8 font-serif text-[2.5rem] leading-[1.15] font-light md:text-[4rem]">
          <span className="block lg:inline">{tr('Confie.')}</span>{' '}
          <span className="block lg:inline">{tr('Acredite.')}</span>{' '}
          <span className="block lg:inline">{tr('Entregue-se.')}</span>
        </h2>
        <span aria-hidden="true" className="mx-auto mt-8 block w-16 border-t-2 border-luz" />
        <div className="mx-auto mt-8 max-w-3xl space-y-3 text-lg md:text-xl">
          <p>{tr('Confie em si, mesmo nos dias em que lhe custa reconhecer a sua força.')}</p>
          <p>{tr('Acredite que pode encontrar o seu caminho.')}</p>
          <p>
            {tr(
              'Entregue-se ao seu processo de mudança, ao seu ritmo e com a mesma gentileza que tantas vezes oferece aos outros.',
            )}
          </p>
        </div>
        <p className="mx-auto mt-8 max-w-4xl font-serif text-[1.375rem] leading-snug italic md:text-[1.75rem]">
          {tr('Se quiser companhia numa parte desse caminho, terei muito gosto em caminhar consigo.')}
        </p>
        <p className="mt-8">{tr('Com carinho e presença,')}</p>
        <Assinatura branca className="mx-auto mt-3 w-52" />
        <div className="mt-10">
          <Botao to="/contactos" tom="luz">
            {tr('Marcar uma consulta')}
          </Botao>
        </div>
      </div>
    </section>
  )
}

export default CarlosEncerramento
