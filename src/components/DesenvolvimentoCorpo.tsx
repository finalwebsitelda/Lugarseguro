import { desenvolvimentoAreas, desenvolvimentoEscolhas, desenvolvimentoPergunta } from '../data/desenvolvimento'

const titulo = 'font-serif text-[1.875rem] leading-tight font-normal text-balance text-abrigo md:text-[2.25rem]'
const texto = 'max-w-[42rem] space-y-4 text-lg leading-relaxed text-tinta'

// Primeira parte do corpo de Desenvolvimento Pessoal: pergunta, áreas a desenvolver e crenças
function DesenvolvimentoCorpo() {
  return (
    <div className="space-y-16 md:space-y-20">
      <section>
        <h2 className={titulo}>{desenvolvimentoPergunta.titulo}</h2>
        <div className={`mt-6 ${texto}`}>
          {desenvolvimentoPergunta.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="font-serif text-xl text-abrigo italic md:text-[1.375rem]">{desenvolvimentoPergunta.frase}</p>
        </div>
      </section>

      <section>
        <h2 className={titulo}>{desenvolvimentoAreas.titulo}</h2>
        <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {desenvolvimentoAreas.itens.map((a) => (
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

      <section>
        <h2 className={titulo}>{desenvolvimentoEscolhas.titulo}</h2>
        <ul className="mt-8 max-w-[42rem] border-l-2 border-luz pl-6">
          {desenvolvimentoEscolhas.frases.map((f) => (
            <li key={f} className="py-1.5 font-serif text-xl text-abrigo italic md:text-[1.5rem]">
              {f}
            </li>
          ))}
        </ul>
        <div className={`mt-8 ${texto}`}>
          {desenvolvimentoEscolhas.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="font-semibold text-abrigo">{desenvolvimentoEscolhas.pergunta}</p>
        </div>
      </section>
    </div>
  )
}

export default DesenvolvimentoCorpo
