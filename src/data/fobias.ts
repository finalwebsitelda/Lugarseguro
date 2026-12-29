import type { PaginaDedicada } from './paginaDedicada'

import { T } from '../i18n/tr'
// Textos da página «Medos e fobias» (/areas-de-intervencao/fobias), versão 2 enviada pelo Dr. Carlos Castro em dezembro de 2026
export const fobias: PaginaDedicada = T({
  slug: 'fobias',
  titulo: 'Medos e fobias',
  imagemAbertura: '/imagens/fobias/abertura-portao-azul.webp',
  posicaoImagem: '60% 50%',
  imagemEncerramento: '/imagens/fobias/encerramento-baia-casinhas.webp',
  abertura: {
    frase: 'O que gostaria de voltar a fazer?',
    paragrafos: [
      'Chega uma mensagem de uma amiga. «Domingo, almoço cá em casa?»',
      'Tem saudades dela. Mas lembra-se de que mudou de casa e mora agora no oitavo andar. Antes de responder, já está a pensar no elevador, nas escadas e numa desculpa para não ir.',
      'Talvez ninguém saiba quanto lhe custa dizer que não, quando o que mais queria era dizer que sim.',
    ],
    botao: 'Por onde posso começar?',
    destinoBotao: 'Por onde posso começar?',
  },
  resumo: [
    {
      texto:
        'O medo ajuda a proteger-nos. Numa fobia, o medo é intenso, persiste e vai muito além do perigo que a situação representa. Até a ideia de a enfrentar pode provocar ansiedade.',
    },
    {
      texto:
        'Quando começa a organizar a vida em função do que receia, vale a pena procurar apoio. Podemos começar por uma situação concreta que gostaria de mudar.',
    },
  ],
  seccoes: [
    {
      titulo: 'Por onde posso começar?',
      blocos: [
        {
          t: 'p',
          texto:
            'Se lhe for útil, experimente completar estas três frases. Pode escrevê-las ou simplesmente pensar nelas.',
        },
        { t: 'subtitulo', texto: 'Gostava de…' },
        { t: 'quadro', texto: '«Voltar a almoçar com a minha amiga em casa dela.»' },
        { t: 'subtitulo', texto: 'O que mais receio é…' },
        { t: 'quadro', texto: '«Que as portas se fechem e eu não consiga sair quando quiser.»' },
        { t: 'subtitulo', texto: 'Para começar, gostava de pedir…' },
        { t: 'quadro', texto: '«Que me ouvisses sem me tentares convencer de que é fácil.»' },
        {
          t: 'p',
          texto: 'Uma única frase pode bastar para iniciar a conversa. Pode trazê-la para a primeira consulta.',
        },
      ],
    },
    {
      titulo: 'Se sei que estou em segurança, porque sinto tanto medo?',
      blocos: [
        {
          t: 'p',
          texto:
            'Pode conhecer bem um elevador e, mesmo assim, sentir o coração acelerar quando as portas se abrem. As mãos transpiram, as pernas tremem e só apetece sair dali. Saber que o risco é pequeno nem sempre muda o que o corpo sente naquele momento.',
        },
        {
          t: 'p',
          texto:
            'O medo pode surgir perante um animal, uma viagem de avião, uma agulha ou um espaço fechado. Para perceber o que se passa, importa saber o que receia que aconteça e o que mudou na sua vida por causa disso.',
        },
      ],
    },
    {
      titulo: 'O que está por trás do medo?',
      blocos: [
        { t: 'p', texto: 'Três pessoas podem recusar o mesmo convite por razões diferentes.' },
        {
          t: 'p',
          texto:
            '**«Assusta-me ficar num espaço fechado.»** Quando o medo se concentra numa situação concreta, como andar de elevador, pode tratar-se de uma fobia específica.',
        },
        {
          t: 'p',
          texto:
            '**«E se eu começar a tremer e todos repararem?»** Na ansiedade social, o que pesa é o receio de ser observado ou julgado pelos outros.',
        },
        {
          t: 'p',
          texto:
            '**«E se me sentir mal e não conseguir sair ou pedir ajuda?»** Na agorafobia, esta preocupação pode surgir em várias situações, como viajar de metro, esperar numa fila ou estar no meio de uma multidão.',
        },
        {
          t: 'p',
          texto:
            'Estas experiências podem cruzar-se. Na consulta, pode contar o que sente pelas suas próprias palavras, mesmo que não saiba que nome lhe dar.',
        },
      ],
    },
    {
      titulo: 'Porque sinto alívio assim que desmarco?',
      blocos: [
        {
          t: 'p',
          texto:
            'Ao recusar o convite, deixa de ter de pensar no elevador. É compreensível que sinta alívio. Da próxima vez, pode lembrar-se de como resultou desmarcar e voltar a fazer o mesmo.',
        },
        {
          t: 'p',
          texto:
            'Com o tempo, evitar a situação pode manter o medo. Talvez comece por faltar a um almoço e, meses depois, já pergunte em que andar fica cada sítio antes de aceitar um convite.',
        },
        {
          t: 'p',
          texto:
            'Se o medo o leva a adiar exames, análises ou tratamentos, avise a equipa de saúde quando fizer a marcação. Diga também se costuma desmaiar. A equipa pode ajudá-lo a preparar a visita.',
        },
      ],
    },
    {
      titulo: 'Como podemos ajudar no Lugar Seguro?',
      blocos: [
        { t: 'p', texto: '_«Já tentei ultrapassar este medo, mas ainda não consegui.»_' },
        {
          t: 'p',
          texto:
            'Se também se sente assim, podemos começar por aí. O que já tentou? Houve alguma coisa que ajudou, mesmo que só um pouco? E o que gostaria de conseguir fazer daqui para a frente?',
        },
        { t: 'subtitulo', texto: 'Que caminhos podemos explorar em conjunto?' },
        {
          t: 'p',
          texto:
            '**Psicologia.** Procuramos compreender como vive o medo. Para uma pessoa, o mais difícil é sentir-se fechada. Para outra, é imaginar que alguém a vê entrar em pânico. Essa diferença ajuda a orientar o acompanhamento.',
        },
        {
          t: 'p',
          texto:
            '**Terapia cognitivo-comportamental e exposição gradual.** A exposição gradual é uma das intervenções mais estudadas para fobias específicas. Consiste em aproximar-se, em condições seguras, daquilo que receia. Combinamos cada etapa consigo. Por exemplo, pode começar por observar o elevador a chegar e a partir, sem entrar. Mais tarde, poderá experimentar subir um piso com alguém de confiança.',
        },
        {
          t: 'p',
          texto:
            '**Hipnose clínica.** Se tiver interesse, podemos avaliar consigo a possibilidade de usar a hipnose como complemento, por exemplo, para trabalhar a tensão que surge ao imaginar a situação. Explicamos como decorre a sessão e pode decidir se quer experimentar.',
        },
        {
          t: 'p',
          texto:
            '**Desenvolvimento pessoal.** Se lhe custa dizer aos outros o que sente, podemos ensaiar formas de pedir apoio e de explicar os seus limites. Uma delas pode ser «Quero tentar, mas preciso que me deixes decidir quando avançar».',
        },
        {
          t: 'p',
          texto:
            '**Não precisa de escolher uma abordagem antes de vir.** Definimos consigo um objetivo e revemos os progressos em função do que conseguiu retomar.',
        },
        { t: 'p', texto: 'Consultas no Porto, em Paredes ou online.' },
        { t: 'botao', texto: 'Marcar consulta' },
      ],
    },
  ],
  perguntas: [
    {
      pergunta: 'Tenho de saber como começou?',
      resposta:
        'Não. Algumas pessoas recordam um episódio concreto. Outras não sabem quando o medo apareceu. Podemos começar pelo que acontece hoje.',
    },
    {
      pergunta: 'Vou ter de enfrentar o meu medo logo na primeira consulta?',
      resposta:
        'A primeira conversa serve para nos conhecermos e percebermos o que procura. Qualquer exercício é explicado e combinado consigo. Pode fazer perguntas, pedir uma pausa ou recusar.',
    },
    {
      pergunta: 'Como posso ajudar alguém que tem uma fobia?',
      resposta:
        'Pergunte «Quando isto acontece, o que gostarias que eu fizesse?». Evite preparar surpresas para pôr a pessoa à prova. Se já existe um plano de acompanhamento, pergunte como pode apoiar o passo que a pessoa escolheu.',
    },
    {
      pergunta: 'E se ainda sentir medo depois de fazer progressos?',
      resposta:
        'Pode sentir algum receio e, ainda assim, voltar a fazer algo importante para si. Também vale a pena reconhecer essas mudanças quando avalia o seu progresso.',
    },
  ],
  nota: 'Esta informação não substitui uma avaliação individual. Os resultados do acompanhamento variam de pessoa para pessoa. Não altere nem interrompa a medicação sem falar com o médico que a prescreveu.',
  encerramento: {
    italico: ['Talvez, para si, a liberdade comece', 'com uma resposta simples.'],
    destaque: '«Sim, domingo vou almoçar contigo.»',
  },
  relacionadas: ['stress', 'depressao', 'transtorno-de-panico-e-ataques-de-panico'],
  relacionadasRecolhidas: true,
})
