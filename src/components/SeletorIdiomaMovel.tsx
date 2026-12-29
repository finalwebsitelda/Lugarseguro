import { tr } from '../i18n/tr'
import AcordeaoMovel from './AcordeaoMovel'
import Bandeira from './Bandeira'
import { idiomas, seletorVisivel } from '../data/idiomas'
import { useIdioma } from '../hooks/useIdioma'

// Seletor de idioma do menu do telemóvel e do tablet: botão que abre a lista dos idiomas
function SeletorIdiomaMovel() {
  const { idioma, trocar } = useIdioma()
  if (!seletorVisivel) return null
  const atual = idiomas.find((i) => i.codigo === idioma) ?? idiomas[0]
  return (
    <li>
      <AcordeaoMovel
        titulo={
          <span className="inline-flex items-center gap-3">
            {tr('Idioma')}
            <span className="inline-flex items-center gap-2 font-sans text-base text-pedra">
              <Bandeira codigo={atual.codigo} />
              {atual.curto}
            </span>
          </span>
        }
      >
        <ul className="mb-3 border-l-2 border-mare-claro pl-4">
          {idiomas.map((i) => (
            <li key={i.codigo}>
              <button
                type="button"
                lang={i.codigo}
                aria-current={i.codigo === idioma ? 'true' : undefined}
                onClick={() => trocar(i.codigo)}
                className={`flex w-full cursor-pointer items-center gap-3 py-2.5 text-left text-lg ${i.codigo === idioma ? 'text-mare' : 'text-tinta'}`}
              >
                <Bandeira codigo={i.codigo} />
                {i.nome}
              </button>
            </li>
          ))}
        </ul>
      </AcordeaoMovel>
    </li>
  )
}

export default SeletorIdiomaMovel
