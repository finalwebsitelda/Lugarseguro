import { T } from '../i18n/tr'
// Áreas de intervenção já com a página no novo formato pedido pela clínica (dezembro de 2026).
// As restantes mantêm o formato anterior até a clínica enviar os conteúdos.
// Blocos do artigo. O texto aceita **negrito**
export type Bloco =
  | { t: 'p'; texto: string }
  | { t: 'lista'; itens: string[] }
  // Frase em itálico em destaque, com apontamento dourado
  | { t: 'destaque'; texto: string }
  | { t: 'subtitulo'; texto: string }
  | { t: 'quadro'; colunas: { titulo: string; itens: string[] }[] }
  | { t: 'imagem'; src: string; alt: string }
  | { t: 'ligacao'; texto: string; to: string }
  // Caixa de fundo creme para um exercício ou recurso prático
  | { t: 'caixa'; blocos: Bloco[] }

export interface Seccao {
  titulo: string
  blocos: Bloco[]
}

export interface Pergunta {
  pergunta: string
  resposta: string
}

export interface AreaNova {
  // Fotografia do cabeçalho, se for diferente da da lista
  imagemCabecalho?: string
  // Título repartido em linhas fixas (por exemplo, em duas), quando o desenho da página o pede
  tituloEmLinhas?: string[]
  seccoes?: Seccao[]
  perguntas?: Pergunta[]
  // Frase em itálico por baixo do título
  frase: string
  intro: string
  // Última frase da introdução, em destaque
  destaque: string
  resumo: { oQue: string; manifestar: string; ajudar: string }
  // Endereços (slugs) dos temas relacionados, por ordem
  relacionadas: string[]
  // Mensagem pessoal do encerramento, um parágrafo por linha
  mensagem: string[]
}

