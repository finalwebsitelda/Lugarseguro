import Botao from '../components/Botao'
import CabecalhoPagina from '../components/CabecalhoPagina'
import CaixaConsulta from '../components/CaixaConsulta'
import ListaRelacionada from '../components/ListaRelacionada'
import PsicologiaCorpo from '../components/PsicologiaCorpo'
import PsicologiaEncerramento from '../components/PsicologiaEncerramento'
import { especialidades } from '../data/conteudo'
import { psicologiaAbertura } from '../data/psicologia'

import { tr } from '../i18n/tr'
// Página «Psicologia»: abertura com aguarela, corpo em secções e encerramento com o farol
function Psicologia() {
  return (
    <>
      <CabecalhoPagina
        compacto
        titulo="Psicologia"
        imagemFundida="/imagens/psicologia/abertura-poltronas.webp"
        posicaoImagem="60% 50%"
        migalhas={[{ label: tr('As nossas abordagens'), to: '/#abordagens' }]}
        intro={
          <>
            <p className="font-semibold text-abrigo">{psicologiaAbertura.destaque}</p>
            {psicologiaAbertura.paragrafos.map((p) => (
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
          <PsicologiaCorpo />
        </article>
        <div className="lg:col-span-4">
          <div className="space-y-10 lg:sticky lg:top-28">
            <CaixaConsulta />
            <ListaRelacionada
              titulo={tr('Outras abordagens')}
              itens={especialidades}
              base="/especialidades"
              atual="psicologia"
            />
          </div>
        </div>
      </div>
      <PsicologiaEncerramento />
    </>
  )
}

export default Psicologia
