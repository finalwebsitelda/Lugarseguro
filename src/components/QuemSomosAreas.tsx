import { Link } from 'react-router-dom'
import Sobretitulo from './Sobretitulo'

import { tr } from '../i18n/tr'
// 05: as quatro áreas, cada cartão a ligar à página da especialidade
const areas = [
  {
    nome: tr('Psicologia'),
    slug: 'psicologia',
    imagem: 'psicologia',
    texto: tr(
      'Em consulta com psicólogos independentes, pode falar do que sente e explorar formas de lidar com o que vive.',
    ),
  },
  {
    nome: tr('Hipnose Clínica'),
    slug: 'hipnose-clinica',
    imagem: 'hipnose',
    texto: tr(
      'Descubra como se trabalha com a atenção e a imaginação numa sessão e qual é o seu papel ao longo do processo.',
    ),
  },
  {
    nome: tr('Desenvolvimento Pessoal'),
    slug: 'desenvolvimento-pessoal',
    imagem: 'desenvolvimento',
    texto: tr(
      'O que gostaria de mudar no seu dia a dia? Conheça formas de definir prioridades e dar os primeiros passos.',
    ),
  },
  {
    nome: tr('Espiritualidade'),
    slug: 'espiritualidade',
    imagem: 'espiritualidade',
    texto: tr(
      'Um espaço para explorar o que dá sentido à sua vida, com respeito pelas suas crenças e pelas suas dúvidas.',
    ),
  },
]

function QuemSomosAreas() {
  return (
    <section className="bg-espuma">
      <div className="site-container py-16 md:py-20">
        <Sobretitulo centrado>{tr('O que fazemos')}</Sobretitulo>
        <h2 className="mt-6 text-center font-serif text-[2.25rem] leading-[1.1] font-normal text-abrigo md:text-[3.25rem]">
          {tr('O que procura')} <em>{tr('neste momento?')}</em>
        </h2>
        {/* As linhas da grelha são partilhadas: títulos de uma ou duas linhas não desalinham os textos */}
        <ul className="mt-12 grid gap-x-8 md:grid-cols-2 lg:grid-cols-4">
          {areas.map((a) => (
            // O cartão inteiro é clicável: a ligação estica-se por cima dele
            <li key={a.slug} className="group relative row-span-4 mb-12 grid grid-rows-subgrid gap-y-0">
              <img
                src={`/imagens/quem-somos/${a.imagem}.webp`}
                alt=""
                width={768}
                height={512}
                loading="lazy"
                className="aspect-[3/2] w-full rounded-sm object-cover"
              />
              <h3 className="mt-6 font-serif text-[1.625rem] leading-tight text-abrigo">{a.nome}</h3>
              <p className="mt-3 text-tinta">{a.texto}</p>
              <Link
                to={`/especialidades/${a.slug}`}
                className="mt-5 inline-flex min-h-11 items-center gap-3 self-start font-semibold text-mare underline-offset-4 group-hover:underline after:absolute after:inset-0"
              >
                {tr('Conhecer esta área')}
                <span className="sr-only">: {a.nome}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default QuemSomosAreas
