import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { ABRIR_APOIO_URGENTE } from './ApoioUrgente'
import TextoComNegrito from './TextoComNegrito'

const ligacao = 'font-semibold text-mare underline underline-offset-4 hover:text-abrigo'

// Texto com **negrito**, [[ligação que abre o painel «Precisa de ajuda urgente?» e leva aos contactos]]
// e <<texto|endereço>> para ligações normais (tel:, #secção ou páginas do site)
function TextoComApoio({ texto }: { texto: string }) {
  return (
    <>
      {texto.split(/(\[\[.+?\]\]|<<.+?\|.+?>>)/).map((parte, i) => {
        if (parte.startsWith('[[')) {
          return (
            <a
              key={i}
              href="#ajuda"
              onClick={(e) => {
                e.preventDefault()
                window.dispatchEvent(new Event(ABRIR_APOIO_URGENTE))
              }}
              className={ligacao}
            >
              {parte.slice(2, -2)}
            </a>
          )
        }
        if (parte.startsWith('<<')) {
          const [t, destino] = parte.slice(2, -2).split('|')
          if (destino.startsWith('tel:')) {
            return (
              <a key={i} href={destino} className={ligacao}>
                {t}
              </a>
            )
          }
          if (destino.startsWith('http')) {
            return (
              <a key={i} href={destino} target="_blank" rel="noopener noreferrer" className={ligacao}>
                {t}
              </a>
            )
          }
          return (
            <Link key={i} to={destino.startsWith('#') ? { hash: destino } : destino} className={ligacao}>
              {t}
            </Link>
          )
        }
        return (
          <Fragment key={i}>
            {parte
              .split(/_([^_]+)_/)
              .map((p, j) => (j % 2 === 1 ? <em key={j}>{p}</em> : <TextoComNegrito key={j} texto={p} />))}
          </Fragment>
        )
      })}
    </>
  )
}

export default TextoComApoio
