import type { PaginaDedicada } from './paginaDedicada'

import { T } from '../i18n/tr'
// Textos da página «Perturbações do comportamento alimentar» (/areas-de-intervencao/disturbios-alimentares),
// versão 2 enviada pelo Dr. Carlos Castro em dezembro de 2026
export const perturbacoes: PaginaDedicada = T({
  slug: 'disturbios-alimentares',
  titulo: 'Perturbações do comportamento alimentar',
  imagemAbertura: '/imagens/perturbacoes/abertura-mae-e-filha.webp',
  posicaoImagem: '50% 40%',
  imagemEncerramento: '/imagens/perturbacoes/encerramento-lago.webp',
  abertura: {
    frase: 'Quando a relação com a comida e com o próprio corpo se transforma numa fonte de sofrimento.',
    paragrafos: [
      'Sente que a alimentação ocupa demasiado espaço nos seus pensamentos?\nVive com medo de aumentar de peso?\nSente culpa, vergonha ou ansiedade depois de comer?\nEvita refeições em família ou encontros com amigos por causa da alimentação?',
      'Ou talvez esteja aqui porque alguém que ama está a atravessar uma situação que o preocupa.',
      'Por vezes, é difícil explicar aquilo que se sente.\nÉ difícil pedir ajuda.\nE pode ser ainda mais difícil acreditar que é possível voltar a viver com tranquilidade.',
      '**Mas a recuperação é possível. E merece receber ajuda.**',
    ],
    botao: 'Marcar consulta',
    botaoMarcar: true,
    destinoBotao: '',
    atalho: { texto: 'Como apoiar alguém', destino: 'Quando é alguém que amamos…' },
  },
  resumo: [
    {
      titulo: 'O que são',
      texto:
        'São perturbações de saúde mental que afetam a relação com a alimentação e que podem comprometer seriamente a saúde física, emocional e social.',
    },
    {
      titulo: 'Sinais comuns',
      texto:
        'Restrição alimentar, episódios de ingestão compulsiva, comportamentos compensatórios, medo intenso de aumentar de peso, culpa e preocupação excessiva com a alimentação ou com a imagem corporal.',
    },
    {
      titulo: 'Como ajudamos',
      texto:
        'Procuramos compreender o sofrimento emocional, prestar apoio e orientar para o acompanhamento especializado e multidisciplinar adequado a cada situação.\n<<Quando procurar ajuda urgente|#quando-procurar-ajuda-urgente>>',
    },
  ],
  seccoes: [
    {
      titulo: 'Quando comer deixa de ser um momento de tranquilidade',
      blocos: [
        {
          t: 'p',
          texto:
            'Para algumas pessoas, aquilo que parece um gesto tão natural como sentar-se à mesa pode transformar-se num momento de grande ansiedade.',
        },
        {
          t: 'p',
          texto:
            'Escolher o que comer.\nComer na presença de outras pessoas.\nLidar com aquilo que sentem depois de uma refeição.\nOlhar para o próprio corpo.',
        },
        {
          t: 'p',
          texto: 'São experiências que podem gerar medo, vergonha, culpa e um enorme desgaste emocional.',
        },
        {
          t: 'p',
          texto:
            'Muitas vezes, esse sofrimento é vivido em silêncio, escondido até daqueles que mais gostam da pessoa.',
        },
        {
          t: 'p',
          texto:
            'As perturbações do comportamento alimentar podem surgir em diferentes idades e afetar pessoas de qualquer género, peso ou constituição física.',
        },
        {
          t: 'p',
          texto:
            'Resultam de uma interação complexa entre fatores biológicos, psicológicos, familiares, sociais e culturais.',
        },
        { t: 'p', texto: 'Não são uma escolha, uma vaidade ou uma falta de força de vontade.' },
        {
          t: 'quadro',
          texto: 'Há sofrimentos que não se conseguem ver ao espelho. E que merecem, igualmente, ser cuidados.',
        },
      ],
    },
    {
      titulo: 'Conhecer para compreender',
      blocos: [
        {
          t: 'acordeoes',
          itens: [
            {
              titulo: 'Anorexia nervosa',
              texto:
                'Caracteriza-se por uma restrição alimentar que conduz a um peso significativamente baixo, acompanhada de medo intenso de aumentar de peso ou de comportamentos persistentes que interferem com a recuperação do peso.\n\nA perceção do próprio corpo e a importância atribuída ao peso podem estar profundamente alteradas.\n\nExistem também apresentações graves de restrição alimentar em pessoas que não apresentam um peso baixo.',
            },
            {
              titulo: 'Bulimia nervosa',
              texto:
                'Caracteriza-se por episódios recorrentes de ingestão compulsiva, acompanhados de uma sensação de perda de controlo, seguidos de comportamentos que procuram compensar aquilo que foi ingerido.\n\nEstes episódios podem ser acompanhados de vergonha, sofrimento e sentimentos de culpa.',
            },
            {
              titulo: 'Perturbação de ingestão alimentar compulsiva',
              texto:
                'Envolve episódios recorrentes de ingestão de uma quantidade invulgarmente elevada de alimentos, com sensação de perda de controlo e sofrimento significativo, sem comportamentos compensatórios regulares.\n\nPode afetar profundamente a autoestima e a qualidade de vida.',
            },
            {
              titulo: 'Perturbação de ingestão alimentar evitante ou restritiva',
              texto:
                'Pode manifestar-se através de uma dificuldade persistente em ingerir determinados alimentos ou quantidades suficientes de comida, devido a características sensoriais, receios relacionados com a alimentação ou reduzido interesse em comer.\n\nPode comprometer a saúde, o crescimento e a vida social, mesmo sem existir preocupação com o peso ou com a aparência.',
            },
          ],
        },
        {
          t: 'p',
          texto:
            '_Estas descrições são meramente informativas. Existem outras apresentações clínicas e apenas uma avaliação especializada permite estabelecer um diagnóstico._',
        },
      ],
    },
    {
      titulo: 'Sinais que merecem atenção',
      blocos: [
        {
          t: 'pontos',
          itens: [
            'Preocupação constante com a alimentação, o peso ou a aparência.',
            'Medo intenso de aumentar de peso.',
            'Regras alimentares cada vez mais rígidas.',
            'Evitar refeições ou situações sociais que envolvam comida.',
            'Comer às escondidas.',
            'Sentir perda de controlo durante a alimentação.',
            'Sentir necessidade de compensar aquilo que comeu.',
            'Praticar exercício físico de forma excessiva ou compulsiva.',
            'Alterações significativas do peso ou do crescimento.',
            'Isolamento, irritabilidade e alterações do humor.',
            'Cansaço persistente, tonturas ou desmaios.',
          ],
        },
        { t: 'p', texto: 'A presença destes sinais merece atenção e uma avaliação adequada.' },
        { t: 'p', texto: '**Não é necessário apresentar todos estes sinais para procurar ajuda.**' },
        {
          t: 'quadro',
          texto:
            '«Antes de perguntar a alguém porque não come, ou porque come tanto, talvez possamos começar por perguntar como está o seu coração.» — Carlos Castro',
        },
      ],
    },
    {
      titulo: 'Quando é alguém que amamos…',
      destaque: true,
      blocos: [
        { t: 'p', texto: 'Talvez seja uma mãe ou um pai preocupado com o seu filho.' },
        { t: 'p', texto: 'Talvez seja um companheiro, uma irmã ou um amigo que já não sabe como ajudar.' },
        { t: 'p', texto: 'Talvez tenha medo de dizer alguma coisa que possa piorar a situação.' },
        { t: 'p', texto: 'É natural sentir preocupação, impotência e até alguma frustração.' },
        { t: 'p', texto: 'Por vezes, podemos começar simplesmente por perguntar…' },
        {
          t: 'p',
          texto:
            '_«Como te tens sentido?»\n«Tenho reparado que alguma coisa te está a preocupar.»\n«Queres conversar comigo?»\n«Podemos procurar ajuda juntos?»_',
        },
        {
          t: 'p',
          texto:
            'Procure escutar sem julgar, evitando comentários sobre o peso, a aparência ou aquilo que a pessoa come.',
        },
        { t: 'p', texto: 'Evite também transformar cada refeição num momento de confronto.' },
        {
          t: 'p',
          texto:
            'A família pode desempenhar um papel fundamental na recuperação, especialmente durante a infância e a adolescência, com a orientação de profissionais especializados.',
        },
        {
          t: 'quadro',
          texto:
            'Nem sempre precisamos de ter as palavras certas. Por vezes, o primeiro passo é fazer sentir ao outro que não está sozinho.',
        },
      ],
    },
    {
      titulo: 'Como podemos ajudar no Lugar Seguro?',
      blocos: [
        {
          t: 'p',
          texto:
            'Cada pessoa que nos procura traz consigo uma história, uma forma particular de sentir e necessidades que merecem ser compreendidas.',
        },
        { t: 'subtitulo', texto: '01 — Escutar e compreender' },
        {
          t: 'p',
          texto:
            'Criar um espaço de confiança onde possa falar das suas dificuldades, dos seus medos e das suas emoções, sem receio de ser julgado.',
        },
        { t: 'subtitulo', texto: '02 — Compreender a dimensão emocional' },
        {
          t: 'p',
          texto:
            'Explorar, quando presentes, dificuldades relacionadas com a ansiedade, a autoestima, o perfeccionismo, a necessidade de controlo, a autocrítica e a regulação emocional.',
        },
        { t: 'subtitulo', texto: '03 — Apoiar a pessoa e a família' },
        {
          t: 'p',
          texto:
            'Ajudar a compreender o sofrimento, desenvolver formas de comunicação mais adequadas e identificar recursos de apoio.',
        },
        { t: 'subtitulo', texto: '04 — Articular e encaminhar' },
        {
          t: 'p',
          texto:
            'Perante a suspeita de uma perturbação alimentar, é importante procurar uma avaliação especializada e assegurar os cuidados médicos, psicológicos, psiquiátricos e nutricionais necessários.',
        },
        {
          t: 'p',
          texto:
            'O apoio emocional prestado no Lugar Seguro poderá integrar esse percurso, de acordo com as necessidades da pessoa e em articulação com os profissionais envolvidos.',
        },
      ],
    },
    {
      titulo: 'Quando procurar ajuda urgente',
      blocos: [
        {
          t: 'p',
          texto:
            'As perturbações do comportamento alimentar podem ter consequências graves para a saúde física e mental.',
        },
        {
          t: 'aviso',
          texto:
            'Perante desmaios, dor no peito, confusão, fraqueza extrema, sinais de desidratação grave ou risco imediato para a vida, procure assistência médica urgente.',
        },
        {
          t: 'p',
          texto:
            '<<Em caso de emergência, ligue 112.|tel:112>>\nNão aguarde por uma consulta de acompanhamento perante uma situação de emergência.',
        },
      ],
    },
  ],
  perguntas: [
    {
      pergunta: 'É possível ter uma perturbação alimentar sem apresentar magreza?',
      resposta:
        'Sim. A aparência física e o peso não permitem, por si só, determinar a existência ou a gravidade de uma perturbação alimentar.',
    },
    {
      pergunta: 'Estas perturbações afetam apenas adolescentes?',
      resposta:
        'Não. Podem surgir na infância, na adolescência ou na idade adulta e afetar pessoas de diferentes géneros.',
    },
    {
      pergunta: 'Comer emocionalmente significa ter uma perturbação alimentar?',
      resposta:
        'Não necessariamente. A frequência, a intensidade, a perda de controlo, as consequências e o sofrimento associado são alguns dos aspetos que importa avaliar.\n\n<<Conhecer a relação emocional com a alimentação|/areas-de-intervencao/relacao-emocional-com-a-alimentacao>>',
    },
    {
      pergunta: 'Os pais são responsáveis pelo aparecimento destas dificuldades?',
      resposta:
        'As perturbações alimentares têm uma origem complexa e multifatorial. A família pode tornar-se uma importante aliada no processo de recuperação.',
    },
    {
      pergunta: 'É possível recuperar?',
      resposta:
        'Sim. A recuperação é possível, embora o percurso possa exigir tempo, acompanhamento especializado e diferentes formas de apoio.',
    },
    {
      pergunta: 'Posso procurar orientação mesmo que o meu filho não queira ajuda?',
      resposta:
        'Sim. Os familiares podem procurar orientação profissional para compreender a situação e encontrar formas adequadas de apoiar e proteger a pessoa.',
    },
  ],
  nota: 'Esta informação não substitui uma avaliação individual. Os resultados do acompanhamento variam de pessoa para pessoa. Não altere nem interrompa a medicação sem falar com o médico que a prescreveu.',
  encerramento: {
    sobreImagem: true,
    textoAEsquerda: true,
    italico: [
      'Talvez já tenha passado demasiado tempo a tentar corresponder às expectativas dos outros.',
      'Talvez tenha sido demasiado exigente consigo.',
      'Talvez tenha esquecido, pelo caminho, que também merece compreensão, ternura e cuidado.',
      'Há uma vida para além dos números, das comparações, dos medos e das exigências.',
      'Uma vida onde pode voltar a descobrir o prazer de estar, de sentir, de partilhar e de simplesmente…',
    ],
    palavra: 'Ser.',
    destaque: 'Porque o seu valor nunca esteve no tamanho do seu corpo.\nEsteve sempre em Si.',
    fecho: 'Esperamos por Si… com o Sorriso de Sempre!',
  },
  relacionadas: [
    'relacao-emocional-com-a-alimentacao',
    'ansiedade',
    'problemas-de-auto-estima',
    'transtorno-dismorfico-corporal',
  ],
  relacionadasRecolhidas: true,
})
