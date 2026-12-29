import { createContext } from 'react'
import type { CodigoIdioma } from '../data/idiomas'

// Idioma do site e função para o trocar
export interface ContextoIdioma {
  idioma: CodigoIdioma
  trocar: (codigo: CodigoIdioma) => void
}

export const ContextoIdiomaSite = createContext<ContextoIdioma | null>(null)
