import type { ReactNode } from 'react'

// Secção com fotografia ao lado do texto. No telemóvel a ordem é sempre título, fotografia, texto
interface SecaoComFotoProps {
  fundo: string
  ladoFoto: 'esquerda' | 'direita'
  // Os retratos (ao alto) ocupam menos colunas do que as fotografias deitadas
  formato?: 'retrato' | 'paisagem'
  titulo: ReactNode
  foto: ReactNode
  children: ReactNode
  // Faixa a toda a largura do conteúdo, por baixo das duas colunas
  rodape?: ReactNode
}

// Classes escritas por inteiro para o Tailwind as encontrar
const colunas = {
  retrato: {
    esquerda: { foto: 'lg:col-span-5 lg:col-start-1', texto: 'lg:col-span-7 lg:col-start-6' },
    direita: { foto: 'lg:col-span-5 lg:col-start-8', texto: 'lg:col-span-7 lg:col-start-1' },
  },
  paisagem: {
    esquerda: { foto: 'lg:col-span-7 lg:col-start-1', texto: 'lg:col-span-5 lg:col-start-8' },
    direita: { foto: 'lg:col-span-7 lg:col-start-6', texto: 'lg:col-span-5 lg:col-start-1' },
  },
}

function SecaoComFoto({ fundo, ladoFoto, formato = 'retrato', titulo, foto, children, rodape }: SecaoComFotoProps) {
  const coluna = colunas[formato][ladoFoto]
  return (
    <section className={fundo}>
      <div className="site-container py-12 md:py-16">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-0">
          <div className={`lg:row-start-1 lg:self-end ${coluna.texto}`}>{titulo}</div>
          <div
            className={`mx-auto w-full lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-center ${formato === 'retrato' ? 'max-w-md' : 'max-w-2xl'} ${coluna.foto}`}
          >
            {foto}
          </div>
          <div className={`lg:row-start-2 lg:mt-8 lg:self-start ${coluna.texto}`}>{children}</div>
        </div>
        {rodape}
      </div>
    </section>
  )
}

export default SecaoComFoto
