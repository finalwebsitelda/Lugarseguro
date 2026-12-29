import { hipnoseFronteiras } from '../data/hipnose'
import Botao from './Botao'

import { tr } from '../i18n/tr'
// Bloco «Uma experiência que atravessa fronteiras»: fotografia de Bogotá à esquerda, texto e destaques à direita.
// No telemóvel, a fotografia fica entre o subtítulo e o primeiro parágrafo
function HipnoseFronteiras() {
  const h = hipnoseFronteiras
  return (
    <section className="border-t border-contorno/25 bg-espuma/50">
      <div className="site-container py-14 md:py-20">
        <div className="grid gap-x-14 gap-y-6 lg:grid-cols-2">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-[1.875rem] leading-tight text-balance text-abrigo md:text-[2.25rem]">
              {h.titulo}
            </h2>
            <p className="mt-4 font-serif text-xl text-abrigo italic md:text-[1.375rem]">{h.frase}</p>
          </div>
          <figure className="lg:row-span-2">
            <img
              src="/imagens/hipnose/formacao-bogota.webp"
              alt={tr('Carlos Castro a dar formação em Bogotá, com microfone e ecrã de projeção atrás')}
              loading="lazy"
              className="aspect-4/3 w-full rounded-sm object-cover"
            />
            <figcaption className="mt-2 text-sm text-pedra">{h.legenda}</figcaption>
          </figure>
          <div className="space-y-4 text-lg leading-relaxed text-tinta lg:self-start">
            {h.paragrafos.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <ul className="space-y-1">
              {h.lista.map((s) => (
                <li key={s} className="flex items-start gap-3 border-b border-contorno/25 py-2.5">
                  <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-mare" />
                  {s}
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Botao to="/carlos-castro">{tr('Conhecer o percurso de Carlos Castro')}</Botao>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HipnoseFronteiras
