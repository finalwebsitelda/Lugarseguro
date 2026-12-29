import Botao from '../components/Botao'
import CabecalhoPagina from '../components/CabecalhoPagina'
import CaixaConsulta from '../components/CaixaConsulta'
import HipnoseCorpo from '../components/HipnoseCorpo'
import EncerramentoAguarela from '../components/EncerramentoAguarela'
import HipnoseFronteiras from '../components/HipnoseFronteiras'
import ListaRelacionada from '../components/ListaRelacionada'
import { especialidades } from '../data/conteudo'
import { hipnoseAbertura, hipnoseEncerramento } from '../data/hipnose'

import { tr } from '../i18n/tr'
// Página «Hipnose Clínica»: abertura com o lago, corpo em secções, percurso e encerramento com o barco e o farol
function HipnoseClinica() {
  return (
    <>
      <CabecalhoPagina
        compacto
        titulo={tr('Hipnose Clínica')}
        imagemFundida="/imagens/hipnose/abertura-lago.webp"
        posicaoImagem="50% 50%"
        migalhas={[{ label: tr('As nossas abordagens'), to: '/#abordagens' }]}
        intro={
          <>
            <p className="font-semibold text-abrigo">{hipnoseAbertura.destaque}</p>
            {hipnoseAbertura.paragrafos.map((p) => (
              <p key={p} className="mt-4">
                {p}
              </p>
            ))}
            <div className="mt-6">
              <Botao to="/contactos#marcar">{tr('Marcar consulta')}</Botao>
            </div>
          </>
        }
      />
      <div className="site-container grid gap-14 py-12 md:py-16 lg:grid-cols-12">
        <article className="min-w-0 lg:col-span-8">
          <HipnoseCorpo />
        </article>
        <div className="lg:col-span-4">
          <div className="space-y-10 lg:sticky lg:top-28">
            <CaixaConsulta />
            <ListaRelacionada
              titulo={tr('Outras abordagens')}
              itens={especialidades}
              base="/especialidades"
              atual="hipnose-clinica"
            />
          </div>
        </div>
      </div>
      <HipnoseFronteiras />
      <EncerramentoAguarela
        imagem="/imagens/hipnose/encerramento-barco-farol.webp"
        italico={hipnoseEncerramento.italico}
        destaque={hipnoseEncerramento.destaque}
      />
    </>
  )
}

export default HipnoseClinica
