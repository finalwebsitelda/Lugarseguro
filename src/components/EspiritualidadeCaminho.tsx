import { espiritualidadeCaminho } from '../data/espiritualidade'

// «O meu caminho na espiritualidade»: retrato vertical à esquerda (40%) e relato pessoal à direita (60%).
// No telemóvel, o retrato fica entre o título e o início do relato
function EspiritualidadeCaminho() {
  const c = espiritualidadeCaminho
  return (
    <section className="bg-[#fbf3e1]/60">
      <div className="site-container py-14 md:py-20">
        <div className="grid gap-x-14 gap-y-8 lg:grid-cols-12">
          <h2 className="font-serif text-[1.875rem] leading-tight text-balance text-abrigo md:text-[2.25rem] lg:col-span-12">
            {c.titulo}
          </h2>
          <img
            src="/imagens/espiritualidade/carlos-jardineiro.webp"
            alt={c.alt}
            loading="lazy"
            className="mx-auto aspect-2/3 w-full max-w-[22rem] rounded-sm object-cover lg:col-span-5 lg:max-w-none lg:self-center"
          />
          <div className="font-serif text-xl leading-relaxed text-abrigo/90 italic lg:col-span-7">
            <div className="space-y-4">
              {c.inicio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <h3 className="mt-8 font-serif text-[1.75rem] leading-tight text-abrigo not-italic md:text-[2rem]">
              {c.subtitulo}
            </h3>
            <div className="mt-4 space-y-4">
              {c.fim.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EspiritualidadeCaminho
