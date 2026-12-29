import { psicologiaEncerramento } from '../data/psicologia'
import Assinatura from './Assinatura'
import Botao from './Botao'

import { tr } from '../i18n/tr'
// Fecho da página de Psicologia. No computador, a mensagem fica escrita sobre a zona clara da aguarela, com o mar nas
// laterais e o farol à direita. No telemóvel e no tablet, a aguarela vira uma faixa com o farol e o texto segue por baixo
function PsicologiaEncerramento() {
  const imagem = '/imagens/psicologia/encerramento-farol.webp'
  return (
    <section className="relative isolate overflow-hidden bg-[#fbf3e1]">
      <img
        src={imagem}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-10 hidden h-full w-full object-cover object-[88%_center] lg:block"
      />
      <div
        aria-hidden="true"
        className="h-36 md:h-48 lg:hidden"
        style={{
          maskImage: 'linear-gradient(to bottom, #000 55%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, #000 55%, transparent)',
        }}
      >
        <img src={imagem} alt="" loading="lazy" className="h-full w-full object-cover object-[92%_center]" />
      </div>
      <div className="site-container pt-4 pb-14 lg:flex lg:min-h-[34rem] lg:items-center lg:justify-center lg:py-20">
        <div className="mx-auto max-w-[40rem] text-center">
          <div className="space-y-4 font-serif text-xl leading-relaxed text-abrigo/90 italic md:text-[1.375rem]">
            {psicologiaEncerramento.italico.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-6 font-serif text-2xl leading-snug font-semibold text-abrigo md:text-[1.75rem]">
            {psicologiaEncerramento.destaque}
          </p>
          <Assinatura className="mx-auto mt-6" />
          <div className="mt-7">
            <Botao to="/contactos#marcar">{tr('Marcar a minha consulta')}</Botao>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PsicologiaEncerramento
