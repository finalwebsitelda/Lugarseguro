import { clinicas, contacto } from '../data/clinica'

import { tr } from '../i18n/tr'
// Moradas das duas clínicas, com ligação ao mapa, e os contactos diretos
function Locais({ comContactos = true }: { comContactos?: boolean }) {
  return (
    <div className={`grid gap-10 ${comContactos ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
      {clinicas.map((c) => (
        <div key={c.nome} className="border-t-2 border-mare pt-5">
          <h3 className="font-serif text-[1.75rem] leading-tight text-abrigo">{c.titulo}</h3>
          <address className="mt-3 text-pedra not-italic">
            {c.morada.map((linha) => (
              <span key={linha} className="block">
                {linha}
              </span>
            ))}
          </address>
          <a
            href={c.mapa}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block font-medium text-mare underline decoration-mare-claro underline-offset-4 hover:decoration-mare"
          >
            {tr('Abrir no mapa')}
          </a>
        </div>
      ))}
      {comContactos && (
        <div className="border-t-2 border-mare pt-5">
          <h3 className="font-serif text-[1.75rem] leading-tight text-abrigo">{tr('Contactos')}</h3>
          <a href={contacto.telemovelLink} className="mt-3 block text-xl font-medium text-abrigo hover:text-mare">
            {contacto.telemovel}
          </a>
          <p className="text-sm text-pedra">{tr('Chamada para a rede móvel nacional')}</p>
          <a
            href={`mailto:${contacto.email}`}
            className="mt-3 block text-abrigo underline decoration-mare-claro underline-offset-4 hover:text-mare"
          >
            {contacto.email}
          </a>
          <p className="mt-3 text-pedra">{contacto.horario}.</p>
          <p className="mt-3 font-semibold text-abrigo">
            {tr('Consultas presenciais no Porto e em Paredes, e consultas online.')}
          </p>
        </div>
      )}
    </div>
  )
}

export default Locais
