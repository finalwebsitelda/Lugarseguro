import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Botao from '../components/Botao'
import CabecalhoPagina from '../components/CabecalhoPagina'
import FormularioContacto from '../components/FormularioContacto'
import Locais from '../components/Locais'
import { contacto } from '../data/clinica'
import { despedida } from '../data/despedida'
import { useMeta } from '../hooks/useMeta'

import { tr } from '../i18n/tr'
function Contactos() {
  const { hash } = useLocation()
  // A página carrega a pedido: só depois de o formulário existir é que se pode deslocar até ele
  useEffect(() => {
    if (hash === '#marcar') document.getElementById('marcar')?.scrollIntoView({ block: 'start' })
  }, [hash])
  useMeta(
    'Contactos',
    tr('Marque a sua consulta no Porto, em Paredes ou online. Telemóvel {telemovel}, email {email}. {horario}.')
      .replace('{telemovel}', contacto.telemovel)
      .replace('{email}', contacto.email)
      .replace('{horario}', contacto.horario),
  )
  return (
    <>
      <CabecalhoPagina
        compacto
        imagemFundida="/imagens/contactos/porta-poltrona.webp"
        posicaoImagem="82% 45%"
        titulo={tr('Estamos aqui para o ouvir.')}
        tituloEmLinhas={[tr('Estamos aqui'), tr('para o ouvir.')]}
        intro={
          <>
            <p>{tr('Por vezes, o primeiro passo é simplesmente encontrar alguém que nos escute.')}</p>
            <p className="mt-4">
              {tr(
                'Se pretende marcar uma consulta, esclarecer uma dúvida ou perceber de que forma o podemos ajudar, estamos aqui para o acolher, com disponibilidade, respeito e sem julgamentos.',
              )}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Botao href={contacto.telemovelLink}>
                {tr('Ligar')} {contacto.telemovel}
              </Botao>
              <Botao href={contacto.whatsappLink} tom="contorno">
                {tr('Enviar WhatsApp')}
              </Botao>
            </div>
          </>
        }
      />
      <div className="site-container grid gap-12 py-10 md:py-14 lg:grid-cols-12 lg:gap-16">
        <div id="marcar" className="max-w-2xl scroll-mt-40 sm:scroll-mt-28 lg:col-span-7">
          <h2 className="font-serif text-[2rem] leading-tight text-abrigo">
            {tr('Marque a sua consulta ou')} <span className="whitespace-nowrap">{tr('deixe-nos')}</span>{' '}
            {tr('uma mensagem')}
          </h2>
          <p className="mt-3 mb-8 text-lg text-pedra">
            {tr('Preencha os seus dados e diga-nos como prefere ser contactado. Responderemos assim que possível.')}
          </p>
          <FormularioContacto />
        </div>
        <div className="lg:col-span-5">
          <div className="rounded-sm bg-espuma p-8 lg:sticky lg:top-28">
            <h2 className="font-serif text-[2rem] leading-tight text-abrigo">{tr('Horário de contacto')}</h2>
            <p className="mt-2 text-lg text-tinta">{contacto.horario}.</p>
            <div className="mt-6 border-t border-contorno/30 pt-6">
              <a href={contacto.telemovelLink} className="block text-xl font-medium text-abrigo hover:text-mare">
                {contacto.telemovel}
              </a>
              <p className="text-sm text-pedra">{tr('Chamada para a rede móvel nacional')}</p>
              <a
                href={`mailto:${contacto.email}`}
                className="mt-3 block text-abrigo underline decoration-mare-claro underline-offset-4 hover:text-mare"
              >
                {contacto.email}
              </a>
              <p className="mt-4 font-semibold text-abrigo">
                {tr('Consultas presenciais no Porto e em Paredes, e consultas online.')}
              </p>
            </div>
            <p className="mt-6 font-serif text-xl text-pedra italic">{despedida}</p>
          </div>
        </div>
      </div>
      <section className="bg-papel">
        <div className="site-container pb-20 md:pb-28">
          <Locais comContactos={false} />
        </div>
      </section>
    </>
  )
}

export default Contactos
