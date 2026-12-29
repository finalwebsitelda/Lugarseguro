import Botao from '../components/Botao'
import CabecalhoPagina from '../components/CabecalhoPagina'
import CaixaConsulta from '../components/CaixaConsulta'
import EncerramentoAguarela from '../components/EncerramentoAguarela'
import EspiritualidadeCaminho from '../components/EspiritualidadeCaminho'
import EspiritualidadeCorpo from '../components/EspiritualidadeCorpo'
import EspiritualidadeCorpoFinal from '../components/EspiritualidadeCorpoFinal'
import EspiritualidadeDuvidas from '../components/EspiritualidadeDuvidas'
import EspiritualidadeSilencio from '../components/EspiritualidadeSilencio'
import ListaRelacionada from '../components/ListaRelacionada'
import { especialidades } from '../data/conteudo'
import { espiritualidadeAbertura, espiritualidadeEncerramento } from '../data/espiritualidade'

import { tr } from '../i18n/tr'
// Página «Espiritualidade»: abertura com o céu estrelado, faixas de reflexão e do percurso pessoal e encerramento no jardim
function Espiritualidade() {
  return (
    <>
      <CabecalhoPagina
        compacto
        titulo="Espiritualidade"
        imagemFundida="/imagens/espiritualidade/abertura-universo.webp"
        posicaoImagem="88% 40%"
        alturaFaixa="h-64 md:h-80"
        migalhas={[{ label: tr('As nossas abordagens'), to: '/#abordagens' }]}
        intro={
          <>
            <p className="font-semibold text-abrigo">{espiritualidadeAbertura.destaque}</p>
            <p className="mt-4 font-serif text-xl text-abrigo italic md:text-[1.375rem]">
              {espiritualidadeAbertura.perguntas.map((q) => (
                <span key={q} className="block">
                  {q}
                </span>
              ))}
            </p>
            {espiritualidadeAbertura.paragrafos.map((p) => (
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
          <EspiritualidadeCorpo />
        </article>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <CaixaConsulta />
          </div>
        </div>
      </div>
      <EspiritualidadeSilencio />
      <div className="site-container grid gap-14 py-12 md:py-16 lg:grid-cols-12">
        <article className="min-w-0 lg:col-span-8">
          <EspiritualidadeCorpoFinal />
        </article>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <ListaRelacionada
              titulo={tr('Outras abordagens')}
              itens={especialidades}
              base="/especialidades"
              atual="espiritualidade"
            />
          </div>
        </div>
      </div>
      <EspiritualidadeCaminho />
      <EspiritualidadeDuvidas />
      <EncerramentoAguarela
        imagem="/imagens/espiritualidade/encerramento-jardim.webp"
        italico={espiritualidadeEncerramento.italico}
        destaque={espiritualidadeEncerramento.destaque}
        fecho={espiritualidadeEncerramento.fecho}
        assinaturaTexto={espiritualidadeEncerramento.assinaturaTexto}
        larguraTexto="lg:max-w-[28rem]"
      />
    </>
  )
}

export default Espiritualidade
