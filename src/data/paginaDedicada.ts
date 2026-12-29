// Estrutura das páginas dedicadas das áreas (Tristeza e depressão, Ataques de pânico, ...), com os textos enviados pela clínica
// Nos textos: **negrito**, _itálico_, [[ligação que abre o painel «Precisa de ajuda urgente?»]] e <<texto|endereço>> para ligações normais

export type BlocoDedicado =
  | { t: 'p'; texto: string }
  // Aviso de segurança em destaque (por exemplo, quando ligar 112)
  | { t: 'aviso'; texto: string }
  // Lista numerada de sugestões práticas
  | { t: 'lista'; itens: string[] }
  // Três passos com círculos numerados
  | { t: 'passos'; passos: { titulo: string; texto: string }[] }
  // Frase de exemplo dentro de um quadro
  | { t: 'quadro'; texto: string }
  // Caixa com vários parágrafos curtos (por exemplo, os passos de um exercício)
  | { t: 'caixa'; itens: string[] }
  // Caixa de destaque que agrupa outros blocos (subtítulo, parágrafos, lista numerada)
  | { t: 'destaqueCaixa'; blocos: BlocoDedicado[] }
  // Pares «em vez de… / diga antes…»
  | { t: 'pares'; pares: { de: string; para: string }[] }
  // Botão que leva a outra secção da mesma página
  | { t: 'irPara'; texto: string; destino: string }
  // Cartões numerados em duas colunas (o último ocupa a largura toda)
  | { t: 'cartoes'; cartoes: { titulo: string; texto: string }[]; semNumeracao?: boolean }
  // Tabela de duas colunas com cabeçalho
  | { t: 'tabela'; cabecalho: [string, string]; linhas: [string, string][] }
  // Lista com marcas
  | { t: 'pontos'; itens: string[] }
  // Acordeões de informação (por exemplo, os tipos de perturbação); a resposta aceita \n\n entre parágrafos
  // «id»: permite abrir o acordeão a partir de uma ligação com #id
  | { t: 'acordeoes'; itens: { titulo: string; texto: string; id?: string; rotulo?: string }[] }
  // Diagrama circular com etapas que levam à respetiva explicação
  // «centro»: as duas linhas no meio do círculo; «voltarA»: se existir, cada etapa tem a ligação «Voltar ao ciclo» para esse título
  | {
      t: 'ciclo'
      etapas: { titulo: string; curto: string; texto: string }[]
      centro?: [string, string]
      voltarA?: string
    }
  // Subtítulo dentro de uma secção
  | { t: 'subtitulo'; texto: string }
  // Botão «Marcar consulta» dentro da secção
  | { t: 'botao'; texto: string }

export interface SeccaoDedicada {
  titulo: string
  blocos: BlocoDedicado[]
  // Secção com fundo verde-claro, para a destacar
  destaque?: boolean
}

export interface PaginaDedicada {
  slug: string
  titulo: string
  imagemAbertura: string
  posicaoImagem: string
  imagemEncerramento: string
  abertura: {
    frase?: string
    paragrafos: string[]
    botao: string
    destinoBotao: string
    // O botão da abertura marca consulta (em vez de levar a uma secção)
    botaoMarcar?: boolean
    // Segundo atalho em ligação simples, por baixo do botão (ex.: «Sou adolescente e quero pedir ajuda»)
    atalho?: { texto: string; destino: string }
    // Linha de segurança visível na abertura, por baixo dos atalhos (aceita ligações)
    aviso?: string
  }
  // Sem título, o resumo é só texto corrido
  resumo: { titulo?: string; texto: string }[]
  seccoes: SeccaoDedicada[]
  perguntas: { pergunta: string; resposta: string }[]
  // Citação final, depois das perguntas frequentes
  citacaoFinal?: { texto: string; autor?: string }
  nota: string
  // Título do bloco das perguntas (por omissão «Perguntas frequentes»)
  tituloPerguntas?: string
  // Página sobre risco de vida: faixa com 112 e 1411 logo à entrada e no fim, em vez do painel recolhido
  apoioImediato?: boolean
  // Sem a caixa lateral «Quer falar connosco?» (na página de prevenção do suicídio a marcação fica só no acompanhamento)
  semCaixaConsulta?: boolean
  // «fecho» é uma linha em itálico depois do destaque, antes da assinatura
  encerramento: {
    italico: string[]
    destaque: string
    fecho?: string
    // Palavra isolada, em letra grande, entre a mensagem em itálico e o destaque (ex.: «Ser.»)
    palavra?: string
    // A palavra isolada vem depois do destaque (ex.: «A liberdade de ser…» e depois «Você.»)
    palavraDepoisDoDestaque?: boolean
    // Parágrafos em itálico depois da palavra isolada (antes do destaque)
    italicoDepois?: string[]
    // Sem botão «Marcar a minha consulta» no fim
    semBotao?: boolean
    // Linha em itálico antes da palavra e linha em negrito depois dela
    antesDaPalavra?: string
    depoisDaPalavra?: string
    // Mensagem, assinatura e botão sobre a própria aguarela, com o fundo suavizado atrás do texto
    sobreImagem?: boolean
    // Com «sobreImagem»: texto alinhado à esquerda, sobre a zona clara da aguarela (a paisagem fica à direita)
    textoAEsquerda?: boolean
  }
  relacionadas: string[]
  // A lista de outras áreas fica recolhida no telemóvel
  relacionadasRecolhidas?: boolean
}
