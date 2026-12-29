import type { PaginaDedicada } from './paginaDedicada'

import { T } from '../i18n/tr'
// Textos da página «Trauma emocional e stress pós-traumático» (/areas-de-intervencao/transtorno-de-stresse-pos-traumatico-e-trauma-emocional), enviados pelo Dr. Carlos Castro em dezembro de 2026
export const trauma: PaginaDedicada = T({
  slug: 'transtorno-de-stresse-pos-traumatico-e-trauma-emocional',
  titulo: 'Trauma emocional e stress pós-traumático',
  imagemAbertura: '/imagens/trauma/abertura-janela-douro.webp',
  posicaoImagem: '60% 50%',
  imagemEncerramento: '/imagens/trauma/encerramento-douro.webp',
  abertura: {
    frase: '«Queria pedir ajuda, mas ainda não consigo falar sobre o que aconteceu.»',
    paragrafos: [
      'Pode começar por nos dizer como têm sido as suas noites. Ou que, mesmo num lugar familiar, dá por si a procurar a saída mais próxima.',
      'Na primeira consulta, podemos falar do que lhe custa hoje. Pode decidir o que quer partilhar e pedir uma pausa sempre que precisar.',
    ],
    botao: 'O que posso fazer neste momento?',
    destinoBotao: 'Quando uma recordação parece estar a acontecer agora',
  },
  resumo: [
    {
      titulo: 'O que pode acontecer',
      texto:
        'Depois de uma experiência traumática, um som ou um cheiro pode trazer de volta a sensação de perigo, mesmo quando a ameaça já passou.',
    },
    {
      titulo: 'Quando procurar apoio',
      texto: 'Se o sofrimento é intenso ou afeta o sono, as relações ou o trabalho, pode pedir ajuda desde já.',
    },
    {
      titulo: 'Por onde começamos',
      texto:
        'Procuramos saber se está em segurança e o que mais precisa de mudar no seu dia a dia. <<Conhecer as opções de acompanhamento|#como-podemos-ajudar-no-lugar-seguro>>',
    },
  ],
  seccoes: [
    {
      titulo: 'Quando uma recordação parece estar a acontecer agora',
      blocos: [
        {
          t: 'aviso',
          texto: 'Se houver perigo neste momento, procure um local seguro, se puder, e <<ligue 112|tel:112>>.',
        },
        {
          t: 'p',
          texto:
            'Se está em segurança e uma recordação se tornou muito intensa, experimente reparar no que está à sua volta. Pode escolher apenas um destes passos.',
        },
        {
          t: 'caixa',
          itens: [
            '**Olhe em redor.** Escolha um objeto e descreva um pormenor. «A chávena é verde e tem uma asa redonda.»',
            '**Escute.** Identifique um som que reconheça aqui e agora. Talvez ouça o frigorífico ou uma conversa na rua.',
            '**Situe-se no tempo e no espaço.** Diga o nome do lugar onde está e o dia de hoje. Se ajudar, consulte a data no telemóvel.',
          ],
        },
        {
          t: 'p',
          texto:
            'Se o desconforto aumentar, pare. Pode pedir companhia a alguém de confiança. «Podes ficar aqui comigo uns minutos?»',
        },
      ],
    },
    {
      titulo: 'Ter vivido um trauma significa ter stress pós-traumático?',
      blocos: [
        {
          t: 'p',
          texto:
            'Depois de viver ou presenciar uma situação ameaçadora, como um acidente grave ou uma agressão, é comum sentir medo, dormir mal ou ter dificuldade em concentrar-se. Para muitas pessoas, estas reações vão diminuindo com o tempo.',
        },
        {
          t: 'p',
          texto:
            'A **perturbação de stress pós-traumático (PSPT)** pode surgir quando um conjunto de reações persiste e interfere de forma significativa na vida da pessoa. Por vezes, os sinais só se tornam evidentes mais tarde.',
        },
        {
          t: 'p',
          texto:
            'Para perceber o que se passa, importa conhecer a sua experiência, há quanto tempo se sente assim e o que mudou na sua vida. Pode procurar apoio mesmo sem saber que nome dar ao que sente.',
        },
      ],
    },
    {
      titulo: 'O que pode mudar no dia a dia?',
      blocos: [
        {
          t: 'pontos',
          itens: [
            '**Recordações involuntárias.** Uma imagem surge a meio de uma conversa ou um pesadelo interrompe o sono.',
            '**Evitamento.** Começa a fazer um percurso mais longo para não passar por determinado lugar.',
            '**Alerta constante.** Um ruído inesperado provoca um sobressalto e custa a voltar a descontrair.',
            '**Distância emocional.** Está com pessoas de quem gosta, mas sente dificuldade em participar na conversa ou em sentir prazer nesse encontro.',
          ],
        },
        {
          t: 'p',
          texto:
            'Estes exemplos podem ajudar a explicar o que sente em consulta. Só uma avaliação individual permite perceber se existe PSPT ou outra dificuldade que mereça atenção.',
        },
      ],
    },
    {
      titulo: 'Como podemos ajudar no Lugar Seguro?',
      blocos: [
        {
          t: 'p',
          texto:
            'Talvez já tenha tentado resolver isto e continue a acordar em sobressalto. Podemos começar por perceber o que acontece nesses momentos, o que já ajudou um pouco e o que gostaria de voltar a fazer.',
        },
        {
          t: 'p',
          texto:
            '**Psicologia.** Na avaliação, conversamos sobre a sua segurança, o sono, as relações e o apoio de que dispõe. Em conjunto, definimos uma primeira prioridade e combinamos como acompanhar a evolução.',
        },
        {
          t: 'p',
          texto:
            '**Terapia cognitivo-comportamental focada no trauma.** É uma das intervenções recomendadas para a PSPT. Pode incluir trabalhar as memórias da experiência, lidar com sentimentos de culpa e retomar gradualmente atividades que passou a evitar. Cada etapa é explicada e acordada consigo.',
        },
        {
          t: 'p',
          texto:
            'Outra opção com evidência para a PSPT é a **dessensibilização e reprocessamento por movimentos oculares (EMDR)**. Podemos conversar sobre a sua adequação e orientar a procura de um profissional com formação específica.',
        },
        { t: 'subtitulo', texto: 'Que outros apoios podemos considerar?' },
        {
          t: 'p',
          texto:
            '**Hipnose clínica.** Se tiver interesse, podemos avaliar consigo se faz sentido como complemento. A evidência para tratar a PSPT com hipnose é limitada. O objetivo aqui não é recuperar nem confirmar recordações.',
        },
        {
          t: 'p',
          texto:
            '**Desenvolvimento pessoal.** Conforme as suas necessidades, podemos trabalhar formas de comunicar limites, pedir apoio ou recuperar espaço para atividades que lhe fazem bem.',
        },
        {
          t: 'p',
          texto:
            'Estes recursos complementares não substituem o tratamento especializado da PSPT. Se precisar de outros cuidados, podemos articular o acompanhamento com o seu médico ou outros profissionais, com o seu consentimento.',
        },
        { t: 'p', texto: 'Consultas no Porto, em Paredes ou online.' },
        { t: 'botao', texto: 'Marcar consulta' },
      ],
    },
  ],
  perguntas: [
    {
      pergunta: 'Vou ter de contar tudo na primeira consulta?',
      resposta:
        'Não. Pode começar por uma frase como «Desde aquela altura, deixei de dormir bem». Se mais adiante fizer sentido trabalhar uma memória, falaremos primeiro sobre como o fazer e poderá colocar dúvidas ou pedir uma pausa.',
    },
    {
      pergunta: 'E se a situação ainda estiver a acontecer?',
      resposta:
        'A prioridade é a sua segurança. Em caso de perigo imediato, <<ligue 112|tel:112>>. Se for seguro fazê-lo, contacte alguém de confiança e procure apoio para definir os próximos passos.',
    },
    {
      pergunta: 'Já passaram anos. Ainda vale a pena pedir ajuda?',
      resposta:
        'Sim. Mesmo que tenha passado muito tempo, pode procurar uma avaliação. Um bom ponto de partida é identificar uma situação em que hoje gostaria de ter mais liberdade de escolha.',
    },
    {
      pergunta: 'Como posso apoiar alguém que não quer falar?',
      resposta:
        'Respeite essa escolha. Em vez de pedir detalhes, ofereça algo concreto. «Preferes que fique contigo ou que te acompanhe à consulta?» Pergunte antes de abraçar ou tocar na pessoa.',
    },
  ],
  nota: 'Esta informação não substitui uma avaliação individual. Os resultados do acompanhamento variam de pessoa para pessoa. Não altere nem interrompa a medicação sem falar com o médico que a prescreveu.',
  encerramento: {
    italico: ['Há dias em que dizer'],
    destaque: '«Hoje preciso de companhia»',
    fecho: 'já é uma forma de cuidar de si.',
  },
  relacionadas: ['stress', 'depressao', 'transtorno-de-panico-e-ataques-de-panico'],
  relacionadasRecolhidas: true,
})
