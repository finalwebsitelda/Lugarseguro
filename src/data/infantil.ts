import type { PaginaDedicada } from './paginaDedicada'

import { T } from '../i18n/tr'
// Textos da página «Crianças e adolescentes» (/areas-de-intervencao/psicologia-infantil), enviados pelo Dr. Carlos Castro em dezembro de 2026
export const infantil: PaginaDedicada = T({
  slug: 'psicologia-infantil',
  titulo: 'Crianças e adolescentes',
  imagemAbertura: '/imagens/infantil/abertura-mae-filho.webp',
  posicaoImagem: '60% 50%',
  imagemEncerramento: '/imagens/infantil/encerramento-papagaio.webp',
  abertura: {
    frase: '«Como correu a escola?»\n«Bem.»',
    paragrafos: [
      'Até há pouco tempo, o caminho para casa mal chegava para ouvir as histórias do recreio. Agora, a resposta fica por ali. E, ao domingo à noite, o seu filho começa a perguntar se amanhã tem mesmo de ir à escola.',
      'Quer perceber o que mudou, mas cada pergunta parece fechar um pouco mais a conversa. Por onde começar?',
    ],
    botao: 'Como começar a conversa',
    destinoBotao: 'O que posso dizer quando a resposta é «não sei»?',
    atalho: { texto: 'Sou adolescente e quero pedir ajuda', destino: 'Se és adolescente e estás a ler isto' },
    aviso: 'Em perigo imediato, <<ligue 112|tel:112>>.',
  },
  resumo: [
    {
      titulo: 'O que observar',
      texto: 'O que mudou em relação ao habitual? Há quanto tempo? Em que momentos parece mais difícil?',
    },
    {
      titulo: 'Quando pedir apoio',
      texto:
        'Se a mudança persiste, causa sofrimento ou interfere no sono, na escola, nas amizades ou na vida familiar, procure orientação. Se o sofrimento for intenso, peça ajuda desde já.',
    },
    {
      titulo: 'Como ajudamos',
      texto:
        'Ouvimos a família e damos à criança ou ao adolescente espaço para contar a sua versão, à sua maneira. <<Conhecer o acompanhamento|#como-podemos-ajudar-no-lugar-seguro>>',
    },
  ],
  seccoes: [
    {
      titulo: 'O que posso dizer quando a resposta é «não sei»?',
      blocos: [
        {
          t: 'p',
          texto:
            'Escolha um momento tranquilo. Para algumas crianças e jovens, é mais fácil conversar enquanto fazem um lanche ou caminham lado a lado.',
        },
        { t: 'subtitulo', texto: 'Com uma criança' },
        {
          t: 'quadro',
          texto:
            '«Tenho reparado que aos domingos ficas preocupado com a escola. Queres desenhar o teu dia de amanhã? Podes mostrar-me a parte de que mais gostas e a que gostavas de mudar.»',
        },
        { t: 'subtitulo', texto: 'Com um adolescente' },
        {
          t: 'quadro',
          texto:
            '«Reparei que tens vindo logo para casa em vez de ficares com o teu grupo. Como têm sido os intervalos para ti?»',
        },
        {
          t: 'p',
          texto:
            'Faça uma pausa. Se ouvir «agora não», pode responder «Está bem. Depois do jantar vou dar uma volta. Queres vir comigo?» Retome o assunto mais tarde, como combinou.',
        },
        {
          t: 'p',
          texto:
            'Se o seu filho começar a contar o que se passa, experimente perguntar antes de dar conselhos. **«Queres que te ouça ou que pensemos juntos no que fazer?»**',
        },
      ],
    },
    {
      titulo: 'É uma fase ou é altura de procurar ajuda?',
      blocos: [
        {
          t: 'p',
          texto:
            'Uma tarde em silêncio pode ser apenas uma tarde cansativa. O que merece atenção é a diferença em relação ao que era habitual para aquela criança ou jovem.',
        },
        {
          t: 'pontos',
          itens: [
            '**Na infância,** pode voltar a ser difícil separar-se dos pais, adormecer ou participar em brincadeiras de que gostava.',
            '**Na adolescência,** pode haver um afastamento dos amigos, irritabilidade persistente ou perda de interesse em atividades importantes.',
            '**Em qualquer idade,** podem surgir alterações do sono ou do apetite, dificuldades de concentração ou faltas frequentes à escola.',
          ],
        },
        {
          t: 'p',
          texto:
            'Estes sinais podem ter várias explicações. Se há dores de barriga ou de cabeça repetidas, fale também com o pediatra ou o médico de família para avaliar possíveis causas físicas.',
        },
        {
          t: 'p',
          texto:
            'Ao pedir ajuda, pode ser útil levar um exemplo do que acontece, quando começou e em que situações o seu filho se sente melhor. Não precisa de chegar à consulta com um diagnóstico.',
        },
      ],
    },
    {
      titulo: 'Se és adolescente e estás a ler isto',
      blocos: [
        {
          t: 'p',
          texto:
            'Talvez saibas que alguma coisa mudou, mas ainda não consigas explicar o quê. Podes mostrar esta página a um adulto em quem confies ou enviar uma mensagem assim.',
        },
        {
          t: 'quadro',
          texto:
            '«Tenho dito que está tudo bem porque não sei como começar. Podemos falar um bocadinho hoje? Preciso que me oiças primeiro.»',
        },
        {
          t: 'p',
          texto:
            'Podes escolher alguém da família, um professor ou o psicólogo da escola. Se a primeira pessoa não perceber, procura outra. Se estiveres em perigo agora, pede ajuda a um adulto de confiança que esteja perto de ti e <<liga 112|tel:112>>.',
        },
      ],
    },
    {
      titulo: 'E se o meu filho disser que não quer viver?',
      blocos: [
        {
          t: 'p',
          texto:
            'Leve a sério o que ouviu. Fique junto dele e pergunte com calma e sem rodeios «Estás a pensar em suicidar-te?» Escute a resposta sem o julgar. Procure ajuda profissional imediata, mesmo que não saiba avaliar o risco.',
        },
        {
          t: 'aviso',
          texto:
            '**Se houver perigo imediato, uma tentativa de suicídio ou se não conseguir garantir a segurança, ligue <<112|tel:112>>.** Não deixe a criança ou o jovem sozinho. Se puder fazê-lo em segurança, afaste medicamentos e objetos que possam causar lesões. Não espere por uma consulta ou por uma resposta da clínica.',
        },
        { t: 'p', texto: '[[Ver contactos de apoio urgente]]' },
      ],
    },
    {
      titulo: 'Como podemos ajudar no Lugar Seguro?',
      blocos: [
        {
          t: 'p',
          texto:
            '«Já tentámos várias coisas e as manhãs continuam a ser uma luta.» Podemos começar por ouvir como é sair de casa para a escola, tanto para quem acompanha como para quem lá vai.',
        },
        {
          t: 'p',
          texto:
            '**Psicologia.** Consoante a idade, recorremos à conversa, ao desenho ou à brincadeira para conhecer a criança, os seus interesses e as suas preocupações. Com o adolescente, procuramos perceber também o que ele próprio gostaria de mudar.',
        },
        {
          t: 'p',
          texto:
            '**Orientação parental.** Podemos rever uma rotina com os pais ou cuidadores e escolher uma mudança para experimentar em casa. Por exemplo, combinar à noite o que cada pessoa vai fazer de manhã.',
        },
        {
          t: 'p',
          texto:
            '**Terapia cognitivo-comportamental.** Quando indicada, ajuda a explorar o que o jovem pensa, sente e faz numa situação difícil. Se receia ficar sozinho no intervalo, podemos ensaiar como pedir a um colega para se juntar ao grupo.',
        },
        {
          t: 'p',
          texto:
            '**Hipnose clínica.** Pode ser considerada como recurso complementar após avaliação individual, se for adequada à idade e à situação. Explicamos a proposta à família e à criança ou ao jovem, respeitamos a sua vontade e obtemos o consentimento necessário. A participação é voluntária.',
        },
        {
          t: 'p',
          texto:
            '**Desenvolvimento pessoal.** Podemos trabalhar a autonomia, a confiança e a capacidade de dizer «não» ou pedir ajuda, com exemplos da vida do jovem.',
        },
        {
          t: 'p',
          texto:
            'As opções dependem das necessidades de cada família. Quando se justifica, articulamos o apoio com a escola ou outros profissionais, com as autorizações necessárias. Revemos os progressos com a família e com o jovem.',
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
      pergunta: 'Como explico a primeira consulta a uma criança?',
      resposta:
        '«Vamos conhecer uma pessoa que nos vai ajudar a perceber porque é que as manhãs têm sido difíceis. Também podes fazer perguntas.» Evite apresentar a consulta como um castigo.',
    },
    {
      pergunta: 'Os pais estão presentes durante toda a consulta?',
      resposta:
        'Depende da idade e das necessidades da criança ou do jovem. Podemos combinar momentos em família e momentos individuais. Ao marcar, pergunte quem deve estar presente no primeiro encontro.',
    },
    {
      pergunta: 'O que fica entre o adolescente e o profissional?',
      resposta:
        'No início, explicamos ao jovem e à família como funciona a confidencialidade. Combinamos como falar dos progressos, respeitando a privacidade do jovem. Se houver risco para a sua segurança ou a de outra pessoa, poderá ser necessário partilhar informação para o proteger.',
    },
    {
      pergunta: 'E se o meu filho não quiser vir?',
      resposta:
        'Procure perceber o que o preocupa. Talvez receie que falem sobre ele sem o ouvir. Pode começar por pedir orientação enquanto mãe, pai ou cuidador para pensar em como o envolver. Em caso de risco, procure ajuda imediata.',
    },
  ],
  nota: 'Esta informação não substitui uma avaliação individual. Os resultados do acompanhamento variam de pessoa para pessoa. Não altere nem interrompa a medicação sem falar com o médico que a prescreveu.',
  encerramento: {
    italico: ['«Ainda não sei como te contar.»'],
    destaque: '«Temos tempo. Queres que vá contigo dar uma volta?»',
  },
  relacionadas: ['stress', 'depressao', 'transtorno-de-panico-e-ataques-de-panico'],
  relacionadasRecolhidas: true,
})
