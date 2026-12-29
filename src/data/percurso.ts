import { T } from '../i18n/tr'
// Página «Um percurso com propósito» (/eventos): textos e fotografias enviados pelo Dr. Carlos Castro em dezembro de 2026.
// As fotografias estão em public/imagens/percurso/ e mantêm a resolução original (nunca são ampliadas).
export interface FotoPercurso {
  src: string
  alt: string
  largura: number
  altura: number
  // Correção suave de luminosidade, contraste, cor e nitidez, definida pela clínica para cada fotografia
  filtro?: string
  legenda?: string
}

export interface EntradaPercurso {
  id: string
  // Localidade, data ou meio de comunicação
  etiqueta: string
  titulo: string
  // Parágrafos sempre visíveis
  texto: string[]
  // Parágrafos seguintes, também sempre visíveis (antes abriam-se em «Continuar a ler»)
  mais: string[]
  // A mensagem termina com a assinatura manuscrita
  assinar?: boolean
  fotos: FotoPercurso[]
}

export interface SegmentoPercurso {
  id: string
  numero: string
  rotulo: string
  titulo: string
  intro: string[]
  entradas: EntradaPercurso[]
  citacao?: { texto: string; autor: string }
}

export const segmentosPercurso: SegmentoPercurso[] = T([
  {
    id: 's1',
    numero: '01',
    rotulo: 'Congressos internacionais',
    titulo: 'Conhecimento que atravessa fronteiras',
    intro: [
      'Há viagens que nos levam a outros lugares. E há encontros que transformam a forma como vemos o mundo e compreendemos o ser humano.',
      'Ao longo do seu percurso, Carlos Castro tem levado o conhecimento e a experiência adquiridos em Portugal a diferentes palcos internacionais, partilhando ideias, apresentando abordagens terapêuticas e aprendendo com algumas das grandes referências mundiais da Hipnose Clínica.',
      'Cada congresso, cada encontro e cada experiência enriquecem aquilo que, diariamente, procuramos oferecer a quem nos confia a sua história.',
    ],
    entradas: [
      {
        id: 'a1',
        etiqueta: '2022 · 2024 · 2025',
        titulo: 'Portugal entre os Líderes Mundiais de Hipnose',
        texto: [
          'Ser reconhecido internacionalmente é uma honra. Poder representar Portugal e partilhar conhecimento com profissionais de diferentes culturas é também uma enorme responsabilidade.',
          'Carlos Castro foi o único palestrante português convidado a participar nestas três edições do Congresso Internacional de Líderes Mundiais de Hipnose, tendo sido distinguido, em cada uma delas, como Líder Mundial de Hipnose.',
        ],
        mais: [
          'Um reconhecimento que acompanha um percurso dedicado ao estudo da mente humana, à investigação e à procura de novas formas de ajudar as pessoas a viver melhor.',
          'Três edições. Um reconhecimento internacional.',
        ],
        fotos: [
          {
            src: '/imagens/percurso/lideres-logo.webp',
            largura: 207,
            altura: 182,
            alt: 'Líderes Mundiais de Hipnose',
          },
        ],
      },
      {
        id: 'a2',
        etiqueta: 'Manchester · Inglaterra',
        titulo: 'A Casa do Eu além-fronteiras',
        texto: [
          'Se a sua mente fosse uma casa, que divisões gostaria de conhecer? E quais precisariam de ser cuidadas?',
          'Foi em Manchester, no XIV Congresso Europeu de Hipnose, que Carlos Castro apresentou, em representação de Portugal, uma das técnicas que desenvolveu ao longo do seu percurso clínico — a Casa do Eu.',
        ],
        mais: [
          'Uma abordagem que utiliza a riqueza das metáforas e da imaginação para explorar o mundo interior, promovendo o autoconhecimento e a descoberta de novos recursos emocionais.',
          'Uma oportunidade para levar além-fronteiras uma forma muito própria de compreender e cuidar do ser humano.',
        ],
        fotos: [],
      },
      {
        id: 'a3',
        etiqueta: 'Oaxaca · México',
        titulo: 'Partilhar conhecimento com as novas gerações',
        texto: [
          'Perante uma plateia de cerca de 1 300 pessoas, Carlos Castro representou Portugal no Congresso Internacional de Psicologia, realizado na Universidade do Golfo do México.',
          'O convite estendeu-se também às salas de aula, onde teve a oportunidade de lecionar e partilhar a sua experiência com estudantes de Psicologia.',
        ],
        mais: [
          'Ensinar futuros profissionais é também deixar uma pequena parte de nós nas pessoas que, um dia, cuidarão de tantas outras.',
        ],
        fotos: [],
      },
      {
        id: 'a4',
        etiqueta: 'Paris · França',
        titulo: 'Encontros que inspiram e enriquecem',
        texto: [
          'Há encontros que permanecem muito para além do momento em que acontecem.',
          'A participação no Congresso Internacional de Paris proporcionou a Carlos Castro a oportunidade de partilhar experiências e conhecimentos com algumas das grandes referências internacionais da Hipnose Clínica, entre as quais Teresa Robles e Jeffrey Zeig.',
        ],
        mais: [
          'Momentos de aprendizagem, proximidade e inspiração que enriquecem tanto o percurso profissional como o humano.',
        ],
        fotos: [
          {
            src: '/imagens/percurso/paris-robles.webp',
            largura: 960,
            altura: 446,
            alt: 'Carlos Castro com Teresa Robles, no Congresso Internacional de Paris',
          },
          {
            src: '/imagens/percurso/paris-zeig.webp',
            largura: 900,
            altura: 633,
            alt: 'Carlos Castro com Jeffrey Zeig, no Congresso Internacional de Paris',
          },
        ],
      },
      {
        id: 'a5',
        etiqueta: 'Cancún · México',
        titulo: 'Hipnose, ciência e a arte de envelhecer',
        texto: [
          'Como podemos acrescentar mais vida aos anos que vivemos?',
          'Convidado a participar no V Congresso Internacional de Hipnose Clínica e Terapia Breve, Carlos Castro apresentou uma palestra dedicada à relação entre a Hipnose Clínica, a ciência e o funcionamento cerebral.',
        ],
        mais: [
          'Orientou igualmente um workshop sobre envelhecimento ativo, partilhando estratégias e reflexões sobre a importância de preservar a autonomia, a curiosidade, o equilíbrio emocional e o prazer de viver em todas as etapas da vida.',
          'Porque envelhecer também pode ser uma oportunidade para continuar a descobrir, aprender e sonhar.',
        ],
        fotos: [
          {
            src: '/imagens/percurso/foto-05.webp',
            largura: 800,
            altura: 600,
            alt: 'Cancún · México · 1',
            filtro: 'brightness(101%) contrast(97%) saturate(76%)',
          },
          {
            src: '/imagens/percurso/foto-06.webp',
            largura: 800,
            altura: 600,
            alt: 'Cancún · México · 2',
            filtro: 'brightness(99%) contrast(108%) saturate(97%)',
          },
          {
            src: '/imagens/percurso/foto-07.webp',
            largura: 800,
            altura: 600,
            alt: 'Cancún · México · 3',
            filtro: 'brightness(104%) contrast(102%) saturate(97%)',
          },
        ],
      },
    ],
    citacao: {
      texto:
        'Quanto mais longe o conhecimento me leva, mais compreendo que a verdadeira essência do meu trabalho está na proximidade com cada ser humano.',
      autor: 'Carlos Castro',
    },
  },
  {
    id: 's2',
    numero: '02',
    rotulo: 'Formação e docência internacional',
    titulo: 'Ensinar, aprender e partilhar além-fronteiras',
    intro: [
      'Há conhecimentos que ganham um significado ainda maior quando são partilhados.',
      'Ao longo do seu percurso internacional, Carlos Castro tem sido convidado a lecionar em universidades, centros de formação e instituições dedicadas à saúde mental, partilhando conhecimentos e experiências com médicos, psicólogos, terapeutas, docentes e estudantes.',
      'Uma caminhada que atravessa diferentes culturas e geografias, alimentada pela curiosidade, pela investigação e pela paixão de compreender o ser humano.',
      'Porque, em cada lugar onde ensinamos, encontramos também uma oportunidade para aprender.',
    ],
    entradas: [
      {
        id: 'a6',
        etiqueta: 'Cidade do México · Centro Ericksoniano do México',
        titulo: 'O privilégio de ensinar quem também ensina',
        texto: [
          'A convite do Centro Ericksoniano do México, uma instituição de referência na Hipnose Ericksoniana, Carlos Castro ministrou formação aos próprios docentes do Centro, dedicada à investigação neurológica da depressão e às suas implicações na intervenção terapêutica.',
          'A sua colaboração com esta instituição estendeu-se à docência no Mestrado Internacional, enquanto professor convidado.',
        ],
        mais: [
          'Uma experiência particularmente significativa, marcada pela partilha de conhecimentos, pela proximidade humana e pelo encontro de diferentes perspetivas sobre a saúde mental.',
        ],
        fotos: [],
      },
      {
        id: 'a7',
        etiqueta: 'Universidade Veracruzana · Veracruz',
        titulo: 'A linguagem que abre caminhos',
        texto: [
          'Por vezes, uma palavra, uma pergunta ou uma metáfora podem ajudar-nos a olhar de uma forma diferente para aquilo que sentimos.',
          'Na Universidade Veracruzana, Carlos Castro foi convidado a orientar workshops dirigidos a estudantes e profissionais, apresentando a sua abordagem à transformação emocional através da Hipnose Clínica, da comunicação terapêutica e da hipnose conversacional.',
        ],
        mais: [
          'A depressão e a ansiedade estiveram entre os principais temas abordados, numa formação que privilegiou a dimensão prática e a compreensão da individualidade de cada pessoa.',
        ],
        fotos: [
          {
            src: '/imagens/percurso/foto-08.webp',
            largura: 960,
            altura: 540,
            alt: 'Universidade Veracruzana · Veracruz · 1',
            filtro: 'brightness(108%) contrast(102%) saturate(101%) url(#ls-detalhe)',
          },
          {
            src: '/imagens/percurso/foto-09.webp',
            largura: 1600,
            altura: 900,
            alt: 'Universidade Veracruzana · Veracruz · 2',
            filtro: 'brightness(103%) contrast(102%) saturate(98%) url(#ls-detalhe)',
          },
        ],
      },
      {
        id: 'a8',
        etiqueta: 'Universidade Veracruzana · Poza Rica',
        titulo: 'Da investigação à prática clínica',
        texto: [
          'Como transformar o conhecimento científico em ferramentas que possam fazer a diferença no acompanhamento de cada pessoa?',
          'Em Poza Rica, Carlos Castro orientou uma formação dirigida a psicólogos e profissionais de saúde mental, dedicada à intervenção na depressão e na ansiedade através de técnicas de Hipnose Clínica.',
        ],
        mais: [
          'Um espaço de reflexão e aprendizagem, onde a experiência clínica e o conhecimento científico se encontraram com um propósito comum — compreender melhor para cuidar melhor.',
        ],
        fotos: [
          {
            // Versão tratada enviada pela clínica (sem filtro adicional)
            src: '/imagens/percurso/foto-11-restaurada.webp',
            largura: 1040,
            altura: 586,
            alt: 'Universidade Veracruzana · Poza Rica · 1',
          },
        ],
      },
      {
        id: 'a9',
        etiqueta: 'Xalapa · México',
        titulo: 'Quando diferentes saberes se encontram',
        texto: [
          'Compreender a complexidade da mente humana exige disponibilidade para olhar para além de uma única perspetiva.',
          'Em Xalapa, Carlos Castro partilhou conhecimentos com médicos e profissionais especializados em saúde mental, explorando a relação entre a neurociência, a depressão e a Hipnose Clínica.',
        ],
        mais: [
          'A formação destacou a importância do diálogo entre diferentes abordagens terapêuticas e da construção de uma intervenção integrada, centrada nas necessidades de cada pessoa.',
        ],
        fotos: [],
      },
      {
        id: 'a10',
        etiqueta: 'Bogotá · Colômbia',
        titulo: 'O poder das palavras e das metáforas',
        texto: [
          'Há dores que as palavras dificilmente conseguem explicar. E há metáforas que nos ajudam a encontrar as palavras que nos faltavam.',
          'Em Bogotá, Carlos Castro orientou uma formação para terapeutas dedicada à comunicação hipnótica, à utilização terapêutica das metáforas e à exploração da relação entre as emoções e as sensações físicas.',
        ],
        mais: [
          'Uma experiência enriquecedora, marcada pela participação ativa dos formandos, pela demonstração de técnicas e pela descoberta de diferentes formas de comunicar com o mundo interior de cada pessoa.',
          'Porque saber escutar é também aprender a compreender aquilo que nem sempre conseguimos dizer.',
        ],
        fotos: [
          {
            src: '/imagens/percurso/foto-17.webp',
            largura: 800,
            altura: 600,
            alt: 'Bogotá · Colômbia · 1',
            filtro: 'brightness(106%) contrast(102%) saturate(96%)',
          },
          {
            src: '/imagens/percurso/foto-18.webp',
            largura: 800,
            altura: 600,
            alt: 'Bogotá · Colômbia · 2',
            filtro: 'brightness(114%) contrast(102%) saturate(94%)',
          },
        ],
      },
      {
        id: 'a11',
        etiqueta: 'Hermosillo · Sonora, México',
        titulo: 'Partilhar experiências, despertar novas perguntas',
        texto: [
          'Em Hermosillo, no norte do México, Carlos Castro deu continuidade ao seu percurso enquanto formador internacional, partilhando a experiência adquirida ao longo dos anos de prática clínica.',
          'Cada formação é também um encontro entre diferentes histórias, conhecimentos e formas de compreender o comportamento humano.',
        ],
        mais: [
          'E, muitas vezes, é na pergunta de um participante que nasce uma nova oportunidade de reflexão para todos.',
        ],
        fotos: [],
      },
      {
        id: 'a12',
        etiqueta: 'San Carlos · Sonora, México',
        titulo: 'Conhecimento à beira do Mar de Cortés',
        texto: [
          'Numa das mais bonitas localidades da costa mexicana, junto ao Mar de Cortés, Carlos Castro foi recebido por uma sala cheia de pessoas reunidas para aprender e partilhar conhecimento.',
          'Entre a beleza natural de San Carlos e o entusiasmo dos participantes, ficou a memória de mais um encontro internacional dedicado à formação e ao desenvolvimento humano.',
        ],
        mais: [
          'Há lugares que permanecem na nossa memória pela sua beleza. Outros, pelas pessoas que encontramos. San Carlos reúne ambos.',
        ],
        fotos: [],
      },
      {
        id: 'a13',
        etiqueta: 'Outras formações no México',
        titulo: 'As pessoas que dão sentido a este percurso',
        texto: [
          'Ao longo das várias deslocações ao México, foram muitas as turmas, os encontros, as aprendizagens e as experiências partilhadas.',
          'Por detrás de cada fotografia existem pessoas que dedicaram o seu tempo a aprender, a questionar e a procurar novas formas de ajudar o próximo.',
        ],
        mais: ['A todas elas, o reconhecimento e a gratidão por fazerem parte desta caminhada.'],
        fotos: [],
      },
    ],
    citacao: {
      texto:
        'Ensinar é partilhar aquilo que aprendemos com a vida, na esperança de que esse conhecimento possa chegar, através de outras mãos, a quem dele precisa.',
      autor: 'Carlos Castro',
    },
  },
  {
    id: 's3',
    numero: '03',
    rotulo: 'Presença na comunicação social',
    titulo: 'Quando o conhecimento chega mais longe',
    intro: [
      'Uma palavra escutada no momento certo pode despertar uma reflexão, abrir uma possibilidade ou dar a alguém a coragem de procurar ajuda.',
      'Ao longo do seu percurso, Carlos Castro e o Lugar Seguro têm sido convidados a participar em entrevistas, reportagens e iniciativas de comunicação social, em Portugal e no estrangeiro.',
      'Da televisão à rádio, da imprensa escrita às publicações internacionais, cada oportunidade tem permitido aproximar a Psicologia, a Hipnose Clínica e o conhecimento sobre a saúde emocional das pessoas.',
      'Porque falar sobre saúde mental é também uma forma de cuidar.',
    ],
    entradas: [
      {
        id: 'a14',
        etiqueta: 'Porto Canal',
        titulo: 'Uma conversa sobre a mente e as emoções',
        texto: [
          'A convite do Porto Canal, Carlos Castro esteve à conversa com a apresentadora Maria Cerqueira Gomes, numa entrevista dedicada à Psicologia e à Hipnose Clínica.',
          'Uma oportunidade para esclarecer dúvidas, partilhar experiências e contribuir para uma compreensão mais informada das possibilidades da intervenção terapêutica.',
        ],
        mais: [
          'Levar estes temas até às famílias é também ajudar a desconstruir preconceitos e a tornar mais natural falar sobre aquilo que sentimos.',
        ],
        fotos: [],
      },
      {
        id: 'a15',
        etiqueta: 'RTP1',
        titulo: 'Cuidar de quem já tanto cuidou',
        texto: [
          'A atenção dedicada à saúde emocional da população sénior despertou o interesse da RTP1, que convidou Carlos Castro a apresentar o trabalho desenvolvido junto dos idosos de uma freguesia do Porto.',
          'Um projeto de avaliação, acompanhamento e reabilitação que nasceu da vontade de proporcionar cuidados especializados a quem nem sempre tem facilidade em aceder a estes serviços.',
        ],
        mais: [
          'Porque envelhecer com dignidade passa também por continuar a sentir-se ouvido, valorizado e acompanhado.',
        ],
        fotos: [],
      },
      {
        id: 'a16',
        etiqueta: 'Jornal Público',
        titulo: 'Lugar Seguro — O seu porto de abrigo',
        texto: [
          'Sob o título «Lugar Seguro: o seu porto de abrigo», uma reportagem publicada no jornal Público deu a conhecer o trabalho desenvolvido pela clínica, a sua equipa e a filosofia que orienta a sua intervenção.',
          'Uma oportunidade para partilhar aquilo que esteve na origem deste projeto e que continua presente em cada consulta.',
        ],
        mais: [
          'A vontade de criar um espaço onde cada pessoa possa sentir-se acolhida, compreendida e respeitada na sua individualidade.',
          'Um lugar onde possa, simplesmente, ser quem é.',
        ],
        fotos: [
          {
            src: '/imagens/percurso/publico.webp',
            largura: 1024,
            altura: 616,
            alt: 'Recorte do Público',
          },
        ],
      },
      {
        id: 'a17',
        etiqueta: 'Rádio',
        titulo: 'Quando a voz atravessa fronteiras',
        texto: [
          'Há algo de particularmente íntimo na rádio. Uma voz que chega até nós, por vezes inesperadamente, e que nos acompanha durante alguns momentos do nosso dia.',
          'Nas suas participações radiofónicas, Carlos Castro encontrou mais uma oportunidade para partilhar conhecimento e aproximar as questões da saúde emocional do quotidiano das pessoas.',
        ],
        mais: [
          'Porque nunca sabemos quem está do outro lado a escutar, nem o significado que uma palavra poderá ter na sua vida.',
        ],
        fotos: [
          {
            src: '/imagens/percurso/foto-23.webp',
            largura: 800,
            altura: 600,
            alt: 'Rádio · 1',
            filtro: 'brightness(101%) contrast(101%) saturate(94%) url(#ls-detalhe)',
          },
        ],
      },
      {
        id: 'a18',
        etiqueta: 'Sociedade Europeia de Hipnose',
        titulo: 'A evolução da Hipnose Clínica em Portugal',
        texto: [
          'A convite da Sociedade Europeia de Hipnose, Carlos Castro concedeu uma entrevista dedicada à evolução da Hipnose Clínica em Portugal.',
          'Uma reflexão sobre o caminho percorrido, os desafios encontrados e a importância da formação, da investigação e da responsabilidade profissional nesta área de intervenção.',
        ],
        mais: [
          'Uma oportunidade para dar a conhecer, além-fronteiras, a realidade portuguesa e contribuir para o diálogo entre profissionais de diferentes países.',
        ],
        fotos: [
          {
            src: '/imagens/percurso/esh.webp',
            largura: 304,
            altura: 488,
            alt: 'Entrevista a Carlos Castro na newsletter da Sociedade Europeia de Hipnose',
          },
        ],
      },
      {
        id: 'a19',
        etiqueta: 'Universidade Veracruzana · México',
        titulo: 'A divulgação internacional do conhecimento',
        texto: [
          'O trabalho desenvolvido por Carlos Castro em colaboração com Teresa Robles mereceu igualmente destaque nos meios de comunicação da Universidade Veracruzana.',
          'A realização do seminário dedicado às técnicas ericksonianas na intervenção na depressão e nas perturbações de ansiedade proporcionou uma oportunidade para divulgar o conhecimento partilhado com a comunidade académica e os profissionais de saúde.',
        ],
        mais: ['Uma experiência que aproxima a investigação, o ensino e a prática clínica.'],
        fotos: [
          {
            src: '/imagens/percurso/veracruzana-imprensa.webp',
            largura: 722,
            altura: 482,
            alt: 'Carlos Castro na Universidade Veracruzana, em Xalapa',
          },
        ],
      },
      {
        id: 'a20',
        etiqueta: 'Jornal de Notícias e Jornal de Matosinhos',
        titulo: 'Dar visibilidade a quem mais precisa',
        texto: [
          'As iniciativas de solidariedade do Lugar Seguro, particularmente as dirigidas à população sénior, mereceram a atenção da imprensa nacional e regional.',
          'O Jornal de Notícias e o Jornal de Matosinhos deram visibilidade a um trabalho desenvolvido com dedicação, proximidade e responsabilidade social.',
        ],
        mais: [
          'Dar a conhecer estas iniciativas é também uma forma de sensibilizar a comunidade, mobilizar vontades e inspirar outras pessoas e instituições a participar.',
          'Porque a solidariedade cresce quando é partilhada.',
        ],
        fotos: [
          {
            src: '/imagens/percurso/jornal-noticias.webp',
            largura: 960,
            altura: 1154,
            alt: 'Reportagem do Jornal de Notícias sobre o projeto de solidariedade',
          },
          {
            src: '/imagens/percurso/jornal-matosinhos.webp',
            largura: 960,
            altura: 1028,
            alt: 'Notícia do Jornal de Matosinhos sobre a parceria com a Liga Renascer',
          },
        ],
      },
    ],
    citacao: {
      texto:
        'Nunca sabemos até onde pode chegar uma palavra nossa. Talvez, do outro lado, esteja alguém que precisava exatamente de a ouvir.',
      autor: 'Carlos Castro',
    },
  },
  {
    id: 's4',
    numero: '04',
    rotulo: 'Solidariedade e intervenção na comunidade',
    titulo: 'Cuidar também é chegar até onde ninguém chega',
    intro: [
      'Há pessoas que precisam de ajuda, mas que, por diferentes circunstâncias da vida, dificilmente conseguem pedi-la ou encontrá-la.',
      'No Lugar Seguro, acreditamos que cuidar implica também estar atento ao mundo que nos rodeia e reconhecer as necessidades daqueles que tantas vezes permanecem em silêncio.',
      'Ao longo dos anos, temos desenvolvido e participado em iniciativas de solidariedade, projetos de intervenção comunitária e ações de sensibilização, em Portugal e no estrangeiro.',
      'Levamos connosco aquilo que consideramos mais precioso e que todos podemos oferecer.',
      'O nosso tempo, o nosso conhecimento e a nossa disponibilidade para estar presentes na vida de alguém.',
    ],
    entradas: [
      {
        id: 'a21',
        etiqueta: 'Projeto Internacional de Solidariedade em Saúde Mental',
        titulo: 'Cuidar de quem já tanto deu à vida',
        texto: [
          'Envelhecer é transportar consigo uma história feita de sonhos, conquistas, perdas, afetos e memórias que merecem continuar a ser escutadas.',
          'Foi com esta consciência que o Lugar Seguro desenvolveu um projeto de solidariedade destinado a proporcionar acompanhamento psicológico e neuropsicológico à população sénior.',
        ],
        mais: [
          'Com a colaboração de profissionais que disponibilizaram voluntariamente o seu tempo e conhecimento, tornou-se possível levar cuidados especializados a pessoas que, de outra forma, poderiam ter dificuldades em aceder a este acompanhamento.',
          'Um projeto que nasceu da vontade de devolver atenção, dignidade e carinho a quem tanto contribuiu ao longo da sua vida.',
        ],
        fotos: [],
      },
      {
        id: 'a22',
        etiqueta: 'Liga Renascer e Lar Canto D’Encanto',
        titulo: 'Cada pessoa tem uma história que merece ser ouvida',
        texto: [
          'Em parceria com a Liga Renascer, o Lugar Seguro estabeleceu um protocolo de colaboração com a instituição CIVAS, nomeadamente com o Lar Canto D’Encanto, destinado a proporcionar avaliações e intervenções psicológicas e neuropsicológicas aos seus residentes.',
          'Por detrás de cada avaliação existe uma pessoa, uma história, uma família e uma vida inteira de experiências.',
        ],
        mais: [
          'É com esse respeito pela individualidade de cada ser humano que procuramos contribuir para o seu bem-estar emocional e para uma maior qualidade de vida.',
          'A todos os terapeutas que, generosamente, abraçaram esta missão, o nosso profundo agradecimento.',
        ],
        fotos: [],
      },
      {
        id: 'a23',
        etiqueta: 'Campanha de recolha de alimentos e bens essenciais',
        titulo: 'Quando muitos pequenos gestos se transformam em esperança',
        texto: [
          'Há gestos aparentemente simples que podem fazer uma enorme diferença na vida de uma família.',
          'Com o envolvimento e a generosidade dos seus terapeutas, o Lugar Seguro promoveu uma campanha de recolha de alimentos, vestuário e brinquedos, posteriormente entregues à Liga Renascer para distribuição pelas famílias mais necessitadas.',
        ],
        mais: [
          'Cada alimento, cada peça de roupa e cada brinquedo representaram também uma mensagem de proximidade e de esperança.',
          'A todos os que contribuíram para tornar esta iniciativa possível, o nosso muito obrigado.',
          'Juntos, conseguimos chegar mais longe.',
        ],
        fotos: [],
      },
      {
        id: 'a24',
        etiqueta: 'Campanha de Solidariedade de Inverno',
        titulo: 'Aquecer o coração de quem mais precisa',
        texto: [
          'O Natal é, para muitos, um tempo de reencontro, carinho e partilha. Para algumas famílias, é também uma época em que as dificuldades se tornam particularmente difíceis de suportar.',
          'Em colaboração com diferentes instituições, o Lugar Seguro promoveu uma campanha de recolha de vestuário e calçado destinada a famílias previamente identificadas.',
        ],
        mais: [
          'Uma iniciativa que procurou proporcionar maior conforto durante os meses de inverno e levar um pouco mais de esperança a tantos lares.',
          'Porque a verdadeira magia do Natal também acontece quando nos lembramos de alguém que talvez esteja à espera de um gesto nosso.',
        ],
        fotos: [
          {
            src: '/imagens/percurso/campanha-inverno.webp',
            largura: 717,
            altura: 480,
            alt: 'Cartaz da Campanha de Solidariedade de Inverno',
          },
        ],
      },
      {
        id: 'a25',
        etiqueta: 'Solidariedade além-fronteiras · México',
        titulo: 'Quando o conhecimento se coloca ao serviço dos outros',
        texto: [
          'A solidariedade desconhece fronteiras, idiomas e distâncias.',
          'A convite do grupo AMPRI, no México, Carlos Castro teve a oportunidade de partilhar conhecimentos e estratégias de intervenção dirigidas ao apoio de pessoas idosas e pessoas com deficiência.',
        ],
        mais: [
          'Uma experiência de formação e partilha com quem dedica o seu trabalho a cuidar de populações particularmente vulneráveis.',
          'Acreditamos que, ao ajudar aqueles que cuidam, podemos contribuir para melhorar a vida de muitas outras pessoas.',
        ],
        fotos: [],
      },
      {
        id: 'a26',
        etiqueta: 'Yo Vivo Sin Violencia · México',
        titulo: 'Viver sem violência',
        texto: [
          'Durante uma das suas deslocações ao México, Carlos Castro associou-se à iniciativa «Yo Vivo Sin Violencia», dando voz a uma mensagem universal de respeito pela dignidade humana.',
          'Uma participação que reflete a importância da sensibilização para a prevenção da violência e da construção de relações assentes no respeito, na liberdade e na segurança emocional.',
        ],
        mais: [
          'Todas as pessoas merecem sentir-se protegidas, respeitadas e livres para serem quem são.',
          'Viver sem violência é um direito de todos.',
        ],
        fotos: [
          {
            src: '/imagens/percurso/foto-28.webp',
            largura: 800,
            altura: 600,
            alt: 'Yo Vivo Sin Violencia · México · 1',
            filtro: 'brightness(107%) contrast(101%) saturate(97%) url(#ls-detalhe)',
          },
        ],
      },
      {
        id: 'a27',
        etiqueta: 'Agrupamento de Escolas de Rio Tinto',
        titulo: 'Pais e Escola — Uma Relação Saudável',
        texto: [
          'Educar é também aprender a escutar.',
          'A convite do Agrupamento de Escolas de Rio Tinto, Carlos Castro realizou uma palestra dedicada à importância de uma relação saudável entre os pais, a escola e os jovens.',
        ],
        mais: [
          'Um encontro que procurou despertar a reflexão sobre a comunicação, a compreensão mútua e o papel de cada interveniente no desenvolvimento emocional das crianças e dos adolescentes.',
          'Quando a família e a escola caminham na mesma direção, criam-se melhores condições para que cada criança se sinta acompanhada, compreendida e segura.',
          'Porque todos crescemos melhor quando sentimos que alguém acredita em nós.',
        ],
        fotos: [],
      },
      {
        id: 'a28',
        etiqueta: 'Uma mensagem de gratidão',
        titulo: 'A quem caminhou connosco…',
        texto: [
          'Nenhum destes projetos teria sido possível sem a generosidade das pessoas que acreditaram nesta missão.',
          'Aos terapeutas que ofereceram o seu tempo e conhecimento, às instituições que nos abriram as portas, aos parceiros que confiaram em nós e a todos os que contribuíram, tantas vezes de forma silenciosa e anónima, deixamos a nossa mais profunda gratidão.',
        ],
        mais: [
          'Cada um de vós faz parte desta história.',
          'E, certamente, da história de alguém cuja vida ajudou a tornar um pouco melhor.',
          'Bem hajam, de coração.',
        ],
        assinar: true,
        fotos: [],
      },
    ],
    citacao: {
      texto:
        'Talvez não possamos mudar o mundo inteiro. Mas podemos, com um gesto de carinho, mudar o mundo de alguém.',
      autor: 'Carlos Castro',
    },
  },
  {
    id: 's5',
    numero: '05',
    rotulo: 'Portas abertas no Lugar Seguro',
    titulo: 'Crescer juntos. Cuidar uns dos outros. Celebrar a vida.',
    intro: [
      'Há momentos em que precisamos de ser acompanhados. Outros em que precisamos de aprender. E outros, simplesmente, de parar, respirar e voltar a encontrar-nos.',
      'No Lugar Seguro, acreditamos que o desenvolvimento pessoal e o cuidado com a saúde emocional fazem parte de um caminho que se percorre ao longo de toda a vida.',
      'É com esse propósito que promovemos workshops, encontros e iniciativas gratuitas, criando oportunidades para aprender, refletir, descobrir novas possibilidades e adquirir ferramentas que possam fazer a diferença no dia a dia.',
      'Porque todos merecemos ter a oportunidade de nos conhecermos melhor e de construirmos uma vida com mais sentido.',
    ],
    entradas: [
      {
        id: 'a29',
        etiqueta: 'Workshops gratuitos',
        titulo: 'Partilhar conhecimento é também uma forma de cuidar',
        texto: [
          'Ao longo dos anos, o Lugar Seguro tem disponibilizado gratuitamente diferentes workshops dedicados à saúde emocional, ao autoconhecimento e ao desenvolvimento pessoal.',
          'São encontros pensados para aproximar o conhecimento das pessoas, através de uma linguagem simples, experiências práticas e momentos de reflexão.',
        ],
        mais: [
          'Pequenas oportunidades para iniciar mudanças que, com o tempo, podem ganhar um significado muito especial na vida de cada um.',
        ],
        fotos: [],
      },
      {
        id: 'a30',
        etiqueta: '30 minutos para si',
        titulo: 'Os benefícios da meditação e como começar',
        texto: [
          'Quando foi a última vez que reservou alguns minutos do seu dia simplesmente para estar consigo?',
          'Vivemos frequentemente envolvidos nas exigências do trabalho, da família e das responsabilidades diárias, esquecendo-nos de reservar algum tempo para nós próprios.',
        ],
        mais: [
          'Neste workshop, os participantes tiveram a oportunidade de conhecer e experimentar técnicas simples de meditação, respiração e atenção ao momento presente.',
          'Um convite para abrandar, escutar o corpo e descobrir a tranquilidade que pode existir numa pequena pausa.',
          'Permita-se parar. Respire. Este momento é seu.',
        ],
        fotos: [],
      },
      {
        id: 'a31',
        etiqueta: 'F.O.C.A. — Aprender a criar e atingir objetivos',
        titulo: 'Do sonho à concretização',
        texto: [
          'Todos temos sonhos, desejos e projetos que gostaríamos de concretizar. Contudo, nem sempre sabemos por onde começar ou como ultrapassar os obstáculos que encontramos pelo caminho.',
          'Neste workshop, os participantes foram convidados a identificar aquilo que verdadeiramente desejam, a definir objetivos e a reconhecer os recursos pessoais que possuem para os alcançar.',
        ],
        mais: [
          'Entre a intenção e a concretização existe um caminho feito de escolhas, aprendizagem, persistência e pequenos passos.',
          'E, por vezes, tudo começa quando nos permitimos acreditar que é possível.',
        ],
        fotos: [],
      },
      {
        id: 'a32',
        etiqueta: 'Como está a viver a sua vida?',
        titulo: 'Por obrigação ou por devoção?',
        texto: [
          'Está a viver a vida que escolheu ou aquela que aprendeu que deveria viver?',
          'Quantas vezes deixamos os nossos sonhos para mais tarde, adiamos decisões importantes ou colocamos as necessidades de todos à frente das nossas?',
        ],
        mais: [
          'Este workshop nasceu como um convite à reflexão sobre as escolhas que fazemos diariamente, os valores que orientam a nossa vida e a relação que mantemos connosco próprios.',
          'Um espaço para reconhecer aquilo que nos faz felizes, compreender o que nos limita e descobrir novas possibilidades de viver com maior autenticidade.',
          'Ainda vai a tempo de escolher como quer viver o resto da sua vida.',
        ],
        fotos: [],
      },
      {
        id: 'a33',
        etiqueta: 'Cuidar da saúde do nosso cérebro',
        titulo: 'Pequenos hábitos. Novas possibilidades.',
        texto: [
          'O nosso cérebro acompanha-nos em cada pensamento, emoção, memória, decisão e experiência.',
          'Mas quanto tempo dedicamos a compreender o seu funcionamento e a cuidar dele?',
        ],
        mais: [
          'Partindo do conhecimento adquirido ao longo dos anos de estudo e investigação na área da saúde mental e das neurociências, Carlos Castro dinamizou um workshop dedicado à relação entre os hábitos quotidianos, o funcionamento cerebral e o bem-estar emocional.',
          'Uma oportunidade para compreender melhor a influência das nossas rotinas e descobrir escolhas que podemos integrar no dia a dia para cuidar de nós.',
          'Conhecer melhor o nosso cérebro é também conhecer melhor uma parte de quem somos.',
        ],
        fotos: [],
      },
      {
        id: 'a34',
        etiqueta: 'Momentos que nos unem',
        titulo: 'Também somos feitos das pessoas com quem caminhamos',
        texto: [
          'Por detrás de cada consulta, de cada projeto e de cada iniciativa do Lugar Seguro, existem pessoas com histórias, sonhos, desafios e uma vontade comum de cuidar.',
          'Valorizamos os momentos em que podemos estar juntos, conversar, partilhar experiências, rir e celebrar as pequenas e grandes conquistas da nossa caminhada.',
        ],
        mais: [
          'São estes momentos que fortalecem os laços entre nós e alimentam o espírito de equipa que procuramos levar para tudo aquilo que fazemos.',
          'Porque também precisamos de cuidar de quem cuida.',
        ],
        fotos: [],
      },
      {
        id: 'a35',
        etiqueta: 'Jantar de Natal Lugar Seguro',
        titulo: 'Celebrar a alegria de estarmos juntos',
        texto: [
          'Uma viagem até Coimbra, um jantar na Bairrada, música ao vivo, muitas conversas, gargalhadas e momentos que ficaram na memória.',
          'O nosso encontro de Natal foi uma oportunidade para deixar, por algumas horas, as responsabilidades profissionais de lado e celebrar aquilo que nos aproxima enquanto pessoas.',
        ],
        mais: [
          'A todos os que fizeram parte deste momento e aos que continuam a caminhar connosco, o nosso agradecimento por ajudarem a construir esta família que é o Lugar Seguro.',
          'Que nunca nos faltem motivos para sorrir e pessoas com quem partilhar esses sorrisos.',
        ],
        fotos: [],
      },
    ],
  },
])
