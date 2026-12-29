// Tipos do conteúdo do site
export interface Pagina {
  slug: string
  titulo: string
  resumo: string
  descricao: string
  imagem: string | null
}

export interface Testemunho {
  // Frase curta do próprio testemunho, usada como título (proposta a validar pela clínica)
  titulo: string
  texto: string
  // Excerto mostrado antes de «Ler o testemunho completo»: palavras originais, omissões assinaladas com […]
  excerto?: string
  perturbacao: string
}

export interface Revista {
  numero: number
  pdf: string
  capa: string | null
  tamanho: string
}

export interface Clinica {
  nome: string
  titulo: string
  morada: string[]
  mapa: string
}
