// Utilitários para os textos longos: âncoras, índice e divisão a meio

// Mapa tradução → português definido pelo idioma ativo: as âncoras saem sempre do texto em português,
// para que as ligações (#secção) funcionem em todos os idiomas
let inverso: Map<string, string> = new Map()
export function definirInverso(mapa: Map<string, string>) {
  inverso = mapa
}

export function ancora(texto: string) {
  return (inverso.get(texto) ?? texto)
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function titulosSecao(markdown: string) {
  return [...markdown.matchAll(/^## (.+)$/gm)].map((m) => m[1].replace(/[*_]/g, '').trim())
}

// Divide no título de secção mais próximo do meio do texto
export function dividirAMeio(markdown: string): [string, string] {
  const inicios = [...markdown.matchAll(/^## /gm)].map((m) => m.index).filter((i) => i > 0)
  if (inicios.length < 3) return [markdown, '']
  const meio = markdown.length / 2
  const corte = inicios.reduce((a, b) => (Math.abs(b - meio) < Math.abs(a - meio) ? b : a))
  return [markdown.slice(0, corte), markdown.slice(corte)]
}
