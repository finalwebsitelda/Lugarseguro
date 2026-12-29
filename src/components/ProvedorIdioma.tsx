import { useMemo, type ReactNode } from 'react'
import { ContextoIdiomaSite } from '../context/idioma'
import type { CodigoIdioma } from '../data/idiomas'
import { guardarIdioma, idiomaAtual } from '../i18n/tr'

// Dá a todo o site o idioma ativo. Ao trocar, a escolha fica guardada e a página recarrega
// já no novo idioma (os textos são traduzidos antes de o site arrancar).
function ProvedorIdioma({ children }: { children: ReactNode }) {
  const valor = useMemo(
    () => ({
      idioma: idiomaAtual(),
      trocar: (codigo: CodigoIdioma) => {
        if (codigo === idiomaAtual()) return
        guardarIdioma(codigo)
        window.location.reload()
      },
    }),
    [],
  )
  return <ContextoIdiomaSite.Provider value={valor}>{children}</ContextoIdiomaSite.Provider>
}

export default ProvedorIdioma
