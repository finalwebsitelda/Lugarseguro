import CaixaConsulta from '../components/CaixaConsulta'
import ApoioUrgente from '../components/ApoioUrgente'
import CabecalhoPagina from '../components/CabecalhoPagina'
import CartaoTestemunho from '../components/CartaoTestemunho'
import NotaTraducao from '../components/NotaTraducao'
import { testemunhos } from '../data/conteudo'
import { useMeta } from '../hooks/useMeta'

import { tr } from '../i18n/tr'
function Testemunhos() {
  useMeta(
    'Testemunhos',
    tr(
      'Histórias partilhadas por pessoas acompanhadas no Lugar Seguro: desafios, descobertas e mudanças ao longo do acompanhamento.',
    ),
  )
  return (
    <>
      <ApoioUrgente />
      <CabecalhoPagina
        imagemFundida="/imagens/testemunhos/banco-mar.webp"
        titulo={tr('Histórias partilhadas no Lugar Seguro')}
        intro={
          <>
            <p>
              {tr(
                'Cada pessoa chega até nós com uma história única. Nestes testemunhos, encontra palavras de quem partilhou connosco os seus desafios, descobertas e mudanças ao longo do acompanhamento.',
              )}
            </p>
            <p className="mt-4">{tr('Agradecemos a confiança de quem decidiu partilhar um pouco do seu caminho.')}</p>
            <p className="mt-5 text-sm text-pedra italic">
              {tr(
                'Cada testemunho relata uma experiência pessoal. O acompanhamento e os resultados variam de pessoa para pessoa.',
              )}
            </p>
            <NotaTraducao className="mt-2 text-pedra" />
          </>
        }
      />
      <div className="site-container grid gap-14 py-10 md:py-14 lg:grid-cols-12">
        <div className="max-w-[42rem] space-y-20 lg:col-span-8">
          {testemunhos.map((t, i) => (
            <CartaoTestemunho key={i} testemunho={t} />
          ))}
        </div>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <CaixaConsulta />
          </div>
        </div>
      </div>
    </>
  )
}

export default Testemunhos
