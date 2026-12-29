import { Link } from 'react-router-dom'
import ApoioUrgente from '../components/ApoioUrgente'
import CabecalhoPagina from '../components/CabecalhoPagina'
import CaixaAcolhimento from '../components/CaixaAcolhimento'
import { listaAreas } from '../data/areasLista'
import { useMeta } from '../hooks/useMeta'

import { tr } from '../i18n/tr'
function Areas() {
  useMeta(
    'Áreas de intervenção',
    tr(
      'Ansiedade, depressão, pânico, fobias, trauma, perturbações alimentares, sono, autoestima e outras áreas em que acompanhamos crianças, adolescentes e adultos.',
    ),
  )
  return (
    <>
      {/* Acesso discreto ao apoio urgente: há aqui temas sensíveis */}
      <ApoioUrgente />
      <CabecalhoPagina
        titulo={tr('Áreas de intervenção')}
        imagemFundida="/imagens/areas/farol-intro.webp"
        intro={
          <div className="space-y-3">
            <p>
              {tr(
                'Há momentos em que sabemos exatamente o que nos preocupa. Noutros, sentimos apenas que alguma coisa dentro de nós precisa de mudar.',
              )}
            </p>
            <p>
              {tr(
                'Talvez encontre, entre os temas que se seguem, algumas respostas para aquilo que sente ou para o que alguém de quem gosta está a viver.',
              )}
            </p>
            <p className="font-semibold text-abrigo">
              {tr('Seja qual for o motivo que o trouxe até aqui, estamos disponíveis para o ouvir.')}
            </p>
          </div>
        }
      />
      <div className="site-container pt-8 pb-16 md:pt-12 md:pb-24">
        <ul className="grid gap-x-12 lg:grid-cols-2">
          {listaAreas.map((a) => (
            // O bloco inteiro é clicável: a ligação estica-se por cima dele
            <li key={a.titulo} className="group relative border-b border-espuma">
              <div className="grid grid-cols-[5rem_minmax(0,1fr)] gap-x-4 py-6 min-[360px]:grid-cols-[6.25rem_minmax(0,1fr)] min-[360px]:gap-x-5 sm:grid-cols-[8.75rem_minmax(0,1fr)]">
                {/* No telemóvel o texto ocupa a largura toda, por baixo da fotografia e do título */}
                <img
                  src={a.imagem}
                  alt=""
                  loading="lazy"
                  className="aspect-square w-full self-start rounded-sm object-cover sm:row-span-2"
                />
                <h2 className="font-serif text-xl leading-tight break-words min-[360px]:text-2xl text-abrigo group-hover:text-mare">
                  <Link to={a.to} className="relative block pl-8 after:absolute after:inset-0 after:content-['']">
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-0 font-sans text-mare transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                    {a.titulo}
                  </Link>
                </h2>
                {a.texto && (
                  <p className="col-span-2 mt-4 text-[1.0625rem] leading-relaxed text-pedra sm:col-span-1 sm:col-start-2 sm:row-start-2 sm:mt-2 sm:self-start sm:pl-8">
                    {a.texto}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="site-container pb-16 md:pb-24">
        <CaixaAcolhimento titulo={tr('Talvez não tenha encontrado aqui aquilo que procura.')}>
          <p>
            {tr(
              'Nem sempre é fácil explicar o que sentimos. Por vezes, sabemos apenas que estamos cansados de nos sentir assim.',
            )}
          </p>
          <p>
            {tr(
              'Não precisa de encontrar um nome para aquilo que está a viver, nem de ter todas as respostas antes de procurar ajuda.',
            )}
          </p>
          <p className="font-semibold text-abrigo italic">{tr('Podemos começar simplesmente por conversar.')}</p>
        </CaixaAcolhimento>
      </div>
    </>
  )
}

export default Areas
