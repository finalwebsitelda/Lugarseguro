import type { PaginaDedicada } from './paginaDedicada'

import { T } from '../i18n/tr'
// Textos da página «Quando a dor parece insuportável» (/areas-de-intervencao/pensamentos-e-comportamentos-suicidas),
// página 21 enviada pelo Dr. Carlos Castro em dezembro de 2026. Contactos de ajuda imediata (112 e 1411) logo à entrada
// e no fim, separados da marcação de consultas
export const prevencao: PaginaDedicada = T({
  slug: 'pensamentos-e-comportamentos-suicidas',
  titulo: 'Quando a dor parece insuportável',
  imagemAbertura: '/imagens/prevencao/abertura-conversa.webp',
  posicaoImagem: '50% 35%',
  imagemEncerramento: '/imagens/prevencao/encerramento-lado-a-lado.webp',
  apoioImediato: true,
  semCaixaConsulta: true,
  abertura: {
    paragrafos: [
      'Se está a pensar em pôr fim à sua vida, pode ser difícil encontrar palavras para pedir ajuda. Pode começar por dizer a alguém de confiança o que está a acontecer agora.',
      '**«Estou a pensar em suicídio. Preciso que fiques comigo e me ajudes a procurar apoio.»**',
    ],
    botao: 'Preciso de ajuda',
    destinoBotao: 'O que pode fazer nos próximos minutos',
    atalho: { texto: 'Quero ajudar alguém ↓', destino: 'Quando a preocupação é com alguém de quem gosta' },
  },
  resumo: [
    {
      texto:
        'Se está em perigo imediato, ligue <<112|tel:112>>. Para falar com alguém agora, ligue <<1411|tel:1411>>, a Linha de Prevenção do Suicídio e Apoio Psicológico, gratuita e confidencial, 24 horas por dia.',
    },
  ],
  seccoes: [
    {
      titulo: 'O que pode fazer nos próximos minutos',
      blocos: [
        {
          t: 'aviso',
          texto:
            '**Se já fez algo para pôr a sua vida em risco, receia agir em breve ou não consegue manter-se em segurança, <<ligue 112|tel:112>> agora.** Diga onde está e o que aconteceu.',
        },
        {
          t: 'lista',
          itens: [
            '**Procure companhia.** Vá para junto de alguém de confiança ou peça-lhe que venha ter consigo. Se estiver longe, peça-lhe que se mantenha ao telefone enquanto procura ajuda.',
            '**Afaste-se do que possa colocar a sua segurança em risco.** Peça a outra pessoa que guarde temporariamente objetos ou medicamentos com que se possa magoar.',
            '**Fale com alguém preparado para ouvir.** Mesmo sem perigo imediato, pode ligar agora para a Linha de Prevenção do Suicídio e Apoio Psicológico, <<1411|tel:1411>>. É gratuita e funciona a qualquer hora.',
          ],
        },
        { t: 'subtitulo', texto: 'Se for mais fácil escrever' },
        { t: 'p', texto: 'Pode enviar esta mensagem ou mostrá-la a quem estiver perto de si.' },
        {
          t: 'quadro',
          texto: '«Não me sinto em segurança a sós. Podes vir ter comigo ou ligar-me agora? Preciso de ajuda.»',
        },
        {
          t: 'p',
          texto:
            'Se a primeira pessoa não responder, contacte outra ou ligue diretamente para uma das linhas acima. Em caso de perigo, não espere por uma resposta.',
        },
        { t: 'p', texto: '<<Voltar aos contactos de ajuda ↑|#ajuda>>' },
      ],
    },
    {
      titulo: 'Quando a preocupação é com alguém de quem gosta',
      blocos: [
        {
          t: 'p',
          texto:
            'Leve a sério frases como «sou um peso» ou «era melhor se eu não estivesse cá». Preste atenção a mudanças recentes, como o isolamento, despedidas inesperadas ou expressões de desespero. Pode iniciar a conversa mesmo sem ter a certeza do que se passa.',
        },
        {
          t: 'quadro',
          texto: '«Tenho reparado que tens sofrido muito. Estou aqui para te ouvir. Estás a pensar em suicídio?»',
        },
        {
          t: 'p',
          texto:
            'Perguntar diretamente sobre suicídio não aumenta o risco. Dê tempo à pessoa para responder. Se lhe disser que sim, procure perceber se já fez alguma coisa para se magoar, se tem um plano e se pensa agir em breve.',
        },
        {
          t: 'aviso',
          texto:
            '**Se houver perigo imediato, <<ligue 112|tel:112>> e fique com a pessoa até chegar ajuda, se for seguro fazê-lo.** Se estiverem ao telefone, procure saber onde ela está e mantenha o contacto enquanto mobiliza ajuda.',
        },
        { t: 'subtitulo', texto: 'O que pode dizer' },
        {
          t: 'p',
          texto: '«Agradeço que me tenhas contado. Quero ficar aqui contigo. Podemos ligar juntos para pedir ajuda?»',
        },
        { t: 'subtitulo', texto: 'O que evitar' },
        {
          t: 'p',
          texto:
            'Evite discutir, minimizar a dor ou pedir à pessoa que pense no sofrimento que causaria aos outros. Não prometa guardar segredo se a segurança estiver em risco.',
        },
        { t: 'subtitulo', texto: 'E depois da conversa?' },
        {
          t: 'p',
          texto:
            'Ajude a pessoa a procurar apoio profissional. Combine um momento concreto para voltar a falar e cumpra o combinado. Uma mensagem simples no dia seguinte pode dar continuidade ao apoio.',
        },
      ],
    },
    {
      titulo: 'Quando o sofrimento é difícil de explicar',
      blocos: [
        {
          t: 'p',
          texto:
            'Uma perda, uma doença, uma situação de violência, o isolamento ou dificuldades de saúde mental podem contribuir para o sofrimento. Por vezes, várias dificuldades acumulam-se. Outras vezes, a própria pessoa não consegue identificar o que mudou.',
        },
        { t: 'p', texto: 'Pode pedir ajuda mesmo sem conseguir explicar a origem da dor.' },
        { t: 'subtitulo', texto: 'E se houver autolesão?' },
        {
          t: 'p',
          texto:
            'Uma pessoa pode magoar-se sem intenção de morrer. Também pode ter pensamentos de suicídio. É importante perguntar o que aconteceu, ouvir sem julgamento e procurar avaliação profissional. Se houver lesões, procure cuidados médicos. Em caso de perigo imediato, <<ligue 112|tel:112>>.',
        },
      ],
    },
    {
      titulo: 'Um plano de segurança para os momentos difíceis',
      blocos: [
        {
          t: 'p',
          texto:
            'Quando estiver em segurança, pode preparar um plano com um profissional de saúde e, se desejar, com alguém de confiança. Escreva-o com as suas palavras e guarde-o num lugar fácil de encontrar.',
        },
        {
          t: 'pontos',
          itens: [
            'Que sinais me avisam de que a dor está a aumentar?',
            'O que já me ajudou a atravessar alguns minutos difíceis?',
            'Onde posso ir para estar em segurança e ter companhia?',
            'A quem posso dizer claramente que preciso de ajuda?',
            'Que profissionais e serviços posso contactar, inclusive à noite?',
            'Quem me pode ajudar a tornar o espaço à minha volta mais seguro?',
          ],
        },
        { t: 'p', texto: 'Se o perigo for imediato, <<ligue 112|tel:112>>. Não espere por terminar o plano.' },
      ],
    },
    {
      titulo: 'Acompanhamento no Lugar Seguro',
      blocos: [
        {
          t: 'p',
          texto:
            'Em consulta, podemos escutar o que tem vivido, identificar consigo as situações em que precisa de mais apoio e trabalhar num plano de segurança. Quando necessário, propomos a articulação com outros profissionais de saúde.',
        },
        {
          t: 'p',
          texto:
            '**A clínica não é um serviço de emergência.** Se precisa de apoio agora, use os <<contactos de ajuda imediata|#ajuda>>. Não aguarde resposta a um email, mensagem ou pedido de consulta.',
        },
        {
          t: 'p',
          texto: 'Consultas no Porto, em Paredes ou online. Atendimento de segunda a sexta-feira, das 10h às 20h.',
        },
        { t: 'botao', texto: 'Marcar consulta de acompanhamento' },
        { t: 'p', texto: '<<Clínica · 915 100 103|tel:+351915100103>>' },
      ],
    },
  ],
  tituloPerguntas: 'Perguntas que podem surgir',
  perguntas: [
    {
      pergunta: 'Posso pedir ajuda se estes pensamentos aparecem e desaparecem?',
      resposta:
        'Sim. Mesmo que o sofrimento diminua por momentos, vale a pena falar com alguém hoje. Pode ligar para <<1411|tel:1411>> e procurar uma avaliação profissional.',
    },
    {
      pergunta: 'Sou adolescente. Com quem posso falar?',
      resposta:
        'Procura um adulto em quem confies, na família, na escola ou num serviço de saúde. Se for difícil começar, mostra-lhe esta página. Se a primeira pessoa não te ouvir, procura outra. Se estiveres em perigo, liga <<112|tel:112>>.',
    },
    {
      pergunta: 'O que faço depois de sair das urgências?',
      resposta:
        'Siga as orientações que recebeu e confirme a próxima consulta. Se possível, combine com alguém como se vão manter em contacto. Se voltar a sentir que está em perigo, peça ajuda de emergência de imediato.',
    },
  ],
  nota: 'Esta página é informativa e não substitui uma avaliação clínica.',
  encerramento: {
    sobreImagem: true,
    textoAEsquerda: true,
    semBotao: true,
    italico: ['Se hoje lhe faltam as palavras, talvez possa pedir a alguém uma coisa muito simples…'],
    palavra: '«Fica aqui comigo.»',
    italicoDepois: [
      'Há momentos em que uma conversa começa assim. Com duas pessoas sentadas lado a lado, mesmo que, durante algum tempo, nenhuma delas saiba o que dizer.',
      'Não precisa de resolver hoje tudo o que lhe dói.',
    ],
    destaque: 'Deixe que alguém fique consigo e o ajude a dar o próximo passo.',
  },
  relacionadas: ['depressao', 'ansiedade', 'outras-situacoes-de-sofrimento-psicologico', 'stress'],
  relacionadasRecolhidas: true,
})
