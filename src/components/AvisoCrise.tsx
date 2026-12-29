import { contactosCrise } from '../data/crise'

import { tr } from '../i18n/tr'
// Apoio imediato no topo das páginas sobre temas de risco: botões grandes para ligar
function AvisoCrise() {
  return (
    <section aria-labelledby="apoio-imediato" className="bg-[#fdf0d9]">
      <div className="site-container py-6 md:py-8">
        <h2 id="apoio-imediato" className="max-w-prose text-lg font-semibold text-balance text-tinta md:text-xl">
          {tr('Se está a pensar em fazer-se mal, ligue agora. Não espere pela consulta.')}
        </h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {contactosCrise.map((c) => (
            <li key={c.numero}>
              <a
                href={c.link}
                className="flex h-full min-h-16 items-center justify-between gap-4 rounded-sm bg-abrigo px-5 py-3 text-white transition-colors hover:bg-abrigo-2"
              >
                <span>
                  <span className="block font-semibold">{c.nome}</span>
                  <span className="block text-sm text-white/80">{c.nota}</span>
                </span>
                <span className="font-serif text-2xl whitespace-nowrap text-luz">{c.numero}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default AvisoCrise
