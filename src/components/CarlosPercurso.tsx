import { formacoes, percursoBlocos } from '../data/percursoCarlos'

import { tr } from '../i18n/tr'
// 08: cinco blocos sempre visíveis e as formações em painéis que abrem
function CarlosPercurso() {
  return (
    <section className="bg-white">
      <div className="site-container pt-12 md:pt-16">
        <h2 className="font-serif text-[2.25rem] leading-[1.1] font-normal text-abrigo md:text-[3.25rem]">
          {tr('Percurso académico e profissional')}
        </h2>
        <div className="mt-10">
          {percursoBlocos.map((b) => (
            <div key={b.titulo} className="grid gap-3 border-t border-mare-claro py-8 md:grid-cols-12 md:gap-10">
              <h3 className="font-serif text-[1.625rem] leading-tight text-abrigo md:col-span-5">{b.titulo}</h3>
              <p className="max-w-prose text-lg text-tinta md:col-span-7">{b.texto}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-espuma">
        <div className="site-container py-14 md:py-20">
          <h3 className="font-serif text-[1.875rem] leading-tight text-abrigo md:text-[2.25rem]">
            {tr('Formação nacional e internacional')}
          </h3>
          <div className="mt-8 border-t border-mare-claro">
            {formacoes.map((f) => (
              <details key={f.area} className="group border-b border-mare-claro">
                <summary className="flex min-h-14 cursor-pointer list-none items-center gap-4 py-3 text-lg text-abrigo [&::-webkit-details-marker]:hidden">
                  <span className="flex-1 font-medium">{f.area}</span>
                  <span className="text-pedra">
                    {f.lista.length}
                    <span className="sr-only"> {tr('formações')}</span>
                  </span>
                  <span aria-hidden="true" className="w-6 text-center text-2xl text-mare group-open:rotate-45">
                    +
                  </span>
                </summary>
                <ul className="max-w-3xl space-y-2 pb-6 text-tinta">
                  {f.lista.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mare" />
                      {item}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CarlosPercurso
