import { T } from '../i18n/tr'
// Textos da página «Relacionamentos e dependência emocional» (/areas-de-intervencao/relacionamentos-e-dependencia-emocional),
// enviados pelo Dr. Carlos Castro em dezembro de 2026

export const relacionamentosAbertura = T({
  frase: 'Quando foi a última vez que disse o que queria sem primeiro tentar adivinhar a resposta do outro?',
  paragrafos: [
    'Talvez tenha sido ontem, quando lhe perguntaram o que queria fazer no fim de semana. Tinha saudades de estar com os amigos. Mas, quase sem dar por isso, respondeu «por mim, o que tu quiseres».',
    'Se, para cuidar da relação, tem deixado cada vez menos espaço para si, podemos conversar sobre o que tem sido tão difícil dizer.',
  ],
  botao: 'Gostaria de falar com alguém',
})

export const relacionamentosOnde = T({
  titulo: 'Onde fico eu nesta relação?',
  paragrafos: [
    'É natural querer estar perto de quem amamos, sentir saudades e precisar de conforto. E há dias em que escolher o programa preferido do outro é uma forma bonita de lhe dizer «gosto de ti».',
    'A mesma escolha pode ter um significado diferente quando a fazemos por receio de perder o afeto de alguém. Por fora, ouve-se um «sim». Por dentro, talvez fique a pergunta «E se eu dissesse que não?»',
    'Falamos de dependência emocional quando o medo de perder uma ligação começa a condicionar, de forma persistente, as nossas escolhas e o valor que sentimos ter. Isto pode acontecer numa relação amorosa, numa amizade ou na família.',
  ],
})

export const relacionamentosMomentos = T({
  titulo: 'Talvez reconheça alguns destes momentos',
  lista: [
    'Uma mensagem fica sem resposta. Relê a conversa à procura de alguma coisa que possa ter dito de errado.',
    'Depois de uma discussão, pede desculpa só para que o silêncio acabe, mesmo quando também precisava de ser ouvido.',
    'Recebe uma boa notícia, mas só consegue ficar feliz quando percebe que a outra pessoa também ficou.',
    'Alguém lhe pergunta do que gosta de fazer nos tempos livres e custa-lhe lembrar-se do que fazia antes desta relação.',
  ],
  fecho:
    'Um episódio isolado diz pouco sobre uma relação. Importa perceber o que se repete, como se sente e o que tem deixado de fazer por receio da reação do outro.',
})

export const relacionamentosPausa = T({
  rotulo: 'Uma pausa para si',
  titulo: 'Antes de responder…',
  paragrafos: [
    'Pense numa escolha recente, por mais pequena que pareça. Recorde o que respondeu e dê a si um instante para completar esta frase.',
  ],
  frase: '«Se eu pudesse escolher à vontade, o que me apetecia mesmo era…»',
  nota: 'Pode guardar a resposta só para si. Por agora, basta escutá-la.',
})

export const relacionamentosAjuda = T({
  titulo: 'Como podemos ajudar?',
  paragrafos: [
    'Na primeira conversa, podemos começar por um momento concreto. Talvez aquele jantar que acabou por desmarcar. O que queria fazer? O que receou que acontecesse? E o que aconteceu em ocasiões anteriores?',
    'Ao longo das consultas, podemos procurar perceber de onde vem esse receio, distinguir aquilo que deseja daquilo que sente como obrigação e encontrar formas de expressar uma necessidade ou um limite, quando for seguro fazê-lo.',
    'Por vezes, o primeiro passo é retomar uma amizade. Outras vezes, é conseguir dizer «preciso de pensar um pouco» sem sentir que tem de justificar cada minuto. O caminho depende do que faz sentido para si.',
  ],
})

// Informação de segurança: fica sempre visível, antes das perguntas frequentes
export const relacionamentosSeguranca = T({
  titulo: 'Se sente medo, a sua segurança vem primeiro',
  paragrafo:
    'Se alguém vigia o seu telemóvel, controla o seu dinheiro, impede o contacto com outras pessoas ou faz ameaças, a responsabilidade por esses comportamentos é de quem os pratica. Pode procurar apoio sem confrontar a outra pessoa.',
  contactos: [
    { rotulo: 'Perigo imediato', texto: '112', href: 'tel:112' },
    {
      rotulo: 'Apoio da CIG, gratuito, anónimo e confidencial, a qualquer hora',
      texto: '800 202 148',
      href: 'tel:800202148',
    },
    { rotulo: 'SMS', texto: '3060', href: 'sms:3060' },
  ],
  nota: 'Em Portugal, o serviço de apoio da CIG atende de forma gratuita, anónima e confidencial, a qualquer hora. Se suspeita que alguém acompanha as suas comunicações, procure usar um dispositivo seguro.',
  ligacaoTexto: 'Serviço de informação às vítimas de violência doméstica (CIG)',
  ligacao:
    'https://www.cig.gov.pt/area-portal-da-violencia/portal-violencia-domestica/servico-de-informacao-as-vitimas-de-violencia-domestica/',
})

export const relacionamentosDuvidas = T({
  titulo: 'Perguntas que talvez queira fazer',
  itens: [
    {
      pergunta: 'Tenho de decidir se quero ficar ou partir antes de marcar?',
      resposta:
        'Pode chegar à consulta com essa dúvida. Há espaço para falar tanto do que lhe custa como do que ainda aprecia na relação. A decisão é sua.',
    },
    {
      pergunta: 'Posso vir à consulta sem a outra pessoa?',
      resposta:
        'Sim. Numa consulta individual pode falar sobre a relação a partir da sua experiência, mesmo que a outra pessoa não queira participar.',
    },
    {
      pergunta: 'A relação já terminou. Ainda faz sentido pedir ajuda?',
      resposta:
        'Sim. Pode sentir alívio com o fim da relação e, ao mesmo tempo, ter uma vontade enorme de voltar a ligar. Podemos conversar sobre esses momentos e sobre como reorganizar o seu dia a dia.',
    },
    {
      pergunta: 'Onde posso ter a primeira consulta?',
      resposta:
        'As consultas podem decorrer no Porto, em Paredes ou online. Se preferir falar à distância, escolha um lugar onde tenha privacidade e se sinta em segurança.',
    },
  ],
})

export const relacionamentosEncerramento = T({
  italico: [
    'Gosto de pensar que, numa relação, há duas perguntas que merecem ser ouvidas com o mesmo carinho.',
    '«Como estás?»',
    'E aquela que, às vezes, nos esquecemos de fazer…',
  ],
  destaque: '«E eu, como estou?»',
})
