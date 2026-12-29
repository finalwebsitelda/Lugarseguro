import type { PaginaDedicada } from './paginaDedicada'

import { T } from '../i18n/tr'
// Textos da página «Autoestima e autoconfiança» (/areas-de-intervencao/problemas-de-auto-estima), enviados pelo Dr. Carlos Castro em dezembro de 2026
export const autoestima: PaginaDedicada = T({
  slug: 'problemas-de-auto-estima',
  titulo: 'Autoestima e autoconfiança',
  imagemAbertura: '/imagens/autoestima/abertura-flores-caderno.webp',
  posicaoImagem: '60% 50%',
  imagemEncerramento: '/imagens/autoestima/encerramento.webp',
  abertura: {
    frase: 'Quando alguém lhe faz um elogio, dá por si a explicar por que razão não o merece?',
    paragrafos: [
      'No fim de uma reunião, uma colega aproxima-se. «A forma como explicaste aquilo ajudou-me imenso.»',
      '«Ora, não foi nada. Qualquer pessoa fazia o mesmo.»',
      'Na véspera, passou duas horas a preparar aquela explicação. Até encontrou um exemplo que fez toda a diferença. Porque será tão difícil dar valor à sua parte?',
    ],
    botao: 'Experimentar um exercício',
    destinoBotao: 'O que diria a uma pessoa de quem gosta?',
  },
  resumo: [
    { titulo: 'Autoestima', texto: 'É o valor que reconhece em si, mesmo quando algo corre mal.' },
    { titulo: 'Autoconfiança', texto: 'É a confiança que tem nas suas capacidades para lidar com uma situação.' },
    {
      titulo: 'Como ajudamos',
      texto:
        'Partimos de uma situação em que costuma duvidar de si e decidimos consigo o que gostaria de fazer de outra forma. <<Conhecer as possibilidades de acompanhamento|#como-podemos-ajudar-no-lugar-seguro>>',
    },
  ],
  seccoes: [
    {
      titulo: 'Posso confiar no que faço e duvidar do meu valor?',
      blocos: [
        {
          t: 'p',
          texto:
            'Sim. Pode sentir-se à vontade a dirigir uma reunião e, ainda assim, passar o resto do dia a pensar na única pergunta a que não soube responder.',
        },
        {
          t: 'p',
          texto:
            'Também pode acontecer o contrário. Imagine que vai aprender a conduzir. Pode ter dúvidas sobre a sua capacidade de estacionar e, ao mesmo tempo, aceitar com tranquilidade que está a aprender.',
        },
        {
          t: 'p',
          texto:
            'Repare na distância entre «ainda tenho dificuldade em fazer isto» e «não sirvo para nada». A primeira frase dá-lhe uma pista sobre o que pode praticar. A segunda põe em causa tudo o que é.',
        },
      ],
    },
    {
      titulo: 'Onde se nota a autocrítica no dia a dia?',
      blocos: [
        {
          t: 'pontos',
          itens: [
            'Aceita mais uma tarefa quando já tem o dia cheio, por receio de desiludir alguém.',
            'Guarda uma ideia para si e, minutos depois, ouve outra pessoa dizer o mesmo.',
            'Quando algo corre bem, atribui o resultado à sorte. Quando corre mal, assume toda a culpa.',
            'Antes de tomar uma decisão, pergunta a várias pessoas o que fariam e acaba por perder de vista o que queria.',
          ],
        },
        {
          t: 'p',
          texto:
            'Um episódio isolado diz pouco sobre si. Vale a pena reparar no que se repete e no que tem deixado de fazer por receio de falhar ou de desagradar.',
        },
      ],
    },
    {
      titulo: 'O que diria a uma pessoa de quem gosta?',
      blocos: [
        {
          t: 'p',
          texto: 'Escolha um pequeno contratempo recente. Imagine, por exemplo, que enviou um email sem o anexo.',
        },
        { t: 'subtitulo', texto: '1. Repare no que disse a si.' },
        { t: 'quadro', texto: '«Sou sempre a mesma coisa. Não faço nada de jeito.»' },
        { t: 'subtitulo', texto: '2. Imagine que foi um amigo a enganar-se.' },
        { t: 'quadro', texto: '«Esqueceste-te do ficheiro. Ainda vais a tempo de o enviar.»' },
        { t: 'subtitulo', texto: '3. Experimente dizer o mesmo a si.' },
        {
          t: 'quadro',
          texto: '«Esqueci-me do anexo. Vou enviá-lo agora e confirmar os ficheiros antes do próximo email.»',
        },
        { t: 'p', texto: 'O erro continua a merecer a sua atenção. E pode corrigi-lo sem se insultar.' },
      ],
    },
    {
      titulo: 'Como podemos ajudar no Lugar Seguro?',
      blocos: [
        { t: 'p', texto: '_«Já tentei mudar a forma como me trato, mas continuo a exigir demasiado de mim.»_' },
        {
          t: 'p',
          texto:
            'Se esta frase lhe é familiar, podemos começar por perceber como tem sido o seu dia, em que momentos a exigência aumenta e o que já lhe trouxe algum alívio. Que diferença gostaria de sentir primeiro?',
        },
        {
          t: 'p',
          texto:
            'Se, por exemplo, quer conseguir dizer «hoje não posso», podemos explorar várias possibilidades consigo.',
        },
        {
          t: 'p',
          texto:
            '**Psicologia.** Procuramos compreender o que receia que aconteça se disser que não e como as suas experiências e relações influenciam esse receio.',
        },
        {
          t: 'p',
          texto:
            '**Terapia cognitivo-comportamental.** Podemos trabalhar a ideia de que recusar um pedido é ser egoísta, ensaiar uma resposta e observar o que acontece quando a usa numa situação do dia a dia.',
        },
        {
          t: 'p',
          texto:
            '**Hipnose clínica.** Se tiver interesse e houver indicação, podemos recorrer a esta técnica complementar para explorar, em imaginação, como seria expressar o que precisa com serenidade.',
        },
        {
          t: 'p',
          texto:
            '**Desenvolvimento pessoal.** Podemos clarificar as suas prioridades e reservar espaço na agenda para algo importante para si que tem ficado sempre para depois.',
        },
        {
          t: 'p',
          texto:
            'Não precisa de escolher uma abordagem antes da primeira consulta. Conversamos sobre estas e outras possibilidades, ajustamos o acompanhamento às suas necessidades e revemos consigo o que mudou no seu dia a dia.',
        },
        { t: 'p', texto: 'Consultas no Porto, em Paredes ou online.' },
        { t: 'botao', texto: 'Marcar consulta' },
      ],
    },
  ],
  perguntas: [
    {
      pergunta: 'Aceitar um elogio é sinal de arrogância?',
      resposta:
        'Pode reconhecer o seu contributo e apreciar o de quem trabalhou consigo. «Obrigado, fico contente por saber que foi útil» é uma forma simples de receber um elogio.',
    },
    {
      pergunta: 'Como posso dizer que não sem me justificar tanto?',
      resposta:
        'Se costuma responder logo, experimente pedir tempo. «Vou ver se consigo e digo-te à tarde.» Assim pode decidir com calma se tem disponibilidade.',
    },
    {
      pergunta: 'E se ainda sentir culpa depois de pôr um limite?',
      resposta:
        'Pergunte a si se faltou a um compromisso ou se apenas tomou uma decisão que alguém preferia que fosse diferente. Essa distinção pode ajudar a perceber se há algo a reparar.',
    },
    {
      pergunta: 'Quando faz sentido procurar apoio?',
      resposta:
        'Se a autocrítica lhe causa sofrimento frequente, condiciona as suas relações ou leva a desistir de oportunidades importantes, pode trazer um desses episódios à primeira consulta. Não precisa de saber quando tudo começou.',
    },
  ],
  nota: 'Esta informação não substitui uma avaliação individual. Os resultados do acompanhamento variam de pessoa para pessoa. Não altere nem interrompa a medicação sem falar com o médico que a prescreveu.',
  encerramento: {
    italico: ['Da próxima vez que ouvir «ajudaste-me imenso»,', 'talvez consiga responder simplesmente…'],
    destaque: '«Deu-me trabalho. E fico feliz por ter ajudado.»',
  },
  relacionadas: ['stress', 'depressao', 'transtorno-de-panico-e-ataques-de-panico'],
  relacionadasRecolhidas: true,
})
