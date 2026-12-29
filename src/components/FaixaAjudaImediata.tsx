import { tr } from '../i18n/tr'
// Faixa escura com os contactos de ajuda imediata (112 e 1411), separada da marcação de consultas.
// Cada cartão abre o marcador do telemóvel com o número, sem qualquer outra ação
interface Props {
  titulo: string
  id?: string
  // Linha de apoio por baixo dos cartões
  nota?: string
}

const contactos = [
  {
    numero: '112',
    link: 'tel:112',
    nome: tr('Emergência'),
    texto: tr('Se está em perigo imediato ou já fez algo que põe a sua vida em risco.'),
  },
  {
    numero: '1411',
    link: 'tel:1411',
    nome: tr('Prevenção do suicídio e apoio psicológico'),
    texto: tr('Linha gratuita e confidencial, 24 horas por dia.'),
  },
]

function FaixaAjudaImediata({ titulo, id, nota }: Props) {
  return (
    <section id={id} aria-label={tr('Ajuda imediata')} className="scroll-mt-4 bg-abrigo py-6 text-white md:py-7">
      <div className="site-container">
        <h2 className="max-w-3xl font-sans text-lg leading-snug font-semibold text-balance md:text-2xl">{titulo}</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {contactos.map((c) => (
            <li key={c.numero}>
              <a
                href={c.link}
                className={`flex h-full items-center gap-5 rounded-lg p-4 text-abrigo transition-colors hover:bg-white focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-luz ${
                  c.numero === '112' ? 'bg-[#fff0d9]' : 'bg-espuma'
                }`}
              >
                <span className="border-b-2 border-abrigo font-serif text-3xl font-bold">{c.numero}</span>
                <span className="text-base leading-snug">
                  <strong>{c.nome}</strong>
                  <br />
                  {c.texto}
                </span>
              </a>
            </li>
          ))}
        </ul>
        {nota && <p className="mt-3 text-sm text-white/90">{nota}</p>}
      </div>
    </section>
  )
}

export default FaixaAjudaImediata
