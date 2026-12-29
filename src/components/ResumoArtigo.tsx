import { Link } from 'react-router-dom'
import type { ResumoArea } from '../data/resumos'

import { tr } from '../i18n/tr'
// "Em resumo": o essencial antes do texto longo
interface ResumoArtigoProps {
  resumo?: ResumoArea
  // Formato novo, com os textos enviados pela clínica
  novo?: { oQue: string; manifestar: string; ajudar: string }
}

function ResumoArtigo({ resumo, novo }: ResumoArtigoProps) {
  if (novo) {
    return (
      <section aria-labelledby="em-resumo" className="mb-8 rounded-sm bg-espuma p-6 md:p-8">
        <h2 id="em-resumo" className="font-serif text-2xl text-abrigo">
          {tr('Em resumo')}
        </h2>
        <dl className="mt-4 space-y-4">
          <div>
            <dt className="font-semibold text-abrigo">{tr('O que é?')}</dt>
            <dd>{novo.oQue}</dd>
          </div>
          <div>
            <dt className="font-semibold text-abrigo">{tr('Como se pode manifestar?')}</dt>
            <dd>{novo.manifestar}</dd>
          </div>
          <div>
            <dt className="font-semibold text-abrigo">{tr('Como podemos ajudar?')}</dt>
            <dd>{novo.ajudar}</dd>
          </div>
        </dl>
      </section>
    )
  }
  return (
    <section aria-labelledby="em-resumo" className="mb-8 rounded-sm bg-espuma p-6 md:p-8">
      <h2 id="em-resumo" className="font-serif text-2xl text-abrigo">
        {tr('Em resumo')}
      </h2>
      <dl className="mt-4 space-y-4">
        <div>
          <dt className="font-semibold text-abrigo">{tr('O que é')}</dt>
          <dd>{resumo?.oQue}</dd>
        </div>
        <div>
          <dt className="font-semibold text-abrigo">{tr('Sinais comuns')}</dt>
          <dd>{resumo?.sinais}</dd>
        </div>
        <div>
          <dt className="font-semibold text-abrigo">{tr('Como ajudamos')}</dt>
          <dd>
            {tr('Avaliamos o seu caso e definimos consigo o acompanhamento.')}{' '}
            <Link to="/contactos" className="font-medium text-mare underline underline-offset-4">
              {tr('Marcar consulta')}
            </Link>
          </dd>
        </div>
      </dl>
    </section>
  )
}

export default ResumoArtigo
