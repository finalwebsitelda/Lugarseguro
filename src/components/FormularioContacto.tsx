import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { contacto } from '../data/clinica'
import { rolarPara } from '../utils/rolarPara'

import { tr } from '../i18n/tr'
/*
  Pedido de contacto e marcação, enviado diretamente a partir do site pelo Web3Forms
  (https://web3forms.com), que reencaminha o pedido para o email da clínica.
  Cada chave só entrega num email, por isso há duas: VITE_WEB3FORMS_KEY e VITE_WEB3FORMS_KEY_2
  (ficheiro .env.local e variáveis da Cloudflare Pages). São chaves públicas por natureza: só permitem enviar
  para o email com que foram criadas, e os endereços não ficam no código do site.
*/
const ENDPOINT = 'https://api.web3forms.com/submit'
const CHAVES = [import.meta.env.VITE_WEB3FORMS_KEY, import.meta.env.VITE_WEB3FORMS_KEY_2].filter((c): c is string =>
  Boolean(c),
)

const LOCAIS = ['Porto', 'Paredes', tr('Online'), tr('Ainda não sei')]
const PREFERENCIAS = [tr('Telefone'), tr('WhatsApp'), tr('Email')]

type Estado = 'preencher' | 'a-enviar' | 'enviado' | 'erro'

