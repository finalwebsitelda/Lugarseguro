import { T } from '../i18n/tr'
// Resumos de topo dos artigos, escritos a partir de cada texto (a validar pelo diretor clínico)
export interface ResumoArea {
  oQue: string
  sinais: string
}

export const resumos: Record<string, ResumoArea> = T({
  ansiedade: {
    oQue: 'Medo e preocupação intensos, desproporcionais à situação, que atrapalham o dia a dia.',
    sinais: 'Nervosismo frequente, ataques de pânico, tensão muscular e evitar pessoas ou lugares.',
  },
  'disturbios-alimentares': {
    oQue: 'Perturbações na relação com a comida e com o corpo. Não são uma escolha nem uma fraqueza.',
    sinais: 'Restrição ou excessos alimentares, preocupação constante com o peso e a forma do corpo.',
  },
  depressao: {
    oQue: 'Mais do que tristeza passageira: um estado persistente que afeta o humor, a energia e o funcionamento.',
    sinais: 'Tristeza que não passa, perda de interesse, cansaço e alterações do sono e do apetite.',
  },
  'transtorno-de-panico-e-ataques-de-panico': {
    oQue: 'Ataques de medo súbito e intenso que se repetem, muitas vezes sem aviso.',
    sinais: 'Palpitações, dor no peito, falta de ar, tonturas e receio de um novo ataque.',
  },
  'transtorno-obsessivo-compulsivo': {
    oQue: 'Pensamentos que se repetem contra a vontade e comportamentos que a pessoa se sente obrigada a repetir.',
    sinais: 'Verificar, limpar, contar ou ordenar repetidamente, e ansiedade quando não o faz.',
  },
  'problemas-de-auto-estima': {
    oQue: 'A forma como se vê e se avalia. Quando é muito baixa, pesa no bem-estar e nas relações.',
    sinais: 'Autocrítica constante, insegurança e dificuldade em reconhecer o próprio valor.',
  },
  'dificuldades-de-aprendizagem': {
    oQue: 'Dificuldades em aprender ao ritmo do próprio potencial, em crianças e também em adultos.',
    sinais: 'Problemas de atenção, memória e organização, e resultados abaixo do esperado.',
  },
  fobias: {
    oQue: 'Um medo intenso de uma situação, objeto ou lugar, que leva a evitá-lo.',
    sinais: 'Ansiedade imediata perante o que se teme e mudanças na rotina para o evitar.',
  },
  'otimizacao-do-cerebro-e-desempenho-maximo': {
    oQue: 'Acompanhamento para cuidar da saúde do cérebro e do desempenho no trabalho, nos estudos e na vida.',
    sinais: 'Para quem quer melhorar o foco, a memória, a energia e a tomada de decisões.',
  },
  'transtorno-dismorfico-corporal': {
    oQue: 'Preocupação intensa com defeitos do próprio corpo, reais ou percebidos, durante horas por dia.',
    sinais: 'Comparar-se, ver-se ao espelho ou evitá-lo, e procurar repetidamente que o tranquilizem.',
  },
  'relacao-emocional-com-a-alimentacao': {
    oQue: 'Excesso de peso que afeta a saúde e que, muitas vezes, está ligado à forma como se come.',
    sinais: 'Comer por impulso, ansiedade ou tristeza, e dificuldade em manter as mudanças.',
  },
  'problemas-de-comportamentos-e-escolares': {
    oQue: 'Comportamentos de crianças e adolescentes que se repetem e prejudicam a escola ou a família.',
    sinais: 'Agressividade, desafio, desatenção, impulsividade e descida das notas.',
  },
  'vicios-comportamentais': {
    oQue: 'Hábitos que se mantêm apesar das consequências, como jogo, compras, ecrãs ou trabalho.',
    sinais: 'Perda de controlo, esconder o comportamento e mal-estar quando não o faz.',
  },
  'disturbios-do-sono': {
    oQue: 'Dificuldades persistentes em dormir bem, que afetam a saúde e o dia seguinte.',
    sinais: 'Insónia, sono excessivo, acordar várias vezes e cansaço durante o dia.',
  },
  'pensamentos-e-comportamentos-suicidas': {
    oQue: 'Pensamentos sobre acabar com a vida. Têm ajuda, e falar sobre eles é um primeiro passo.',
    sinais: 'Falar em desesperança ou em ser um peso, isolar-se e mudanças bruscas de humor.',
  },
  'transtorno-de-stresse-pos-traumatico-e-trauma-emocional': {
    oQue: 'O efeito prolongado de um acontecimento traumático, vivido ou presenciado.',
    sinais: 'Recordações intrusivas, pesadelos, estado de alerta e evitar o que lembra o sucedido.',
  },
  stress: {
    oQue: 'A resposta do corpo à pressão. Quando não abranda, torna-se um problema.',
    sinais: 'Tensão, irritabilidade, sono perturbado e dificuldade em concentrar-se.',
  },
  'psicologia-infantil': {
    oQue: 'Acompanhamento de crianças e adolescentes nas emoções, no comportamento e na aprendizagem.',
    sinais: 'Mudanças de comportamento, medos, tristeza ou dificuldades na escola que persistem.',
  },
})
