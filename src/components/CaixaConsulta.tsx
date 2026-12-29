import { Link } from 'react-router-dom'
import { contacto } from '../data/clinica'

import { tr } from '../i18n/tr'
// Caixa lateral das páginas de texto: como marcar consulta
function CaixaConsulta({ titulo = tr('Quer falar connosco?') }: { titulo?: string }) {
  return (
    <aside className="rounded-sm bg-abrigo p-7 text-white">
      <h2 className="font-serif text-2xl leading-tight">{titulo}</h2>
      <p className="mt-3 text-[0.9375rem] text-white/85">
        {tr('Marque uma consulta presencial no')}{' '}
        <strong className="font-semibold text-white">{tr('Porto ou em Paredes')}</strong>
        {tr(', ou')} <strong className="font-semibold text-white">{tr('online')}</strong>.
      </p>
      <p className="mt-2 text-[0.9375rem] text-white/75">{contacto.horario}.</p>
      <a href={contacto.telemovelLink} className="mt-5 block font-serif text-3xl text-luz hover:underline">
        {contacto.telemovel}
      </a>
      <a href={`mailto:${contacto.email}`} className="mt-1 block text-[0.9375rem] text-white/85 hover:underline">
        {contacto.email}
      </a>
      <Link
        to="/contactos"
        className="mt-6 inline-flex min-h-12 items-center rounded-full bg-white px-6 font-medium text-abrigo transition-colors hover:bg-espuma"
      >
        {tr('Marcar consulta')}
      </Link>
    </aside>
  )
}

export default CaixaConsulta
