import { useEffect, useState } from 'react'
import { idiomaAtual } from '../i18n/tr'

// Cada ficheiro de src/content vira um pedaço carregado só quando a página abre
const ficheiros = import.meta.glob<string>('../content/**/*.md', { query: '?raw', import: 'default' })

type Estado = { caminho: string; texto: string | null; erro: boolean }

// Cada texto pode ter uma versão por idioma (por exemplo, politica-de-privacidade.en.md);
// sem ela, usa-se o texto em português
function ficheiroDe(caminho: string) {
  const idioma = idiomaAtual()
  return (idioma !== 'pt' && ficheiros[`../content/${caminho}.${idioma}.md`]) || ficheiros[`../content/${caminho}.md`]
}

export function useMarkdown(caminho: string) {
  const [estado, setEstado] = useState<Estado>({ caminho: '', texto: null, erro: false })

  useEffect(() => {
    const carregar = ficheiroDe(caminho)
    if (!carregar) return
    let ativo = true
    carregar()
      .then((texto) => ativo && setEstado({ caminho, texto, erro: false }))
      .catch(() => ativo && setEstado({ caminho, texto: null, erro: true }))
    return () => {
      ativo = false
    }
  }, [caminho])

  const existe = Boolean(ficheiroDe(caminho))
  const atual = estado.caminho === caminho
  return {
    texto: atual ? estado.texto : null,
    erro: !existe || (atual && estado.erro),
  }
}
