// Lista da página «Áreas de intervenção»: 24 temas pela ordem e com as designações pedidas pela clínica.

import { areas } from './conteudo'

import { T } from '../i18n/tr'
export interface ItemArea {
  titulo: string
  to: string
  imagem: string
  texto: string
}

// Textos curtos de apresentação enviados pela clínica (dezembro de 2026), por chave (endereço da página
// ou nome da área nova). Só servem a página geral; as páginas interiores têm os seus próprios textos.
export const textosDeApresentacao: Record<string, string> = T({
  ansiedade:
    'Quando a mente não consegue desligar, as preocupações acumulam-se e até os momentos de descanso parecem difíceis de desfrutar. Viver o presente pode tornar-se um desafio.',
  depressao:
    'Quando a vida parece perder a cor, aquilo que antes lhe dava prazer deixa de fazer sentido e até as pequenas tarefas do dia a dia exigem um enorme esforço.',
  'transtorno-de-panico-e-ataques-de-panico':
    'O coração acelera, a respiração altera-se e surge um medo intenso de que algo terrível possa acontecer. A sensação de perder o controlo pode ser profundamente assustadora.',
  stress:
    'Quando passa tanto tempo a responder às exigências da vida que acaba por se esquecer de cuidar de si, o corpo e a mente começam a pedir descanso.',
  'disturbios-do-sono':
    'O corpo pede descanso, mas a mente insiste em permanecer acordada. As noites tornam-se longas e os dias começam com a sensação de que não recuperou as energias.',
  fobias:
    'Quando o medo começa a condicionar as suas escolhas, a limitar a sua liberdade e a afastá-lo de experiências que gostaria de viver, pode ser importante procurar ajuda.',
  'problemas-de-auto-estima':
    'Por vezes, é mais fácil reconhecer as qualidades dos outros do que acreditar nas suas próprias capacidades. Aprender a valorizar-se também faz parte do cuidar de si.',
  'luto-e-perdas-emocionais':
    'Perder alguém ou algo importante pode transformar profundamente a nossa vida. Cada pessoa tem o seu tempo, a sua forma de sentir e o seu caminho para lidar com a ausência.',
  'relacionamentos-e-dependencia-emocional':
    'Por vezes, o medo de perder alguém torna-se tão grande que, pelo caminho, começamos a perder-nos de nós próprios, esquecendo as nossas necessidades, os nossos limites e o nosso valor.',
  'transtorno-de-stresse-pos-traumatico-e-trauma-emocional':
    'Há experiências que continuam a fazer-se sentir muito depois de terem acontecido. Algumas memórias, emoções e reações podem interferir com a forma como vivemos o presente.',
  'psicologia-infantil':
    'Nem sempre as crianças e os adolescentes conseguem colocar em palavras aquilo que sentem. Muitas vezes, é através do comportamento que nos mostram que algo precisa de atenção.',
  'dificuldades-de-aprendizagem':
    'Cada criança tem a sua forma e o seu ritmo de aprender. Compreender as suas dificuldades e reconhecer as suas capacidades pode fazer toda a diferença no seu desenvolvimento.',
  'problemas-de-comportamentos-e-escolares':
    'Por detrás de um comportamento desafiante podem existir emoções, dificuldades ou necessidades que a criança ainda não consegue expressar. Compreender o que está a acontecer é o primeiro passo para ajudar.',
  'otimizacao-do-cerebro-e-desempenho-maximo':
    'Compreender melhor o funcionamento do cérebro e os hábitos que influenciam a memória, a atenção e a concentração pode ajudar-nos a cuidar das nossas capacidades ao longo da vida.',
  'relacao-emocional-com-a-alimentacao':
    'Nem sempre comemos porque sentimos fome. Por vezes, procuramos na alimentação uma forma de encontrar conforto, aliviar tensões ou lidar com emoções difíceis de compreender.',
  'disturbios-alimentares':
    'Quando a alimentação, o peso ou a imagem corporal passam a ocupar um espaço excessivo nos pensamentos e a condicionar o quotidiano, é importante procurar apoio especializado.',
  'transtorno-dismorfico-corporal':
    'A preocupação intensa com determinados aspetos da aparência pode causar um sofrimento profundo, afetando a autoestima, os relacionamentos e a forma como a pessoa se sente perante os outros.',
  'vicios-comportamentais':
    'Quando um comportamento se torna difícil de controlar e começa a interferir com a vida pessoal, familiar ou profissional, compreender o que o mantém pode ajudar a iniciar uma mudança.',
  'transtorno-obsessivo-compulsivo':
    'Pensamentos intrusivos e persistentes podem provocar uma ansiedade intensa e levar à necessidade de repetir determinados comportamentos ou rituais mentais, na tentativa de encontrar algum alívio.',
  'outras-situacoes-de-sofrimento-psicologico':
    'Alterações do humor, da memória, das emoções ou da sensação de ligação a si próprio podem ter causas diferentes. Não precisa de saber o nome daquilo que sente para merecer ser escutado.',
  'pensamentos-e-comportamentos-suicidas':
    'Quando o sofrimento parece insuportável e se torna difícil imaginar uma saída, pedir ajuda é fundamental. Não precisa de enfrentar este momento sozinho. Merece ser ouvido, acompanhado e protegido.',
})

