import { contacto } from '../data/clinica'
import Botao from './Botao'

import { tr } from '../i18n/tr'
// Convite a marcar, a meio dos artigos longos
function ChamadaMeio() {
  return (
    <aside className="my-12 rounded-sm bg-espuma p-6 md:p-8">
      <p className="font-serif text-2xl leading-snug text-abrigo">{tr('Reconhece-se no que leu? Fale connosco.')}</p>
      <p className="mt-2 text-pedra">{tr('Não precisa de saber o nome do que sente para marcar uma consulta.')}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Botao to="/contactos">{tr('Marcar consulta')}</Botao>
        <Botao href={contacto.telemovelLink} tom="contorno">
          {tr('Ligar')} {contacto.telemovel}
        </Botao>
      </div>
    </aside>
  )
}

export default ChamadaMeio
