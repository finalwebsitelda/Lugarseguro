import Assinatura from './Assinatura'
import Botao from './Botao'

import { tr } from '../i18n/tr'
// Fecho das páginas com aguarela panorâmica (3:1). No computador, a mensagem fica na zona clara da aguarela.
// No telemóvel e no tablet, a aguarela vira uma faixa com os dois lados da imagem e o texto segue por baixo
interface Props {
  imagem: string
  italico: string[]
  destaque: string
  // Linha em itálico antes da assinatura (ex.: «Com carinho e presença,»)
  fecho?: string
  // Texto em itálico por baixo da assinatura manuscrita
  assinaturaTexto?: string
  // Largura máxima do texto, para ficar na zona clara da aguarela
  larguraTexto?: string
}

function EncerramentoAguarela({
  imagem,
  italico,
  destaque,
  fecho,
  assinaturaTexto,
  larguraTexto = 'lg:max-w-[32rem]',
}: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-[#fbf3e1]">
      <img
        src={imagem}
        alt=""
        loading="lazy"
        className="absolute top-1/2 left-0 -z-10 hidden h-auto w-full -translate-y-1/2 lg:block"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent, #000 14%, #000 86%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, #000 14%, #000 86%, transparent)',
        }}
      />
      <div
        aria-hidden="true"
        className="lg:hidden"
        style={{
          maskImage: 'linear-gradient(to bottom, #000 60%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, #000 60%, transparent)',
        }}
      >
        <img src={imagem} alt="" loading="lazy" className="aspect-3/1 w-full object-cover md:aspect-[3.4/1]" />
      </div>
      <div className="site-container pt-2 pb-14 lg:flex lg:min-h-[34rem] lg:items-center lg:justify-center lg:py-20">
        <div className={`mx-auto max-w-[32rem] text-center ${larguraTexto}`}>
          <div className="space-y-4 font-serif text-xl leading-relaxed text-abrigo/90 italic md:text-[1.375rem]">
            {italico.map((p) => (
              <p key={p} className="whitespace-pre-line">
                {p}
              </p>
            ))}
          </div>
          <p className="mt-6 font-serif text-2xl leading-snug font-semibold text-abrigo md:text-[1.75rem]">
            {destaque}
          </p>
          {fecho && <p className="mt-6 font-serif text-xl text-abrigo/90 italic">{fecho}</p>}
          <Assinatura className={`mx-auto ${fecho ? 'mt-3' : 'mt-6'}`} />
          {assinaturaTexto && <p className="mt-1 font-serif text-lg text-[#0f3a3b] italic">{assinaturaTexto}</p>}
          <div className="mt-7">
            <Botao to="/contactos#marcar">{tr('Marcar a minha consulta')}</Botao>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EncerramentoAguarela
