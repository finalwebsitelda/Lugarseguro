import type { ReactNode } from 'react'
import type { ResumoArea } from '../data/resumos'
import { useMarkdown } from '../hooks/useMarkdown'
import { dividirAMeio, titulosSecao } from '../utils/markdown'
import CaixaConsulta from './CaixaConsulta'
import ChamadaMeio from './ChamadaMeio'
import IndiceArtigo from './IndiceArtigo'
import NotaClinica from './NotaClinica'
import ResumoArtigo from './ResumoArtigo'
import Texto from './Texto'

import { tr } from '../i18n/tr'
// Corpo das páginas de texto longo: artigo à esquerda, caixa de consulta à direita
interface PaginaTextoProps {
  caminho: string
  lateral?: ReactNode
  resumo?: ResumoArea
  // Artigos de saúde levam a nota sobre medicação e resultados
  saude?: boolean
  // Resumo no formato novo (substitui o resumo anterior)
  resumoNovo?: { oQue: string; manifestar: string; ajudar: string }
  // A nota informativa fica a cargo da página (por exemplo, antes do encerramento)
  semNota?: boolean
  tituloCaixa?: string
}

function PaginaTexto({
  caminho,
  lateral,
  resumo,
  saude = false,
  resumoNovo,
  semNota = false,
  tituloCaixa,
}: PaginaTextoProps) {
  const { texto, erro } = useMarkdown(caminho)
  const titulos = saude && texto ? titulosSecao(texto) : []
  const longo = titulos.length >= 4
  const [primeira, segunda] = texto && longo ? dividirAMeio(texto) : [texto ?? '', '']
  return (
    <div className="site-container grid gap-14 py-14 md:py-20 lg:grid-cols-12">
      <article className="max-w-[42rem] min-w-0 lg:col-span-8">
        {(resumo || resumoNovo) && <ResumoArtigo resumo={resumo as ResumoArea} novo={resumoNovo} />}
        {erro && (
          <p className="text-pedra">
            {tr('Não foi possível carregar este texto. Recarregue a página para tentar de novo.')}
          </p>
        )}
        {!erro && texto === null && (
          <p className="text-pedra" aria-live="polite">
            {tr('A carregar…')}
          </p>
        )}
        {texto && (
          <>
            {longo && <IndiceArtigo key={caminho} titulos={titulos} />}
            <Texto markdown={primeira} />
            {segunda && (
              <>
                <ChamadaMeio />
                <Texto markdown={segunda} />
              </>
            )}
            {saude && !semNota && <NotaClinica />}
          </>
        )}
      </article>
      <div className="lg:col-span-4">
        <div className="space-y-10 lg:sticky lg:top-28">
          <CaixaConsulta titulo={tituloCaixa} />
          {lateral}
        </div>
      </div>
    </div>
  )
}

export default PaginaTexto
