import { Link } from 'react-router-dom'
import Assinatura from './Assinatura'
import Botao from './Botao'

import { tr } from '../i18n/tr'
// Apresentação do fundador, escrita na primeira pessoa; o percurso completo fica na página própria
const qualificacoes = [
  tr('Mestre em Psicologia Clínica'),
  tr('Formação especializada em Hipnose Clínica'),
  tr('Docente convidado e formador internacional'),
]

const apresentacao = [
  tr(
    'Desde muito cedo, senti uma enorme curiosidade em compreender o ser humano, aquilo que o faz sofrer, aquilo que o faz sorrir e, sobretudo, aquilo que o pode ajudar a ser mais feliz.',
  ),
  tr(
    'Ao longo de mais de duas décadas, tive o privilégio de acompanhar pessoas com histórias de vida muito diferentes, que me ensinaram tanto sobre a dor como sobre a extraordinária capacidade humana de se reinventar.',
  ),
  tr(
    'Continuo, ainda hoje, a estudar, a investigar e a aprender, com o mesmo entusiasmo e com um propósito que permanece inalterado: ajudar cada pessoa a descobrir os seus próprios recursos, a reencontrar-se e a construir uma vida com mais significado.',
  ),
]

const formacao = [
  tr('Licenciatura e Mestrado em Psicologia Clínica pela Universidade Lusíada.'),
  tr('Docente convidado do Mestrado Internacional do Centro Ericksoniano do México.'),
  tr('Formação em saúde cerebral pela Amen University, nos Estados Unidos.'),
  tr('Autor de um livro sobre a superação da depressão, publicado no México.'),
  tr('Autor de artigos em publicações internacionais especializadas em hipnose e terapias breves.'),
  tr('Formador e conferencista internacional na área da Hipnose Clínica.'),
]

function SecaoDiretor() {
  return (
    // Segue-se a «Como podemos ajudar?», com o mesmo fundo: sem espaço de topo, para não dobrar o intervalo
    <section className="bg-papel">
      <div className="site-container grid gap-12 pb-14 md:pb-20 lg:grid-cols-12 lg:items-start lg:gap-16">
        {/* No computador, a foto acompanha a leitura do texto, que é mais alto do que ela */}
        <div className="mx-auto w-full max-w-md lg:sticky lg:top-32 lg:col-span-6 lg:max-w-none">
          <img
            src="/imagens/carlos-castro-gabinete.webp"
            alt={tr('Carlos Castro sentado à secretária do seu gabinete no Lugar Seguro')}
            width={708}
            height={885}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-sm object-cover"
          />
        </div>
        <div className="lg:col-span-6">
          <h2 className="font-serif text-[2.5rem] leading-[1.05] font-light text-abrigo md:text-[3.25rem]">
            {tr('Carlos Castro')}
          </h2>
          <p className="mt-3 text-xl font-semibold text-mare">{tr('Fundador da Clínica Lugar Seguro')}</p>
          <ul className="mt-3 text-lg text-pedra">
            {qualificacoes.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>

          {/* Mensagem pessoal: a frase em destaque em letra direita, assinada */}
          <blockquote className="mt-10 max-w-xl border-l-2 border-luz pl-6 font-serif text-[1.375rem] leading-snug text-tinta md:text-[1.5rem] lg:max-w-none">
            {tr(
              '«Acredito que cada pessoa é muito mais do que aquilo que lhe aconteceu, muito mais do que aquilo que sente e, muitas vezes, muito mais capaz do que imagina.»',
            )}
          </blockquote>
          <Assinatura className="mt-4 ml-6" />

          <div className="mt-8 max-w-xl space-y-4 text-lg text-pedra lg:max-w-none">
            {apresentacao.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <h3 className="mt-12 font-sans text-sm font-semibold tracking-[0.12em] text-mare uppercase">
            {tr('Formação e experiência')}
          </h3>
          <ul className="mt-4 max-w-xl space-y-3 lg:max-w-none">
            {formacao.map((f) => (
              <li key={f} className="flex gap-3 text-[1.0625rem] text-tinta">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mare" />
                {f}
              </li>
            ))}
          </ul>

          {/* Um botão e uma ligação de texto: se não couberem lado a lado, a ligação passa para baixo */}
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Botao to="/carlos-castro" tom="contorno">
              {tr('Conheça o meu percurso')}
            </Botao>
            <Link
              to="/quem-somos"
              className="font-medium text-mare underline decoration-mare-claro underline-offset-4 hover:decoration-mare"
            >
              {tr('Conhecer o Lugar Seguro →')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SecaoDiretor
