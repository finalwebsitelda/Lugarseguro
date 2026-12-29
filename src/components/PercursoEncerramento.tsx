import Assinatura from './Assinatura'
import Botao from './Botao'

import { tr } from '../i18n/tr'
// Fecho da página: a mensagem pessoal, a assinatura e apenas o botão de marcação; por baixo, a aguarela do farol
function PercursoEncerramento() {
  return (
    <>
      <section className="site-container text-center">
        <div className="mx-auto max-w-[50rem] border-t border-contorno/30 py-14 md:py-20">
          <h2 className="font-serif text-[2rem] leading-tight font-normal text-balance text-abrigo md:text-[3rem]">
            {tr('No final de cada viagem, regressamos ao essencial.')}
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-tinta">
            <p className="font-serif text-xl leading-relaxed italic md:text-[1.375rem]">
              {tr(
                'Ao longo deste percurso, atravessámos fronteiras, conhecemos diferentes culturas, partilhámos conhecimentos, aprendemos com pessoas extraordinárias e tivemos o privilégio de fazer parte de muitas histórias.',
              )}
            </p>
            <p>{tr('Cada encontro deixou uma aprendizagem.')}</p>
            <p>{tr('Cada experiência trouxe uma nova perspetiva.')}</p>
            <p>{tr('Cada pessoa deixou um pouco de si.')}</p>
            <p>
              {tr(
                'E tudo aquilo que aprendemos, descobrimos e vivemos acompanha-nos, hoje, em cada momento que dedicamos a quem nos procura.',
              )}
            </p>
            <p>
              {tr(
                'Porque, por muito longe que possamos chegar, o lugar mais importante continua a ser aquele onde duas pessoas se encontram e uma delas se sente verdadeiramente escutada, compreendida e acolhida.',
              )}
            </p>
            <p>{tr('Talvez a próxima história que tenhamos o privilégio de acompanhar seja a sua.')}</p>
            <p>{tr('Seja bem-vindo ao Lugar Seguro.')}</p>
            <p>{tr('Com carinho e presença,')}</p>
          </div>
          <Assinatura className="mx-auto mt-6" />
          <div className="mt-8">
            <Botao to="/contactos">{tr('Marcar uma consulta')}</Botao>
          </div>
        </div>
      </section>
      {/* A aguarela fecha a página, como a abre */}
      <div
        aria-hidden="true"
        className="h-[11vw] max-h-36 min-h-20 bg-[#fdf4e3] bg-cover bg-[position:45%_82%]"
        style={{ backgroundImage: 'url(/imagens/percurso/aguarela-portugal-mexico.webp)' }}
      />
    </>
  )
}

export default PercursoEncerramento
