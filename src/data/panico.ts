import type { PaginaDedicada } from './paginaDedicada'

import { T } from '../i18n/tr'
// Textos da página «Ataques de pânico» (/areas-de-intervencao/transtorno-de-panico-e-ataques-de-panico), enviados pelo Dr. Carlos Castro em dezembro de 2026
export const panico: PaginaDedicada = T({
  slug: 'transtorno-de-panico-e-ataques-de-panico',
  titulo: 'Ataques de pânico',
  imagemAbertura: '/imagens/panico/abertura-ondas-farol.webp',
  posicaoImagem: '60% 50%',
  imagemEncerramento: '/imagens/panico/encerramento-praia-pegadas.webp',
  abertura: {
    frase: 'O coração já abrandou. Mas ficou uma pergunta. «E se voltar a acontecer?»',
    paragrafos: [
      'Talvez tenha sido na fila do supermercado. Estava a pensar no que faltava comprar quando, de repente, sentiu o coração acelerar e as pernas a tremer. Só queria sair dali.',
      'Se agora escolhe a fila mais perto da porta, percebe bem como o medo pode continuar presente depois de a crise passar.',
    ],
    botao: 'O que posso fazer agora?',
    destinoBotao: 'O que posso fazer agora?',
  },
  resumo: [
    {
      titulo: 'O que é um ataque de pânico?',
      texto:
        'É um episódio súbito de medo ou desconforto intenso que atinge o ponto mais forte em poucos minutos. Pode acontecer uma única vez.',
    },
    {
      titulo: 'O que se pode sentir?',
      texto: 'Palpitações, suores, tremores, tonturas, falta de ar ou a sensação de que tudo à volta parece irreal.',
    },
    {
      titulo: 'Quando procurar apoio?',
      texto:
        'Se o medo de outra crise já condiciona os seus planos, vale a pena conversar sobre isso. <<Conheça o acompanhamento.|#como-podemos-ajudar-no-lugar-seguro>>',
    },
  ],
  seccoes: [
    {
      titulo: 'O que posso fazer agora?',
      blocos: [
        {
          t: 'aviso',
          texto:
            '**Se tem dor no peito, dificuldade respiratória grave ou está em perigo imediato, ligue <<112|tel:112>>.** Se é a primeira vez que sente estes sintomas ou se são diferentes do habitual, procure avaliação médica. Evite concluir que é pânico sem esclarecer a causa.',
        },
        {
          t: 'p',
          texto:
            'Se reconhece uma crise já avaliada e está num local seguro, experimente uma destas sugestões. Pode escolher a que lhe parecer mais confortável.',
        },
        {
          t: 'lista',
          itens: [
            '**Sinta o apoio do chão.** Se estiver sentado, repare no contacto dos pés com o chão e das costas com a cadeira.',
            '**Olhe à sua volta.** Escolha um objeto e descreva a sua cor e a sua forma. Procure um som próximo e outro mais distante.',
            '**Deixe a respiração abrandar.** Respire suavemente, sem forçar a entrada de ar. Se prestar atenção à respiração aumentar o desconforto, volte a olhar à sua volta.',
          ],
        },
        {
          t: 'p',
          texto: 'Se quiser companhia, pode dizer apenas «Estou a sentir-me mal. Pode ficar aqui comigo um bocadinho?»',
        },
      ],
    },
    {
      titulo: 'Porque reage o meu corpo desta forma?',
      blocos: [
        {
          t: 'p',
          texto:
            'Imagine que, ao atravessar a rua, ouve uma travagem brusca. Antes de perceber o que aconteceu, o coração já acelerou e os músculos estão preparados para reagir.',
        },
        {
          t: 'p',
          texto:
            'Durante um ataque de pânico, essa resposta de alarme pode surgir mesmo quando não encontra uma ameaça à sua volta. As sensações são reais. Por vezes, o susto que provocam intensifica a reação do corpo.',
        },
        {
          t: 'p',
          texto:
            'Se ao sentir o coração acelerar pensa «vou desmaiar», pode começar a vigiar cada batimento. Quanto mais atenção dá a essa sensação, mais assustadora ela pode parecer. Compreender esta sequência pode ajudar a interrompê-la.',
        },
      ],
    },
    {
      titulo: 'Quando o medo começa a decidir por si',
      blocos: [
        {
          t: 'p',
          texto:
            'Na semana seguinte, pede a alguém que faça as compras. Sente alívio. Mais tarde, começa a evitar também os transportes cheios ou os lugares do meio no cinema. Aos poucos, a pergunta «Apetece-me ir?» dá lugar a «Se me sentir mal, como é que saio?»',
        },
        {
          t: 'p',
          texto:
            'Um ataque isolado não significa que tenha uma perturbação de pânico. Na avaliação desta perturbação, considera-se se houve ataques inesperados repetidos e se, durante pelo menos um mês, persistiu a preocupação com novas crises ou houve mudanças importantes de comportamento para as evitar.',
        },
        {
          t: 'p',
          texto: 'Pode procurar apoio antes disso. O que já mudou na sua vida é um bom ponto de partida.',
        },
      ],
    },
    {
      titulo: 'Como podemos ajudar no Lugar Seguro?',
      blocos: [
        {
          t: 'passos',
          passos: [
            {
              titulo: 'Escutar o que aconteceu',
              texto:
                'Começamos pela sua experiência. O que sentiu primeiro? O que receou que acontecesse? O que mudou desde esse dia? Conversamos também sobre a sua saúde e sobre a necessidade de avaliação médica.',
            },
            {
              titulo: 'Compreender o que alimenta o medo',
              texto:
                'Exploramos a ligação entre as sensações, os pensamentos e aquilo que faz para se proteger. Podemos praticar estratégias para lidar com o desconforto e perceber quais lhe são úteis.',
            },
            {
              titulo: 'Retomar o que lhe faz falta',
              texto:
                'Se quer voltar a fazer as compras, talvez o primeiro passo seja entrar numa loja pequena, numa hora tranquila, para comprar pão. Combinamos consigo cada experiência, revemos o que aprendeu e ajustamos o passo seguinte.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'Como acompanhar alguém durante uma crise?',
      blocos: [
        {
          t: 'p',
          texto:
            'Fale devagar e faça uma pergunta de cada vez. Antes de tocar na pessoa, pergunte se ela se sente confortável com isso.',
        },
        {
          t: 'quadro',
          texto: '«Estou aqui contigo. Queres que fique ao teu lado ou preferes um pouco mais de espaço?»',
        },
        {
          t: 'p',
          texto:
            'Evite insistir para que se acalme ou explique tudo naquele instante. Se houver sinais de emergência, [[peça ajuda imediata]], mesmo que já tenha assistido a outras crises.',
        },
      ],
    },
  ],
  perguntas: [
    {
      pergunta: 'Pode acontecer quando estou a descansar?',
      resposta:
        'Sim. Um ataque pode surgir durante um momento tranquilo ou até acordar a pessoa durante a noite. Se os sintomas são novos, procure avaliação médica.',
    },
    {
      pergunta: 'Quanto tempo pode durar?',
      resposta:
        'A intensidade costuma aumentar rapidamente e depois diminuir. A duração varia. O cansaço ou a sensação de alerta podem prolongar-se para além da fase mais intensa. Se houver sinais de emergência, não espere que passem.',
    },
    {
      pergunta: 'Tenho de enfrentar tudo de uma vez?',
      resposta:
        'Não. A aproximação às situações que passou a evitar pode ser gradual, planeada consigo e ajustada ao que vai aprendendo.',
    },
    {
      pergunta: 'Que tratamentos existem?',
      resposta:
        'A terapia cognitivo-comportamental é uma das abordagens psicológicas mais estudadas para a perturbação de pânico. Em alguns casos, o médico pode propor medicação. A escolha depende da avaliação e das suas preferências.',
    },
    {
      pergunta: 'Onde posso ter a primeira consulta?',
      resposta: 'No Porto, em Paredes ou online. Pode começar por nos contar o que gostaria de voltar a fazer.',
    },
  ],
  nota: 'Esta informação não substitui uma avaliação individual. Não altere nem interrompa a medicação sem falar com o médico que a receitou.',
  encerramento: {
    italico: [
      'Talvez, para quem está de fora, tenha sido apenas uma ida à padaria.',
      'Gostava de saber o que significou para si',
    ],
    destaque: 'voltar a atravessar aquela porta.',
  },
  relacionadas: ['ansiedade', 'fobias', 'stress', 'disturbios-do-sono', 'depressao'],
})
