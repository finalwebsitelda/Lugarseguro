import { Link } from 'react-router-dom'
import { percurso, type Percurso } from '../data/clinica'
import Assinatura from './Assinatura'
import Bandeiras from './Bandeiras'
import ImagemAmpliavel from './ImagemAmpliavel'

import { tr } from '../i18n/tr'
// As linhas da grelha são partilhadas, para imagens, títulos, textos e ligações ficarem alinhados
function Cartao({ c }: { c: Percurso }) {
  return (
    <li className="row-span-4 grid grid-rows-subgrid gap-y-0 rounded-sm border border-mare-claro bg-white p-5 md:p-7">
      {c.ampliavel ? (
        <ImagemAmpliavel src={c.imagem} alt={c.alt} />
      ) : (
        <img
          src={c.imagem}
          alt={c.alt}
          width={1200}
          height={900}
          loading="lazy"
          className="aspect-[4/3] h-auto w-full rounded-sm object-cover"
        />
      )}
      <div className="mt-6">
        <span aria-hidden="true" className="block h-2.5 w-2.5 rounded-full bg-luz" />
        <h3 className="mt-4 font-serif text-[1.625rem] leading-tight text-abrigo">{c.titulo}</h3>
      </div>
      <div className="mt-3 space-y-3 text-[1.0625rem] leading-relaxed text-pedra">
        {c.paragrafos.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {c.anos && (
          <div className="pt-4 text-center">
            {/* Dourado mais escuro do que o da luz, para se ler sobre o branco */}
            <p className="font-serif text-[1.875rem] leading-tight whitespace-nowrap text-[#a8691a] lg:text-[2.75rem]">
              {c.anos.join(' · ')}
            </p>
            <span aria-hidden="true" className="mx-auto mt-4 block w-16 border-t border-luz" />
            <p className="mt-4 font-serif text-xl text-abrigo italic">{c.frase}</p>
          </div>
        )}
        {c.paises && <Bandeiras />}
      </div>
      <Link
        to={c.to}
        className="mt-5 inline-block self-start justify-self-start font-medium text-mare underline decoration-mare-claro underline-offset-4 hover:decoration-mare"
      >
        {c.ligacao} →
      </Link>
    </li>
  )
}

// Percurso académico e internacional: quatro cartões, 2 por 2 no computador e um por linha no telemóvel.
// Fundo claro: vem logo a seguir à faixa escura dos testemunhos.
function Distincoes() {
  return (
    <section className="bg-papel">
      <div className="site-container py-14 md:py-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <h2 className="font-serif text-[2.25rem] leading-[1.08] font-light text-balance text-abrigo md:text-[3.25rem] lg:col-span-6">
            {tr('Conhecimento que atravessa fronteiras')}
          </h2>
          <div className="max-w-xl lg:col-span-6">
            <p className="text-lg text-pedra">
              {tr(
                'A vontade de compreender cada vez melhor o ser humano tem-nos levado a atravessar fronteiras, a aprender, a ensinar e a partilhar conhecimentos e experiências com estudantes e profissionais de diferentes culturas e nacionalidades.',
              )}
            </p>
            <p className="mt-4 text-lg font-medium text-abrigo">
              {tr('Aprender, investigar e partilhar, para cuidar cada vez melhor de si.')}
            </p>
          </div>
        </div>

        <ul className="mt-12 grid gap-x-8 gap-y-8 md:grid-cols-2">
          {percurso.map((c) => (
            <Cartao key={c.titulo} c={c} />
          ))}
        </ul>

        {/* Reflexão pessoal a fechar a secção */}
        <figure className="mt-14 text-center">
          <span aria-hidden="true" className="mx-auto block h-px w-24 bg-luz" />
          <blockquote className="mx-auto mt-10 max-w-[44ch] font-serif text-[1.5rem] leading-snug text-balance text-abrigo italic md:text-[2rem]">
            {tr(
              '«Viajar, estudar, ensinar e aprender só fazem verdadeiramente sentido quando aquilo que trago comigo pode fazer a diferença na vida de alguém.»',
            )}
          </blockquote>
          <figcaption className="mt-6 flex justify-center">
            <Assinatura />
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

export default Distincoes