export const areasNovas: Record<string, AreaNova> = T({
  ansiedade: {
    imagemCabecalho: '/imagens/areas/ansiedade/cabecalho.webp',
    tituloEmLinhas: ['Ansiedade e', 'preocupação excessiva'],
    seccoes: [
      {
        titulo: 'O que é a ansiedade?',
        blocos: [
          {
            t: 'p',
            texto:
              'Imagine que existe dentro de si um sistema de alarme cuja função é protegê-lo de possíveis perigos.',
          },
          {
            t: 'p',
            texto:
              'Quando identifica uma ameaça, esse alarme prepara o organismo para reagir. O coração acelera, a respiração altera-se, os músculos ficam tensos e a atenção concentra-se naquilo que poderá acontecer.',
          },
          { t: 'p', texto: 'Tudo isto faz parte de um mecanismo natural de proteção.' },
          {
            t: 'p',
            texto:
              'O problema surge quando esse alarme se torna demasiado sensível e começa a disparar mesmo em situações em que não existe um perigo imediato.',
          },
          {
            t: 'p',
            texto:
              'É como se uma parte de si estivesse permanentemente de vigia, tentando antecipar tudo aquilo que poderá correr mal.',
          },
          {
            t: 'destaque',
            texto: 'Por vezes, aquilo que procura proteger-nos acaba também por limitar a nossa liberdade.',
          },
        ],
      },
      {
        titulo: 'Quando é que a ansiedade se torna um problema?',
        blocos: [
          {
            t: 'p',
            texto:
              'Sentir ansiedade antes de uma entrevista de emprego, de um exame, de uma viagem ou de uma decisão importante é perfeitamente compreensível.',
          },
          {
            t: 'p',
            texto:
              'Contudo, quando as preocupações se tornam persistentes, difíceis de controlar ou começam a interferir com o quotidiano, merecem uma atenção especial.',
          },
          { t: 'p', texto: 'Talvez se reconheça em algumas destas situações.' },
          {
            t: 'lista',
            itens: [
              'Preocupa-se constantemente com aquilo que ainda não aconteceu.',
              'Tem dificuldade em relaxar, mesmo quando tudo parece estar bem.',
              'Sente necessidade de controlar todos os pormenores.',
              'Imagina frequentemente os piores cenários.',
              'Evita determinadas situações por receio do que poderá sentir.',
              'Sente-se cansado, mesmo depois de descansar.',
              'Tem dificuldade em desfrutar plenamente dos momentos felizes.',
            ],
          },
          {
            t: 'p',
            texto:
              'A ansiedade pode tornar-se particularmente desgastante quando ocupa o espaço que gostaríamos de dedicar à família, aos amigos, ao descanso e a nós próprios.',
          },
        ],
      },
      {
        titulo: 'Como se manifesta a ansiedade?',
        blocos: [
          {
            t: 'p',
            texto:
              'A ansiedade pode manifestar-se de diferentes formas e com diferentes intensidades. Nem todas as pessoas sentem os mesmos sintomas.',
          },
          {
            t: 'quadro',
            colunas: [
              {
                titulo: 'No corpo',
                itens: [
                  'Palpitações',
                  'Tensão muscular',
                  'Sudação',
                  'Tremores',
                  'Desconforto abdominal',
                  'Sensação de falta de ar',
                  'Alterações do sono',
                ],
              },
              {
                titulo: 'Nos pensamentos',
                itens: [
                  'Preocupação excessiva',
                  'Antecipação de problemas',
                  'Medo de perder o controlo',
                  'Pensamentos repetitivos',
                  'Dificuldade de concentração',
                  'Sensação de perigo',
                  'Medo do futuro',
                ],
              },
              {
                titulo: 'Nos comportamentos',
                itens: [
                  'Evitar determinadas situações',
                  'Procurar garantias constantes',
                  'Necessidade de controlar tudo',
                  'Isolamento',
                  'Adiamento de decisões',
                  'Verificações frequentes',
                  'Dificuldade em relaxar',
                ],
              },
            ],
          },
          {
            t: 'p',
            texto:
              'Estes sinais podem também estar associados a outras condições. A presença de sintomas físicos novos, intensos ou persistentes merece avaliação médica.',
          },
          {
            t: 'imagem',
            src: '/imagens/areas/ansiedade/mar.webp',
            alt: 'Homem de perfil a olhar o mar ao pôr do sol, com um farol ao fundo',
          },
        ],
      },
      {
        titulo: 'Porque sentimos ansiedade?',
        blocos: [
          {
            t: 'p',
            texto:
              'A ansiedade pode resultar da interação de diferentes fatores biológicos, psicológicos, emocionais e sociais.',
          },
          {
            t: 'p',
            texto:
              'Ao longo da vida, vamos construindo formas de interpretar o mundo, de nos relacionarmos com os outros e de reagirmos perante as dificuldades.',
          },
          {
            t: 'p',
            texto: 'Algumas experiências podem contribuir para que estejamos mais atentos a possíveis ameaças.',
          },
          { t: 'p', texto: 'Entre os fatores que podem influenciar a ansiedade encontram-se os seguintes.' },
          {
            t: 'lista',
            itens: [
              'Experiências emocionalmente difíceis.',
              'Perdas, separações ou mudanças importantes.',
              'Ambientes familiares ou profissionais exigentes.',
              'Excesso de responsabilidades.',
              'Perfeccionismo e autocrítica.',
              'Necessidade de aprovação.',
              'Predisposição genética e fatores de saúde.',
              'Privação de sono e hábitos de vida.',
            ],
          },
          {
            t: 'p',
            texto:
              'Por vezes, conseguimos identificar claramente o momento em que a ansiedade começou. Noutras situações, instala-se de forma gradual, quase impercetível.',
          },
          {
            t: 'destaque',
            texto:
              'Cada pessoa tem a sua história. Compreender essa história pode ajudar-nos a compreender também a sua ansiedade.',
          },
        ],
      },
      {
        titulo: 'O que acontece no nosso cérebro?',
        blocos: [
          {
            t: 'imagem',
            src: '/imagens/areas/ansiedade/cerebro.webp',
            alt: 'Ilustração artística do cérebro, em tons de verde, com pontos de luz dourada',
          },
          {
            t: 'p',
            texto:
              'O nosso cérebro está permanentemente a interpretar aquilo que acontece à nossa volta e dentro de nós, procurando identificar situações que possam representar uma ameaça.',
          },
          { t: 'p', texto: 'Neste processo participam diferentes estruturas e redes cerebrais.' },
          {
            t: 'p',
            texto:
              '**A amígdala** participa na identificação de situações emocionalmente relevantes e de possíveis ameaças.',
          },
          {
            t: 'p',
            texto: '**O hipocampo** contribui para a memória e para a contextualização das experiências que vivemos.',
          },
          {
            t: 'p',
            texto:
              '**O córtex pré-frontal** participa na tomada de decisões, na avaliação das situações e na regulação emocional.',
          },
          { t: 'p', texto: 'Estas estruturas trabalham em conjunto, numa relação complexa e dinâmica.' },
          {
            t: 'p',
            texto:
              'Por vezes, basta imaginar uma situação preocupante para que o organismo comece a reagir fisicamente, mesmo antes de essa situação acontecer.',
          },
          {
            t: 'p',
            texto: 'É por isso que um pensamento sobre o futuro pode provocar uma sensação de desconforto no presente.',
          },
          {
            t: 'p',
            texto:
              'O cérebro possui também uma capacidade extraordinária de aprendizagem e adaptação, conhecida como **neuroplasticidade**.',
          },
          {
            t: 'p',
            texto:
              'Ao longo da vida, novas experiências e aprendizagens podem contribuir para desenvolver formas diferentes de interpretar e responder às situações que nos preocupam.',
          },
          {
            t: 'destaque',
            texto:
              'Se o nosso cérebro tem a capacidade de aprender, também tem a capacidade de desenvolver novas formas de responder aos desafios da vida.',
          },
        ],
      },
      {
        titulo: 'O que pode fazer no seu dia a dia?',
        blocos: [
          { t: 'p', texto: 'Existem pequenos cuidados que podem contribuir para o seu equilíbrio emocional.' },
          {
            t: 'lista',
            itens: [
              'Reserve diariamente algum tempo para si.',
              'Procure manter horários regulares de sono.',
              'Pratique atividade física adequada às suas capacidades.',
              'Modere o consumo de cafeína e de bebidas estimulantes.',
              'Passe algum tempo em contacto com a natureza.',
              'Partilhe aquilo que sente com alguém da sua confiança.',
              'Aprenda a reconhecer e a respeitar os seus limites.',
              'Procure distinguir aquilo que pode controlar daquilo que não depende de si.',
            ],
          },
          {
            t: 'caixa',
            blocos: [
              { t: 'subtitulo', texto: 'Um pequeno exercício para regressar ao presente' },
              {
                t: 'p',
                texto:
                  'Sempre que sentir que os seus pensamentos estão demasiado concentrados no futuro, experimente fazer uma pequena pausa.',
              },
              { t: 'p', texto: 'Observe à sua volta e identifique, tranquilamente, as seguintes sensações.' },
              {
                t: 'lista',
                itens: [
                  '**5 coisas** que consegue ver.',
                  '**4 coisas** que consegue sentir através do toque.',
                  '**3 sons** que consegue ouvir.',
                  '**2 aromas** que consegue identificar.',
                  '**1 sabor** que consegue reconhecer.',
                ],
              },
              { t: 'p', texto: 'Faça-o ao seu ritmo, sem se obrigar a encontrar todas as sensações.' },
              {
                t: 'p',
                texto:
                  'Este exercício pode ajudá-lo a orientar a atenção para o momento presente. Se lhe causar desconforto, interrompa-o.',
              },
            ],
          },
          {
            t: 'destaque',
            texto: 'Neste momento, não precisa de resolver toda a sua vida. Permita-se simplesmente estar aqui.',
          },
        ],
      },
      {
        titulo: 'Como podemos ajudar no Lugar Seguro?',
        blocos: [
          {
            t: 'imagem',
            src: '/imagens/especialidade-psicologia.webp',
            alt: 'Carlos Castro a conversar com uma pessoa em consulta',
          },
          { t: 'subtitulo', texto: 'No Lugar Seguro, começamos por ouvi-lo.' },
          {
            t: 'p',
            texto:
              'Queremos conhecer a sua história, compreender aquilo que sente e perceber de que forma a ansiedade está a interferir com a sua vida.',
          },
          {
            t: 'p',
            texto:
              'Cada pessoa vive a ansiedade de uma forma diferente. Por isso, o acompanhamento deverá respeitar as suas necessidades, os seus objetivos, as suas experiências e o seu ritmo.',
          },
          { t: 'p', texto: 'Ao longo deste percurso, poderá trabalhar diferentes dimensões.' },
          {
            t: 'lista',
            itens: [
              'Compreender os fatores que desencadeiam e mantêm a ansiedade.',
              'Identificar padrões de pensamento e comportamento.',
              'Desenvolver estratégias de regulação emocional.',
              'Aprender a lidar com a incerteza.',
              'Trabalhar a autoestima e a autoconfiança.',
              'Desenvolver uma relação mais tranquila consigo próprio.',
              'Recuperar progressivamente atividades que deixou de realizar por medo.',
            ],
          },
          { t: 'subtitulo', texto: 'A Psicologia' },
          {
            t: 'p',
            texto:
              'O acompanhamento psicológico pode ajudar a compreender a relação entre pensamentos, emoções e comportamentos, desenvolvendo estratégias para lidar com a ansiedade e com as situações que a desencadeiam.',
          },
          {
            t: 'p',
            texto:
              'As consultas de Psicologia são realizadas por psicólogos independentes, devidamente habilitados, que desenvolvem a sua atividade nas instalações do Lugar Seguro.',
          },
          { t: 'ligacao', texto: 'Conhecer a Psicologia', to: '/especialidades/psicologia' },
          { t: 'subtitulo', texto: 'A Hipnose Clínica' },
          {
            t: 'p',
            texto:
              'Quando adequada, a Hipnose Clínica poderá ser considerada uma abordagem complementar, recorrendo à atenção focada, à imaginação e à sugestão terapêutica para explorar recursos pessoais e trabalhar determinadas respostas emocionais.',
          },
          {
            t: 'p',
            texto:
              'A sua utilização é sempre ajustada à pessoa, respeitando a sua vontade e autonomia, sem substituir os cuidados psicológicos ou médicos de que possa necessitar.',
          },
          { t: 'ligacao', texto: 'Conhecer a Hipnose Clínica', to: '/especialidades/hipnose-clinica' },
        ],
      },
      {
        titulo: 'Quando procurar ajuda?',
        blocos: [
          {
            t: 'p',
            texto: 'Não precisa de esperar que a ansiedade se torne insuportável para procurar acompanhamento.',
          },
          {
            t: 'p',
            texto:
              'Pode fazê-lo sempre que sentir que as preocupações estão a ocupar demasiado espaço na sua vida, que começou a evitar situações importantes ou que já não consegue encontrar a tranquilidade que gostaria de sentir.',
          },
          {
            t: 'p',
            texto:
              'Também pode procurar ajuda simplesmente porque deseja compreender-se melhor e aprender a cuidar de si.',
          },
          {
            t: 'destaque',
            texto: 'Pedir ajuda é reconhecer que também merece receber o cuidado que tantas vezes oferece aos outros.',
          },
        ],
      },
    ],
    perguntas: [
      {
        pergunta: 'É possível deixar de sentir ansiedade?',
        resposta:
          'A ansiedade faz parte da experiência humana e desempenha uma função de proteção. O objetivo do acompanhamento é ajudá-lo a lidar com ela de forma mais equilibrada, reduzindo o sofrimento e as limitações que possa provocar.',
      },
      {
        pergunta: 'A ansiedade pode provocar sintomas físicos?',
        resposta:
          'Sim. Pode manifestar-se através de palpitações, tensão muscular, alterações digestivas, tremores, tonturas e outras sensações físicas. É importante considerar também possíveis causas médicas.',
      },
      {
        pergunta: 'Posso sentir ansiedade sem existir um motivo aparente?',
        resposta:
          'Sim. Nem sempre conseguimos identificar imediatamente aquilo que desencadeia uma resposta de ansiedade. Diferentes fatores podem contribuir para o seu aparecimento.',
      },
      {
        pergunta: 'Qual é a diferença entre ansiedade e um ataque de pânico?',
        resposta:
          'A ansiedade pode manifestar-se de forma gradual e prolongada. Um ataque de pânico caracteriza-se por um aumento súbito de medo ou desconforto intenso, que atinge o seu pico em poucos minutos.',
      },
      {
        pergunta: 'É necessário tomar medicação?',
        resposta:
          'Depende da situação e da avaliação realizada por um médico. Algumas pessoas beneficiam de acompanhamento psicológico, enquanto outras poderão necessitar também de tratamento farmacológico. Qualquer alteração da medicação deverá ser orientada pelo médico responsável.',
      },
      {
        pergunta: 'A hipnose clínica pode ajudar na ansiedade?',
        resposta:
          'Em determinadas situações, poderá ser considerada como complemento de outras intervenções. A sua adequação deve ser avaliada individualmente, tendo em consideração as necessidades da pessoa e a evidência disponível.',
      },
      {
        pergunta: 'Quantas consultas são necessárias?',
        resposta:
          'Cada pessoa tem a sua história, as suas necessidades e o seu ritmo de mudança. A duração do acompanhamento depende de vários fatores e deverá ser avaliada ao longo do processo.',
      },
      {
        pergunta: 'As consultas podem ser realizadas online?',
        resposta:
          'Sim. Sempre que adequado, poderá optar pelo acompanhamento online ou pelas consultas presenciais nas clínicas do Porto e de Paredes.',
      },
    ],
    frase: 'Quando a mente vive no amanhã, torna-se difícil desfrutar do hoje.',
    intro:
      'Sente que está constantemente a antecipar problemas, mesmo quando aparentemente está tudo bem? Tem dificuldade em desligar os pensamentos, relaxar ou simplesmente desfrutar do momento presente?',
    destaque:
      'Talvez esteja na altura de compreender melhor aquilo que se passa consigo e de descobrir outras formas de viver com maior tranquilidade.',
    resumo: {
      oQue: 'A ansiedade é uma resposta natural do organismo perante situações de incerteza, preocupação ou possível perigo. Pode tornar-se problemática quando é demasiado intensa, persistente ou interfere com a qualidade de vida.',
      manifestar:
        'Preocupações constantes, pensamentos difíceis de controlar, tensão muscular, palpitações, alterações do sono, irritabilidade e dificuldade em relaxar ou concentrar-se.',
      ajudar:
        'Procuramos compreender a sua história, identificar os fatores que contribuem para a ansiedade e ajudá-lo a desenvolver estratégias para lidar com os pensamentos, as emoções e as sensações físicas.',
    },
    relacionadas: ['transtorno-de-panico-e-ataques-de-panico', 'stress', 'disturbios-do-sono', 'fobias', 'depressao'],
    mensagem: [
      'Talvez tenha passado demasiado tempo a tentar controlar tudo aquilo que poderá acontecer amanhã, esquecendo-se de viver aquilo que está a acontecer hoje.',
      'Não precisa de ter todas as respostas, nem de resolver tudo de uma só vez.',
      'Permita-se parar, respirar e cuidar de si.',
      'E, se precisar de companhia nesse caminho, terei muito gosto em caminhar consigo.',
    ],
  },
})