function FormularioContacto() {
  const [estado, setEstado] = useState<Estado>('preencher')
  const emailRef = useRef<HTMLInputElement>(null)
  const telefoneRef = useRef<HTMLInputElement>(null)
  const confirmacaoRef = useRef<HTMLDivElement>(null)

  // O botão de enviar fica no fundo do formulário: depois do envio, a página sobe até à confirmação
  useEffect(() => {
    if (estado !== 'enviado') return
    confirmacaoRef.current?.focus({ preventScroll: true })
    rolarPara('pedido-enviado')
  }, [estado])

  // Pelo menos um contacto, e o contacto preferido tem de estar preenchido
  function validarContactos(form: HTMLFormElement) {
    const email = emailRef.current
    const telefone = telefoneRef.current
    if (!email || !telefone) return true
    email.setCustomValidity('')
    telefone.setCustomValidity('')
    const preferencia = new FormData(form).get('preferencia')
    if (!email.value.trim() && !telefone.value.trim()) {
      email.setCustomValidity(tr('Indique pelo menos um contacto: telefone ou email.'))
    } else if ((preferencia === 'Telefone' || preferencia === 'WhatsApp') && !telefone.value.trim()) {
      telefone.setCustomValidity(
        preferencia === 'WhatsApp'
          ? tr('Indique o telefone para o podermos contactar por WhatsApp.')
          : tr('Indique o telefone para o podermos contactar por telefone.'),
      )
    } else if (preferencia === 'Email' && !email.value.trim()) {
      email.setCustomValidity(tr('Indique o email para o podermos contactar por email.'))
    }
    return form.reportValidity()
  }

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!validarContactos(form)) return

    const dados = new FormData(form)
    const valor = (campo: string) => String(dados.get(campo) ?? '').trim()
    setEstado('a-enviar')
    const pedido = {
      subject: `Pedido de contacto pelo site: ${valor('nome')}`,
      from_name: 'Site Lugar Seguro',
      // Responder ao email abre logo uma resposta para a pessoa, se o indicou
      ...(valor('email') && { replyto: valor('email') }),
      botcheck: dados.get('botcheck') ? true : '',
      Nome: valor('nome'),
      Email: valor('email') || 'não indicado',
      Telefone: valor('telefone') || 'não indicado',
      'Prefere ser contactado por': valor('preferencia'),
      'Local da consulta': valor('local'),
      'Quando prefere ser contactado': valor('quando') || 'não indicado',
      Mensagem: valor('mensagem') || 'sem mensagem',
    }

    async function entregar(chave: string) {
      const resposta = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: chave, ...pedido }),
      })
      const resultado = (await resposta.json()) as { success?: boolean }
      if (!resposta.ok || !resultado.success) throw new Error('Envio recusado')
    }

    try {
      if (CHAVES.length === 0) throw new Error('Falta a chave do Web3Forms (VITE_WEB3FORMS_KEY)')
      // Basta chegar a uma das caixas para o pedido não se perder; pedir para repetir criaria duplicados
      await Promise.any(CHAVES.map(entregar))
      setEstado('enviado')
      form.reset()
    } catch {
      setEstado('erro')
    }
  }

  if (estado === 'enviado') {
    return (
      <div
        ref={confirmacaoRef}
        id="pedido-enviado"
        role="status"
        tabIndex={-1}
        className="scroll-mt-40 rounded-sm border border-mare bg-espuma p-8 outline-none sm:scroll-mt-28"
      >
        <h3 className="font-serif text-[1.75rem] leading-tight text-abrigo">{tr('Obrigado pela sua confiança!')}</h3>
        <div className="mt-3 space-y-3 text-lg text-tinta">
          <p>{tr('Recebemos a sua mensagem e entraremos em contacto consigo assim que possível.')}</p>
          <p>{tr('Acabou de dar um passo importante para cuidar de si.')}</p>
          <p className="font-medium text-abrigo">{tr('Equipa Lugar Seguro')}</p>
        </div>
      </div>
    )
  }

  const campo =
    'mt-2 block w-full rounded-sm border border-contorno bg-white px-4 py-3 text-base text-tinta placeholder:text-pedra focus:border-mare'
  const rotulo = 'block text-[0.9375rem] font-medium text-abrigo'
  const opcional = <span className="font-normal text-pedra">{tr('(opcional)')}</span>
  const ajuda = 'mt-2 text-[0.9375rem] text-pedra'
  const opcao =
    'inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-contorno bg-white px-4 has-checked:border-mare has-checked:bg-espuma'

  return (
    <form
      onSubmit={enviar}
      onInput={(e) => {
        // Limpa os avisos de contacto em falta assim que a pessoa escreve ou muda a preferência
        if (e.target instanceof HTMLInputElement) e.target.setCustomValidity('')
        emailRef.current?.setCustomValidity('')
        telefoneRef.current?.setCustomValidity('')
        if (estado === 'erro') setEstado('preencher')
      }}
      className="space-y-7"
    >
      {/* Campo escondido contra envios automáticos (robôs) */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div>
        <label htmlFor="nome" className={rotulo}>
          {tr('Nome')}
        </label>
        <input id="nome" name="nome" required maxLength={80} autoComplete="name" className={campo} />
      </div>

      <div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className={rotulo}>
              {tr('Email')}
            </label>
            <input
              ref={emailRef}
              id="email"
              name="email"
              type="email"
              maxLength={120}
              autoComplete="email"
              aria-describedby="contacto-ajuda"
              className={campo}
            />
          </div>
          <div>
            <label htmlFor="telefone" className={rotulo}>
              {tr('Telefone')}
            </label>
            <input
              ref={telefoneRef}
              id="telefone"
              name="telefone"
              type="tel"
              maxLength={30}
              autoComplete="tel"
              aria-describedby="contacto-ajuda"
              className={campo}
            />
          </div>
        </div>
        <p id="contacto-ajuda" className={ajuda}>
          {tr('Indique pelo menos um contacto: telefone ou email.')}
        </p>
      </div>

      <fieldset>
        <legend className={rotulo}>{tr('Como prefere ser contactado?')}</legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {PREFERENCIAS.map((p) => (
            <label key={p} className={opcao}>
              <input type="radio" name="preferencia" value={p} required className="accent-mare" />
              {p}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Nenhuma opção vem marcada, a pedido da clínica */}
      <fieldset>
        <legend className={rotulo}>{tr('Onde prefere realizar a consulta?')}</legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {LOCAIS.map((l) => (
            <label key={l} className={opcao}>
              <input type="radio" name="local" value={l} required className="accent-mare" />
              {l}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="mensagem" className={rotulo}>
          {tr('Como podemos ajudar?')} {opcional}
        </label>
        <p id="mensagem-ajuda" className={ajuda}>
          {tr(
            'Pode indicar se pretende marcar uma consulta ou esclarecer alguma dúvida. Não precisa de partilhar aqui informações pessoais ou de saúde em detalhe.',
          )}
        </p>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={5}
          maxLength={1200}
          aria-describedby="mensagem-ajuda"
          className={campo}
        />
      </div>

      <div>
        <label htmlFor="quando" className={rotulo}>
          {tr('Quando prefere ser contactado?')} {opcional}
        </label>
        <input id="quando" name="quando" maxLength={120} aria-describedby="quando-ajuda" className={campo} />
        <p id="quando-ajuda" className={ajuda}>
          {tr('Por exemplo: de manhã, à tarde ou ao final do dia.')}
        </p>
      </div>

      <label className="flex gap-3 text-[0.9375rem] text-pedra">
        <input type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-mare" />
        <span>
          {tr('Li a')}{' '}
          <Link to="/politica-de-privacidade" className="text-mare underline underline-offset-2">
            {tr('política de privacidade')}
          </Link>{' '}
          {tr('e autorizo a utilização dos dados fornecidos para responder ao meu pedido de contacto.')}
        </span>
      </label>

      <div>
        <button
          type="submit"
          disabled={estado === 'a-enviar'}
          className="inline-flex min-h-12 items-center rounded-full bg-mare px-7 font-medium text-white transition-colors hover:bg-abrigo disabled:cursor-wait disabled:opacity-70"
        >
          {estado === 'a-enviar' ? tr('A enviar…') : tr('Enviar pedido')}
        </button>
        <div aria-live="polite">
          {estado === 'erro' && (
            <p role="alert" className="mt-4 rounded-sm border border-[#b4532a] bg-[#fdf3ee] p-4 text-tinta">
              {tr('Não foi possível enviar o pedido. Por favor, tente novamente ou ligue para')}{' '}
              <a
                href={contacto.telemovelLink}
                className="font-semibold whitespace-nowrap text-mare underline underline-offset-2"
              >
                {contacto.telemovel}
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </form>
  )
}

export default FormularioContacto
