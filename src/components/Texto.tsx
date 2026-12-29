import type { ReactNode } from 'react'
import Markdown from 'react-markdown'
import { Link } from 'react-router-dom'
import { ancora } from '../utils/markdown'
import Video from './Video'

// Renderiza os textos longos (vindos do site antigo) com a tipografia de leitura do site
interface TextoProps {
  markdown: string
}

function textoDe(filhos: ReactNode): string {
  if (typeof filhos === 'string') return filhos
  if (Array.isArray(filhos)) return filhos.map(textoDe).join('')
  return ''
}

function Texto({ markdown }: TextoProps) {
  return (
    <div className="font-serif text-[1.1875rem] leading-[1.7] text-tinta [&>*:first-child]:mt-0">
      <Markdown
        components={{
          h1: ({ children }) => (
            <h2 id={ancora(textoDe(children))} className="mt-14 mb-5 scroll-mt-28 text-[2rem] leading-tight font-normal text-abrigo text-balance">
              {children}
            </h2>
          ),
          h2: ({ children }) => (
            <h2 id={ancora(textoDe(children))} className="mt-14 mb-5 scroll-mt-28 text-[2rem] leading-tight font-normal text-abrigo text-balance">
              {children}
            </h2>
          ),
          h3: ({ children }) => <h3 className="mt-10 mb-3 font-sans text-xl font-semibold text-abrigo">{children}</h3>,
          h4: ({ children }) => <h4 className="mt-8 mb-2 font-sans text-lg font-semibold text-abrigo">{children}</h4>,
          h5: ({ children }) => <h5 className="mt-8 mb-2 font-sans font-semibold text-abrigo">{children}</h5>,
          p: ({ children }) => <p className="mb-5 whitespace-pre-line">{children}</p>,
          ul: ({ children }) => <ul className="mb-6 list-disc space-y-1.5 pl-6 marker:text-mare">{children}</ul>,
          ol: ({ children }) => <ol className="mb-6 list-decimal space-y-1.5 pl-6 marker:text-mare">{children}</ol>,
          strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
          blockquote: ({ children }) => (
            <blockquote className="my-8 border-l-2 border-mare pl-6 italic text-pedra">{children}</blockquote>
          ),
          hr: () => <hr className="my-12 border-espuma" />,
          table: ({ children }) => (
            <div className="my-8 overflow-x-auto">
              <table className="w-full border-collapse font-sans text-base">{children}</table>
            </div>
          ),
          th: ({ children }) => <th className="border-b border-mare-claro p-2 text-left font-semibold">{children}</th>,
          td: ({ children }) => <td className="border-b border-espuma p-2 align-top">{children}</td>,
          img: ({ src, alt }) => (
            <img
              src={typeof src === 'string' ? src : undefined}
              alt={alt && alt !== '(imagem de fundo)' ? alt : ''}
              loading="lazy"
              className="my-8 block h-auto max-h-[32rem] w-auto max-w-full rounded-sm"
            />
          ),
          a: ({ href = '', children }) => {
            if (textoDe(children) === 'Vídeo' && /youtube\.com|youtu\.be/.test(href)) return <Video url={href} />
            const classe = 'text-mare underline decoration-mare-claro underline-offset-[3px] hover:decoration-mare'
            if (href.startsWith('/') && !/\.(pdf|webp|jpe?g|png)$/i.test(href)) {
              return (
                <Link to={href} className={classe}>
                  {children}
                </Link>
              )
            }
            const externo = /^https?:/.test(href)
            return (
              <a href={href} className={classe} {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {children}
              </a>
            )
          },
        }}
      >
        {markdown}
      </Markdown>
    </div>
  )
}

export default Texto
