import type { PaginaDedicada } from './paginaDedicada'

import { T } from '../i18n/tr'
// Textos da página «Stress e esgotamento emocional» (/areas-de-intervencao/stress), enviados pelo Dr. Carlos Castro em dezembro de 2026
export const stress: PaginaDedicada = T({
  slug: 'stress',
  titulo: 'Stress e esgotamento emocional',
  imagemAbertura: '/imagens/stress/abertura-banco-pinheiro.webp',
  posicaoImagem: '60% 50%',
  imagemEncerramento: '/imagens/stress/encerramento-barco-azul.webp',
  abertura: {
    frase: 'Quando foi a última vez que se sentou a descansar sem pensar no que ainda faltava fazer?',
    paragrafos: [
      'Fecha o computador. Enquanto prepara o jantar, lembra-se de que ainda tem de marcar a consulta da sua mãe. Chega uma mensagem do trabalho. Responde já, para ficar com o assunto arrumado.',
      'À noite, deita-se. E, na sua cabeça, já começou o dia de amanhã.',
    ],
    botao: 'Por onde começar?',
    destinoBotao: 'Por onde começar hoje?',
  },
  resumo: [
    {
      texto:
        'O stress é uma resposta natural às exigências da vida. Quando a pressão se prolonga e há pouco tempo para recuperar, até as decisões mais simples podem custar.',
    },
    {
      texto:
        'Se o cansaço, a irritabilidade ou as noites mal dormidas estão a mudar o seu dia a dia, vale a pena procurar apoio.',
    },
  ],
  seccoes: [
    {
      titulo: 'Como se percebe que a carga é excessiva?',
      blocos: [
        {
          t: 'p',
          texto:
            'Por vezes, quem está à sua volta continua a ver alguém que dá conta de tudo. Só a própria pessoa sabe o esforço que isso lhe exige.',
        },
        {
          t: 'p',
          texto:
            'Talvez dê por si a reler o mesmo email três vezes. Ou responda com impaciência a alguém de quem gosta, só porque lhe perguntou o que há para jantar.',
        },
        {
          t: 'p',
          texto:
            'O corpo também pode dar sinais. Os ombros ficam tensos, a cabeça dói, o sono interrompe-se. Pode ser difícil concentrar-se ou encontrar energia para estar com amigos.',
        },
        {
          t: 'p',
          texto: 'Uma pergunta que pode ajudar é _«A que tenho renunciado para conseguir manter este ritmo?»_',
        },
      ],
    },
    {
      titulo: 'É esgotamento emocional ou burnout?',
      blocos: [
        {
          t: 'p',
          texto:
            'Quem cuida de um familiar, enfrenta dificuldades financeiras ou acumula responsabilidades em casa pode sentir que já não tem energia para responder a mais um pedido. É uma experiência de esgotamento que merece atenção.',
        },
        {
          t: 'p',
          texto:
            'A Organização Mundial da Saúde usa o termo _burnout_ especificamente para o stress crónico no trabalho que não foi possível gerir. A exaustão acompanha-se de um afastamento emocional em relação ao trabalho e de uma diminuição da eficácia profissional.',
        },
        {
          t: 'p',
          texto:
            'Se o problema é o volume de trabalho, uma pausa pode dar algum alívio. Para que a situação mude, pode ser preciso rever prazos, horários ou a forma como se distribuem as tarefas.',
        },
      ],
    },
    {
      titulo: 'Por onde começar hoje?',
      blocos: [
        {
          t: 'p',
          texto:
            'Escolha uma coisa que lhe pese. Pode ficar por aí. Se tiver margem para dar mais um passo, experimente uma destas conversas.',
        },
        { t: 'subtitulo', texto: 'Em casa' },
        {
          t: 'quadro',
          texto:
            '«Esta semana tenho sido eu a acompanhar a mãe às consultas. Podes levá-la na quinta-feira e tratar da próxima marcação?»',
        },
        { t: 'subtitulo', texto: 'No trabalho' },
        {
          t: 'quadro',
          texto:
            '«Consigo terminar um dos dois pedidos hoje. Qual deles tem prioridade e que prazo combinamos para o outro?»',
        },
        { t: 'subtitulo', texto: 'Consigo' },
        { t: 'quadro', texto: '«Se eu deixar isto para amanhã, o que acontece de facto?»' },
        {
          t: 'p',
          texto:
            'Nem sempre há alguém com quem dividir a carga. Se for esse o seu caso, pode começar por dizer a alguém de confiança como têm sido os seus dias, mesmo sem saber ainda o que pedir.',
        },
      ],
    },
    {
      titulo: 'Quando procurar ajuda?',
      blocos: [
        {
          t: 'p',
          texto:
            'Se o cansaço persiste, se dormir deixou de ser reparador ou se tem cada vez mais dificuldade em trabalhar, cuidar de si ou estar com outras pessoas, procure apoio. O médico de família pode avaliar o que está a sentir e investigar outras causas de fadiga.',
        },
        { t: 'p', texto: 'Se houver perigo imediato, recorra a [[ajuda urgente]].' },
      ],
    },
    {
      titulo: 'Como podemos ajudar no Lugar Seguro?',
      blocos: [
        {
          t: 'p',
          texto:
            'Na primeira consulta, podemos começar por percorrer consigo um dia habitual, desde o momento em que acorda. Em que altura sente mais pressão? Quando consegue descansar? Quem está disponível para ajudar?',
        },
        {
          t: 'p',
          texto:
            'Podemos trabalhar a culpa que surge quando diz «hoje não consigo», ensaiar uma conversa difícil ou identificar o que precisa de mudar no seu ambiente. Definimos consigo um primeiro objetivo e voltamos a olhar para ele nas consultas seguintes.',
        },
        { t: 'p', texto: 'As consultas podem decorrer no Porto, em Paredes ou online.' },
        { t: 'botao', texto: 'Marcar consulta' },
      ],
    },
  ],
  perguntas: [
    {
      pergunta: 'Posso estar em sofrimento mesmo que continue a trabalhar?',
      resposta:
        'Sim. Vale a pena olhar também para o que acontece depois do trabalho. Se toda a sua energia se esgota a cumprir o horário, conte isso na consulta.',
    },
    {
      pergunta: 'Porque é que as férias não chegaram?',
      resposta:
        'Ao regressar, pode ter encontrado os mesmos horários e a mesma falta de apoio. Pense no que lhe fez bem durante as férias e no que torna tão difícil ter algum descanso durante a semana.',
    },
    {
      pergunta: 'E se nem souber explicar o que se passa?',
      resposta:
        'Pode começar por uma frase tão simples como «Acordo já sem energia e tenho saudades de ter vontade de fazer coisas». A partir daí, vamos conversando ao seu ritmo.',
    },
  ],
  nota: 'Esta informação não substitui uma avaliação individual. Os resultados do acompanhamento variam de pessoa para pessoa. Não altere nem interrompa a medicação sem falar com o médico que a prescreveu.',
  encerramento: {
    italico: ['O descanso também tem lugar no seu dia.'],
    destaque: 'Mesmo quando ainda há coisas por fazer.',
  },
  relacionadas: [
    'ansiedade',
    'transtorno-de-panico-e-ataques-de-panico',
    'disturbios-do-sono',
    'depressao',
    'problemas-de-auto-estima',
  ],
})
