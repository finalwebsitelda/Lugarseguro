import type { ReactNode } from 'react'

// Secção em duas metades, fotografia e texto, ambas dentro do container do site.
// No telemóvel a ordem é sempre título, fotografia, texto
interface SecaoMetadeProps {
  id?: string
  fundo: string
  ladoFoto: 'esquerda' | 'direita'
  imagem: string
  alt: string
  largura: number
  altura: number
  // Proporção no telemóvel e ponto de corte da fotografia
  corte: string
  prioridade?: boolean
  titulo: ReactNode
  children: ReactNode
}

function SecaoMetade({ id, fundo, ladoFoto, imagem, alt, largura, altura, corte, prioridade, titulo, children }: SecaoMetadeProps) {
  const fotoADireita = ladoFoto === 'direita'
  return (
    <section id={id} className={`scroll-mt-28 ${fundo}`}>
      <div className="site-container grid py-12 md:py-16 lg:grid-cols-2 lg:gap-x-16">
        <div className={`lg:row-start-1 lg:self-end ${fotoADireita ? 'lg:col-start-1' : 'lg:col-start-2'}`}>{titulo}</div>
        <div className={`mt-8 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-center ${fotoADireita ? 'lg:col-start-2' : 'lg:col-start-1'}`}>
          <img
            src={imagem}
            alt={alt}
            width={largura}
            height={altura}
            loading={prioridade ? 'eager' : 'lazy'}
            fetchPriority={prioridade ? 'high' : 'auto'}
            className={`w-full rounded-sm object-cover md:max-lg:max-h-[34rem] lg:aspect-[8/9] ${corte}`}
          />
        </div>
        <div className={`pt-8 lg:row-start-2 lg:self-start lg:pt-7 ${fotoADireita ? 'lg:col-start-1' : 'lg:col-start-2'}`}>
          {children}
        </div>
      </div>
    </section>
  )
}

export default SecaoMetade
