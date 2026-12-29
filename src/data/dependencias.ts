import type { PaginaDedicada } from './paginaDedicada'

import { T } from '../i18n/tr'
// Textos da página «Dependências e comportamentos difíceis de controlar» (/areas-de-intervencao/vicios-comportamentais,
// antes «Dependências comportamentais»), página 18 enviada pelo Dr. Carlos Castro em dezembro de 2026
export const dependencias: PaginaDedicada = T({
  slug: 'vicios-comportamentais',
  titulo: 'Dependências e comportamentos difíceis de controlar',
  imagemAbertura: '/imagens/dependencias/abertura-pausa-janela.webp',
  posicaoImagem: '50% 35%',
  imagemEncerramento: '/imagens/dependencias/encerramento-caminho-mar.webp',
  abertura: {
    frase: 'Quando aquilo que começou por proporcionar prazer ou alívio começa a retirar-lhe a liberdade…',
    paragrafos: [
      'Já prometeu a si próprio que seria a última vez?',
      'Já tentou parar e acabou por voltar a fazer exatamente aquilo que desejava evitar?',
      'Sente que determinados comportamentos estão a ocupar demasiado espaço na sua vida?',
      'Por vezes, sente vergonha, culpa ou arrependimento depois de os repetir?',
      'Talvez já se tenha perguntado inúmeras vezes…',
      '_«Porque é que continuo a fazer isto, mesmo sabendo que me faz mal?»_',
      'Compreender aquilo que acontece dentro de si pode ser um dos primeiros passos para recuperar a capacidade de escolher.',
      '**É possível encontrar outros caminhos.**',
    ],
    botao: 'Marcar consulta',
    botaoMarcar: true,
    destinoBotao: '',
    atalho: { texto: 'Compreender o ciclo', destino: 'O ciclo que parece repetir-se' },
  },
  resumo: [
    {
      titulo: 'O que são',
      texto:
        'Comportamentos que se tornam progressivamente difíceis de controlar e que, apesar das consequências negativas, continuam a repetir-se, podendo interferir com o bem-estar e a qualidade de vida.',
    },
    {
      titulo: 'Sinais comuns',
      texto:
        'Perda de controlo, tentativas repetidas de parar, preocupação constante, dificuldade em estabelecer limites, sentimentos de culpa e consequências pessoais, familiares, profissionais ou financeiras.',
    },
    {
      titulo: 'Como ajudamos',
      texto:
        'Procuramos compreender os fatores emocionais e comportamentais envolvidos, desenvolver estratégias de autorregulação e apoiar a recuperação da autonomia e da liberdade de escolha.\n<<Apostas e jogo online · Como pedir a autoexclusão|#autoexclusao-do-jogo-online>>',
    },
  ],
  seccoes: [
    {
      titulo: 'Quando o prazer começa a transformar-se numa necessidade',
      blocos: [
        {
          t: 'p',
          texto: 'Todos procuramos experiências que nos proporcionem prazer, satisfação, segurança ou alívio.',
        },
        {
          t: 'p',
          texto:
            'É natural procurarmos momentos que nos ajudem a descansar, a esquecer temporariamente as preocupações ou a sentirmo-nos melhor.',
        },
        {
          t: 'p',
          texto:
            'Contudo, em determinadas circunstâncias, uma atividade inicialmente agradável pode começar a ocupar um espaço cada vez maior na nossa vida.',
        },
        {
          t: 'p',
          texto:
            'O que era ocasional torna-se frequente.\nO que era uma escolha começa a parecer uma necessidade.\nO que proporcionava prazer pode começar a provocar sofrimento.',
        },
        {
          t: 'p',
          texto:
            'E, mesmo reconhecendo as consequências, podemos sentir uma enorme dificuldade em interromper esse comportamento.',
        },
        { t: 'p', texto: 'É nesse momento que importa compreender o que está a acontecer.' },
        { t: 'p', texto: 'Sem julgamentos.\nSem rótulos.\nSem vergonha.' },
        {
          t: 'quadro',
          texto:
            'Por vezes, aquilo que repetimos é também uma tentativa de encontrar alívio para aquilo que ainda não conseguimos compreender.',
        },
      ],
    },
    {
      titulo: 'O ciclo que parece repetir-se',
      blocos: [
        {
          t: 'p',
          texto:
            'Imagine que chega a casa depois de um dia difícil. Decide passar uns minutos ao telemóvel. Quando volta a olhar para o relógio, já é madrugada. Dorme pouco e, no dia seguinte, sente ainda mais necessidade de desligar.',
        },
        {
          t: 'ciclo',
          etapas: [
            {
              titulo: '01 — Desconforto emocional',
              curto: 'Desconforto',
              texto: 'Ansiedade, tensão, solidão, frustração, tristeza, cansaço ou aborrecimento.',
            },
            {
              titulo: '02 — Vontade ou impulso',
              curto: 'Impulso',
              texto:
                'Surge o desejo de realizar determinado comportamento, acompanhado pela expectativa de prazer ou alívio.',
            },
            {
              titulo: '03 — Comportamento',
              curto: 'Ação',
              texto: 'A pessoa acaba por realizar aquilo que, muitas vezes, tinha decidido evitar.',
            },
            {
              titulo: '04 — Prazer ou alívio temporário',
              curto: 'Alívio',
              texto: 'Durante algum tempo, existe uma sensação de satisfação, distração ou redução da tensão.',
            },
            {
              titulo: '05 — Consequências emocionais',
              curto: 'Consequências',
              texto: 'Podem surgir culpa, vergonha, preocupação, arrependimento ou novas dificuldades.',
            },
          ],
        },
        { t: 'p', texto: 'E esse desconforto pode voltar a alimentar o início do ciclo.' },
        {
          t: 'p',
          texto:
            'Nem todas as pessoas vivem este processo da mesma forma. Compreender o próprio padrão pode ajudar a identificar os momentos em que é possível introduzir uma mudança.',
        },
        { t: 'p', texto: '**O ciclo pode ser interrompido.**' },
      ],
    },
    {
      titulo: 'Quando determinados comportamentos começam a ocupar demasiado espaço',
      blocos: [
        {
          t: 'p',
          texto:
            'Nem todas estas situações correspondem a uma dependência clínica. O impacto na sua vida e a dificuldade em escolher quando parar merecem atenção.',
        },
        {
          t: 'acordeoes',
          itens: [
            {
              titulo: 'Jogos de azar e apostas',
              texto:
                'A necessidade crescente de apostar, a tentativa de recuperar o dinheiro perdido, a dificuldade em parar e a ocultação das perdas podem comprometer profundamente a estabilidade emocional, familiar e financeira.\n\n<<Conhecer as opções de autoexclusão|#autoexclusao-do-jogo-online>>',
            },
            {
              titulo: 'Videojogos e jogos online',
              texto:
                'Os videojogos podem ser uma fonte de diversão, aprendizagem e convívio. Merecem atenção quando passam a ter prioridade sobre o sono, os estudos, o trabalho, as relações ou outras atividades importantes.',
            },
            {
              titulo: 'Telemóvel, internet e redes sociais',
              texto:
                'A necessidade constante de verificar mensagens, acompanhar notificações, procurar aprovação ou permanecer ligado pode interferir com o descanso, a concentração e a presença nas relações pessoais.',
            },
            {
              titulo: 'Compras e gastos compulsivos',
              texto:
                'Comprar pode proporcionar uma sensação momentânea de entusiasmo, recompensa ou satisfação emocional. Quando se torna difícil controlar os gastos, podem surgir dificuldades financeiras, conflitos e sentimentos de culpa.',
            },
            {
              titulo: 'Comportamentos sexuais e consumo de pornografia',
              texto:
                'A sexualidade faz parte da experiência humana. Contudo, quando determinados comportamentos se tornam persistentemente difíceis de controlar e provocam consequências significativas, pode ser importante procurar ajuda.\n\nA frequência ou o desconforto resultante exclusivamente de julgamentos morais não são suficientes para estabelecer um diagnóstico.',
            },
            {
              titulo: 'Trabalho excessivo',
              texto:
                'A necessidade constante de produzir, alcançar resultados ou demonstrar valor pode dificultar o descanso e comprometer a saúde, os afetos e a vida familiar.\n\nPor vezes, parar torna-se mais difícil do que continuar a trabalhar.',
            },
            {
              titulo: 'Exercício físico excessivo',
              texto:
                'Uma atividade habitualmente promotora de saúde pode tornar-se problemática quando é praticada de forma rígida, apesar de lesões, exaustão ou sofrimento emocional, ou quando descansar provoca sentimentos intensos de culpa.',
            },
            {
              titulo: 'Relação emocional com a alimentação',
              texto:
                'A alimentação também pode ser utilizada como forma de procurar conforto ou gerir emoções difíceis.\n\nPela especificidade destas situações, disponibilizamos informação própria.\n\n<<Relação emocional com a alimentação|/areas-de-intervencao/relacao-emocional-com-a-alimentacao>>\n<<Perturbações do comportamento alimentar|/areas-de-intervencao/disturbios-alimentares>>',
            },
          ],
        },
      ],
    },
    {
      titulo: 'O que estará a tentar encontrar?',
      destaque: true,
      blocos: [
        { t: 'p', texto: 'Talvez procure alguns minutos de tranquilidade.' },
        { t: 'p', texto: 'Talvez procure esquecer uma preocupação.' },
        { t: 'p', texto: 'Talvez procure sentir-se desejado, valorizado ou reconhecido.' },
        { t: 'p', texto: 'Talvez procure preencher momentos de solidão.' },
        {
          t: 'p',
          texto: 'Talvez procure uma sensação de entusiasmo numa vida que se tornou demasiado previsível.',
        },
        { t: 'p', texto: 'Talvez procure descansar de uma realidade que lhe exige demasiado.' },
        { t: 'p', texto: 'Ou talvez procure, simplesmente, deixar de sentir alguma coisa que lhe dói.' },
        {
          t: 'p',
          texto:
            'Cada pessoa tem a sua história. E nem todos os comportamentos têm a mesma origem ou desempenham a mesma função.',
        },
        { t: 'p', texto: 'Mas há perguntas que podem ajudar-nos a compreender melhor aquilo que acontece.' },
        {
          t: 'p',
          texto:
            '_O que sinto antes de o fazer?\nO que encontro naquele momento?\nO que sinto depois?\nDe que outras formas poderia cuidar dessa necessidade?_',
        },
        {
          t: 'quadro',
          texto: 'Compreender aquilo que procura pode ajudá-lo a descobrir novas formas de o encontrar.',
        },
      ],
    },
    {
      titulo: 'O cérebro, os hábitos e a procura de recompensa',
      blocos: [
        {
          t: 'p',
          texto:
            'O cérebro possui mecanismos naturais de aprendizagem e recompensa que nos ajudam a reconhecer e repetir experiências que consideramos agradáveis ou importantes.',
        },
        {
          t: 'p',
          texto:
            'A dopamina participa, entre outras funções, nos processos de motivação, aprendizagem e antecipação de recompensas.',
        },
        {
          t: 'p',
          texto:
            'Quando determinados comportamentos são repetidamente associados ao prazer ou ao alívio emocional, podem desenvolver-se hábitos cada vez mais automáticos.',
        },
        {
          t: 'p',
          texto:
            'Com o tempo, determinados lugares, emoções, horários ou situações podem despertar uma vontade intensa de repetir esses comportamentos.',
        },
        {
          t: 'p',
          texto:
            'A capacidade de autorregulação pode também ser influenciada pelo stress, pelo cansaço, pelo sono e pelo estado emocional.',
        },
        {
          t: 'p',
          texto:
            'O cérebro mantém capacidade de aprendizagem e adaptação ao longo da vida. Essa capacidade, conhecida como neuroplasticidade, permite desenvolver novas aprendizagens, novas estratégias e novas formas de responder às situações do quotidiano.',
        },
        { t: 'p', texto: '**Aquilo que aprendemos a repetir também pode ser trabalhado e transformado.**' },
      ],
    },
    {
      titulo: 'Quando procurar ajuda?',
      blocos: [
        { t: 'p', texto: 'Pode ser importante procurar acompanhamento quando…' },
        {
          t: 'pontos',
          itens: [
            'Já tentou reduzir ou interromper um comportamento sem conseguir.',
            'Dedica cada vez mais tempo a determinada atividade.',
            'Esconde ou minimiza aquilo que faz.',
            'Sente ansiedade ou irritabilidade quando tenta parar.',
            'Compromete o sono, a saúde ou o descanso.',
            'Começa a afastar-se das pessoas de quem gosta.',
            'Surgem dificuldades financeiras ou profissionais.',
            'Continua a repetir o comportamento apesar das consequências.',
            'Sente que perdeu a liberdade de escolher.',
          ],
        },
        {
          t: 'p',
          texto:
            'Não precisa de esperar que as consequências se tornem mais graves. Pode procurar ajuda assim que reconhecer que alguma coisa deixou de estar bem.',
        },
        { t: 'botao', texto: 'Falar connosco' },
      ],
    },
    {
      titulo: 'Quando é alguém que amamos…',
      blocos: [
        {
          t: 'p',
          texto: 'Quem vive ao lado de uma pessoa que enfrenta uma dependência também pode sofrer profundamente.',
        },
        {
          t: 'p',
          texto:
            'As promessas que se repetem.\nAs mentiras ou os silêncios.\nAs dificuldades financeiras.\nA perda de confiança.\nO medo de que tudo volte a acontecer.',
        },
        {
          t: 'p',
          texto:
            'É natural que surjam sentimentos contraditórios de amor, preocupação, tristeza, revolta e impotência.',
        },
        {
          t: 'p',
          texto:
            'Apoiar alguém também implica aprender a estabelecer limites, proteger o próprio bem-estar e reconhecer aquilo que está ou não ao nosso alcance.',
        },
        {
          t: 'p',
          texto:
            'Não tem de resolver tudo sozinho. Também pode procurar ajuda para compreender como lidar com esta situação.',
        },
        {
          t: 'quadro',
          texto: 'Pode amar profundamente alguém e, ao mesmo tempo, reconhecer que também precisa de se proteger.',
        },
      ],
    },
    {
      titulo: 'Você é muito mais do que aquilo que faz',
      destaque: true,
      blocos: [
        {
          t: 'p',
          texto:
            'Há uma diferença entre reconhecer um comportamento que precisa de mudar e permitir que esse comportamento defina toda a sua identidade.',
        },
        {
          t: 'p',
          texto:
            'Continua a ser uma pessoa com uma história, qualidades, sonhos, capacidades e possibilidades de transformação.',
        },
        { t: 'p', texto: 'Pode assumir a responsabilidade pelas suas escolhas sem deixar de se tratar com dignidade.' },
        { t: 'p', texto: 'Pode reconhecer os seus erros sem desistir de si.' },
        { t: 'p', texto: 'E pode aprender a construir uma relação diferente consigo próprio.' },
        {
          t: 'quadro',
          texto:
            '«A verdadeira liberdade começa quando voltamos a ter a possibilidade de escolher, em vez de simplesmente repetir.» — Carlos Castro',
        },
      ],
    },
    {
      titulo: 'Como podemos ajudar no Lugar Seguro?',
      blocos: [
        { t: 'subtitulo', texto: '01 — Compreender a história e o comportamento' },
        {
          t: 'p',
          texto:
            'Explorar as circunstâncias, os padrões de repetição, as emoções e as necessidades que podem estar associados ao comportamento.',
        },
        { t: 'subtitulo', texto: '02 — Identificar os fatores desencadeantes' },
        {
          t: 'p',
          texto:
            'Reconhecer situações, pensamentos, emoções e contextos que aumentam a vulnerabilidade e dificultam a capacidade de escolha.',
        },
        { t: 'subtitulo', texto: '03 — Desenvolver novas estratégias' },
        {
          t: 'p',
          texto:
            'Trabalhar a regulação emocional, a gestão dos impulsos, a tolerância à frustração, a resolução de problemas e a construção de alternativas mais saudáveis.',
        },
        { t: 'subtitulo', texto: '04 — Hipnose Clínica' },
        {
          t: 'p',
          texto:
            'Quando adequada e com o consentimento da pessoa, poderá ser utilizada como recurso complementar no trabalho emocional, na gestão da ansiedade e no desenvolvimento de recursos internos.',
        },
        { t: 'subtitulo', texto: '05 — Prevenir recaídas e consolidar mudanças' },
        {
          t: 'p',
          texto:
            'Desenvolver estratégias para enfrentar situações de maior vulnerabilidade, reconhecer sinais de alerta e reforçar progressivamente a autonomia.',
        },
        {
          t: 'p',
          texto:
            'Sempre que necessário, recomendamos a articulação com profissionais de saúde e serviços especializados em comportamentos aditivos e dependências.',
        },
      ],
    },
    {
      titulo: 'E se voltar a acontecer?',
      destaque: true,
      blocos: [
        { t: 'p', texto: 'Talvez já tenha conseguido parar durante algum tempo.' },
        { t: 'p', texto: 'Dias, semanas ou até meses.' },
        {
          t: 'p',
          texto:
            'E, depois de voltar a repetir aquele comportamento, tenha sentido que perdeu tudo aquilo que tinha conquistado.',
        },
        { t: 'p', texto: 'Mas uma recaída não apaga as aprendizagens que realizou.' },
        {
          t: 'p',
          texto:
            'Pode ser uma oportunidade para compreender aquilo que ainda precisa de ser trabalhado, rever estratégias e reforçar o apoio necessário.',
        },
        { t: 'p', texto: 'É importante reconhecer as consequências, assumir responsabilidades e procurar ajuda.' },
        { t: 'p', texto: 'Sem transformar um momento de dificuldade numa condenação de si próprio.' },
        { t: 'quadro', texto: 'Pode recomeçar.' },
        {
          t: 'p',
          texto: 'E, desta vez, pode fazê-lo com mais conhecimento sobre si e com o apoio de que necessita.',
        },
      ],
    },
    {
      titulo: 'Autoexclusão do jogo online',
      destaque: true,
      blocos: [
        {
          t: 'p',
          texto:
            'Em Portugal, é possível solicitar a autoexclusão dos jogos e apostas online através do Serviço de Regulação e Inspeção de Jogos.',
        },
        {
          t: 'p',
          texto:
            'Quando solicitada através da plataforma oficial, esta medida abrange todos os operadores de jogo online licenciados em Portugal.',
        },
        {
          t: 'p',
          texto:
            '<<Consultar as opções oficiais de autoexclusão ↗|https://www.srij.turismodeportugal.pt/pt/sos-jogadores/autoexclusao-e-proibicao>>',
        },
      ],
    },
  ],
  perguntas: [
    {
      pergunta: 'Qual é a diferença entre um hábito e uma dependência?',
      resposta:
        'A dificuldade em controlar o comportamento, a prioridade que passa a assumir e a sua continuidade apesar de consequências negativas são aspetos importantes a avaliar.',
    },
    {
      pergunta: 'Uma dependência é uma questão de falta de força de vontade?',
      resposta:
        'As dependências envolvem diferentes fatores biológicos, psicológicos e sociais. A motivação é importante, mas pode ser necessário desenvolver estratégias específicas e receber acompanhamento especializado.',
    },
    {
      pergunta: 'É sempre necessário abandonar completamente o comportamento?',
      resposta:
        'Depende do comportamento, da gravidade e dos riscos envolvidos. Em determinadas situações, a abstinência pode ser necessária. Noutras, poderá trabalhar-se uma utilização mais equilibrada.',
    },
    {
      pergunta: 'A Hipnose Clínica pode ajudar?',
      resposta:
        'Poderá ser considerada como recurso complementar, quando clinicamente adequada, integrada num plano de acompanhamento individualizado. Não substitui o tratamento especializado das dependências.',
    },
    {
      pergunta: 'Posso procurar ajuda mesmo que a pessoa da minha família não queira mudar?',
      resposta:
        'Sim. O acompanhamento pode ajudá-lo a compreender a situação, estabelecer limites e proteger o seu equilíbrio emocional.',
    },
    {
      pergunta: 'Uma recaída significa que o tratamento falhou?',
      resposta:
        'Não necessariamente. É importante avaliar o que aconteceu, ajustar o acompanhamento e reforçar os recursos necessários para continuar o processo de mudança.',
    },
  ],
  citacaoFinal: { texto: 'Da repetição à consciência.\nDa consciência à escolha.\nDa escolha à liberdade.' },
  nota: 'Esta informação não substitui uma avaliação individual. Os resultados do acompanhamento variam de pessoa para pessoa. Não altere nem interrompa a medicação sem falar com o médico que a prescreveu.',
  encerramento: {
    sobreImagem: true,
    textoAEsquerda: true,
    italico: [
      'Talvez já tenha prometido a si próprio, tantas vezes, que iria mudar.',
      'Talvez já tenha sentido que perdeu a confiança nas suas próprias promessas.',
      'Mas dentro de si continua a existir alguém que deseja viver de outra forma.',
      'Alguém que deseja voltar a escolher.\nVoltar a sentir.\nVoltar a estar presente na sua própria vida.',
      'Não precisa de percorrer todo o caminho hoje.',
      'Pode começar por um pequeno passo.\nE depois outro…',
    ],
    destaque: 'Até voltar a sentir aquilo de que talvez tenha tantas saudades.\nA liberdade de ser…',
    palavra: 'Você.',
    palavraDepoisDoDestaque: true,
    fecho: 'Esperamos por Si… com o Sorriso de Sempre!',
  },
  relacionadas: ['ansiedade', 'stress', 'depressao', 'relacao-emocional-com-a-alimentacao'],
  relacionadasRecolhidas: true,
})
