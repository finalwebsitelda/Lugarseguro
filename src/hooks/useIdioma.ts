import { useContext } from 'react'
import { ContextoIdiomaSite } from '../context/idioma'

// Idioma atual do site e função para o trocar
export function useIdioma() {
  const contexto = useContext(ContextoIdiomaSite)
  if (!contexto) throw new Error('useIdioma tem de ser usado dentro do ProvedorIdioma')
  return contexto
}
