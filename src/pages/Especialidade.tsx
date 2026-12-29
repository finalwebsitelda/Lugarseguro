import { tr } from '../i18n/tr'
import { useParams } from 'react-router-dom'
import CabecalhoPagina from '../components/CabecalhoPagina'
import ListaRelacionada from '../components/ListaRelacionada'
import PaginaTexto from '../components/PaginaTexto'
import { resumoEspecialidade } from '../data/clinica'
import { especialidades } from '../data/conteudo'
import { desenvolvimentoAbertura } from '../data/desenvolvimento'
import { espiritualidadeAbertura } from '../data/espiritualidade'
import { hipnoseAbertura } from '../data/hipnose'
import { psicologiaAbertura } from '../data/psicologia'
import { useMeta } from '../hooks/useMeta'
import NaoEncontrada from './NaoEncontrada'
import DesenvolvimentoPessoal from './DesenvolvimentoPessoal'
import Espiritualidade from './Espiritualidade'
import HipnoseClinica from './HipnoseClinica'
import Psicologia from './Psicologia'

function Especialidade() {
  const { slug = '' } = useParams()
  const e = especialidades.find((x) => x.slug === slug)
  useMeta(
    e?.titulo ?? 'Página não encontrada',
    e?.slug === 'psicologia'
      ? psicologiaAbertura.paragrafos[0]
      : e?.slug === 'hipnose-clinica'
        ? hipnoseAbertura.paragrafos[0]
        : e?.slug === 'desenvolvimento-pessoal'
          ? desenvolvimentoAbertura.paragrafos[0]
          : e?.slug === 'espiritualidade'
            ? espiritualidadeAbertura.paragrafos[0]
            : e?.descricao,
  )
  if (!e) return <NaoEncontrada />
  // A Psicologia tem página própria, com o texto e as aguarelas enviados pela clínica
  if (e.slug === 'psicologia') return <Psicologia />
  if (e.slug === 'hipnose-clinica') return <HipnoseClinica />
  if (e.slug === 'desenvolvimento-pessoal') return <DesenvolvimentoPessoal />
  if (e.slug === 'espiritualidade') return <Espiritualidade />
  return (
    <>
      <CabecalhoPagina
        titulo={e.titulo}
        intro={<p className="whitespace-pre-line">{resumoEspecialidade[e.slug]}</p>}
        imagem={e.imagem}
        migalhas={[{ label: tr('As nossas abordagens'), to: '/#abordagens' }]}
      />
      <PaginaTexto
        caminho={`especialidades/${e.slug}`}
        saude
        lateral={
          <ListaRelacionada
            titulo={tr('Outras abordagens')}
            itens={especialidades}
            base="/especialidades"
            atual={e.slug}
          />
        }
      />
    </>
  )
}

export default Especialidade
