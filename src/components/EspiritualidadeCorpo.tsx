import {
  espiritualidadeDimensao,
  espiritualidadeExplorar,
  espiritualidadeOlharDentro,
  espiritualidadeReligiao,
} from '../data/espiritualidade'

const titulo = 'font-serif text-[1.875rem] leading-tight font-normal text-balance text-abrigo md:text-[2.25rem]'
const texto = 'max-w-[42rem] space-y-4 text-lg leading-relaxed text-tinta'
const frase = 'font-serif text-xl text-abrigo italic md:text-[1.375rem]'

// Primeira parte do corpo de Espiritualidade: dimensão, religião, olhar para dentro e temas a explorar
function EspiritualidadeCorpo() {
  return (
    <div className="space-y-16 md:space-y-20">
      <section>
        <h2 className={titulo}>{espiritualidadeDimensao.titulo}</h2>
        <div className={`mt-6 ${texto}`}>
          {espiritualidadeDimensao.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className={frase}>{espiritualidadeDimensao.frase}</p>
        </div>
      </section>

      <section>
        <h2 className={titulo}>{espiritualidadeReligiao.titulo}</h2>
        <p className="mt-4 text-sm font-semibold tracking-[0.08em] text-[#8a5a2b] uppercase">
          {espiritualidadeReligiao.subtitulo}
        </p>
        <div className={`mt-4 ${texto}`}>
          {espiritualidadeReligiao.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section>
        <h2 className={titulo}>{espiritualidadeOlharDentro.titulo}</h2>
        <div className={`mt-6 ${texto}`}>
          {espiritualidadeOlharDentro.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>
            {espiritualidadeOlharDentro.linhas.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </p>
          <p className={frase}>{espiritualidadeOlharDentro.frase}</p>
        </div>
      </section>

      <section>
        <h2 className={titulo}>{espiritualidadeExplorar.titulo}</h2>
        <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {espiritualidadeExplorar.itens.map((a) => (
            <li key={a.titulo} className="flex gap-4 border-t-2 border-mare pt-5">
              <span aria-hidden="true" className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-luz" />
              <div>
                <h3 className="font-sans text-lg font-semibold text-abrigo">{a.titulo}</h3>
                <p className="mt-2 text-[1.0625rem] leading-relaxed text-tinta">{a.texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default EspiritualidadeCorpo
