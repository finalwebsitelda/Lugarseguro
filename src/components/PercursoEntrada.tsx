import { tr } from '../i18n/tr'
import Assinatura from './Assinatura'
import type { EntradaPercurso, FotoPercurso } from '../data/percurso'

interface Props {
  entrada: EntradaPercurso
  // Nas entradas com fotografia, alterna o lado em que a fotografia aparece
  fotosAEsquerda: boolean
  aoAmpliar: (fotos: FotoPercurso[], indice: number) => void
}

// Uma fotografia que se abre em ponto grande; o filtro é a correção suave definida pela clínica
function BotaoFoto({ foto, grande, aoClicar }: { foto: FotoPercurso; grande: boolean; aoClicar: () => void }) {
  return (
    <button
      type="button"
      onClick={aoClicar}
      aria-label={tr('Ampliar: {alt}').replace('{alt}', foto.alt)}
      className="block max-w-full cursor-zoom-in rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mare"
    >
      <img
        src={foto.src}
        alt={foto.alt}
        width={foto.largura}
        height={foto.altura}
        loading="lazy"
        style={foto.filtro ? { filter: foto.filtro } : undefined}
        className={`h-auto w-auto max-w-full rounded-sm ${grande ? 'max-h-[26rem]' : 'max-h-[6.5rem]'}`}
      />
    </button>
  )
}

// Uma entrada do percurso: etiqueta, título e texto, e as fotografias ao lado
function PercursoEntrada({ entrada, fotosAEsquerda, aoAmpliar }: Props) {
  const { fotos, mais, assinar } = entrada
  const temFotos = fotos.length > 0
  const [principal, ...outras] = fotos

  return (
    <article id={entrada.id} className="scroll-mt-44 border-t border-contorno/30 py-7 md:py-9">
      <div className={temFotos ? 'grid items-center gap-8 lg:grid-cols-2 lg:gap-16' : 'mx-auto max-w-[47.5rem]'}>
        <div className={temFotos && fotosAEsquerda ? 'lg:order-2' : ''}>
          <p className="text-xs font-semibold tracking-[0.13em] text-[#8a5a2b] uppercase">{entrada.etiqueta}</p>
          <h3 className="mt-3 max-w-[22ch] font-serif text-[1.75rem] leading-[1.15] font-normal text-balance text-abrigo md:text-[2.25rem]">
            {entrada.titulo}
          </h3>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-tinta">
            {[...entrada.texto, ...mais].map((p) => (
              <p key={p}>{p}</p>
            ))}
            {assinar && <Assinatura className="w-36!" />}
          </div>
        </div>

        {temFotos && (
          <aside className={`flex flex-col items-center text-center ${fotosAEsquerda ? 'lg:order-1' : ''}`}>
            <BotaoFoto foto={principal} grande aoClicar={() => aoAmpliar(fotos, 0)} />
            {principal.legenda && <span className="mt-2 font-serif text-base italic">{principal.legenda}</span>}
            {outras.length > 0 && (
              <div className="mt-3 flex flex-wrap justify-center gap-3">
                {outras.map((f, i) => (
                  <BotaoFoto key={f.src} foto={f} grande={false} aoClicar={() => aoAmpliar(fotos, i + 1)} />
                ))}
              </div>
            )}
          </aside>
        )}
      </div>
    </article>
  )
}

export default PercursoEntrada
