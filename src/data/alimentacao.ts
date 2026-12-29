import type { PaginaDedicada } from './paginaDedicada'

import { T } from '../i18n/tr'
// Textos da página «Relação emocional com a alimentação» (/areas-de-intervencao/relacao-emocional-com-a-alimentacao, antes «Problemas de peso»),
// versão 3 enviada pelo Dr. Carlos Castro em dezembro de 2026
export const alimentacao: PaginaDedicada = T({
  slug: 'relacao-emocional-com-a-alimentacao',
  titulo: 'Relação emocional com a alimentação',
  imagemAbertura: '/imagens/alimentacao/abertura-cha-janela.webp',
  posicaoImagem: '50% 35%',
  imagemEncerramento: '/imagens/alimentacao/encerramento-laranjeira.webp',
  abertura: {
    frase: 'Quando a comida também alimenta emoções…',
    paragrafos: [
      'Há momentos em que procura na comida algum conforto?\nSente vontade de comer quando está triste, ansioso ou sozinho?\nJá se perguntou porque come, mesmo quando sente que está saciado?',
      'E quantas vezes, depois de comer, se critica, se culpabiliza e promete que amanhã será diferente?',
      'Talvez já tenha tentado mudar esse comportamento inúmeras vezes. Talvez esteja cansado de lutar consigo.',
      '**E se, em vez de continuar a lutar, começasse por se compreender?**',
    ],
    botao: 'Marcar consulta',
    botaoMarcar: true,
    destinoBotao: '',
  },
  resumo: [
    {
      titulo: 'O que é',
      texto:
        'A relação emocional com a alimentação envolve a forma como as nossas emoções, experiências e necessidades influenciam o modo como comemos.',
    },
    {
      titulo: 'Sinais comuns',
      texto:
        'Comer para aliviar a ansiedade, procurar conforto na comida, sentir dificuldade em parar, perder o apetite em momentos difíceis ou sentir culpa depois de comer.',
    },
    {
      titulo: 'Como ajudamos',
      texto:
        'Ajudamo-lo a compreender os seus padrões emocionais e comportamentais e a desenvolver uma relação mais tranquila, consciente e livre com a alimentação e consigo próprio.',
    },
  ],
  seccoes: [
    {
      titulo: 'Muito mais do que aquilo que comemos',
      blocos: [
        { t: 'p', texto: 'Desde muito cedo, a alimentação faz parte da nossa história emocional.' },
        {
          t: 'p',
          texto:
            'O leite que nos alimentou nos primeiros momentos de vida.\nO bolo que a avó preparava com carinho.\nO cheiro da comida da nossa mãe.\nAs refeições em família, os aniversários, as celebrações e os encontros com aqueles de quem gostamos.',
        },
        {
          t: 'p',
          texto: 'A comida também é memória, afeto, prazer, partilha e pertença. E tudo isso é profundamente humano.',
        },
        {
          t: 'p',
          texto:
            'Ao longo da vida, podemos também aprender a procurar na alimentação uma forma de aliviar o desconforto emocional, preencher momentos de solidão ou encontrar algum prazer num dia particularmente difícil.',
        },
        {
          t: 'p',
          texto:
            'Por vezes, esse comportamento torna-se tão automático que deixamos de perceber aquilo que estamos a sentir. E começamos a sofrer com a relação que estabelecemos com a comida.',
        },
        { t: 'quadro', texto: 'Há sabores que nos transportam para lugares onde um dia nos sentimos amados.' },
      ],
    },
    {
      titulo: 'Quando as emoções se sentam à mesa',
      blocos: [
        { t: 'p', texto: 'Talvez se reconheça em algumas destas situações.' },
        {
          t: 'cartoes',
          semNumeracao: true,
          cartoes: [
            {
              titulo: 'Comer para acalmar a ansiedade',
              texto:
                'Depois de um dia exigente, sente necessidade de comer qualquer coisa que lhe proporcione uma sensação imediata de alívio.',
            },
            {
              titulo: 'Comer para preencher um vazio',
              texto:
                'Em momentos de solidão, tristeza ou ausência de alguém significativo, a comida pode tornar-se uma companhia silenciosa.',
            },
            {
              titulo: 'Comer como recompensa',
              texto:
                'Depois de tantas responsabilidades, exigências e preocupações, aquele momento torna-se um dos poucos prazeres que reserva para si.',
            },
            {
              titulo: 'Comer por impulso',
              texto:
                'Por vezes, começa a comer quase sem se aperceber e sente dificuldade em parar, mesmo quando já está saciado.',
            },
            {
              titulo: 'Comer para esquecer',
              texto:
                'Durante alguns minutos, comer permite-lhe afastar pensamentos, preocupações ou emoções que tem dificuldade em gerir.',
            },
            {
              titulo: 'Quando até a vontade de comer desaparece',
              texto:
                'Também existem momentos em que a ansiedade, a tristeza ou o sofrimento emocional parecem retirar-lhe o apetite e o prazer de se alimentar.',
            },
          ],
        },
        {
          t: 'p',
          texto:
            'Estas experiências podem coexistir e variar ao longo da vida. Cada pessoa tem a sua história. E cada história merece ser escutada.',
        },
      ],
    },
    {
      titulo: 'Fome física ou fome emocional?',
      blocos: [
        {
          t: 'p',
          texto:
            'Nem sempre é fácil compreender aquilo que sentimos. E, por vezes, a fome física e as necessidades emocionais estão presentes ao mesmo tempo.',
        },
        { t: 'p', texto: 'Podemos começar por desenvolver uma maior consciência sobre o que se passa dentro de nós.' },
        {
          t: 'tabela',
          cabecalho: ['Fome física', 'Vontade de comer associada às emoções'],
          linhas: [
            ['Pode surgir gradualmente', 'Pode surgir de forma repentina'],
            ['Pode ser satisfeita por diferentes alimentos', 'Pode envolver o desejo de um alimento específico'],
            ['Pode acompanhar-se de sinais físicos', 'Pode surgir após uma experiência emocional'],
            ['Tende a diminuir com a saciedade', 'Pode persistir mesmo depois de comer'],
          ],
        },
        {
          t: 'p',
          texto:
            'Estas diferenças são apenas pistas para a reflexão. Não constituem um teste ou uma regra para decidir se deve comer.',
        },
        { t: 'p', texto: '**Pode alimentar o seu corpo e, ao mesmo tempo, cuidar das suas emoções.**' },
      ],
    },
    {
      titulo: 'E depois de comer… como fala consigo?',
      blocos: [
        { t: 'p', texto: 'Quantas vezes já disse a si próprio…' },
        {
          t: 'p',
          texto:
            '_«Não tenho força de vontade.»\n«Voltei a estragar tudo.»\n«Nunca vou conseguir mudar.»\n«Não gosto de mim assim.»\n«Amanhã vou ter de compensar.»_',
        },
        {
          t: 'p',
          texto: 'Talvez tenha aprendido a acreditar que, para mudar, precisa de ser mais exigente consigo.',
        },
        {
          t: 'p',
          texto:
            'Mas como seria se começasse a falar consigo com a mesma compreensão e ternura com que falaria com alguém que ama?',
        },
        {
          t: 'p',
          texto:
            '_«Hoje foi um dia difícil para mim.»\n«Posso compreender o que aconteceu.»\n«Não preciso de me castigar.»\n«Posso aprender a cuidar de mim de outra forma.»\n«Continuo a merecer o meu carinho e o meu respeito.»_',
        },
        {
          t: 'quadro',
          texto: 'A forma como fala consigo também faz parte da forma como se alimenta emocionalmente.',
        },
      ],
    },
    {
      titulo: 'O que poderá estar por detrás desta relação?',
      blocos: [
        {
          t: 'p',
          texto: 'Ao longo do acompanhamento terapêutico, podemos explorar diferentes experiências e necessidades.',
        },
        {
          t: 'pontos',
          itens: [
            'Ansiedade e stress acumulado.',
            'Carências afetivas e sentimentos de solidão.',
            'Experiências difíceis na infância.',
            'Necessidade de aprovação e reconhecimento.',
            'Baixa autoestima e autocrítica excessiva.',
            'Dificuldade em expressar emoções.',
            'Experiências de rejeição ou abandono.',
            'Relação com a imagem corporal.',
            'Exigência, perfeccionismo e necessidade de controlo.',
            'Cansaço físico e emocional.',
            'Histórias repetidas de restrição alimentar e culpabilização.',
          ],
        },
        {
          t: 'p',
          texto:
            'Nem sempre existe uma única causa. Os fatores físicos, emocionais, familiares e sociais podem influenciar-se mutuamente.',
        },
        {
          t: 'p',
          texto: 'Compreender essa história pode ajudar-nos a encontrar novas formas de cuidar de si.',
        },
      ],
    },
    {
      titulo: 'Como podemos ajudar no Lugar Seguro?',
      blocos: [
        { t: 'p', texto: 'Aqui, começamos por conhecer a pessoa que existe para além do seu comportamento alimentar.' },
        {
          t: 'p',
          texto:
            'A sua história.\nAs suas emoções.\nAs suas dificuldades.\nOs seus recursos.\nE tudo aquilo que deseja transformar na sua vida.',
        },
        { t: 'subtitulo', texto: '01 — Psicologia' },
        {
          t: 'p',
          texto:
            'Exploramos a relação entre as emoções, os pensamentos, as experiências de vida e os comportamentos alimentares, num ambiente de escuta, respeito e compreensão.',
        },
        { t: 'subtitulo', texto: '02 — Estratégias cognitivas e comportamentais' },
        {
          t: 'p',
          texto:
            'Trabalhamos a identificação de situações desencadeantes, pensamentos automáticos, sentimentos de culpa e padrões de comportamento, desenvolvendo estratégias mais flexíveis e conscientes.',
        },
        { t: 'subtitulo', texto: '03 — Hipnose Clínica' },
        {
          t: 'p',
          texto:
            'Quando adequada e com o seu consentimento, a Hipnose Clínica poderá ser utilizada como recurso complementar para trabalhar a regulação emocional, o relaxamento, a autocompaixão e os recursos internos.',
        },
        { t: 'subtitulo', texto: '04 — Desenvolvimento Pessoal e Autoconhecimento' },
        {
          t: 'p',
          texto:
            'Ajudamo-lo a reconhecer as suas necessidades, estabelecer limites, desenvolver uma relação mais saudável consigo e descobrir outras fontes de prazer, satisfação e realização pessoal.',
        },
        {
          t: 'p',
          texto:
            'Sempre que necessário, recomendamos a articulação com profissionais de medicina, nutrição ou equipas especializadas em perturbações do comportamento alimentar.',
        },
      ],
    },
    {
      titulo: 'Um pequeno momento consigo',
      destaque: true,
      blocos: [
        {
          t: 'p',
          texto:
            'Permita-se fazer uma pausa.\nRespire tranquilamente.\nE, sem qualquer julgamento, pergunte a si próprio…',
        },
        {
          t: 'p',
          texto: '**O que estou a sentir neste momento?\nDe que preciso?\nComo posso cuidar de mim agora?**',
        },
        {
          t: 'p',
          texto:
            'Talvez precise de descansar.\nTalvez precise de conversar.\nTalvez precise de um abraço.\nTalvez tenha simplesmente fome e precise de comer.',
        },
        { t: 'p', texto: 'Seja qual for a resposta, permita-se escutá-la com carinho.' },
      ],
    },
    {
      titulo: 'Quando procurar ajuda?',
      blocos: [
        {
          t: 'p',
          texto:
            'Se a sua relação com a alimentação lhe provoca sofrimento, ocupa grande parte dos seus pensamentos ou interfere com a sua vida pessoal, familiar ou social, poderá ser importante procurar acompanhamento.',
        },
        {
          t: 'p',
          texto:
            'Episódios recorrentes de perda de controlo, restrição alimentar significativa, vómitos provocados ou outros comportamentos compensatórios justificam uma avaliação especializada, independentemente do peso corporal.',
        },
        { t: 'p', texto: '**Não precisa de esperar que o sofrimento aumente para começar a cuidar de si.**' },
        {
          t: 'p',
          texto: '<<Conhecer as perturbações do comportamento alimentar|/areas-de-intervencao/disturbios-alimentares>>',
        },
        { t: 'botao', texto: 'Marcar consulta' },
      ],
    },
  ],
  perguntas: [
    {
      pergunta: 'É normal procurar conforto na comida?',
      resposta:
        'Sim. A alimentação também está associada ao prazer, ao afeto e às nossas memórias. A dificuldade surge quando se torna uma das únicas formas de lidar com o sofrimento emocional ou quando começa a causar mal-estar.',
    },
    {
      pergunta: 'Comer emocionalmente significa que tenho uma perturbação alimentar?',
      resposta:
        'Não necessariamente. Uma avaliação individual permite compreender melhor a frequência, a intensidade e o impacto destes comportamentos.',
    },
    {
      pergunta: 'Preciso de ter excesso de peso para procurar ajuda?',
      resposta:
        'Não. As dificuldades na relação com a alimentação podem existir em pessoas com diferentes características físicas e pesos corporais.',
    },
    {
      pergunta: 'Vou ter de fazer uma dieta?',
      resposta:
        'O acompanhamento nesta área centra-se na dimensão psicológica e emocional da alimentação. Quando existe necessidade de orientação nutricional, poderá ser recomendada a intervenção de um nutricionista.',
    },
    {
      pergunta: 'A Hipnose Clínica pode ajudar?',
      resposta:
        'Poderá constituir um recurso complementar no trabalho emocional, quando clinicamente adequado. A sua utilização é ponderada individualmente e não substitui os cuidados especializados necessários.',
    },
    {
      pergunta: 'Posso realizar as consultas online?',
      resposta:
        'Sim. Disponibilizamos consultas presenciais no Porto e em Paredes, assim como acompanhamento online, mediante avaliação da sua adequação.',
    },
  ],
  citacaoFinal: {
    texto: '«Há alimentos que nutrem o corpo. Há afetos que alimentam a alma. E todos precisamos de ambos.»',
    autor: 'Carlos Castro',
  },
  nota: 'Esta informação não substitui uma avaliação individual. Os resultados do acompanhamento variam de pessoa para pessoa. Não altere nem interrompa a medicação sem falar com o médico que a prescreveu.',
  encerramento: {
    sobreImagem: true,
    textoAEsquerda: true,
    italico: [
      'Talvez tenha passado demasiado tempo a tentar mudar o seu corpo…\n\nE tão pouco tempo a escutar aquilo que sente.',
      'Talvez esteja na altura de se sentar consigo, com mais calma, mais compreensão e mais amor.',
      'De aprender a alimentar também os seus sonhos, os seus afetos, a sua alegria e a sua vontade de viver.',
    ],
    destaque: 'Porque há muitas formas de alimentar a vida.\nE uma delas é aprender a gostar de Si.',
    fecho: 'Esperamos por Si… com o Sorriso de Sempre!',
  },
  relacionadas: ['disturbios-alimentares', 'ansiedade', 'problemas-de-auto-estima', 'stress'],
  relacionadasRecolhidas: true,
})
