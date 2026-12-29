import { contactosCrise } from '../data/crise'

import { tr } from '../i18n/tr'
// Versão discreta do apoio imediato, para temas que mencionam risco
function AvisoCriseCompacto() {
  return (
    <aside aria-label={tr('Apoio imediato')} className="bg-[#fdf0d9]">
      <div className="site-container flex flex-col gap-1 py-3 text-[0.9375rem] text-tinta lg:flex-row lg:items-center lg:gap-6">
        <p className="font-semibold">{tr('Precisa de ajuda agora?')}</p>
        <ul className="flex flex-wrap gap-x-6">
          {contactosCrise.map((c) => (
            <li key={c.numero}>
              <a href={c.link} className="inline-flex min-h-11 items-center gap-1.5 lg:min-h-8">
                {c.nome}
                <span className="font-semibold whitespace-nowrap text-abrigo underline underline-offset-4">
                  {c.numero}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}

export default AvisoCriseCompacto
