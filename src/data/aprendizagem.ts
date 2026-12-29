import type { PaginaDedicada } from './paginaDedicada'

import { T } from '../i18n/tr'
// Textos da página «Dificuldades de aprendizagem» (/areas-de-intervencao/dificuldades-de-aprendizagem), enviados pelo Dr. Carlos Castro em dezembro de 2026
export const aprendizagem: PaginaDedicada = T({
  slug: 'dificuldades-de-aprendizagem',
  titulo: 'Dificuldades de aprendizagem',
  imagemAbertura: '/imagens/aprendizagem/abertura-leonor-barquinho.webp',
  posicaoImagem: '60% 50%',
  imagemEncerramento: '/imagens/aprendizagem/encerramento.webp',
  abertura: {
    frase: 'Cada criança tem a sua forma de aprender. E todas merecem acreditar que são capazes.',
    paragrafos: [
      '«Pai, posso contar-te a história em vez de a escrever?»',
      'Ao jantar, a Leonor contou como um barquinho amarelo desceu o Douro, passou por baixo de seis pontes e se perdeu no mar. Agora, diante do caderno, escreve duas palavras, apaga-as e pousa o lápis.',
      'Como ajudar quando há tanto para contar e custa tanto escrever a primeira frase?',
    ],
    botao: 'Como ajudar em casa',
    destinoBotao: 'Antes de perguntar pelas notas, pergunte como se sente.',
    atalho: {
      texto: 'Reconheço estas dificuldades na vida adulta',
      destino: 'E quando as dificuldades acompanham a vida adulta?',
    },
  },
  resumo: [
    {
      titulo: 'O que observar',
      texto:
        'Que tarefas exigem um esforço desproporcionado? Em que momentos a criança consegue mostrar melhor o que sabe?',
    },
    {
      titulo: 'Quando procurar apoio',
      texto:
        'Se a dificuldade se repete, trava o progresso ou começa a afetar a confiança, vale a pena conversar com a escola e procurar orientação.',
    },
    {
      titulo: 'Como ajudamos',
      texto:
        'Escutamos a criança e a família, exploramos o impacto emocional e pensamos em conjunto nos apoios de que precisam.',
    },
  ],
  seccoes: [
    {
      titulo: 'Quando aprender se torna um desafio',
      blocos: [
        {
          t: 'p',
          texto:
            'Há tardes em que os trabalhos de casa ocupam todo o tempo que devia sobrar para brincar. Um dos pais volta a explicar o exercício. A criança responde «já sei», mas, assim que fica sozinha, chama outra vez.',
        },
        {
          t: 'p',
          texto:
            'Experimente sentar-se ao lado dela e perguntar _«Mostras-me até onde conseguiste ir sem ajuda?»_ A resposta pode revelar que sabe fazer a conta, mas se perdeu a ler o enunciado.',
        },
      ],
    },
    {
      titulo: 'O que são dificuldades de aprendizagem?',
      blocos: [
        {
          t: 'p',
          texto:
            'Usamos esta expressão para falar de obstáculos que surgem ao aprender. Alguns aparecem numa fase de mudança, por exemplo, depois de uma ausência prolongada da escola. Outros persistem mesmo quando a criança recebe apoio dirigido à tarefa.',
        },
        {
          t: 'p',
          texto:
            'Nesses casos, uma avaliação pode ajudar a perceber se existe uma perturbação específica da aprendizagem. Para isso, importa conhecer o percurso escolar, observar trabalhos, ouvir a família e os professores e perceber como a criança responde a diferentes formas de ensino.',
        },
      ],
    },
    {
      titulo: 'Que sinais merecem a nossa atenção?',
      blocos: [
        {
          t: 'pontos',
          itens: [
            'Lê devagar, com muito esforço, e evita ler em voz alta.',
            'Conta uma história com pormenor, mas custa-lhe organizar as ideias por escrito.',
            'Tem dificuldade em comparar quantidades, estimar um resultado ou fazer cálculos já praticados.',
            'Demora muito tempo a terminar tarefas curtas, mesmo quando se empenha.',
            'Começa a esconder os trabalhos ou a dizer «sou o pior da turma».',
          ],
        },
        {
          t: 'p',
          texto:
            'Um sinal isolado não permite tirar conclusões. Observe a frequência, o que acontece em diferentes situações e o que já ajudou.',
        },
      ],
    },
    {
      titulo: 'Ler, escrever e lidar com os números',
      blocos: [
        { t: 'subtitulo', texto: 'Leitura e dislexia' },
        {
          t: 'p',
          texto:
            'Uma criança pode compreender uma história quando alguém a lê e gastar tanta energia a reconhecer as palavras que, ao ler sozinha, perde o fio à história. Na dislexia, a leitura das palavras pode ser pouco precisa ou pouco fluente.',
        },
        { t: 'subtitulo', texto: 'Expressão escrita' },
        {
          t: 'p',
          texto:
            'Para algumas crianças, o maior esforço está na ortografia. Para outras, está em construir frases, pontuar ou decidir o que contar primeiro. Perguntar onde surge o bloqueio ajuda a escolher o apoio.',
        },
        { t: 'subtitulo', texto: 'Matemática e discalculia' },
        {
          t: 'p',
          texto:
            'Na discalculia, pode ser difícil compreender quantidades, relacioná-las com os números ou aprender a calcular. No dia a dia, estas dificuldades podem surgir ao conferir o troco ou ao dividir uma coleção de cromos pelos amigos.',
        },
      ],
    },
    {
      titulo: 'Quando as emoções interferem na aprendizagem',
      blocos: [
        { t: 'p', texto: '«Em casa sabia tudo. No teste, fiquei em branco.»' },
        {
          t: 'p',
          texto:
            'O medo de falhar pode dificultar a concentração. E a experiência repetida de tentar sem conseguir pode aumentar o receio do próximo teste.',
        },
        {
          t: 'p',
          texto:
            'A ansiedade e a perturbação de hiperatividade e défice de atenção (PHDA) podem interferir no desempenho e coexistir com dificuldades específicas de aprendizagem. Distinguir o que se passa ajuda a orientar o acompanhamento.',
        },
      ],
    },
    {
      titulo: 'De «não consigo fazer isto» a «não sou capaz»',
      blocos: [
        {
          t: 'p',
          texto:
            'Às vezes, a criança começa por duvidar da sua capacidade de ler uma palavra e acaba por duvidar de si. Pode até deixar de levantar a mão quando sabe a resposta.',
        },
        {
          t: 'p',
          texto:
            'Ajuda dar nome a um progresso que ela própria possa reconhecer. _«Hoje, quando te perdeste na leitura, voltaste ao início da frase e encontraste o sentido. Reparaste?»_',
        },
      ],
    },
    {
      titulo: 'Antes de perguntar pelas notas, pergunte como se sente.',
      blocos: [
        {
          t: 'p',
          texto:
            'Escolha uma pergunta e dê tempo à resposta. Pode ser a caminho de casa, enquanto preparam o lanche ou mais tarde, quando já houver vontade de conversar.',
        },
        {
          t: 'pontos',
          itens: [
            'Como te sentiste hoje na escola?',
            'O que foi mais difícil para ti?',
            'Houve alguma coisa que te deixou triste?',
            'O que conseguiste fazer hoje que ontem ainda não conseguias?',
            'Como posso ajudar-te?',
          ],
        },
        {
          t: 'destaqueCaixa',
          blocos: [
            { t: 'subtitulo', texto: 'A história do barquinho em três desenhos' },
            {
              t: 'p',
              texto: 'O pai da Leonor puxou uma folha para o meio da mesa. «Queres desenhar o caminho do barco?»',
            },
            {
              t: 'lista',
              itens: [
                '**Contar.** Deixe a criança contar a história à sua maneira. Escute até ao fim.',
                '**Desenhar.** Dobrem a folha em três partes. Em cada uma, desenhem um momento da viagem.',
                '**Escrever.** Convide a criança a escolher um desenho e a escrever uma frase sobre ele. Pode começar pelo fim.',
              ],
            },
            { t: 'p', texto: 'A Leonor escolheu o último desenho. _«O barco encontrou o mar.»_' },
          ],
        },
        {
          t: 'p',
          texto:
            'Se o cansaço já tomou conta da tarde, façam uma pausa. Esta proposta serve para experimentar uma forma de começar. Adapte-a ao que a criança precisa de praticar.',
        },
      ],
    },
    {
      titulo: 'Uma conversa com a escola',
      blocos: [
        {
          t: 'p',
          texto:
            'Leve um trabalho que tenha corrido bem e outro em que a criança tenha precisado de ajuda. Com os dois exemplos à frente, torna-se mais fácil conversar com o professor.',
        },
        {
          t: 'pontos',
          itens: [
            'Em que parte da tarefa costuma ficar presa?',
            'O que muda quando ouve as instruções ou vê um exemplo?',
            'Que estratégia podemos experimentar em casa e na escola?',
            'Quando voltamos a conversar para perceber se ajudou?',
          ],
        },
        {
          t: 'p',
          texto:
            'Combinem um objetivo pequeno e observável, como conseguir organizar três ideias antes de começar uma composição.',
        },
      ],
    },
    {
      titulo: 'E quando as dificuldades acompanham a vida adulta?',
      blocos: [
        {
          t: 'p',
          texto:
            'Talvez reveja várias vezes um email curto antes de o enviar. Ou passe a reunião a tentar adivinhar que parágrafo lhe vão pedir para ler. Quem trabalha consigo pode desconhecer o esforço envolvido.',
        },
        {
          t: 'p',
          texto:
            'Se reconhece este padrão desde a escola, pode procurar uma avaliação na idade adulta. Entretanto, experimente ditar um primeiro rascunho ou ouvir o texto com um leitor de voz enquanto o revê. Observe o que lhe poupa esforço e em que tarefas continua a precisar de apoio.',
        },
      ],
    },
    {
      titulo: 'Como podemos ajudar no Lugar Seguro?',
      blocos: [
        {
          t: 'p',
          texto:
            'Começamos por ouvir o que vos preocupa, o que já experimentaram e o que tem resultado. Também queremos saber o que a criança gosta de fazer e em que momentos se sente capaz.',
        },
        {
          t: 'p',
          texto:
            'Quando há dificuldades específicas na leitura, na escrita ou na matemática, é importante trabalhar diretamente essas competências com apoio educativo estruturado. O acompanhamento emocional pode complementar esse trabalho. Com o acordo da família, podemos articular com a escola e orientar para uma avaliação especializada.',
        },
        {
          t: 'p',
          texto:
            '**Psicologia.** Exploramos o impacto das dificuldades na autoestima, nas relações e nas rotinas familiares.',
        },
        {
          t: 'p',
          texto:
            '**Terapia cognitivo-comportamental.** Podemos trabalhar o medo de errar e ensaiar formas de lidar com situações como um teste ou uma apresentação oral.',
        },
        {
          t: 'p',
          texto:
            '**Hipnose clínica.** Quando indicada, pode ser considerada como recurso complementar para lidar com a tensão emocional. É opcional e, com crianças, requer o consentimento dos responsáveis e a vontade da própria criança. Não substitui a intervenção educativa.',
        },
        {
          t: 'p',
          texto:
            '**Desenvolvimento pessoal.** Ajudamos jovens e adultos a reconhecer os seus recursos, a definir objetivos e a pedir o apoio de que precisam.',
        },
        {
          t: 'p',
          texto:
            'Não precisa de escolher uma abordagem antes de vir. Decidimos consigo o que faz sentido para a sua situação.',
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
      pergunta: 'Devo esperar pelas próximas notas?',
      resposta:
        'Pode falar já com o professor e partilhar o que observa. É possível começar a ajustar o apoio enquanto se procura compreender a dificuldade.',
    },
    {
      pergunta: 'Trocar letras significa que a criança tem dislexia?',
      resposta:
        'Uma troca de letras, por si só, não permite identificar dislexia. Importa perceber como evoluem a precisão e a fluência da leitura ao longo do tempo.',
    },
    {
      pergunta: 'Como posso ajudar sem fazer o trabalho pelo meu filho?',
      resposta:
        'Pergunte qual é o primeiro passo que consegue fazer sozinho. Se precisar, mostre um exemplo semelhante e deixe que experimente no seu exercício.',
    },
    {
      pergunta: 'O que vale a pena levar à primeira consulta?',
      resposta:
        'Se tiver, traga exemplos de trabalhos, observações dos professores ou avaliações anteriores. Pode também anotar uma situação que vos preocupe. Não precisa de reunir todos estes elementos para marcar.',
    },
    {
      pergunta: 'Como explicar a consulta ao meu filho?',
      resposta:
        '«Vamos conversar com alguém que nos vai ajudar a perceber porque é que algumas tarefas te custam tanto. Também vais poder contar o que gostavas que fosse diferente.»',
    },
  ],
  nota: 'Esta informação não substitui uma avaliação individual. Os resultados do acompanhamento variam de pessoa para pessoa. Não altere nem interrompa a medicação sem falar com o médico que a prescreveu.',
  encerramento: {
    italico: [
      'Há crianças que aprendem depressa.\nOutras precisam de mais tempo.',
      'Algumas descobrem o mundo através das palavras.\nOutras através das imagens, dos sons, do movimento ou da experiência.',
      'Todas têm talentos, capacidades e possibilidades por descobrir.',
      'E, por vezes, aquilo de que uma criança mais precisa é de alguém que continue a acreditar nela, enquanto ela própria aprende a acreditar em si.',
    ],
    destaque:
      'Que nenhuma criança tenha de esquecer o quanto vale só porque ainda não conseguiu aprender alguma coisa.',
    fecho: 'Com carinho,',
  },
  relacionadas: ['stress', 'depressao', 'transtorno-de-panico-e-ataques-de-panico'],
  relacionadasRecolhidas: true,
})
