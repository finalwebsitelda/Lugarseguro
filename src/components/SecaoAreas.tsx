import { Link } from 'react-router-dom'
import CaixaAcolhimento from './CaixaAcolhimento'

import { tr } from '../i18n/tr'
/*
  Temas em destaque na página inicial, com os nomes pedidos pela clínica.
  A ordem segue as duas colunas do pedido: a grelha preenche-se por linhas
  (primeira coluna, segunda coluna, primeira coluna...).
*/
const temas = [
  {
    titulo: tr('Ansiedade e preocupação excessiva'),
    to: '/areas-de-intervencao/ansiedade',
  },
  { titulo: tr('Tristeza e depressão'), to: '/areas-de-intervencao/depressao' },
  {
    titulo: tr('Ataques de pânico'),
    to: '/areas-de-intervencao/transtorno-de-panico-e-ataques-de-panico',
  },
  {
    titulo: tr('Stress e esgotamento emocional'),
    to: '/areas-de-intervencao/stress',
  },
  {
    titulo: tr('Insónia e dificuldades em dormir'),
    to: '/areas-de-intervencao/disturbios-do-sono',
  },
  { titulo: tr('Medos e fobias'), to: '/areas-de-intervencao/fobias' },
  {
    titulo: tr('Autoestima e autoconfiança'),
    to: '/areas-de-intervencao/problemas-de-auto-estima',
  },
  { titulo: tr('Luto e perdas emocionais'), to: '/areas-de-intervencao/luto-e-perdas-emocionais' },
  {
    titulo: tr('Relacionamentos e dependência emocional'),
    to: '/areas-de-intervencao/relacionamentos-e-dependencia-emocional',
  },
  {
    titulo: tr('Crianças e adolescentes'),
    to: '/areas-de-intervencao/psicologia-infantil',
  },
  {
    titulo: tr('Desenvolvimento pessoal'),
    to: '/especialidades/desenvolvimento-pessoal',
  },
  {
    titulo: tr('Autoconhecimento e espiritualidade'),
    to: '/especialidades/espiritualidade',
  },
]

// Os temas mais procurados: ao apontar para um, acende-se a luz do farol sobre ele
function SecaoAreas() {
  return (
    <section className="bg-papel">
      <div className="site-container py-14 md:py-20">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <h2 className="font-serif text-[2.5rem] leading-[1.05] font-light text-abrigo md:text-[4rem] lg:col-span-6">
            <span className="block">{tr('Como podemos')}</span>
            <span className="block">{tr('ajudar?')}</span>
          </h2>
          <div className="max-w-xl lg:col-span-6">
            <p className="text-lg text-pedra">
              {tr(
                'Cada pessoa tem uma história única. E, por vezes, tudo o que precisamos é de um lugar onde possamos parar, respirar e compreender o que se passa dentro de nós.',
              )}
            </p>
            <p className="mt-4 text-lg text-pedra">
              {tr(
                'No Lugar Seguro, acompanhamos crianças, adolescentes e adultos, tanto nos momentos mais difíceis da vida como na descoberta e no desenvolvimento das suas capacidades.',
              )}
            </p>
            <p className="mt-4 text-lg font-medium text-abrigo">
              {tr('Descubra como podemos ajudar a cuidar de si ou de alguém que lhe é especial.')}
            </p>
          </div>
        </div>
        <ul className="mt-12 grid md:grid-cols-2 md:gap-x-12">
          {temas.map((t) => (
            <li key={t.titulo} className="border-t border-mare-claro/60">
              <Link
                to={t.to}
                className="linha-farol group flex min-h-20 items-center py-4 pr-3 font-serif text-2xl leading-snug text-abrigo md:text-[1.875rem]"
              >
                {/* A seta mostra que o tema abre uma página; fica à altura da primeira linha e acende-se a dourado */}
                <span className="relative pl-10">
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-1 font-sans text-mare transition-[color,translate] group-hover:translate-x-1 group-hover:text-[#b7791f] group-focus-visible:text-[#b7791f]"
                  >
                    →
                  </span>
                  {t.titulo}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {/* Acolhimento para quem não se revê em nenhum tema ou não sabe dar nome ao que sente */}
        <div className="mt-10">
          <CaixaAcolhimento titulo={tr('Não sabe bem o que se passa consigo, mas sente que algo precisa de mudar?')}>
            <p>
              {tr(
                'Não precisa de saber dar um nome ao que sente para procurar ajuda. Estamos aqui para o ouvir e, juntos, compreender o que se passa consigo.',
              )}
            </p>
          </CaixaAcolhimento>
        </div>
        <p className="mt-10 text-center">
          <Link
            to="/areas-de-intervencao"
            className="font-medium text-mare underline decoration-mare-claro underline-offset-4 hover:decoration-mare"
          >
            {tr('Conhecer todas as áreas de acompanhamento →')}
          </Link>
        </p>
      </div>
    </section>
  )
}

export default SecaoAreas
