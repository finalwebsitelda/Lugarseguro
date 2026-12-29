import type { PaginaDedicada } from './paginaDedicada'

import { T } from '../i18n/tr'
// Textos da página «Tristeza e depressão» (/areas-de-intervencao/depressao), enviados pelo Dr. Carlos Castro em dezembro de 2026
export const depressao: PaginaDedicada = T({
  slug: 'depressao',
  titulo: 'Tristeza e depressão',
  imagemAbertura: '/imagens/depressao/abertura-janela.webp',
  posicaoImagem: '60% 50%',
  imagemEncerramento: '/imagens/depressao/encerramento-farol.webp',
  abertura: {
    frase: 'Há dias em que levantar-se da cama exige uma coragem que ninguém vê.',
    paragrafos: [
      'Talvez continue a preparar o pequeno-almoço, a ir trabalhar e a perguntar aos outros como estão. Mas, quando alguém lhe faz a mesma pergunta, diz «está tudo bem» porque nem sabe por onde começar.',
      'Aqui pode começar por aquilo que lhe custou fazer hoje.',
    ],
    botao: 'Como podemos ajudar',
    destinoBotao: 'Como podemos ajudar no Lugar Seguro?',
  },
  resumo: [
    {
      titulo: 'O que pode estar a acontecer?',
      texto:
        'A tristeza faz parte da vida. Quando o desânimo ou a perda de interesse persistem e alteram o dia a dia, vale a pena perceber se há depressão.',
    },
    {
      titulo: 'Que sinais merecem atenção?',
      texto:
        'Falta de energia, mudanças no sono ou no apetite, dificuldade em decidir e uma sensação de vazio podem passar despercebidas a quem está por perto.',
    },
    {
      titulo: 'Por onde começar?',
      texto:
        'Fale com alguém de confiança ou com um profissional de saúde. Pode pedir ajuda mesmo sem saber dar um nome ao que sente.',
    },
  ],
  seccoes: [
    {
      titulo: 'O que mudou nos seus dias?',
      blocos: [
        {
          t: 'p',
          texto:
            'Chega uma mensagem de um amigo a convidá-lo para um café. Gosta daquela pessoa. Até sente saudades. Mas pensar em tomar banho, vestir-se, sair e manter uma conversa parece exigir mais energia do que aquela que tem.',
        },
        {
          t: 'p',
          texto: 'Adia a resposta. Passados uns dias, ao cansaço junta-se a culpa de ainda não ter respondido.',
        },
        {
          t: 'p',
          texto:
            'Para outras pessoas, a mudança é mais silenciosa. Ouvem a música de sempre e já não sentem o mesmo prazer. Leem a mesma página várias vezes. Ou perdem a paciência por coisas que antes conseguiam resolver com calma.',
        },
      ],
    },
    {
      titulo: 'Como distinguir tristeza e depressão?',
      blocos: [
        {
          t: 'p',
          texto:
            'A tristeza pode acompanhar uma perda, uma desilusão ou uma mudança importante. Pode ser intensa e durar algum tempo. A duração, por si só, não permite saber se há depressão.',
        },
        {
          t: 'p',
          texto:
            'Num episódio depressivo, o humor em baixo ou a perda de interesse ou prazer estão habitualmente presentes durante grande parte do dia, quase todos os dias, durante pelo menos duas semanas. Podem surgir também sentimentos de inutilidade, culpa excessiva ou dificuldade em imaginar um futuro melhor.',
        },
        {
          t: 'p',
          texto:
            '**Não precisa de esperar duas semanas para pedir ajuda.** Se está a sofrer, se lhe custa cuidar de si ou se quem o conhece notou mudanças, já há motivos para conversar. Se pensa em pôr fim à vida, [[procure apoio imediato]].',
        },
      ],
    },
    {
      titulo: 'Porque me custa tanto fazer coisas simples?',
      blocos: [
        {
          t: 'p',
          texto:
            'Preparar o jantar envolve lembrar-se do que há em casa, escolher uma refeição e organizar uma sequência de tarefas. Quando a atenção, a memória e a capacidade de decidir estão afetadas, cada um desses passos pode exigir um esforço invulgar.',
        },
        {
          t: 'p',
          texto:
            'O cérebro e o corpo participam nesta experiência. O sono pode tornar-se irregular, o apetite mudar e o cansaço persistir mesmo depois de uma noite inteira na cama.',
        },
        {
          t: 'p',
          texto:
            'A história de vida, a saúde física, os fatores biológicos e o que está a acontecer à sua volta podem contribuir de formas diferentes. Por vezes, não há um acontecimento que explique tudo.',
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
              titulo: 'Ouvir o que mudou',
              texto:
                'Na primeira conversa, procuramos perceber quando começou a sentir-se assim, como têm sido os seus dias e com quem pode contar. Também falamos do que já tentou e daquilo que lhe trouxe algum alívio.',
            },
            {
              titulo: 'Escolher um primeiro passo',
              texto:
                'Se o que mais lhe custa é o isolamento, podemos pensar em conjunto numa forma de retomar o contacto com alguém. Talvez, por agora, seja mais fácil combinar uma chamada curta do que aceitar um convite para sair.',
            },
            {
              titulo: 'Acompanhar e ajustar',
              texto:
                'Voltamos a conversar sobre o que conseguiu fazer, o que foi difícil e o que precisa de mudar. Quando se justifica, sugerimos uma avaliação pelo médico de família ou por um psiquiatra.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'Se está aqui por alguém de quem gosta',
      blocos: [
        { t: 'p', texto: 'Em vez de tentar encontrar a frase perfeita, pode fazer uma proposta concreta.' },
        {
          t: 'quadro',
          texto:
            '«Tenho sentido a tua falta. Posso passar aí hoje e levar o jantar? Se não te apetecer conversar, fico só a fazer-te companhia.»',
        },
        {
          t: 'p',
          texto:
            'Escute sem apressar a resposta. Pode oferecer-se para ajudar a marcar uma consulta ou acompanhar a pessoa. Se ela falar em suicídio, leve-a a sério. Em caso de perigo imediato, ligue 112 e fique com ela, se o puder fazer em segurança.',
        },
      ],
    },
  ],
  perguntas: [
    {
      pergunta: 'Posso ter depressão mesmo que ainda consiga trabalhar?',
      resposta:
        'Sim. É importante perceber quanto esforço lhe custa manter as rotinas e como se sente quando chega a casa. Continuar a trabalhar, por si só, não exclui uma depressão.',
    },
    {
      pergunta: 'E se eu sentir mais vazio do que tristeza?',
      resposta:
        'A falta de interesse e a sensação de que nada lhe dá prazer também merecem atenção. Pode descrever uma coisa de que gostava e que agora lhe é indiferente.',
    },
    {
      pergunta: 'Vou precisar de medicação?',
      resposta:
        'Depende da avaliação, da intensidade dos sintomas, da sua história e das suas preferências. Há tratamentos psicológicos eficazes. Nalguns casos, o médico pode propor também um antidepressivo. Fale com quem o acompanha antes de alterar ou interromper qualquer medicação.',
    },
    {
      pergunta: 'E se não souber o que dizer na primeira consulta?',
      resposta:
        'Pode começar por «Tenho saudades de sentir vontade de fazer coisas». Se preferir, traga uma pequena nota com o que lhe tem custado mais. Há tempo para o resto.',
    },
    {
      pergunta: 'Posso ter consulta online?',
      resposta:
        'Sim. Pode optar por uma consulta no Porto, em Paredes ou online. Se precisa de [[ajuda urgente]], não aguarde por uma resposta ao formulário.',
    },
  ],
  nota: 'Esta informação é geral e não substitui uma avaliação individual. O acompanhamento e a evolução variam de pessoa para pessoa.',
  encerramento: {
    italico: [
      'Quando lhe perguntar «Como está?», quero que saiba que tenho tempo para ouvir a resposta.',
      'E se hoje só conseguir dizer «não estou bem»,',
    ],
    destaque: 'podemos começar por aí.',
  },
  relacionadas: ['ansiedade', 'luto-e-perdas-emocionais', 'stress', 'problemas-de-auto-estima', 'disturbios-do-sono'],
})
