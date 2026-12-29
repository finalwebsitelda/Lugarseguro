// Idiomas do site: português (original), espanhol, inglês (britânico) e francês
export type CodigoIdioma = 'pt' | 'es' | 'en' | 'fr'

export interface Idioma {
  codigo: CodigoIdioma
  // Nome escrito no próprio idioma, como é costume nos seletores
  nome: string
  curto: string
}

export const idiomas: Idioma[] = [
  { codigo: 'pt', nome: 'Português', curto: 'PT' },
  { codigo: 'es', nome: 'Español', curto: 'ES' },
  { codigo: 'en', nome: 'English', curto: 'EN' },
  { codigo: 'fr', nome: 'Français', curto: 'FR' },
]

// Para esconder o seletor de idioma, pôr «false» aqui
export const seletorVisivel = true
