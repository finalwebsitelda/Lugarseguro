import { Fragment } from 'react'

// Texto simples em que **isto** fica a negrito
function TextoComNegrito({ texto }: { texto: string }) {
  return (
    <>
      {texto.split('**').map((parte, i) => (
        <Fragment key={i}>
          {i % 2 === 1 ? <strong className="font-semibold text-abrigo">{parte}</strong> : parte}
        </Fragment>
      ))}
    </>
  )
}

export default TextoComNegrito
