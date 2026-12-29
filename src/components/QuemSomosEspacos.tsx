import { Link } from 'react-router-dom'
import { clinicas } from '../data/clinica'
import Sobretitulo from './Sobretitulo'

import { tr } from '../i18n/tr'
// 07: os dois consultórios e as consultas online. As moradas seguem a redação enviada para esta página
const espacos = [
  {
    cidade: 'Porto',
    zona: tr('Boavista'),
    imagem: 'porto',
    alt: tr('Consultório do Porto, com poltronas claras, estante branca e cortinas vermelhas'),
    morada: [tr('Rua de Júlio Dinis, 748, 3.º andar, sala 311'), 'Parque Itália, 4050-012 Porto'],
  },
  {
    cidade: 'Paredes',
    zona: tr('Centro'),
    imagem: 'paredes',
    alt: tr('Consultório de Paredes, com poltrona azul e sofá amarelo junto à janela'),
    morada: [tr('Rua do Calvário, 11, 2.º andar, consultório 9'), tr('Junto ao tribunal, 4580-057 Paredes')],
  },
]

const ligacao = 'inline-flex min-h-11 items-center gap-3 font-semibold text-mare underline underline-offset-4'

function QuemSomosEspacos() {
  return (
    <section className="bg-marfim">
      <div className="site-container py-16 md:py-20">
        <Sobretitulo centrado>{tr('Os nossos espaços')}</Sobretitulo>
        <h2 className="mt-6 text-center font-serif text-[2.25rem] leading-[1.1] font-normal text-abrigo md:text-[3.25rem]">
          <span className="block">{tr('Diferentes espaços.')}</span>{' '}
          <em className="block">{tr('A mesma forma de acolher.')}</em>
        </h2>
        <ul className="mt-12 grid gap-12 md:grid-cols-2 md:gap-8">
          {espacos.map((e) => (
            <li key={e.cidade}>
              <img
                src={`/imagens/quem-somos/${e.imagem}.webp`}
                alt={e.alt}
                width={1586}
                height={992}
                loading="lazy"
                className="aspect-[16/10] w-full rounded-sm object-cover"
              />
              <h3 className="mt-6 font-serif text-[1.875rem] leading-tight text-abrigo">
                {e.cidade} · <em>{e.zona}</em>
              </h3>
              <address className="mt-3 text-tinta not-italic">
                {e.morada.map((linha) => (
                  <span key={linha} className="block">
                    {linha}
                  </span>
                ))}
              </address>
              <a
                href={clinicas.find((c) => c.nome === e.cidade)?.mapa}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-2 ${ligacao}`}
              >
                {tr('Ver localização')}
                <span className="sr-only">
                  {' '}
                  {tr('do consultório:')} {e.cidade}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col gap-6 rounded-sm bg-espuma p-6 md:flex-row md:items-center md:p-10">
          <svg
            aria-hidden="true"
            viewBox="0 0 64 48"
            className="h-16 w-20 shrink-0 text-mare"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="10" y="4" width="44" height="32" rx="2" />
            <path d="M2 42h60M6 42l4-4h44l4 4" />
            <circle cx="32" cy="17" r="5" />
            <path d="M22 32c2-10 18-10 20 0" />
          </svg>
          <div>
            <h3 className="font-serif text-[1.75rem] leading-tight text-abrigo">{tr('Consultas online')}</h3>
            <p className="mt-2 text-lg text-tinta">
              {tr('Se preferir, podemos conversar por videochamada, a partir de um lugar onde tenha privacidade.')}
            </p>
            {/* Ainda não há texto sobre o funcionamento: leva aos Contactos até o cliente o enviar */}
            <Link to="/contactos" className={`mt-2 ${ligacao}`}>
              {tr('Saber como funciona')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default QuemSomosEspacos
