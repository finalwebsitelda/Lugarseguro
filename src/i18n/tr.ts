import { idiomas, type CodigoIdioma } from '../data/idiomas'
import { definirInverso } from '../utils/markdown'

// Tradução do site. O português é o texto de origem; cada idioma tem um ficheiro (es/en/fr.json)
// com o texto em português como chave e a tradução como valor.
// O idioma é escolhido antes de a aplicação arrancar (ver iniciarIdioma) e não muda até a página recarregar.
type Catalogo = Record<string, string>

const CHAVE = 'idioma'
const codigos = idiomas.map((i) => i.codigo)

const carregadores: Record<Exclude<CodigoIdioma, 'pt'>, () => Promise<{ default: Catalogo }>> = {
  es: () => import('./es.json'),
  en: () => import('./en.json'),
  fr: () => import('./fr.json'),
}

let idiomaAtivo: CodigoIdioma = 'pt'
let catalogo: Catalogo = {}

export function idiomaAtual() {
  return idiomaAtivo
}

// Escolha guardada numa visita anterior ou, na primeira visita, o idioma do navegador
export function idiomaDesejado(): CodigoIdioma {
  try {
    const guardado = localStorage.getItem(CHAVE)
    const achado = codigos.find((c) => c === guardado)
    if (achado) return achado
  } catch {
    // Sem armazenamento: usa o idioma do navegador
  }
  const preferidos = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const lingua of preferidos) {
    const base = (lingua ?? '').toLowerCase().split('-')[0]
    const achado = codigos.find((c) => c === base)
    if (achado) return achado
  }
  return 'pt'
}

export function guardarIdioma(codigo: CodigoIdioma) {
  try {
    localStorage.setItem(CHAVE, codigo)
  } catch {
    // Navegação privada: a escolha vale só até fechar o separador
  }
}

const HTML_LANG: Record<CodigoIdioma, string> = { pt: 'pt-PT', es: 'es-ES', en: 'en-GB', fr: 'fr-FR' }

// Carrega a tradução do idioma escolhido. Chamar uma vez, antes de desenhar o site.
export async function iniciarIdioma() {
  const desejado = idiomaDesejado()
  if (desejado !== 'pt') {
    try {
      catalogo = (await carregadores[desejado]()).default
      idiomaAtivo = desejado
    } catch {
      // Se a tradução não carregar, o site abre em português
    }
  }
  const inverso = new Map<string, string>()
  for (const [pt, trad] of Object.entries(catalogo)) if (!inverso.has(trad)) inverso.set(trad, pt)
  definirInverso(inverso)
  document.documentElement.lang = HTML_LANG[idiomaAtivo]
}

// Traduz um texto escrito em português; se não houver tradução, devolve-o igual
export function tr(texto: string): string {
  if (idiomaAtivo === 'pt') return texto
  // Texto de JSX: espaços repetidos e quebras de linha contam como um só espaço
  return catalogo[texto] ?? catalogo[texto.replace(/\s+/g, ' ').trim()] ?? texto
}

const cache = new WeakMap<object, unknown>()

// Traduz todos os textos de um objeto ou lista de dados (endereços e identificadores sem tradução ficam iguais)
export function T<D>(dados: D): D {
  if (idiomaAtivo === 'pt') return dados
  if (typeof dados === 'string') return tr(dados) as D
  if (!dados || typeof dados !== 'object') return dados
  const guardado = cache.get(dados)
  if (guardado) return guardado as D
  let novo: unknown
  if (Array.isArray(dados)) novo = dados.map((v) => T(v))
  else {
    const o: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(dados)) o[k] = T(v)
    novo = o
  }
  cache.set(dados, novo)
  return novo as D
}
