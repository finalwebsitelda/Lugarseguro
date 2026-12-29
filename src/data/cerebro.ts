import type { PaginaDedicada } from './paginaDedicada'

import { T } from '../i18n/tr'
// Textos da página «Saúde cerebral e desempenho cognitivo» (/areas-de-intervencao/otimizacao-do-cerebro-e-desempenho-maximo), enviados pelo Dr. Carlos Castro em dezembro de 2026
export const cerebro: PaginaDedicada = T({
  slug: 'otimizacao-do-cerebro-e-desempenho-maximo',
  titulo: 'Saúde cerebral e desempenho cognitivo',
  imagemAbertura: '/imagens/cerebro/abertura-arvore.webp',
  posicaoImagem: '60% 50%',
  imagemEncerramento: '/imagens/cerebro/encerramento-lago.webp',
  abertura: {
    frase: 'Passamos a vida a exigir tanto do nosso cérebro. Quanto tempo dedicamos a cuidar dele?',
    paragrafos: [
      'Chega ao fim de uma página e percebe que não reteve uma palavra. Volta ao início. A meio do parágrafo, já está a pensar na conversa de ontem e no que falta fazer amanhã.',
      'Talvez lhe seja familiar esta sensação de estar em vários lugares ao mesmo tempo, sem conseguir estar inteiramente em nenhum.',
      'No Lugar Seguro, procuramos compreender consigo o que tem ocupado a sua atenção e o que pode ajudar a recuperar espaço para pensar, decidir e descansar.',
    ],
    botao: 'Fazer uma pausa de cinco minutos',
    destinoBotao: 'Cinco minutos para estar presente',
    atalho: { texto: 'Como podemos ajudar?', destino: 'Como podemos ajudar no Lugar Seguro?' },
  },
  resumo: [
    {
      titulo: 'O que pode estar a sentir',
      texto: 'Custa-lhe manter a concentração, recordar recados, organizar tarefas ou desligar ao fim do dia.',
    },
    {
      titulo: 'Por onde começar',
      texto:
        'Repare em que momentos sente mais dificuldade e no que muda depois de uma noite descansada ou de uma manhã com menos interrupções.',
    },
    {
      titulo: 'Quando procurar ajuda',
      texto:
        'Se os esquecimentos persistem, se agravam ou interferem com a sua autonomia, fale com o médico de família.',
    },
  ],
  seccoes: [
    {
      titulo: 'O que é a saúde cerebral?',
      blocos: [
        {
          t: 'p',
          texto:
            'Pense no que acontece quando prepara um jantar para amigos. Recorda-se de quem prefere peixe, calcula quando deve ligar o forno e muda de planos quando descobre que falta um ingrediente.',
        },
        {
          t: 'p',
          texto:
            'Numa só tarefa, usa a memória, a atenção, o planeamento e a capacidade de se adaptar. A saúde cerebral também se reflete na forma como aprende, gere as emoções e se relaciona com os outros.',
        },
      ],
    },
    {
      titulo: 'Quando a mente dá sinais de cansaço',
      blocos: [
        {
          t: 'p',
          texto:
            'Ao fim de um dia exigente, até escolher o que fazer para o jantar pode parecer complicado. Talvez reconheça outros momentos assim.',
        },
        {
          t: 'pontos',
          itens: [
            'Perde o fio à conversa ou custa-lhe encontrar a palavra que procura.',
            'Começa várias tarefas e tem dificuldade em terminar uma.',
            'Sente a cabeça enevoada e demora mais tempo a tomar decisões.',
            'Irrita-se com pequenas interrupções e continua a pensar no trabalho quando se deita.',
          ],
        },
        {
          t: 'p',
          texto:
            'Estas experiências podem ter várias causas. Se notar uma mudança, registe um exemplo concreto, quando começou e como interfere com o seu dia. Essa informação pode ser útil numa consulta.',
        },
      ],
    },
    {
      titulo: 'O cérebro também sente o que vivemos',
      blocos: [
        {
          t: 'p',
          texto:
            'Alguém lhe diz a hora de um encontro enquanto espera uma notícia importante. Mais tarde, lembra-se da conversa, mas não da hora.',
        },
        {
          t: 'p',
          texto:
            'Por vezes, a dificuldade começa no momento em que recebe a informação. Se a sua atenção estava presa à preocupação, pode ter registado apenas parte do que ouviu.',
        },
        {
          t: 'p',
          texto:
            'O stress, a ansiedade e as noites mal dormidas podem afetar a concentração e a memória. Vale a pena perceber o que está a acontecer na sua vida e considerar também outras causas.',
        },
      ],
    },
    {
      titulo: 'Neuroplasticidade e a capacidade de continuar a aprender',
      blocos: [
        {
          t: 'p',
          texto:
            'Recorda-se da primeira vez que tentou tocar uma música? Talvez tivesse de olhar para os dedos a cada nota. Com a prática, começou a ouvir a melodia inteira enquanto tocava.',
        },
        {
          t: 'p',
          texto:
            'Chamamos neuroplasticidade à capacidade do sistema nervoso de se adaptar com a experiência. Ao longo da vida, podemos continuar a aprender. O ritmo varia de pessoa para pessoa e depende também da tarefa e das condições em que a praticamos.',
        },
        {
          t: 'p',
          texto:
            'Escolha algo que tenha vontade de aprender. Pode ser o primeiro acorde de uma canção ou meia dúzia de palavras numa língua nova. Comece por uma parte pequena à qual lhe apeteça voltar amanhã.',
        },
      ],
    },
    {
      titulo: 'Sete pilares para cuidar da saúde cerebral',
      blocos: [
        {
          t: 'p',
          texto:
            'No Lugar Seguro, propomos sete pontos de partida. Escolha um que faça sentido para si nesta fase da vida.',
        },
        {
          t: 'cartoes',
          cartoes: [
            { titulo: 'Sono', texto: 'Escolha uma hora de acordar que consiga manter na maioria dos dias.' },
            {
              titulo: 'Movimento',
              texto: 'Reserve tempo para uma atividade física de que goste, adaptada às suas capacidades.',
            },
            {
              titulo: 'Alimentação',
              texto:
                'Planeie uma refeição variada e reserve tempo para a saborear. Lembre-se de beber água ao longo do dia.',
            },
            {
              titulo: 'Emoções',
              texto: 'Quando der por si a pensar no mesmo assunto, escreva o que o preocupa e o que pode fazer hoje.',
            },
            {
              titulo: 'Aprendizagem',
              texto: 'Volte a algo que sempre quis experimentar. Dedique-lhe alguns minutos com regularidade.',
            },
            { titulo: 'Relações', texto: 'Combine um café ou uma chamada com alguém de quem sente saudades.' },
            {
              titulo: 'Propósito',
              texto:
                'Que atividade lhe dá a sensação de que o dia valeu a pena? Reserve-lhe um lugar na agenda desta semana.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'A importância de saber parar',
      blocos: [
        {
          t: 'p',
          texto:
            'Quando encontra uns minutos livres, o que faz com eles? Às vezes, ainda o café não chegou à mesa e já estamos a responder a mensagens.',
        },
        {
          t: 'p',
          texto:
            'Quando foi a última vez que escutou uma música do princípio ao fim, sem fazer mais nada? Ou que ficou a olhar para o mar sem sentir que devia estar a fazer outra coisa?',
        },
        { t: 'quadro', texto: 'Descansar também é cuidar de si.' },
      ],
    },
    {
      titulo: 'Cinco minutos para estar presente',
      destaque: true,
      blocos: [
        {
          t: 'p',
          texto: 'Escolha um momento em que possa parar em segurança. Se quiser, coloque o telemóvel em silêncio.',
        },
        {
          t: 'lista',
          itens: [
            '**Encontre uma posição confortável.** Sinta o apoio da cadeira ou dos pés no chão.',
            '**Repare na respiração.** Deixe o ar entrar e sair ao seu ritmo.',
            '**Escute.** Distinga um som próximo e outro mais distante.',
            '**Observe.** Escolha uma cor, uma forma ou um pormenor à sua volta que ainda não tinha visto.',
            '**Regresse devagar.** Se a atenção se afastou, volte ao som ou à cor que escolheu. Antes de continuar o dia, pergunte a si próprio de que precisa agora.',
          ],
        },
        {
          t: 'p',
          texto: 'Se preferir, termine mais cedo. Não precisa de esvaziar a mente nem de sentir algo em particular.',
        },
        { t: 'p', texto: '_Apenas uns minutos consigo._' },
      ],
    },
    {
      titulo: 'Ao longo da vida',
      blocos: [
        { t: 'subtitulo', texto: 'Infância e adolescência' },
        {
          t: 'p',
          texto:
            'Quando custa estudar, experimente perceber com a criança ou o jovem em que parte da tarefa se perde. Pode ser útil dividir as instruções em passos e conversar com a escola.',
        },
        { t: 'subtitulo', texto: 'Idade adulta' },
        {
          t: 'p',
          texto:
            'Se o trabalho continua a ocupar a noite, experimente terminar o dia anotando o que ficou por fazer e o primeiro passo de amanhã. Depois, feche a agenda.',
        },
        { t: 'subtitulo', texto: 'Envelhecimento' },
        {
          t: 'p',
          texto:
            'Uma atividade partilhada pode reunir aprendizagem, convívio e prazer. Cantar num coro, cuidar de uma horta ou ensinar uma receita de família são algumas possibilidades.',
        },
      ],
    },
    {
      titulo: 'Como podemos ajudar no Lugar Seguro?',
      blocos: [
        {
          t: 'p',
          texto:
            'Começamos por uma situação que gostaria de mudar. Talvez queira conseguir acompanhar uma reunião sem perder o fio à conversa ou voltar a desfrutar de um livro ao fim do dia.',
        },
        {
          t: 'p',
          texto:
            'Exploramos consigo o que tem mudado, como descansa e o que já experimentou. Escolhemos uma estratégia para pôr em prática e combinamos como perceber se está a ajudar.',
        },
        {
          t: 'p',
          texto:
            '**Psicologia.** Procuramos compreender a relação entre as suas preocupações, as exigências do dia a dia e as dificuldades que sente.',
        },
        {
          t: 'p',
          texto:
            '**Terapia cognitivo-comportamental.** Trabalhamos estratégias para organizar tarefas, gerir o stress e rever hábitos que dificultam o descanso.',
        },
        {
          t: 'p',
          texto:
            '**Hipnose clínica.** Quando adequada e com o seu consentimento, pode ser considerada como recurso complementar para o relaxamento e o trabalho emocional.',
        },
        {
          t: 'p',
          texto:
            '**Desenvolvimento pessoal.** Ajudamos a clarificar prioridades e a criar rotinas compatíveis com o que valoriza.',
        },
        {
          t: 'p',
          texto: 'Quando se justifica, orientamos para uma avaliação médica ou neuropsicológica especializada.',
        },
        {
          t: 'p',
          texto: 'Consultas no Porto e em Paredes. A possibilidade de acompanhamento online é avaliada caso a caso.',
        },
        { t: 'botao', texto: 'Marcar consulta' },
      ],
    },
  ],
  perguntas: [
    {
      pergunta: 'É normal esquecer-me de coisas de vez em quando?',
      resposta:
        'Acontece a muitas pessoas. Repare se é algo novo, se está a acontecer mais vezes e se interfere com tarefas que antes fazia com facilidade.',
    },
    {
      pergunta: 'A ansiedade pode afetar a memória?',
      resposta:
        'Pode. Quando a preocupação ocupa a atenção, pode ser mais difícil registar informação e recordá-la mais tarde.',
    },
    {
      pergunta: 'O stress pode dificultar a concentração?',
      resposta:
        'Sim. Se várias preocupações competem pela sua atenção, experimente escrever o que precisa de resolver e escolher uma tarefa de cada vez.',
    },
    {
      pergunta: 'Dormir mal pode afetar o desempenho cognitivo?',
      resposta:
        'Sim. Depois de uma noite mal dormida, pode custar mais manter a atenção e aprender. Se o problema se repetir, fale com um profissional de saúde.',
    },
    {
      pergunta: 'Posso continuar a aprender depois dos 60 anos?',
      resposta: 'Sim. Escolha algo com significado para si, pratique ao seu ritmo e dê tempo à repetição.',
    },
    {
      pergunta: 'A música pode contribuir para o meu bem-estar?',
      resposta:
        'Uma canção pode trazer uma recordação, facilitar uma conversa ou proporcionar um momento de prazer. Experimente ouvir uma música familiar e acompanhar apenas um instrumento.',
    },
    {
      pergunta: 'Fazer várias tarefas ao mesmo tempo ajuda?',
      resposta:
        'Quando duas tarefas exigem atenção, pode perder o fio ao alternar entre elas. Experimente silenciar as notificações enquanto lê um documento e veja se precisa de reler menos vezes.',
    },
    {
      pergunta: 'Quando devo procurar uma avaliação especializada?',
      resposta:
        'Se os esquecimentos persistirem, piorarem ou interferirem com a gestão de compromissos, pagamentos ou outras tarefas habituais, procure o médico de família. Este poderá orientar a avaliação seguinte.',
    },
    {
      pergunta: 'Posso cuidar da saúde cerebral mesmo sem sintomas?',
      resposta:
        'Sim. Pode começar por uma rotina que lhe dê prazer e seja possível manter, como uma caminhada acompanhada, um horário de descanso regular ou uma atividade nova.',
    },
  ],
  nota: 'Esta informação não substitui uma avaliação individual. Os resultados do acompanhamento variam de pessoa para pessoa. Não altere nem interrompa a medicação sem falar com o médico que a prescreveu.',
  encerramento: {
    sobreImagem: true,
    italico: [
      'O seu cérebro acompanhou-o em cada descoberta, em cada aprendizagem e em cada desafio.',
      'Guardou memórias de lugares, de pessoas, de abraços e de momentos que jamais gostaria de esquecer.',
      'Ajudou-o a encontrar soluções, a ultrapassar dificuldades e a imaginar novos caminhos.',
      'Ao longo da vida, pediu-lhe tanto…',
      'Talvez hoje possa oferecer-lhe um pouco mais de descanso, de silêncio, de curiosidade, de alegria e de presença.',
      'Permita-se aprender.\nPermita-se descobrir.\nPermita-se descansar.',
    ],
    destaque: 'E, acima de tudo, permita-se viver.',
    fecho: 'Com carinho,',
  },
  relacionadas: ['stress', 'depressao', 'transtorno-de-panico-e-ataques-de-panico'],
  relacionadasRecolhidas: true,
})
