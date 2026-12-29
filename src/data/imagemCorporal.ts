import type { PaginaDedicada } from './paginaDedicada'

import { T } from '../i18n/tr'
// Textos da página «Imagem corporal e aceitação de si» (/areas-de-intervencao/transtorno-dismorfico-corporal, antes
// «Imagem corporal e perturbação dismórfica corporal»), página 17 enviada pelo Dr. Carlos Castro em dezembro de 2026
export const imagemCorporal: PaginaDedicada = T({
  slug: 'transtorno-dismorfico-corporal',
  titulo: 'Imagem corporal e aceitação de si',
  imagemAbertura: '/imagens/imagem-corporal/abertura-espelho.webp',
  posicaoImagem: '50% 35%',
  imagemEncerramento: '/imagens/imagem-corporal/encerramento-arvore.webp',
  abertura: {
    frase: 'Quando olhar para o espelho se torna mais difícil do que deveria…',
    paragrafos: [
      'Gosta da pessoa que vê quando se olha ao espelho?\nOu aprendeu a procurar primeiro aquilo que gostaria de mudar?',
      'Evita fotografias, determinados tipos de roupa ou situações em que se sente demasiado exposto?',
      'Compara frequentemente a sua aparência com a de outras pessoas?',
      'Sente que seria mais feliz, mais amado ou mais aceite se tivesse um corpo diferente?',
      'Talvez tenha passado uma parte significativa da sua vida a tentar corresponder a uma imagem idealizada de si próprio.',
      'E, pelo caminho, tenha esquecido quanta vida existe em si para além dessa imagem.',
      '**E se pudesse aprender a olhar para si com outros olhos?**',
    ],
    botao: 'Marcar consulta',
    botaoMarcar: true,
    destinoBotao: '',
    atalho: { texto: 'Um momento consigo', destino: 'Um pequeno momento consigo' },
  },
  resumo: [
    {
      titulo: 'O que é',
      texto: 'A imagem corporal é a forma como percecionamos, pensamos e sentimos o nosso corpo e a nossa aparência.',
    },
    {
      titulo: 'Sinais comuns',
      texto:
        'Insatisfação persistente com a aparência, comparação excessiva, vergonha, autocrítica, desconforto perante o espelho e dificuldade em aceitar as transformações do corpo.',
    },
    {
      titulo: 'Como ajudamos',
      texto:
        'Ajudamo-lo a compreender a origem do seu desconforto, a desenvolver uma relação mais respeitadora consigo próprio e a reconhecer o seu valor para além da aparência física.\n<<Saber mais sobre a perturbação dismórfica corporal|#perturbacao-dismorfica-corporal>>',
    },
  ],
  seccoes: [
    {
      titulo: 'O que vê quando se olha ao espelho?',
      blocos: [
        { t: 'p', texto: 'Quando nos olhamos ao espelho, vemos muito mais do que uma imagem.' },
        { t: 'p', texto: 'Vemos também a nossa história.' },
        {
          t: 'p',
          texto:
            'As palavras que ouvimos.\nAs comparações que fizeram connosco.\nAs críticas que guardámos.\nOs padrões de beleza que aprendemos a admirar.\nAs experiências de rejeição e os momentos em que sentimos que não éramos suficientemente bons.',
        },
        {
          t: 'p',
          texto:
            'Por vezes, continuamos a olhar para nós através dos olhos de alguém que, em determinado momento da nossa vida, nos fez sentir inadequados.',
        },
        { t: 'p', texto: 'E algumas dessas vozes acabam por se transformar na nossa própria voz interior.' },
        { t: 'p', texto: 'Talvez seja importante perguntarmo-nos…' },
        { t: 'quadro', texto: 'Quando me critico ao espelho, de quem é, verdadeiramente, a voz que estou a escutar?' },
      ],
    },
    {
      titulo: 'Quando a aparência começa a condicionar a vida',
      blocos: [
        { t: 'p', texto: 'Talvez se reconheça em algumas destas situações.' },
        {
          t: 'pontos',
          itens: [
            'Evita olhar-se ao espelho ou verifica repetidamente a sua aparência.',
            'Sente dificuldade em aceitar elogios.',
            'Compara constantemente o seu corpo com o de outras pessoas.',
            'Evita ser fotografado ou filmado.',
            'Sente necessidade de esconder determinadas características físicas.',
            'Muda várias vezes de roupa antes de sair de casa.',
            'Evita a praia, a piscina ou determinados encontros sociais.',
            'Sente vergonha ou desconforto na intimidade.',
            'Procura frequentemente a aprovação dos outros.',
            'Acredita que precisa de mudar fisicamente para poder ser feliz.',
          ],
        },
        {
          t: 'p',
          texto:
            'Quando estas preocupações começam a limitar a liberdade de viver, merecem ser compreendidas e cuidadas.',
        },
      ],
    },
    {
      titulo: 'A comparação e a ilusão da perfeição',
      blocos: [
        { t: 'p', texto: 'Nas redes sociais, deparamo-nos diariamente com imagens cuidadosamente escolhidas.' },
        {
          t: 'p',
          texto:
            'Fotografias editadas.\nFiltros que suavizam a pele e transformam os rostos.\nMomentos escolhidos para mostrar aquilo que cada pessoa deseja partilhar.',
        },
        {
          t: 'p',
          texto:
            'E, muitas vezes, acabamos por comparar a nossa realidade quotidiana com a imagem cuidadosamente construída de alguém.',
        },
        {
          t: 'p',
          texto:
            'Esta comparação pode alimentar sentimentos de inadequação, insegurança e insatisfação, particularmente durante a adolescência, quando a identidade e a relação com o próprio corpo ainda estão a desenvolver-se. Mas também ao longo de toda a vida adulta.',
        },
        {
          t: 'quadro',
          texto:
            'Quantas vezes estará a comparar aquilo que conhece intimamente em si com aquilo que os outros escolheram mostrar?',
        },
      ],
    },
    {
      titulo: 'O corpo também tem uma história',
      destaque: true,
      blocos: [
        { t: 'p', texto: 'O nosso corpo transforma-se ao longo da vida.' },
        {
          t: 'p',
          texto:
            'Muda com o crescimento, com a maternidade, com o envelhecimento, com as doenças, com os acidentes e com tantas outras experiências que fazem parte da nossa existência.',
        },
        { t: 'p', texto: 'Por vezes, muda de formas que não escolhemos.' },
        {
          t: 'p',
          texto:
            '_Uma cicatriz.\nUma alteração de peso.\nUma limitação física.\nA perda de cabelo.\nUma cirurgia.\nAs marcas do tempo.\nA perda de capacidades que, durante anos, considerámos naturais._',
        },
        {
          t: 'p',
          texto:
            'Aceitar essas transformações pode envolver tristeza, revolta, medo e até um processo de luto pela imagem ou pelas capacidades que tínhamos anteriormente.',
        },
        { t: 'p', texto: 'E todos esses sentimentos merecem espaço.' },
        {
          t: 'p',
          texto:
            'Não precisamos de gostar de todas as características do nosso corpo para começarmos a tratá-lo com respeito, dignidade e carinho.',
        },
        {
          t: 'p',
          texto:
            'Podemos desejar mudar aquilo que está ao nosso alcance e, simultaneamente, aprender a cuidar da pessoa que somos hoje.',
        },
        {
          t: 'quadro',
          texto:
            'O seu corpo merece ser cuidado em todas as etapas da sua vida. Inclusive naquelas em que lhe é mais difícil aceitá-lo.',
        },
      ],
    },
    {
      titulo: 'Quando a preocupação se torna excessiva',
      blocos: [
        { t: 'subtitulo', texto: 'Perturbação dismórfica corporal' },
        {
          t: 'p',
          texto:
            'Algumas pessoas desenvolvem uma preocupação intensa e persistente com determinados aspetos da sua aparência que, para os outros, podem ser pouco percetíveis ou mesmo impercetíveis.',
        },
        {
          t: 'p',
          texto: 'Esta preocupação pode ocupar uma parte significativa do dia e provocar um sofrimento profundo.',
        },
        { t: 'p', texto: 'Entre as manifestações possíveis encontram-se…' },
        {
          t: 'pontos',
          itens: [
            'Pensamentos repetitivos sobre a aparência.',
            'Verificações frequentes ao espelho ou evitamento do mesmo.',
            'Comparações constantes com outras pessoas.',
            'Tentativas persistentes de esconder determinadas características.',
            'Necessidade repetida de obter garantias sobre a aparência.',
            'Procura frequente de procedimentos estéticos.',
            'Isolamento e dificuldades na vida pessoal, social ou profissional.',
          ],
        },
        {
          t: 'p',
          texto:
            'A perturbação dismórfica corporal pode afetar homens e mulheres e surgir em diferentes fases da vida.',
        },
        {
          t: 'p',
          texto: 'É uma condição de saúde mental que merece compreensão, avaliação e tratamento especializado.',
        },
        {
          t: 'p',
          texto:
            '**O sofrimento é real, mesmo quando os outros têm dificuldade em compreender aquilo que a pessoa sente.**',
        },
      ],
    },
    {
      titulo: 'E se pudesse mudar a forma como fala consigo?',
      blocos: [
        {
          t: 'tabela',
          cabecalho: ['Quando a autocrítica fala…', 'Quando começa a cuidar de si…'],
          linhas: [
            ['«Não gosto nada de mim.»', '«Estou a aprender a aceitar-me.»'],
            ['«Tenho de ser perfeito.»', '«Posso permitir-me ser humano.»'],
            ['«O meu corpo desiludiu-me.»', '«Posso reconhecer aquilo que o meu corpo tem vivido.»'],
            ['«Só serei feliz quando mudar.»', '«Também mereço viver momentos felizes agora.»'],
            ['«Ninguém vai gostar de mim assim.»', '«O meu valor vai muito além da minha aparência.»'],
            ['«Tenho vergonha do meu corpo.»', '«Posso começar por tratá-lo com respeito.»'],
          ],
        },
        { t: 'p', texto: 'Talvez algumas destas novas palavras ainda lhe pareçam difíceis de acreditar.' },
        {
          t: 'p',
          texto:
            'Não precisa de as sentir todas hoje.\nPode começar por uma.\nAquela que conseguir acolher neste momento.',
        },
      ],
    },
    {
      titulo: 'Como podemos ajudar no Lugar Seguro?',
      blocos: [
        { t: 'subtitulo', texto: '01 — Compreender a sua história' },
        {
          t: 'p',
          texto:
            'Explorar as experiências, mensagens, críticas e acontecimentos que podem ter influenciado a construção da sua imagem corporal.',
        },
        { t: 'subtitulo', texto: '02 — Trabalhar a autoestima e a autocrítica' },
        {
          t: 'p',
          texto:
            'Identificar padrões de pensamento, exigências excessivas e crenças que condicionam a forma como se vê e se relaciona consigo.',
        },
        { t: 'subtitulo', texto: '03 — Desenvolver uma relação mais consciente com o corpo' },
        {
          t: 'p',
          texto:
            'Promover o autoconhecimento, a regulação emocional, a autocompaixão e uma maior capacidade de viver o presente.',
        },
        {
          t: 'p',
          texto:
            'Quando adequado, a Hipnose Clínica poderá ser utilizada como recurso complementar no trabalho emocional.',
        },
        { t: 'subtitulo', texto: '04 — Recuperar a liberdade de viver' },
        {
          t: 'p',
          texto:
            'Apoiar a construção de uma relação mais segura consigo próprio, permitindo-lhe retomar progressivamente experiências e atividades que tem evitado.',
        },
        {
          t: 'p',
          texto:
            'Perante sinais de perturbação dismórfica corporal ou de <<perturbações do comportamento alimentar|/areas-de-intervencao/disturbios-alimentares>>, recomendamos uma avaliação especializada e a articulação com os profissionais adequados.',
        },
        {
          t: 'quadro',
          texto:
            '«O espelho pode mostrar-lhe o seu rosto, mas nunca conseguirá mostrar-lhe a dimensão da sua Alma.» — Carlos Castro',
        },
      ],
    },
    {
      titulo: 'Um pequeno momento consigo',
      destaque: true,
      blocos: [
        { t: 'p', texto: 'Se se sentir confortável, permita-se fechar os olhos por alguns instantes.' },
        { t: 'p', texto: 'Respire tranquilamente.' },
        { t: 'p', texto: 'Imagine que está diante de uma pessoa que ama profundamente.' },
        {
          t: 'p',
          texto:
            'Uma pessoa que lhe confessa que não gosta do seu corpo, que se sente inadequada e que tem dificuldade em aceitar-se.',
        },
        { t: 'p', texto: '_O que lhe diria?\nComo a acolheria?\nCom que palavras procuraria confortá-la?_' },
        { t: 'p', texto: 'Agora, permita-se imaginar que essa pessoa é…' },
        { t: 'quadro', texto: 'Você.' },
        {
          t: 'p',
          texto: 'E que talvez também mereça receber de si todo esse carinho, essa compreensão e essa ternura.',
        },
      ],
    },
  ],
  perguntas: [
    {
      pergunta: 'É normal não gostar de algumas partes do meu corpo?',
      resposta:
        'Sim. A insatisfação ocasional com determinados aspetos da aparência é uma experiência comum. Importa compreender o sofrimento que provoca e o impacto que tem na sua vida.',
    },
    {
      pergunta: 'Aceitar o meu corpo significa desistir de o melhorar?',
      resposta:
        'Não. Pode cuidar da sua saúde, da sua aparência e do seu bem-estar enquanto desenvolve uma relação mais respeitadora consigo.',
    },
    {
      pergunta: 'Os homens também podem sofrer com a imagem corporal?',
      resposta:
        'Sim. As preocupações podem envolver, entre outros aspetos, a musculatura, o cabelo, o peso, a altura ou determinadas características físicas.',
    },
    {
      pergunta: 'Uma cirurgia estética resolve a insatisfação com a imagem corporal?',
      resposta:
        'Depende das circunstâncias e das expectativas. Quando existe uma preocupação persistente e desproporcionada com a aparência, é importante procurar uma avaliação psicológica especializada antes de tomar decisões sobre procedimentos estéticos.',
    },
    {
      pergunta: 'Como posso ajudar um filho que não gosta do seu corpo?',
      resposta:
        'Escute-o com atenção, evite comparações e comentários depreciativos sobre a aparência e valorize as suas qualidades, interesses e capacidades. Se existir sofrimento persistente, procure orientação profissional.',
    },
    {
      pergunta: 'É possível aprender a aceitar o envelhecimento?',
      resposta:
        'Sim. O acompanhamento pode ajudar a compreender as emoções associadas às mudanças físicas, à passagem do tempo e à construção de uma nova relação consigo próprio.',
    },
  ],
  nota: 'Esta informação não substitui uma avaliação individual. Os resultados do acompanhamento variam de pessoa para pessoa. Não altere nem interrompa a medicação sem falar com o médico que a prescreveu.',
  encerramento: {
    sobreImagem: true,
    textoAEsquerda: true,
    italico: [
      'O seu corpo acompanhou-o em todos os dias da sua vida.',
      'Nos momentos de alegria e nos momentos de dor.\nNos encontros, nas despedidas, nas conquistas e nos recomeços.',
      'Guarda marcas de caminhos que percorreu e de batalhas que, por vezes, mais ninguém conhece.',
      'Talvez não consiga, ainda, gostar de tudo aquilo que vê ao espelho.',
      'E está tudo bem começar por aí.',
      'Comece por se respeitar.\nPor se escutar.\nPor se cuidar.',
      'E, pouco a pouco, permita-se voltar a fazer as pazes…',
    ],
    palavra: 'Consigo.',
    destaque: '',
    fecho: 'Esperamos por Si… com o Sorriso de Sempre!',
  },
  relacionadas: [
    'disturbios-alimentares',
    'relacao-emocional-com-a-alimentacao',
    'problemas-de-auto-estima',
    'ansiedade',
  ],
  relacionadasRecolhidas: true,
})
