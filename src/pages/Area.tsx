import { Navigate, useParams } from 'react-router-dom'
import ArtigoArea from '../components/ArtigoArea'
import CaixaConsulta from '../components/CaixaConsulta'
import ResumoArtigo from '../components/ResumoArtigo'
import ApoioUrgente from '../components/ApoioUrgente'
import AvisoCrise from '../components/AvisoCrise'
import AvisoCriseCompacto from '../components/AvisoCriseCompacto'
import CabecalhoPagina from '../components/CabecalhoPagina'
import EncerramentoArea from '../components/EncerramentoArea'
import NotaClinica from '../components/NotaClinica'
import ListaRelacionada from '../components/ListaRelacionada'
import PaginaTexto from '../components/PaginaTexto'
import { areasNovas } from '../data/areasNovas'
import { depressao } from '../data/depressao'
import { panico } from '../data/panico'
import { autoestima } from '../data/autoestima'
import { fobias } from '../data/fobias'
import { aprendizagem } from '../data/aprendizagem'
import { alimentacao } from '../data/alimentacao'
import { perturbacoes } from '../data/perturbacoes'
import { imagemCorporal } from '../data/imagemCorporal'
import { dependencias } from '../data/dependencias'
import { poc } from '../data/poc'
import { outrasSituacoes } from '../data/outrasSituacoes'
import { prevencao } from '../data/prevencao'
import { cerebro } from '../data/cerebro'
import { comportamento } from '../data/comportamento'
import { infantil } from '../data/infantil'
import { insonia } from '../data/insonia'
import { stress } from '../data/stress'
import { trauma } from '../data/trauma'
import { areas } from '../data/conteudo'
import { resumos } from '../data/resumos'
import { useMeta } from '../hooks/useMeta'
import PaginaDedicada from './PaginaDedicada'
import Luto from './Luto'
import NaoEncontrada from './NaoEncontrada'
import Relacionamentos from './Relacionamentos'

import { tr } from '../i18n/tr'
// Temas em que mostramos logo o aviso de apoio imediato
const TEMAS_DE_RISCO: string[] = []
// Temas cujo texto menciona suicídio ou automutilação: levam o aviso compacto
const TEMAS_COM_MENCAO = ['ansiedade']

const ANTIGAS_OUTRAS_SITUACOES: Record<string, string> = {
  'transtorno-bipolar': '#humor',
  'problemas-de-memoria-e-demencia': '#memoria',
  'transtorno-de-personalidade-limitrofe': '#borderline',
  'transtorno-de-personalidade-multipla': '#dissociacao',
}

