import CabecalhoPagina from '../components/CabecalhoPagina'
import PaginaTexto from '../components/PaginaTexto'
import { paginas } from '../data/conteudo'
import { useMeta } from '../hooks/useMeta'

// Páginas de texto únicas: privacidade e termos
interface PaginaSimplesProps {
  slug: string
  titulo?: string
}

function PaginaSimples({ slug, titulo }: PaginaSimplesProps) {
  const p = paginas[slug]
  const nome = titulo ?? p.titulo
  useMeta(nome, p.descricao)
  return (
    <>
      <CabecalhoPagina titulo={nome} />
      <PaginaTexto caminho={`paginas/${slug}`} />
    </>
  )
}

export default PaginaSimples
