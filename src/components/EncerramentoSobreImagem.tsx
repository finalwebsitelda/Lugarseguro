import Assinatura from './Assinatura'
import Botao from './Botao'

import { tr } from '../i18n/tr'
// Fecho com a aguarela como fundo da própria secção: mensagem, assinatura e botão ficam sobre a paisagem,
// com um véu creme suave atrás do texto e a parte de baixo da aguarela livre e visível.
// «aEsquerda»: para aguarelas com uma zona clara à esquerda, o texto alinha-se aí e a paisagem fica à direita
interface Props {
  imagem: string
  italico: string[]
  destaque: string
  fecho?: string
  palavra?: string
  palavraDepois?: boolean
  antesDaPalavra?: string
  italicoDepois?: string[]
  semBotao?: boolean
  depoisDaPalavra?: string
  aEsquerda?: boolean
}

function EncerramentoSobreImagem({
  imagem,
  italico,
  destaque,
  fecho,
  palavra,
  palavraDepois = false,
  antesDaPalavra,
  italicoDepois,
  semBotao = false,
  depoisDaPalavra,
  aEsquerda = false,
}: Props) {
  const palavraEl = palavra && (
    <>
      {antesDaPalavra && <p className="mt-[0.7em] italic">{antesDaPalavra}</p>}
      <p className="mt-[0.4em] font-serif text-[1.9em] leading-none font-semibold italic">{palavra}</p>
      {italicoDepois?.map((p) => (
        <p key={p} className="mt-[0.7em] italic">
          {p}
        </p>
      ))}
      {depoisDaPalavra && <p className="mt-[0.5em] font-semibold">{depoisDaPalavra}</p>}
    </>
  )
  return (
    <section className="relative isolate overflow-hidden bg-[#fff9ed]">
      {/* Computador: a aguarela cobre a secção, ancorada em baixo (ou à direita, se o texto fica à esquerda) */}
      <img
        src={imagem}
        alt=""
        loading="lazy"
        className={`absolute inset-0 -z-20 hidden h-full w-full object-cover md:block ${
          aEsquerda ? 'object-right' : 'object-[74%_bottom]'
        }`}
      />
      {/* Telemóvel: a aguarela ocupa a parte de baixo */}
      <img
        src={imagem}
        alt=""
        loading="lazy"
        className={`absolute bottom-0 -z-20 w-auto max-w-none md:hidden ${
          aEsquerda ? 'right-0 h-[310px]' : 'left-[82%] h-[62%] -translate-x-[82%]'
        }`}
      />
      {/* Véu creme atrás do texto, para garantir a leitura */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 ${
          aEsquerda
            ? 'bg-[linear-gradient(#fffcf4_0_calc(100%-300px),transparent_calc(100%-210px))] md:bg-[linear-gradient(90deg,#fffcf4_3%,#fffcf4ed_43%,transparent_71%)]'
            : 'bg-[linear-gradient(#fff9ef_0%_38%,#fff9efbd_52%,#fff9efcc_72%,transparent_92%)] md:bg-[radial-gradient(ellipse_52%_64%_at_50%_40%,#fff9ede8_0%,#fff9edc9_49%,transparent_93%),linear-gradient(#fff9ed36_0%,#fff9ed66_56%,transparent_90%)]'
        }`}
      />
      <div
        className={`site-container ${
          aEsquerda ? 'pt-10 pb-[320px] md:py-16' : 'pt-10 pb-28 text-center md:pt-14 md:pb-[clamp(98px,10vw,190px)]'
        }`}
      >
        <div
          className={
            aEsquerda
              ? 'max-w-[510px] font-serif text-lg leading-snug text-abrigo md:w-1/2 md:text-[clamp(19px,1.6vw,24px)]'
              : 'mx-auto max-w-[850px] font-serif text-lg leading-snug text-balance text-abrigo md:w-[86%] md:text-[clamp(19px,1.67vw,25px)]'
          }
        >
          <div className="space-y-[0.7em] italic">
            {italico.map((p) => (
              <p key={p} className="whitespace-pre-line">
                {p}
              </p>
            ))}
          </div>
          {palavra && !palavraDepois && palavraEl}
          {destaque && <p className="mt-[0.7em] text-[1.07em] font-semibold whitespace-pre-line">{destaque}</p>}
          {palavra && palavraDepois && palavraEl}
          {fecho && <p className="mt-3 italic">{fecho}</p>}
          <Assinatura className={`mt-4 w-36 md:w-40 ${aEsquerda ? '' : 'mx-auto'}`} />
          {!semBotao && (
            <div className="mt-5">
              <Botao to="/contactos#marcar">{tr('Marcar a minha consulta')}</Botao>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default EncerramentoSobreImagem
