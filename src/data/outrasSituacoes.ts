import type { PaginaDedicada } from './paginaDedicada'

import { T } from '../i18n/tr'
// Textos da página «Outras situações de sofrimento psicológico» (/areas-de-intervencao/outras-situacoes-de-sofrimento-psicologico),
// página 20 enviada pelo Dr. Carlos Castro em dezembro de 2026. Reúne as antigas páginas Perturbação bipolar (#humor),
// Memória e alterações cognitivas (#memoria), Perturbação da personalidade borderline (#borderline) e
// Perturbação dissociativa da identidade (#dissociacao)
export const outrasSituacoes: PaginaDedicada = T({
  slug: 'outras-situacoes-de-sofrimento-psicologico',
  titulo: 'Outras situações de sofrimento psicológico',
  imagemAbertura: '/imagens/outras-situacoes/abertura-poltronas.webp',
  posicaoImagem: '50% 40%',
  imagemEncerramento: '/imagens/outras-situacoes/encerramento-encontro-jardim.webp',
  abertura: {
    frase: 'Não precisa de saber o nome daquilo que sente para merecer ser escutado.',
    paragrafos: [
      '«Não sei bem por onde começar.»',
      'É uma frase que pode trazer consigo para a primeira consulta. Talvez tenha reparado que o seu sono mudou, que se esquece de coisas que antes recordava com facilidade ou que, ultimamente, custa mais estar perto das pessoas de quem gosta.',
      'Se lhe faltam as palavras para explicar tudo, podemos começar por uma pergunta simples.',
      '**O que tem sido mais difícil para Si nos últimos dias?**',
    ],
    botao: 'Marcar consulta',
    botaoMarcar: true,
    destinoBotao: '',
    atalho: { texto: 'Quando me faltam as palavras ↓', destino: 'E quando não sei explicar o que sinto?' },
    aviso:
      '**Quando é urgente:** se surgir confusão ou desorientação súbita, ou se houver perigo imediato para a própria pessoa ou para terceiros, <<ligue 112|tel:112>>. Não espere por uma consulta.',
  },
  resumo: [
    {
      titulo: 'Quando procurar apoio?',
      texto:
        'Quando o que sente lhe causa sofrimento, interfere com a rotina ou preocupa quem está perto de si. Pode pedir ajuda mesmo que ainda tenha dúvidas.',
    },
    {
      titulo: 'Por onde começar?',
      texto:
        'Escolha um momento recente em que tenha sentido essa dificuldade. O que aconteceu? O que mudou desde então?',
    },
    {
      titulo: 'Como podemos ajudar?',
      texto:
        'Escutamos a sua história e pensamos consigo no próximo passo, que pode incluir uma avaliação médica ou acompanhamento especializado.',
    },
  ],
  seccoes: [
    {
      titulo: 'O que tem mudado na sua vida?',
      blocos: [
        {
          t: 'p',
          texto:
            'Escolha o tema que mais se aproxima da sua experiência. As situações descritas podem ter causas diferentes. Reconhecer-se num exemplo não é suficiente para estabelecer um diagnóstico.',
        },
        {
          t: 'acordeoes',
          itens: [
            {
              id: 'humor',
              rotulo: '01 · Humor, energia e sono',
              titulo: 'Perturbação bipolar',
              texto:
                'Durante vários dias, uma pessoa pode dormir muito menos sem se sentir cansada, falar mais depressa, iniciar muitos projetos ou tomar decisões impulsivas que fogem ao seu modo habitual de agir. Pode sentir entusiasmo intenso ou uma irritabilidade invulgar.\n\nNa perturbação bipolar, estes períodos de alteração marcada do humor e da energia podem surgir a par de outros de depressão, com perda de interesse e dificuldade em realizar tarefas habituais. Entre episódios, pode haver períodos de estabilidade.\n\n**O que pode ajudar?**\nSe reconhece mudanças deste tipo, procure avaliação médica, de preferência em psiquiatria. Se a alteração é intensa e está a agravar-se rapidamente, procure ajuda urgente. O apoio psicológico pode complementar os cuidados médicos e ajudar a reconhecer sinais precoces de mudança.',
            },
            {
              id: 'memoria',
              rotulo: '02 · Esquecimentos, atenção e orientação',
              titulo: 'Memória e alterações cognitivas',
              texto:
                'Esquecer-se de uma palavra de vez em quando é uma experiência comum. Merece atenção quando começa, por exemplo, a perder-se em percursos conhecidos ou a ter dificuldade em gerir contas que sempre tratou com facilidade.\n\nO sono, o stress e o estado emocional podem influenciar a memória. Há também causas médicas que importa avaliar.\n\n**Por onde começar?**\nSe as dificuldades persistem ou afetam a autonomia, fale com o médico de família. Leve exemplos do que mudou e de quando começou. Se fizer sentido, poderá ser indicada uma avaliação neuropsicológica ou neurológica.\n\n**Se a confusão ou a desorientação surgir de repente,** <<ligue 112|tel:112>>.',
            },
            {
              id: 'borderline',
              rotulo: '03 · Emoções intensas e relações',
              titulo: 'Perturbação da personalidade borderline',
              texto:
                'Uma mensagem que fica sem resposta pode despertar um medo intenso de perder alguém. Por vezes, surge uma vontade urgente de procurar essa pessoa. Noutras alturas, afastar-se parece a única forma de se proteger.\n\nNa perturbação da personalidade borderline, as dificuldades em regular emoções podem acompanhar-se de instabilidade nas relações e na forma como a pessoa se vê, impulsividade ou uma sensação persistente de vazio. Para compreender estas experiências, importa conhecer a sua história e a forma como se repetem ao longo do tempo.\n\n**Como pode o acompanhamento ajudar?**\nA psicoterapia estruturada pode ajudar a reconhecer o que antecede uma reação intensa, a tolerar o mal-estar e a comunicar necessidades e limites nas relações. Uma avaliação especializada orienta a escolha do acompanhamento.',
            },
            {
              id: 'dissociacao',
              rotulo: '04 · Sensação de desconexão e lacunas de memória',
              titulo: 'Perturbação dissociativa da identidade',
              texto:
                'Há quem descreva momentos em que se sente distante de si ou em que o mundo à sua volta parece irreal. Pode ser difícil explicar esta experiência a alguém.\n\nEstas sensações podem ocorrer em diferentes circunstâncias. Na perturbação dissociativa da identidade, podem existir alterações marcadas na experiência da própria identidade e lacunas recorrentes na memória de acontecimentos pessoais ou quotidianos que vão além do esquecimento habitual.\n\n**Que ajuda procurar?**\nUma avaliação médica e de saúde mental, por profissionais com experiência em dissociação, permite considerar outras explicações e identificar o apoio adequado. Pode começar por descrever o que acontece no presente, sem se forçar a recuperar recordações.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'E quando não sei explicar o que sinto?',
      destaque: true,
      blocos: [
        {
          t: 'p',
          texto:
            'Talvez tenha aberto cada um destes temas sem encontrar as palavras certas. Ou talvez se tenha reconhecido um pouco em vários.',
        },
        { t: 'p', texto: 'Se estivesse agora numa destas poltronas, o que gostaria que alguém compreendesse?' },
        {
          t: 'quadro',
          texto:
            '«Continuo a fazer tudo o que tenho de fazer. Só que agora, quando chego a casa, não me sobra energia para estar com quem gosto.»',
        },
        { t: 'p', texto: 'Uma frase assim já nos conta muito. Podemos começar por aí.' },
      ],
    },
    {
      titulo: 'Quando a preocupação é com alguém de quem gosta',
      blocos: [
        {
          t: 'p',
          texto:
            'Escolha um momento tranquilo e fale de uma mudança concreta que tenha observado. Dê espaço para ouvir a resposta, mesmo que demore a chegar.',
        },
        {
          t: 'quadro',
          texto:
            '«Tenho reparado que já não vens caminhar connosco ao domingo. Tenho saudades da tua companhia. Como tens passado?»',
        },
        {
          t: 'p',
          texto:
            'Se a pessoa estiver disponível, ofereça ajuda concreta. Pode acompanhá-la a uma consulta ou ajudá-la a anotar as perguntas que gostaria de fazer.',
        },
      ],
    },
    {
      titulo: 'Como será a primeira consulta?',
      blocos: [
        { t: 'subtitulo', texto: '01 · Encontrar um começo' },
        {
          t: 'p',
          texto:
            'Pode falar de um dia difícil, trazer uma nota escrita ou começar por uma pergunta. Há tempo para fazer pausas.',
        },
        { t: 'subtitulo', texto: '02 · Perceber o que mudou' },
        {
          t: 'p',
          texto:
            'Conversamos sobre quando começaram as dificuldades, o impacto na sua vida e o que já lhe trouxe algum alívio.',
        },
        { t: 'subtitulo', texto: '03 · Escolher o apoio adequado' },
        {
          t: 'p',
          texto:
            'Avaliamos consigo se faz sentido iniciar acompanhamento psicológico ou procurar outra especialidade. Quando necessário, propomos articular os cuidados com os profissionais que já o acompanham.',
        },
        { t: 'subtitulo', texto: '04 · Combinar o próximo passo' },
        {
          t: 'p',
          texto: 'Antes de terminar, procuramos esclarecer as suas dúvidas e decidir consigo o que fazer a seguir.',
        },
      ],
    },
    {
      titulo: 'Podemos começar por uma conversa.',
      destaque: true,
      blocos: [
        { t: 'botao', texto: 'Marcar consulta' },
        { t: 'p', texto: '<<Ligar 915 100 103|tel:+351915100103>>' },
      ],
    },
  ],
  perguntas: [
    {
      pergunta: 'Preciso de ter um diagnóstico para marcar uma consulta?',
      resposta:
        'Não. A preocupação com o que está a acontecer já é motivo suficiente para conversar com um profissional.',
    },
    {
      pergunta: 'Tenho de contar toda a minha história no primeiro encontro?',
      resposta:
        'Pode começar pelo que mais o preocupa hoje. Se for difícil falar de algum assunto, pode dizê-lo. O profissional explicará as perguntas necessárias para avaliar a sua situação e segurança.',
    },
    {
      pergunta: 'O que posso levar para a consulta?',
      resposta:
        'Se lhe for útil, traga uma lista de perguntas, alguns exemplos recentes e informação sobre medicação ou acompanhamento em curso. Pode também trazer relatórios relevantes que já tenha.',
    },
    {
      pergunta: 'Já tenho acompanhamento médico. Posso procurar apoio psicológico?',
      resposta:
        'Sim. O acompanhamento psicológico pode complementar os cuidados médicos. Com a sua autorização, os profissionais podem articular o acompanhamento.',
    },
    {
      pergunta: 'Posso pedir orientação sobre como apoiar um familiar?',
      resposta:
        'Sim. Pode falar das suas próprias preocupações e de como está a lidar com a situação. Para avaliar o seu familiar, é necessário ouvi-lo diretamente.',
    },
  ],
  nota: 'Esta informação não substitui uma avaliação clínica. Os resultados do acompanhamento variam de pessoa para pessoa. Não interrompa nem altere a medicação sem falar com o médico que a receitou.',
  encerramento: {
    sobreImagem: true,
    textoAEsquerda: true,
    italico: [
      'Talvez, antes de vir, tenha ensaiado muitas vezes aquilo que gostaria de dizer.',
      'E talvez, no momento de se sentar, lhe faltem as palavras.',
      'Se assim for, podemos ficar em silêncio um pouco.',
      'Há tempo.',
      'Gostaria de conhecer também aquilo que lhe dá alegria, as pessoas de quem gosta, os sonhos que guarda e as pequenas coisas de que tem saudades.',
      'Antes de qualquer diagnóstico, existe uma pessoa.',
      'Antes de qualquer sintoma, existe uma história.',
      'E antes de qualquer intervenção, deve existir um encontro.',
    ],
    destaque: '',
    palavra: 'Um encontro humano.',
    fecho: 'Esperamos por Si… com o Sorriso de Sempre!',
  },
  relacionadas: ['ansiedade', 'depressao', 'pensamentos-e-comportamentos-suicidas', 'stress'],
  relacionadasRecolhidas: true,
})
