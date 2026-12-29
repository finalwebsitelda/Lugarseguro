import type { ReactNode } from 'react'
import { contacto } from '../data/clinica'
import Botao from './Botao'

import { tr } from '../i18n/tr'
// O percurso até à primeira consulta: três pontos de luz, o último aceso (a chegada ao porto)
// Textos enviados pela clínica
const locais = [
  { nome: 'Porto', detalhe: 'Boavista' },
  { nome: 'Paredes', detalhe: tr('Centro, junto ao Tribunal') },
  { nome: 'Online', detalhe: tr('A partir de qualquer lugar') },
]

const passos: { titulo: string; texto: ReactNode }[] = [
  {
    titulo: tr('Fale connosco'),
    texto: (
      <>
        <p>
          {tr('Ligue para')}{' '}
          <strong className="font-semibold whitespace-nowrap text-abrigo">{contacto.telemovel}</strong>
          {tr(', envie-nos uma mensagem ou contacte-nos através do WhatsApp.')}
        </p>
        <p>
          {tr(
            'Teremos todo o gosto em ouvir o que procura, esclarecer as suas dúvidas e ajudá-lo a marcar a sua consulta.',
          )}
        </p>
        <p className="font-medium text-abrigo">{tr('De segunda a sexta-feira, das 10h às 20h.')}</p>
      </>
    ),
  },
  {
    titulo: tr('Escolha onde se sente mais confortável'),
    texto: (
      <>
        <p>
          {tr(
            'Pode optar por uma consulta presencial numa das nossas clínicas ou realizar a sua consulta online, no conforto da sua casa.',
          )}
        </p>
        <ul className="space-y-1">
          {locais.map((l) => (
            <li key={l.nome}>
              <strong className="font-semibold text-abrigo">{l.nome}</strong> — {l.detalhe}
            </li>
          ))}
        </ul>
        <p>{tr('Combinaremos consigo o dia e a hora mais convenientes.')}</p>
      </>
    ),
  },
  {
    titulo: tr('A sua primeira consulta'),
    texto: (
      <>
        <p>{tr('Será recebido num ambiente tranquilo, acolhedor e sem julgamentos.')}</p>
        <p>
          {tr(
            'Teremos tempo para ouvir a sua história, compreender aquilo que sente e definir consigo os objetivos e o caminho que melhor se adequam às suas necessidades.',
          )}
        </p>
        <p>{tr('Ao seu ritmo, respeitando sempre o seu espaço e a sua individualidade.')}</p>
      </>
    ),
  },
]

function SecaoComoMarcar() {
  return (
    <section className="bg-espuma">
      <div className="site-container py-14 md:py-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <h2 className="font-serif text-[2.5rem] leading-[1.05] font-light text-balance text-abrigo md:text-[4rem] lg:col-span-6">
            {tr('O primeiro passo para cuidar de si')}
          </h2>
          <div className="max-w-xl lg:col-span-6">
            <p className="text-lg text-pedra">
              {tr(
                'Sabemos que procurar ajuda nem sempre é fácil. Por vezes, é preciso coragem para dar o primeiro passo.',
              )}
            </p>
            <p className="mt-4 text-lg font-medium text-abrigo">
              {tr('Quando sentir que chegou o seu momento, estaremos aqui para o receber.')}
            </p>
          </div>
        </div>

        <ol className="mt-12 grid lg:grid-cols-3">
          {passos.map((p, i) => {
            const ultimo = i === passos.length - 1
            return (
              <li key={p.titulo} className="relative pb-12 pl-20 last:pb-0 lg:pt-24 lg:pr-10 lg:pb-0 lg:pl-0">
                {/* Linha de rota até ao ponto seguinte: vertical no telemóvel e no tablet, horizontal no computador */}
                {!ultimo && (
                  <span
                    aria-hidden="true"
                    className="absolute top-14 bottom-0 left-7 border-l-2 border-dashed border-mare lg:top-7 lg:right-0 lg:bottom-auto lg:left-14 lg:border-t-2 lg:border-l-0"
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`absolute top-0 left-0 flex h-14 w-14 items-center justify-center rounded-full font-serif text-2xl ${
                    ultimo ? 'bg-luz text-abrigo' : 'bg-abrigo text-white'
                  }`}
                >
                  {i + 1}
                </span>
                <h3 className="pt-3 font-sans text-xl font-semibold text-abrigo lg:pt-0">{p.titulo}</h3>
                <div className="mt-3 max-w-sm space-y-3 text-pedra">{p.texto}</div>
              </li>
            )
          })}
        </ol>

        {/* Duração da consulta */}
        <div className="mt-12 border-t border-mare-claro pt-8 text-center">
          <p className="inline-flex items-center gap-2.5 text-lg font-semibold text-abrigo">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-6 w-6 shrink-0 text-mare"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3.5 2" strokeLinecap="round" />
            </svg>
            {tr('Duração da consulta: 60 a 90 minutos')}
          </p>
          <p className="mt-2 font-serif text-xl text-mare italic">
            {tr('Porque ouvir, compreender e cuidar de si merecem tempo.')}
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Botao to="/contactos#marcar">{tr('Marcar a minha consulta')}</Botao>
          <Botao href={contacto.telemovelLink} tom="contorno">
            {tr('Ligar')} {contacto.telemovel}
          </Botao>
          <Botao href={contacto.whatsappLink} tom="contorno">
            {tr('Falar pelo WhatsApp')}
          </Botao>
        </div>
      </div>
    </section>
  )
}

export default SecaoComoMarcar