function Area() {
  const { slug = '' } = useParams()
  const a = areas.find((x) => x.slug === slug)
  useMeta(a?.titulo ?? tr('Página não encontrada'), a?.descricao)
  // Endereço antigo da página «Relação emocional com a alimentação» (antes «Problemas de peso»)
  if (slug === 'problemas-de-peso')
    return <Navigate to="/areas-de-intervencao/relacao-emocional-com-a-alimentacao" replace />
  // Endereços antigos das quatro áreas reunidas em «Outras situações de sofrimento psicológico»: vão para o acordeão respetivo
  const seccaoAntiga = ANTIGAS_OUTRAS_SITUACOES[slug]
  if (seccaoAntiga)
    return (
      <Navigate
        to={{ pathname: '/areas-de-intervencao/outras-situacoes-de-sofrimento-psicologico', hash: seccaoAntiga }}
        replace
      />
    )
  if (!a) return <NaoEncontrada />
  // O Luto e os Relacionamentos têm página própria, com o texto e as aguarelas enviados pela clínica
  if (a.slug === 'depressao') return <PaginaDedicada pagina={depressao} />
  if (a.slug === panico.slug) return <PaginaDedicada pagina={panico} />
  if (a.slug === autoestima.slug) return <PaginaDedicada pagina={autoestima} />
  if (a.slug === fobias.slug) return <PaginaDedicada pagina={fobias} />
  if (a.slug === insonia.slug) return <PaginaDedicada pagina={insonia} />
  if (a.slug === alimentacao.slug) return <PaginaDedicada pagina={alimentacao} />
  if (a.slug === perturbacoes.slug) return <PaginaDedicada pagina={perturbacoes} />
  if (a.slug === imagemCorporal.slug) return <PaginaDedicada pagina={imagemCorporal} />
  if (a.slug === dependencias.slug) return <PaginaDedicada pagina={dependencias} />
  if (a.slug === poc.slug) return <PaginaDedicada pagina={poc} />
  if (a.slug === outrasSituacoes.slug) return <PaginaDedicada pagina={outrasSituacoes} />
  if (a.slug === prevencao.slug) return <PaginaDedicada pagina={prevencao} />
  if (a.slug === cerebro.slug) return <PaginaDedicada pagina={cerebro} />
  if (a.slug === comportamento.slug) return <PaginaDedicada pagina={comportamento} />
  if (a.slug === aprendizagem.slug) return <PaginaDedicada pagina={aprendizagem} />
  if (a.slug === infantil.slug) return <PaginaDedicada pagina={infantil} />
  if (a.slug === trauma.slug) return <PaginaDedicada pagina={trauma} />
  if (a.slug === stress.slug) return <PaginaDedicada pagina={stress} />
  if (a.slug === 'luto-e-perdas-emocionais') return <Luto />
  if (a.slug === 'relacionamentos-e-dependencia-emocional') return <Relacionamentos />

  // Formato novo: cabeçalho, apoio urgente discreto, resumo, áreas relacionadas e encerramento pessoal
  const nova = areasNovas[a.slug]
  if (nova) {
    const relacionadas = (
      <ListaRelacionada
        titulo={tr('Também poderá interessar-lhe')}
        itens={areas}
        base="/areas-de-intervencao"
        atual={a.slug}
        apenas={nova.relacionadas}
        ligacao={{
          texto: tr('Conhecer todas as áreas de intervenção →'),
          to: '/areas-de-intervencao',
        }}
      />
    )
    return (
      <>
        <ApoioUrgente />
        <CabecalhoPagina
          titulo={a.titulo}
          tituloEmLinhas={nova.tituloEmLinhas}
          imagem={nova.imagemCabecalho ?? a.imagem}
          centrado
          migalhas={[{ label: tr('Áreas de intervenção'), to: '/areas-de-intervencao' }]}
          intro={
            <div className="space-y-4">
              <p className="font-serif text-2xl text-mare italic md:text-[1.75rem]">{nova.frase}</p>
              <p>{nova.intro}</p>
              <p className="font-semibold text-abrigo">{nova.destaque}</p>
            </div>
          }
        />
        {nova.seccoes ? (
          // Conteúdo no formato novo: índice, secções, fotografias e perguntas frequentes
          <div className="site-container grid gap-14 pt-14 pb-12 md:pt-20 lg:grid-cols-12">
            <article className="max-w-[42rem] min-w-0 lg:col-span-8">
              <ResumoArtigo novo={nova.resumo} />
              <ArtigoArea area={nova} />
              <NotaClinica larga />
            </article>
            <div className="lg:col-span-4">
              <div className="space-y-10 lg:sticky lg:top-28">
                <CaixaConsulta titulo={tr('Estamos aqui para o ouvir.')} />
                {relacionadas}
              </div>
            </div>
          </div>
        ) : (
          <PaginaTexto
            caminho={`areas/${a.slug}`}
            resumoNovo={nova.resumo}
            saude
            semNota
            tituloCaixa={tr('Estamos aqui para o ouvir.')}
            lateral={relacionadas}
          />
        )}
        {!nova.seccoes && (
          <div className="site-container pb-12">
            <NotaClinica />
          </div>
        )}
        <EncerramentoArea mensagem={nova.mensagem} />
      </>
    )
  }

  return (
    <>
      {/* O apoio imediato vem antes do título e da fotografia */}
      {TEMAS_DE_RISCO.includes(a.slug) && <AvisoCrise />}
      {TEMAS_COM_MENCAO.includes(a.slug) && <AvisoCriseCompacto />}
      <CabecalhoPagina
        titulo={a.titulo}
        imagem={a.imagem}
        migalhas={[{ label: tr('Áreas de intervenção'), to: '/areas-de-intervencao' }]}
      />
      <PaginaTexto
        caminho={`areas/${a.slug}`}
        resumo={resumos[a.slug]}
        saude
        lateral={
          <ListaRelacionada titulo={tr('Outras áreas')} itens={areas} base="/areas-de-intervencao" atual={a.slug} />
        }
      />
    </>
  )
}

export default Area
