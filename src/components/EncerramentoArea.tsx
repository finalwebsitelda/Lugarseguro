import Assinatura from './Assinatura'
import Botao from './Botao'

import { tr } from '../i18n/tr'
interface Props {
  // Mensagem pessoal, um parágrafo por linha; o último fica em destaque
  mensagem: string[]
}

// Encerramento das páginas das áreas: fundo verde-petróleo com a luz do farol, mensagem, assinatura e botão
function EncerramentoArea({ mensagem }: Props) {
  const ultimo = mensagem[mensagem.length - 1]
  const corpo = mensagem.slice(0, -1)
  return (
    <section className="relative isolate overflow-hidden bg-abrigo-2 text-center text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <span className="feixe-parado top-[4%] left-[90%] md:top-[10%] md:left-[88%]" />
        <span className="absolute top-[4%] left-[90%] h-3 w-3 -translate-1/2 rounded-full bg-luz md:top-[10%] md:left-[88%]" />
      </div>
      <div className="site-container py-16 md:py-24">
        <span aria-hidden="true" className="mx-auto block w-16 border-t-2 border-luz" />
        <blockquote className="mx-auto mt-8 max-w-3xl space-y-4 font-serif text-xl leading-relaxed italic md:text-[1.625rem]">
          {corpo.map((p, i) => (
            <p key={p}>{i === 0 ? `«${p}` : p}</p>
          ))}
          <p className="text-luz">{ultimo}»</p>
        </blockquote>
        <Assinatura dourada className="mx-auto mt-8 w-52" />
        <div className="mt-10">
          <Botao to="/contactos" tom="luz">
            {tr('Marcar a minha consulta')}
          </Botao>
        </div>
      </div>
    </section>
  )
}

export default EncerramentoArea
