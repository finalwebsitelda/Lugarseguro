import { Link } from 'react-router-dom'
import { especialidadesDoInicio, resumoEspecialidade } from '../data/clinica'
import { especialidades } from '../data/conteudo'

import { tr } from '../i18n/tr'
// «As nossas abordagens»: quatro cartões iguais, 2 por 2 (só o primeiro parágrafo do resumo; o resto está na página de cada uma)
const destaques = especialidadesDoInicio.flatMap(({ slug, frase }) => {
  const e = especialidades.find((x) => x.slug === slug)
  return e ? [{ ...e, frase }] : []
})

function SecaoEspecialidades() {
  return (
    <section id="abordagens" className="scroll-mt-24 bg-espuma">
      <div className="site-container pt-14 pb-14 md:pt-20 md:pb-16">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <h2 className="font-serif text-[2.5rem] leading-[1.05] font-light text-balance text-abrigo md:text-[4rem] lg:col-span-6">
            {tr('Diferentes caminhos para cuidar de si')}
          </h2>
          <div className="max-w-xl space-y-4 text-lg text-pedra lg:col-span-6">
            <p>
              {tr(
                'Acreditamos que cuidar de si é compreender quem é, respeitar a sua história e ajudá-lo a descobrir as possibilidades que existem dentro de si.',
              )}
            </p>
            <p>
              {tr(
                'Integramos diferentes abordagens que se complementam, respeitando a sua individualidade, as suas necessidades e o seu propósito de vida.',
              )}
            </p>
          </div>
        </div>

        {/* As linhas da grelha são partilhadas, para fotografias, títulos, textos e ligações ficarem alinhados */}
        <ul className="mt-12 grid gap-x-10 md:grid-cols-2">
          {destaques.map((e) => (
            <li
              key={e.slug}
              className="row-span-5 mb-14 grid grid-rows-subgrid gap-y-0 last:mb-0 md:[&:nth-last-child(-n+2)]:mb-0"
            >
              <Link to={`/especialidades/${e.slug}`} className="group row-span-5 grid grid-rows-subgrid gap-y-0">
                <img
                  src={e.imagem ?? undefined}
                  alt=""
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="aspect-[4/3] h-auto w-full rounded-sm object-cover"
                />
                <h3 className="mt-6 font-serif text-[2rem] leading-tight text-abrigo group-hover:text-mare">
                  {e.titulo}
                </h3>
                <p className="mt-2 font-serif text-xl text-mare italic">{e.frase}</p>
                <p className="mt-3 max-w-lg text-lg whitespace-pre-line text-pedra">
                  {resumoEspecialidade[e.slug].split('\n\n')[0]}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 self-start font-medium text-mare">
                  {tr('Saber mais')}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default SecaoEspecialidades
