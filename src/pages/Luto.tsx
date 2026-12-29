import { tr } from '../i18n/tr'
import ApoioUrgente from '../components/ApoioUrgente'
import Botao from '../components/Botao'
import CabecalhoPagina from '../components/CabecalhoPagina'
import CaixaConsulta from '../components/CaixaConsulta'
import EncerramentoAguarela from '../components/EncerramentoAguarela'
import ListaRelacionada from '../components/ListaRelacionada'
import LutoCorpo from '../components/LutoCorpo'
import { areas } from '../data/conteudo'
import { lutoAbertura, lutoEncerramento } from '../data/luto'

// Página «Luto e perdas emocionais»: abertura com o álbum junto à janela, corpo em secções e encerramento na praia
function Luto() {
  return (
    <>
      <ApoioUrgente />
      <CabecalhoPagina
        compacto
        titulo={tr('Luto e perdas emocionais')}
        imagemFundida="/imagens/luto/abertura-album.webp"
        posicaoImagem="75% 50%"
        migalhas={[{ label: tr('Áreas de intervenção'), to: '/areas-de-intervencao' }]}
        intro={
          <>
            <p className="font-serif text-xl leading-snug text-mare italic md:text-[1.625rem]">{lutoAbertura.frase}</p>
            {lutoAbertura.paragrafos.map((p) => (
              <p key={p} className="mt-4">
                {p}
              </p>
            ))}
            <div className="mt-6">
              <Botao to="/contactos#marcar">{lutoAbertura.botao}</Botao>
            </div>
          </>
        }
      />
      <div className="site-container grid gap-14 py-12 md:py-16 lg:grid-cols-12">
        <article className="min-w-0 lg:col-span-8">
          <LutoCorpo />
        </article>
        <div className="lg:col-span-4">
          <div className="space-y-10 lg:sticky lg:top-28">
            <CaixaConsulta />
            <ListaRelacionada
              titulo={tr('Também poderá interessar-lhe')}
              itens={areas}
              base="/areas-de-intervencao"
              atual="luto-e-perdas-emocionais"
              apenas={[
                'depressao',
                'ansiedade',
                'transtorno-de-stresse-pos-traumatico-e-trauma-emocional',
                'problemas-de-auto-estima',
              ]}
              ligacao={{ texto: tr('Conhecer todas as áreas de intervenção →'), to: '/areas-de-intervencao' }}
            />
          </div>
        </div>
      </div>
      <EncerramentoAguarela
        imagem="/imagens/luto/encerramento-praia.webp"
        italico={lutoEncerramento.italico}
        destaque={lutoEncerramento.destaque}
      />
    </>
  )
}

export default Luto
