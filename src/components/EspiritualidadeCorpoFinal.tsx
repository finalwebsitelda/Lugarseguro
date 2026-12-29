import { espiritualidadeCiencia, espiritualidadeLugarSeguro } from '../data/espiritualidade'

const titulo = 'font-serif text-[1.875rem] leading-tight font-normal text-balance text-abrigo md:text-[2.25rem]'
const texto = 'max-w-[42rem] space-y-4 text-lg leading-relaxed text-tinta'

// Segunda parte do corpo de Espiritualidade: a abordagem no Lugar Seguro e a relação com a ciência
function EspiritualidadeCorpoFinal() {
  return (
    <div className="space-y-16 md:space-y-20">
      <section>
        <h2 className={titulo}>{espiritualidadeLugarSeguro.titulo}</h2>
        <div className={`mt-6 ${texto}`}>
          {espiritualidadeLugarSeguro.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ul className="mt-6 grid max-w-[42rem] gap-x-10 sm:grid-cols-2">
          {espiritualidadeLugarSeguro.lista.map((s) => (
            <li key={s} className="flex items-start gap-3 border-b border-contorno/25 py-2.5 text-lg text-tinta">
              <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-mare" />
              {s}
            </li>
          ))}
        </ul>
        <div className={`mt-6 ${texto}`}>
          {espiritualidadeLugarSeguro.fecho.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section>
        <h2 className={titulo}>{espiritualidadeCiencia.titulo}</h2>
        <p className="mt-4 text-sm font-semibold tracking-[0.08em] text-[#8a5a2b] uppercase">
          {espiritualidadeCiencia.subtitulo}
        </p>
        <div className={`mt-4 ${texto}`}>
          {espiritualidadeCiencia.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>
    </div>
  )
}

export default EspiritualidadeCorpoFinal
