import { desenvolvimentoCasa } from '../data/desenvolvimento'

// Faixa «A Casa do EU»: aguarela à esquerda (cerca de 7/12 da largura) e texto à direita.
// No telemóvel, a aguarela fica depois da pergunta e antes do primeiro parágrafo
function DesenvolvimentoCasa() {
  const c = desenvolvimentoCasa
  return (
    <section className="border-y border-contorno/25 bg-espuma/50">
      <div className="site-container py-14 md:py-20">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
          <div className="lg:col-span-12">
            <h2 className="font-serif text-[1.875rem] leading-tight text-balance text-abrigo md:text-[2.25rem]">
              {c.titulo}
            </h2>
            <p className="mt-4 text-lg font-semibold text-abrigo">{c.pergunta}</p>
          </div>
          <img
            src="/imagens/desenvolvimento/casa-do-eu.webp"
            alt={c.alt}
            loading="lazy"
            className="aspect-3/2 w-full rounded-sm object-cover lg:col-span-7 lg:self-center"
          />
          <div className="space-y-4 text-lg leading-relaxed text-tinta lg:col-span-5 lg:self-center">
            {c.paragrafos.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mx-auto mt-4 max-w-[46rem] text-center font-serif text-xl leading-relaxed text-abrigo italic md:text-[1.625rem] lg:col-span-12">
            {c.frase}
          </p>
        </div>
      </div>
    </section>
  )
}

export default DesenvolvimentoCasa
