import { tr } from '../i18n/tr'
import ApoioUrgente from '../components/ApoioUrgente'
import Botao from '../components/Botao'
import CabecalhoPagina from '../components/CabecalhoPagina'
import CaixaConsulta from '../components/CaixaConsulta'
import EncerramentoAguarela from '../components/EncerramentoAguarela'
import ListaRelacionada from '../components/ListaRelacionada'
import RelacionamentosCorpo from '../components/RelacionamentosCorpo'
import { areas } from '../data/conteudo'
import { relacionamentosAbertura, relacionamentosEncerramento } from '../data/relacionamentos'

// Página «Relacionamentos e dependência emocional»: abertura com os pinheiros, corpo em secções e encerramento com os veleiros
function Relacionamentos() {
  return (
    <>
      <ApoioUrgente />
      <CabecalhoPagina
        compacto
        titulo={tr('Relacionamentos e dependência emocional')}
        imagemFundida="/imagens/relacionamentos/abertura-pinheiros.webp"
        posicaoImagem="70% 50%"
        migalhas={[{ label: tr('Áreas de intervenção'), to: '/areas-de-intervencao' }]}
        intro={
          <>
            <p className="font-serif text-xl leading-snug text-mare italic md:text-[1.625rem]">
              {relacionamentosAbertura.frase}
            </p>
            {relacionamentosAbertura.paragrafos.map((p) => (
              <p key={p} className="mt-4">
                {p}
              </p>
            ))}
            <div className="mt-6">
              <Botao to="/contactos#marcar">{relacionamentosAbertura.botao}</Botao>
            </div>
          </>
        }
      />
      <div className="site-container grid gap-14 py-12 md:py-16 lg:grid-cols-12">
        <article className="min-w-0 lg:col-span-8">
          <RelacionamentosCorpo />
        </article>
        <div className="lg:col-span-4">
          <div className="space-y-10 lg:sticky lg:top-28">
            <CaixaConsulta />
            <ListaRelacionada
              titulo={tr('Também poderá interessar-lhe')}
              itens={areas}
              base="/areas-de-intervencao"
              atual="relacionamentos-e-dependencia-emocional"
              apenas={['ansiedade', 'problemas-de-auto-estima', 'depressao', 'luto-e-perdas-emocionais']}
              ligacao={{ texto: tr('Conhecer todas as áreas de intervenção →'), to: '/areas-de-intervencao' }}
            />
          </div>
        </div>
      </div>
      <EncerramentoAguarela
        imagem="/imagens/relacionamentos/encerramento-veleiros.webp"
        italico={relacionamentosEncerramento.italico}
        destaque={relacionamentosEncerramento.destaque}
        larguraTexto="lg:max-w-[28rem]"
      />
    </>
  )
}

export default Relacionamentos
