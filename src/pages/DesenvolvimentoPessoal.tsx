import Botao from '../components/Botao'
import CabecalhoPagina from '../components/CabecalhoPagina'
import CaixaConsulta from '../components/CaixaConsulta'
import DesenvolvimentoCasa from '../components/DesenvolvimentoCasa'
import DesenvolvimentoCorpo from '../components/DesenvolvimentoCorpo'
import DesenvolvimentoCorpoFinal from '../components/DesenvolvimentoCorpoFinal'
import EncerramentoAguarela from '../components/EncerramentoAguarela'
import ListaRelacionada from '../components/ListaRelacionada'
import { especialidades } from '../data/conteudo'
import { desenvolvimentoAbertura, desenvolvimentoEncerramento } from '../data/desenvolvimento'

import { tr } from '../i18n/tr'
// Página «Desenvolvimento Pessoal»: abertura com as mãos e a oliveira, a Casa do EU e o encerramento junto ao mar
function DesenvolvimentoPessoal() {
  return (
    <>
      <CabecalhoPagina
        compacto
        titulo={tr('Desenvolvimento Pessoal')}
        imagemFundida="/imagens/desenvolvimento/abertura-maos-oliveira.webp"
        posicaoImagem="60% 50%"
        migalhas={[{ label: tr('As nossas abordagens'), to: '/#abordagens' }]}
        intro={
          <>
            <p className="font-semibold text-abrigo">{desenvolvimentoAbertura.destaque}</p>
            {desenvolvimentoAbertura.paragrafos.map((p) => (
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
      <div className="site-container grid gap-14 pt-12 md:pt-16 lg:grid-cols-12">
        <article className="min-w-0 lg:col-span-8">
          <DesenvolvimentoCorpo />
        </article>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <CaixaConsulta />
          </div>
        </div>
      </div>
      <div className="mt-16 md:mt-20">
        <DesenvolvimentoCasa />
      </div>
      <div className="site-container grid gap-14 py-12 md:py-16 lg:grid-cols-12">
        <article className="min-w-0 lg:col-span-8">
          <DesenvolvimentoCorpoFinal />
        </article>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <ListaRelacionada
              titulo={tr('Outras abordagens')}
              itens={especialidades}
              base="/especialidades"
              atual="desenvolvimento-pessoal"
            />
          </div>
        </div>
      </div>
      <EncerramentoAguarela
        imagem="/imagens/desenvolvimento/encerramento-oliveira-mar.webp"
        italico={desenvolvimentoEncerramento.italico}
        destaque={desenvolvimentoEncerramento.destaque}
      />
    </>
  )
}

export default DesenvolvimentoPessoal