// Fotografias da página geral, escolhidas pela clínica (dezembro de 2026), por chave
const imagens: Record<string, string> = {
  ansiedade: '/imagens/areas-lista/ansiedade.webp',
  depressao: '/imagens/areas-lista/depressao.webp',
  'transtorno-de-panico-e-ataques-de-panico': '/imagens/areas-lista/panico.webp',
  stress: '/imagens/areas-lista/stress.webp',
  'disturbios-do-sono': '/imagens/areas-lista/insonia.webp',
  fobias: '/imagens/areas-lista/medos.webp',
  'problemas-de-auto-estima': '/imagens/areas-lista/autoestima.webp',
  'luto-e-perdas-emocionais': '/imagens/areas-lista/luto.webp',
  'relacionamentos-e-dependencia-emocional': '/imagens/areas-lista/relacionamentos.webp',
  'transtorno-de-stresse-pos-traumatico-e-trauma-emocional': '/imagens/areas-lista/trauma.webp',
  'psicologia-infantil': '/imagens/areas-lista/criancas.webp',
  'dificuldades-de-aprendizagem': '/imagens/areas-lista/aprendizagem.webp',
  'problemas-de-comportamentos-e-escolares': '/imagens/areas-lista/comportamento.webp',
  'otimizacao-do-cerebro-e-desempenho-maximo': '/imagens/areas-lista/saude-cerebral.webp',
  'relacao-emocional-com-a-alimentacao': '/imagens/areas-lista/alimentacao-emocional.webp',
  'disturbios-alimentares': '/imagens/areas-lista/comportamento-alimentar.webp',
  'transtorno-dismorfico-corporal': '/imagens/areas-lista/imagem-corporal.webp',
  'vicios-comportamentais': '/imagens/areas-lista/dependencias.webp',
  'transtorno-obsessivo-compulsivo': '/imagens/areas-lista/obsessivo-compulsiva.webp',
  'outras-situacoes-de-sofrimento-psicologico': '/imagens/areas-lista/outras-situacoes.webp',
  'pensamentos-e-comportamentos-suicidas': '/imagens/areas-lista/apoio.webp',
}

function daPagina(slug: string): ItemArea[] {
  const a = areas.find((x) => x.slug === slug)
  if (!a) return []
  return [
    {
      titulo: a.titulo,
      to: `/areas-de-intervencao/${a.slug}`,
      imagem: imagens[a.slug],
      texto: textosDeApresentacao[a.slug] ?? '',
    },
  ]
}

// Ordem da tabela da clínica: coluna esquerda e direita, linha a linha
export const listaAreas: ItemArea[] = T([
  ...daPagina('ansiedade'),
  ...daPagina('depressao'),
  ...daPagina('transtorno-de-panico-e-ataques-de-panico'),
  ...daPagina('stress'),
  ...daPagina('disturbios-do-sono'),
  ...daPagina('fobias'),
  ...daPagina('problemas-de-auto-estima'),
  ...daPagina('luto-e-perdas-emocionais'),
  ...daPagina('relacionamentos-e-dependencia-emocional'),
  ...daPagina('transtorno-de-stresse-pos-traumatico-e-trauma-emocional'),
  ...daPagina('psicologia-infantil'),
  ...daPagina('dificuldades-de-aprendizagem'),
  ...daPagina('problemas-de-comportamentos-e-escolares'),
  ...daPagina('otimizacao-do-cerebro-e-desempenho-maximo'),
  ...daPagina('relacao-emocional-com-a-alimentacao'),
  ...daPagina('disturbios-alimentares'),
  ...daPagina('transtorno-dismorfico-corporal'),
  ...daPagina('vicios-comportamentais'),
  ...daPagina('transtorno-obsessivo-compulsivo'),
  ...daPagina('outras-situacoes-de-sofrimento-psicologico'),
  ...daPagina('pensamentos-e-comportamentos-suicidas'),
])
