import type { PaginaDedicada } from './paginaDedicada'

import { T } from '../i18n/tr'
// Textos da página «Pensamentos intrusivos e perturbação obsessivo-compulsiva» (/areas-de-intervencao/transtorno-obsessivo-compulsivo,
// antes «Perturbação obsessivo-compulsiva»), página 19 enviada pelo Dr. Carlos Castro em dezembro de 2026
export const poc: PaginaDedicada = T({
  slug: 'transtorno-obsessivo-compulsivo',
  titulo: 'Pensamentos intrusivos e perturbação obsessivo-compulsiva',
  imagemAbertura: '/imagens/poc/abertura-janela.webp',
  posicaoImagem: '50% 38%',
  imagemEncerramento: '/imagens/poc/encerramento-ceu-nuvens.webp',
  abertura: {
    frase: 'Quando a mente insiste, mesmo quando gostaria de descansar.',
    paragrafos: [
      '_E se acontecer alguma coisa?\nE se me tiver esquecido de alguma coisa importante?\nE se perder o controlo?\nPorque penso em coisas que nunca gostaria de fazer?\nPorque preciso de tantas certezas para estar em paz?_',
      'Há pensamentos que surgem sem serem convidados. Por mais que tente afastá-los, voltam. E talvez já se tenha perguntado o que dizem acerca de si.',
      'Ter um pensamento indesejado não significa que deseje concretizá-lo ou que tenha intenção de o fazer.',
      '**Os seus pensamentos não definem quem é.**',
    ],
    botao: 'Marcar consulta',
    botaoMarcar: true,
    destinoBotao: '',
    atalho: { texto: 'Explorar o ciclo da dúvida ↓', destino: 'O ciclo da dúvida e da necessidade de certeza' },
  },
  resumo: [
    {
      titulo: 'O que é a POC?',
      texto:
        'Na perturbação obsessivo-compulsiva (POC), podem surgir obsessões, compulsões ou ambas. As obsessões são pensamentos, imagens ou impulsos indesejados que regressam e provocam mal-estar. As compulsões são ações ou rituais mentais que a pessoa se sente impelida a repetir para aliviar o desconforto ou evitar algo que receia.',
    },
    {
      titulo: 'Como se manifesta?',
      texto:
        'A dúvida pode levar a verificações, pedidos de confirmação, repetições ou tentativas de evitar situações do dia a dia.',
    },
    {
      titulo: 'Como podemos ajudar?',
      texto:
        'Começamos por ouvir o que se passa consigo. Procuramos compreender o que mantém este ciclo e definimos consigo o acompanhamento adequado.',
    },
  ],
  seccoes: [
    {
      titulo: 'Quando pensar se torna cansativo',
      blocos: [
        { t: 'p', texto: 'Já está a caminho do trabalho quando surge a pergunta.' },
        { t: 'p', texto: '_«Será que fechei a porta?»_' },
        {
          t: 'p',
          texto: 'Volta atrás, roda o puxador e sente algum alívio. Ao chegar ao carro, surge outra dúvida.',
        },
        { t: 'p', texto: '_«Terei verificado bem?»_' },
        {
          t: 'p',
          texto:
            'O mesmo pode acontecer com uma conversa, uma decisão ou uma preocupação com alguém que ama. Às vezes, a conversa durou cinco minutos e, horas depois, ainda está a tentar perceber se disse alguma coisa errada.',
        },
        {
          t: 'p',
          texto:
            'Imagine o cansaço de viver com uma mente que parece estar constantemente a pedir-lhe provas de que está tudo bem.',
        },
      ],
    },
    {
      titulo: 'Há pensamentos que temos medo de partilhar',
      blocos: [
        {
          t: 'p',
          texto:
            'Alguns pensamentos causam tanta vergonha ou medo que pode ser difícil falar deles até com quem mais confia. Por vezes, o que mais assusta é o contraste entre o que lhe passou pela cabeça e aquilo que mais valoriza.',
        },
        {
          t: 'acordeoes',
          itens: [
            {
              titulo: 'Medo de contaminação ou doença',
              texto:
                'Depois de tocar numa maçaneta, pode sentir que tem de lavar as mãos várias vezes, com receio de levar uma doença para casa.',
            },
            {
              titulo: 'Medo de fazer mal a alguém',
              texto:
                'Uma imagem indesejada e assustadora pode levá-lo a evitar estar perto de alguém que ama. Ter essa imagem, por si só, não significa querer agir.',
            },
            {
              titulo: 'Pensamentos intrusivos de natureza sexual',
              texto:
                'Uma imagem íntima indesejada pode gerar vergonha e levar a horas de análise sobre o que significa. Em consulta, pode começar por falar do incómodo que sente.',
            },
            {
              titulo: 'Dúvidas persistentes sobre os relacionamentos',
              texto:
                'Pode sentir que precisa de testar constantemente o que sente pela outra pessoa, procurando uma certeza que nunca parece durar.',
            },
            {
              titulo: 'Preocupações religiosas, espirituais ou morais',
              texto:
                'Pode sentir-se obrigado a repetir uma oração por medo de ter pensado algo ofensivo. Importa perceber se a repetição é livremente escolhida ou se é vivida com angústia.',
            },
            {
              titulo: 'Necessidade de simetria, ordem ou perfeição',
              texto:
                'Por vezes, é uma sensação de que algo ficou incompleto que leva a alinhar ou tocar em objetos até tudo parecer certo.',
            },
            {
              titulo: 'Medo de perder o controlo',
              texto:
                'O receio de gritar ou dizer algo ofensivo pode levar a vigiar cada palavra ou a evitar reuniões e encontros.',
            },
            {
              titulo: 'Dúvidas sobre decisões e acontecimentos passados',
              texto:
                'Pode reler mensagens ou reconstruir uma conversa à procura de provas de que não magoou ninguém, mesmo depois de já ter esclarecido a situação.',
            },
          ],
        },
        {
          t: 'quadro',
          texto:
            'Pode falar sobre aquilo que o assusta, mesmo quando ainda não consegue compreender porque o pensa. Aqui, há espaço para escutar a sua história com respeito e humanidade.',
        },
      ],
    },
    {
      titulo: 'Nem todas as compulsões são visíveis',
      blocos: [
        {
          t: 'p',
          texto:
            'Talvez ninguém repare que, enquanto está à mesa com a família, está a reconstruir uma conversa palavra por palavra. Há rituais que acontecem em silêncio.',
        },
        {
          t: 'tabela',
          cabecalho: ['Compulsões visíveis', 'Rituais mentais menos visíveis'],
          linhas: [
            ['Lavar as mãos repetidamente', 'Rever conversas em busca de um erro'],
            ['Verificar portas ou eletrodomésticos', 'Reconstruir cada gesto para ter a certeza do que fez'],
            ['Ordenar objetos várias vezes', 'Analisar repetidamente os próprios sentimentos'],
            ['Repetir movimentos', 'Recitar palavras em silêncio para evitar uma desgraça'],
            ['Pedir confirmações constantes', 'Tentar anular um pensamento com outro'],
            ['Recomeçar tarefas', 'Procurar provas mentais de que não agiu mal'],
          ],
        },
        {
          t: 'p',
          texto:
            'O que importa é perceber o que leva à repetição, o sofrimento que provoca e o espaço que ocupa na sua vida. Um gesto isolado não permite concluir que existe uma perturbação.',
        },
      ],
    },
    {
      titulo: 'O ciclo da dúvida e da necessidade de certeza',
      blocos: [
        { t: 'p', texto: 'Escolha uma das cinco etapas para acompanhar o exemplo da porta de casa.' },
        {
          t: 'ciclo',
          centro: ['O ciclo', 'da dúvida'],
          voltarA: 'O ciclo da dúvida e da necessidade de certeza',
          etapas: [
            {
              titulo: '01 · Pensamento intrusivo',
              curto: 'Pensamento',
              texto: '«E se deixei a porta aberta?» A dúvida surge quando já está a caminho do trabalho.',
            },
            {
              titulo: '02 · Ansiedade, dúvida ou desconforto',
              curto: 'Desconforto',
              texto:
                'Sente um aperto no peito. Imagina que alguém pode entrar em casa e custa-lhe concentrar-se no caminho.',
            },
            {
              titulo: '03 · Verificação ou ritual',
              curto: 'Verificação',
              texto: 'Volta a casa e testa o puxador várias vezes até sentir que pode ir embora.',
            },
            {
              titulo: '04 · Alívio temporário',
              curto: 'Alívio',
              texto: 'A tensão diminui. Durante alguns minutos, consegue voltar a pensar no seu dia.',
            },
            {
              titulo: '05 · Regresso da dúvida',
              curto: 'Nova dúvida',
              texto:
                '«E se não puxei com força suficiente?» A vontade de regressar pode reaparecer, mesmo depois de ter verificado.',
            },
          ],
        },
        {
          t: 'p',
          texto:
            'O alívio é real, mas pode durar pouco. Quanto mais a pessoa recorre à verificação para acalmar a dúvida, mais difícil pode tornar-se seguir em frente sem voltar a verificar.',
        },
        {
          t: 'quadro',
          texto:
            'Talvez a liberdade comece quando aprendemos que podemos continuar a viver, mesmo sem termos todas as certezas.',
        },
      ],
    },
    {
      titulo: 'O cérebro e a dificuldade em desligar o sinal de alerta',
      blocos: [
        {
          t: 'p',
          texto:
            'Imagine que tem em casa um alarme tão sensível que dispara quando uma folha passa junto à janela. Mesmo sem haver perigo, o som é real, intenso e difícil de ignorar.',
        },
        {
          t: 'p',
          texto:
            'Esta imagem ajuda a compreender a urgência que algumas pessoas sentem perante uma dúvida. Na POC, os investigadores estudam o papel de redes cerebrais envolvidas na deteção de erros, na formação de hábitos e na capacidade de mudar o foco da atenção.',
        },
        {
          t: 'p',
          texto:
            'Com apoio, pode aprender a reconhecer o sinal de alerta e a escolher como responder, mesmo que o desconforto ainda esteja presente.',
        },
        {
          t: 'quadro',
          texto:
            'Não precisa de acreditar em tudo o que pensa. Nem de responder a todas as perguntas que a sua mente lhe faz.',
        },
      ],
    },
    {
      titulo: 'Quando acontece com uma criança ou adolescente',
      blocos: [
        {
          t: 'p',
          texto:
            'Uma criança pode ter dificuldade em explicar por que precisa de fazer a mesma pergunta tantas vezes. Pode até esconder o que pensa por receio de desiludir os pais.',
        },
        {
          t: 'pontos',
          itens: [
            'Precisa de ouvir a mesma confirmação vezes sem conta.',
            'Demora muito a deitar-se por ter de cumprir uma sequência de rituais.',
            'Receia frequentemente que algo aconteça à família.',
            'Refaz tarefas até sentir que ficaram «certas».',
            'Tem dificuldade em sair de casa por causa das verificações.',
            'Sofre intensamente quando alguém interrompe uma rotina.',
          ],
        },
        {
          t: 'p',
          texto:
            'Se estes sinais persistirem ou interferirem com o sono, a escola ou os momentos em família, vale a pena procurar uma avaliação. Uma pergunta pode abrir a conversa.',
        },
        { t: 'quadro', texto: '«O que sentes quando tentas parar?»' },
      ],
    },
    {
      titulo: 'Quando é alguém que amamos…',
      blocos: [
        {
          t: 'p',
          texto:
            'Quando alguém nos pergunta pela décima vez se a porta está fechada, é natural querer tranquilizar essa pessoa. Mas responder sempre à mesma dúvida pode acabar por alimentar o ciclo.',
        },
        {
          t: 'p',
          texto:
            'Com orientação profissional, a família pode combinar formas de reduzir gradualmente a participação nos rituais. Numa situação já trabalhada em conjunto, o apoio pode soar assim…',
        },
        {
          t: 'quadro',
          texto:
            '«Percebo que esta dúvida te está a custar. Estou aqui contigo. Queres que tentemos o que combinámos em consulta?»',
        },
      ],
    },
    {
      titulo: 'Como podemos ajudar no Lugar Seguro?',
      blocos: [
        { t: 'subtitulo', texto: '01 · Escutar sem julgar' },
        {
          t: 'p',
          texto:
            'Pode começar por nos contar como tem sido o seu dia. As palavras para falar do que mais custa podem vir depois.',
        },
        { t: 'subtitulo', texto: '02 · Compreender o ciclo' },
        {
          t: 'p',
          texto: 'Identificamos consigo as dúvidas, as emoções e os rituais, incluindo aqueles que mais ninguém vê.',
        },
        { t: 'subtitulo', texto: '03 · Experimentar novas respostas' },
        {
          t: 'p',
          texto:
            'Consideramos intervenções como a terapia cognitivo-comportamental com exposição e prevenção de resposta (EPR). Com apoio e de forma gradual, a pessoa aprende a enfrentar situações receadas sem recorrer ao ritual habitual.',
        },
        { t: 'subtitulo', texto: '04 · Recuperar autonomia' },
        {
          t: 'p',
          texto:
            'Escolhemos objetivos concretos, como sair de casa a horas, voltar a jantar com amigos ou ter tempo para brincar com os filhos.',
        },
        {
          t: 'p',
          texto:
            'Quando clinicamente adequada, a hipnose clínica poderá ser considerada como recurso complementar. Não substitui os tratamentos específicos recomendados para a POC. Sempre que necessário, será ponderada a articulação com outros profissionais de saúde.',
        },
      ],
    },
  ],
  perguntas: [
    {
      pergunta: 'Ter pensamentos intrusivos significa que tenho POC?',
      resposta:
        'Não. Muitas pessoas têm pensamentos indesejados ocasionalmente. O sofrimento, o tempo ocupado e a interferência na vida quotidiana ajudam a perceber quando é importante procurar uma avaliação.',
    },
    {
      pergunta: 'Pensar em algo assustador significa que o posso fazer?',
      resposta:
        'Um pensamento involuntário, por si só, não indica intenção. Se estes pensamentos lhe causam sofrimento, fale com um profissional. Se sentir que existe perigo imediato para si ou para outra pessoa, procure ajuda de emergência.',
    },
    {
      pergunta: 'É possível ter POC sem apresentar rituais visíveis?',
      resposta:
        'Sim. Contar mentalmente, rever memórias ou repetir uma frase em silêncio para reduzir a ansiedade são exemplos de rituais que podem passar despercebidos.',
    },
    {
      pergunta: 'Qual é a diferença entre perfecionismo e POC?',
      resposta:
        'Gostar de fazer bem uma tarefa é diferente de sentir que tem de a recomeçar repetidamente para aliviar uma angústia intensa. O perfecionismo, por si só, não permite diagnosticar POC.',
    },
    {
      pergunta: 'Porque regressam os pensamentos quando tento afastá-los?',
      resposta:
        'Para confirmar que um pensamento desapareceu, pode acabar por voltar a procurá-lo. Em consulta, pode aprender a lidar com a sua presença sem ter de decidir constantemente o que significa.',
    },
    {
      pergunta: 'A POC pode surgir na infância?',
      resposta:
        'Sim. Pais e professores podem notar atrasos, tarefas repetidas ou grande aflição com mudanças nas rotinas. A avaliação deve ter em conta a idade e o desenvolvimento da criança.',
    },
    {
      pergunta: 'A medicação é sempre necessária?',
      resposta:
        'Não. A psicoterapia com EPR pode ser suficiente em alguns casos. Noutros, pode ser indicada medicação, isoladamente ou em conjunto com psicoterapia. A decisão sobre medicação deve ser tomada com o médico.',
    },
    {
      pergunta: 'É possível voltar a viver com mais tranquilidade?',
      resposta:
        'Sim, é possível melhorar. Por vezes, o primeiro sinal de progresso é conseguir sair de casa e chegar a um encontro, mesmo que a dúvida tenha aparecido. O percurso varia de pessoa para pessoa.',
    },
  ],
  nota: 'Este texto é informativo e não substitui uma avaliação clínica. Os resultados do acompanhamento variam de pessoa para pessoa. Não interrompa nem altere a medicação sem falar com o médico que a receitou.',
  encerramento: {
    sobreImagem: true,
    textoAEsquerda: true,
    italico: [
      'Talvez já tenha passado demasiado tempo a tentar controlar aquilo que pensa.',
      'A procurar respostas para todas as dúvidas.\nA tentar garantir que nada de errado acontece.',
      'A exigir de si uma segurança que a própria vida nunca nos prometeu.',
      'E talvez, no meio de tantas perguntas, se tenha esquecido de simplesmente viver.',
      'Imagine, por alguns instantes, o céu…',
      'Há dias em que está azul, luminoso e tranquilo. Noutros, enche-se de nuvens escuras, de vento e de tempestades.',
      'Mas, independentemente das nuvens que o atravessam, o céu continua lá.',
      'Também os seus pensamentos podem chegar, permanecer algum tempo e partir.',
      'E talvez possa começar a descobrir que existe em Si algo muito maior do que todos os pensamentos que alguma vez teve.',
    ],
    destaque: 'Não precisa de esperar que todas as nuvens desapareçam para voltar a viver.',
    antesDaPalavra: 'Porque, no fundo…',
    palavra: 'Você é o céu.',
    depoisDaPalavra: 'E os pensamentos são apenas nuvens que passam.',
    palavraDepoisDoDestaque: true,
    fecho: 'Esperamos por Si… com o Sorriso de Sempre!',
  },
  relacionadas: ['ansiedade', 'stress', 'psicologia-infantil', 'transtorno-dismorfico-corporal'],
  relacionadasRecolhidas: true,
})
