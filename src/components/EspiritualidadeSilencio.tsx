import { espiritualidadeSilencio } from '../data/espiritualidade'

// Faixa «O silêncio também fala»: aguarela do bosque a toda a largura (sem texto por cima) e o exercício por baixo
function EspiritualidadeSilencio() {
  const s = espiritualidadeSilencio
  return (
    <section className="border-y border-contorno/25 bg-espuma/50">
      <div className="site-container py-14 md:py-20">
        <h2 className="font-serif text-[1.875rem] leading-tight text-balance text-abrigo md:text-[2.25rem]">
          {s.titulo}
        </h2>
        <img
          src="/imagens/espiritualidade/bosque.webp"
          alt={s.alt}
          loading="lazy"
          className="mt-8 aspect-[16/9] w-full rounded-sm object-cover lg:aspect-[2.4/1]"
        />
        <div className="mx-auto mt-10 max-w-[42rem]">
          <div className="space-y-4 font-serif text-xl leading-relaxed text-abrigo italic md:text-[1.375rem]">
            {s.exercicio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="mt-8 space-y-5">
            {s.perguntas.map((q) => (
              <li key={q} className="flex items-start gap-3 text-lg text-tinta">
                <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-mare" />
                {q}
              </li>
            ))}
          </ul>
          <p className="mt-8 font-serif text-xl text-abrigo italic">{s.nota}</p>
          <p className="mt-4 text-lg font-semibold text-abrigo">{s.frase}</p>
        </div>
      </div>
    </section>
  )
}

export default EspiritualidadeSilencio
