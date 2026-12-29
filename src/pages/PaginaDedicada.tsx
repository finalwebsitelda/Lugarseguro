import { tr } from '../i18n/tr'
import { Link } from 'react-router-dom'
import ApoioUrgente from '../components/ApoioUrgente'
import CabecalhoPagina from '../components/CabecalhoPagina'
import CaixaConsulta from '../components/CaixaConsulta'
import FaixaAjudaImediata from '../components/FaixaAjudaImediata'
import EncerramentoAguarela from '../components/EncerramentoAguarela'
import EncerramentoSobreImagem from '../components/EncerramentoSobreImagem'
import ListaRelacionada from '../components/ListaRelacionada'
import TextoComApoio from '../components/TextoComApoio'
import PaginaDedicadaCorpo from '../components/PaginaDedicadaCorpo'
import { areas } from '../data/conteudo'
import type { PaginaDedicada as Dados } from '../data/paginaDedicada'
import { ancora } from '../utils/markdown'

// Página dedicada de uma área: apoio urgente primeiro, abertura com aguarela à direita e encerramento com aguarela
function PaginaDedicada({ pagina }: { pagina: Dados }) {
  const { abertura } = pagina
  return (
    <>
      {pagina.apoioImediato ? (
        <FaixaAjudaImediata
          id="ajuda"
          titulo={tr('Precisa de ajuda agora? Em Portugal, ligue sem esperar por uma consulta.')}
          nota={tr('Se lhe for difícil telefonar, peça a alguém que fique consigo e faça a chamada.')}
        />
      ) : (
        <ApoioUrgente />
      )}
      <CabecalhoPagina
        compacto
        titulo={pagina.titulo}
        imagemFundida={pagina.imagemAbertura}
        posicaoImagem={pagina.posicaoImagem}
        migalhas={[{ label: tr('Áreas de intervenção'), to: '/areas-de-intervencao' }]}
        intro={
          <>
            {abertura.frase && (
              <p className="font-serif text-xl leading-snug whitespace-pre-line text-mare italic md:text-[1.625rem]">
                {abertura.frase}
              </p>
            )}
            {abertura.paragrafos.map((p) => (
              <p key={p} className="mt-4 whitespace-pre-line">
                <TextoComApoio texto={p} />
              </p>
            ))}
            <div className="mt-6">
              <Link
                to={abertura.botaoMarcar ? '/contactos#marcar' : { hash: ancora(abertura.destinoBotao) }}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-mare px-6 font-sans text-base font-medium text-white transition-colors hover:bg-abrigo"
              >
                {abertura.botao}
              </Link>
            </div>
            {abertura.atalho && (
              <p className="mt-4">
                <Link
                  to={{ hash: ancora(abertura.atalho.destino) }}
                  className="inline-flex min-h-11 items-center font-semibold text-mare underline underline-offset-4 hover:text-abrigo"
                >
                  {abertura.atalho.texto}
                </Link>
              </p>
            )}
            {abertura.aviso && (
              <p className="mt-2 font-semibold text-abrigo">
                <TextoComApoio texto={abertura.aviso} />
              </p>
            )}
          </>
        }
      />
      <div className="site-container grid gap-14 py-12 md:py-16 lg:grid-cols-12">
        <article className="min-w-0 lg:col-span-8">
          <PaginaDedicadaCorpo pagina={pagina} />
        </article>
        <div className="lg:col-span-4">
          <div className="space-y-10 lg:sticky lg:top-28">
            {!pagina.semCaixaConsulta && <CaixaConsulta />}
            <ListaRelacionada
              titulo={tr('Também poderá interessar-lhe')}
              itens={areas}
              base="/areas-de-intervencao"
              atual={pagina.slug}
              apenas={pagina.relacionadas}
              recolhidaNoTelemovel={pagina.relacionadasRecolhidas}
              ligacao={{ texto: tr('Conhecer todas as áreas de intervenção →'), to: '/areas-de-intervencao' }}
            />
          </div>
        </div>
      </div>
      {pagina.encerramento.sobreImagem ? (
        <EncerramentoSobreImagem
          imagem={pagina.imagemEncerramento}
          italico={pagina.encerramento.italico}
          destaque={pagina.encerramento.destaque}
          fecho={pagina.encerramento.fecho}
          palavra={pagina.encerramento.palavra}
          palavraDepois={pagina.encerramento.palavraDepoisDoDestaque}
          antesDaPalavra={pagina.encerramento.antesDaPalavra}
          italicoDepois={pagina.encerramento.italicoDepois}
          semBotao={pagina.encerramento.semBotao}
          depoisDaPalavra={pagina.encerramento.depoisDaPalavra}
          aEsquerda={pagina.encerramento.textoAEsquerda}
        />
      ) : (
        <EncerramentoAguarela
          imagem={pagina.imagemEncerramento}
          italico={pagina.encerramento.italico}
          destaque={pagina.encerramento.destaque}
          fecho={pagina.encerramento.fecho}
        />
      )}
      {pagina.apoioImediato && <FaixaAjudaImediata titulo={tr('Ajuda imediata em Portugal')} />}
    </>
  )
}

export default PaginaDedicada
