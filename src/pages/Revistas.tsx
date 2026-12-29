import CabecalhoPagina from '../components/CabecalhoPagina'
import { revistas } from '../data/conteudo'
import { useMeta } from '../hooks/useMeta'

import { tr } from '../i18n/tr'
function Revistas() {
  useMeta('Revistas', tr('Todas as edições da revista Lugar Seguro, disponíveis gratuitamente em PDF.'))
  return (
    <>
      <CabecalhoPagina
        titulo={tr('Revista Lugar Seguro')}
        imagemFundida="/imagens/revistas/revista-mar.webp"
        posicaoImagem="62% 50%"
        intro={
          <>
            <p>
              {tr(
                'Há palavras que nos fazem pensar. Outras que nos ajudam a sentir. E há aquelas que, no momento certo, podem abrir novos caminhos dentro de nós.',
              )}
            </p>
            <p className="mt-4">
              {tr(
                'Ao longo de várias edições, a Revista Lugar Seguro nasceu da vontade de partilhar conhecimento, despertar reflexões e aproximar as pessoas de temas relacionados com a saúde mental, o bem-estar emocional e o desenvolvimento pessoal.',
              )}
            </p>
            <p className="mt-4">
              {tr(
                'Convidamo-lo a percorrer estas páginas, ao seu ritmo, e a descobrir aquilo que, de alguma forma, possa fazer sentido na sua vida.',
              )}
            </p>
            <p className="mt-4 font-semibold text-abrigo">
              {tr('Todas as edições estão disponíveis gratuitamente em PDF.')}
            </p>
          </>
        }
      />
      <div className="site-container py-10 md:py-14">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
          {revistas.map((r) => (
            <li key={r.numero}>
              <a href={r.pdf} target="_blank" rel="noopener" className="group block">
                {r.capa ? (
                  <img
                    src={r.capa}
                    alt=""
                    loading="lazy"
                    className="aspect-[17/24] w-full object-cover shadow-[0_1px_2px_rgb(15_58_59/0.2),0_8px_24px_-12px_rgb(15_58_59/0.4)] transition-transform group-hover:-translate-y-1"
                  />
                ) : (
                  <span className="flex aspect-[17/24] items-center justify-center bg-abrigo font-serif text-3xl text-white">
                    {tr('n.º')} {r.numero}
                  </span>
                )}
                <span className="mt-4 block font-serif text-xl text-abrigo group-hover:text-mare">
                  {tr('Número')} {r.numero}
                </span>
                <span className="text-sm text-pedra">
                  {tr('Abrir PDF,')} {r.tamanho}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default Revistas
