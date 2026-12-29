import type { PaginaDedicada } from './paginaDedicada'

import { T } from '../i18n/tr'
// Textos da página «Dificuldades comportamentais e escolares» (/areas-de-intervencao/problemas-de-comportamentos-e-escolares), versão 2 enviada pelo Dr. Carlos Castro em dezembro de 2026
export const comportamento: PaginaDedicada = T({
  slug: 'problemas-de-comportamentos-e-escolares',
  titulo: 'Dificuldades comportamentais e escolares',
  imagemAbertura: '/imagens/comportamento/abertura-saida-escola.webp',
  posicaoImagem: '60% 50%',
  imagemEncerramento: '/imagens/comportamento/encerramento-pegadas.webp',
  abertura: {
    frase: '«Estou completamente esgotado e sem ideias.»',
    paragrafos: [
      'O telefone toca. É da escola, outra vez. Antes de atender, já está a pensar no que vai dizer ao seu filho quando chegar a casa.',
      'Já tentou conversar. Já tirou o telemóvel. Já prometeu a si próprio que, desta vez, ia manter a calma.',
      'No meio de tantas conversas sobre o seu filho, há quanto tempo ninguém lhe pergunta _«E como está a aguentar tudo isto?»_',
    ],
    botao: 'E quem cuida dos pais?',
    destinoBotao: 'E quem cuida dos pais?',
    atalho: { texto: 'O que posso dizer num momento difícil?', destino: 'Há outras formas de dizer…' },
  },
  resumo: [
    {
      titulo: 'O que observar',
      texto: 'O que mudou em casa, na escola ou com os amigos? Quando acontece e o que ajuda a recuperar a calma?',
    },
    {
      titulo: 'Quando procurar apoio',
      texto:
        'Quando os conflitos se repetem, a ida à escola se torna difícil ou o cansaço deixa a família sem saber como reagir.',
    },
    {
      titulo: 'Como começar',
      texto: 'Pode pedir uma primeira conversa só para si. Basta contar-nos como foi o último dia difícil.',
    },
  ],
  seccoes: [
    {
      titulo: 'E quem cuida dos pais?',
      destaque: true,
      blocos: [
        {
          t: 'p',
          texto:
            'Há uma parte do dia de que se fala pouco. A casa finalmente sossegou. Vai ao quarto, aconchega a roupa da cama ao seu filho e fica ali um bocadinho, a pensar na última coisa que lhe disse antes de ele adormecer.',
        },
        { t: 'quadro', texto: '«Eu amo o meu filho. Só gostava que amanhã fosse um bocadinho mais fácil.»' },
        {
          t: 'p',
          texto:
            'Também os pais se cansam. Também perdem a paciência. Também têm medo de falhar. E também precisam de um lugar onde possam falar do que lhes custa sem receio de serem julgados.',
        },
        {
          t: 'p',
          texto:
            'Se hoje lhe faltam ideias, podemos começar por uma coisa que gostaria de tornar mais leve. Talvez seja a saída de casa de manhã. Talvez sejam os dez minutos entre desligar o jogo e sentar-se à mesa.',
        },
        { t: 'subtitulo', texto: 'Se hoje levantou a voz' },
        { t: 'p', texto: 'Quando ambos estiverem mais tranquilos, pode voltar à conversa.' },
        {
          t: 'p',
          texto:
            '_«Há pouco gritei contigo. Desculpa. A regra sobre o jogo mantém-se. Para a próxima, vou tentar falar contigo antes de ficar tão zangado.»_',
        },
        {
          t: 'p',
          texto:
            'Ao pedir desculpa pelo modo como falou, mostra ao seu filho como assumir um erro e reparar a relação. Pode manter o limite que definiu.',
        },
        { t: 'irPara', texto: 'Conhecer o apoio aos pais', destino: 'Como podemos ajudar no Lugar Seguro?' },
      ],
    },
    {
      titulo: 'Quando o comportamento nos preocupa',
      blocos: [
        {
          t: 'p',
          texto:
            'Uma discussão entre irmãos, um «não» à hora do banho ou uma porta fechada com força podem acontecer em muitas famílias. Para compreender o que se passa, importa considerar a idade, a frequência, a intensidade e o impacto destes episódios.',
        },
        {
          t: 'pontos',
          itens: [
            'As manhãs acabam frequentemente em choro ou recusa de ir à escola?',
            'Há empurrões, insultos ou conflitos repetidos com colegas ou irmãos?',
            'O seu filho tem cada vez mais dificuldade em esperar pela sua vez ou em aceitar uma contrariedade?',
            'Deixou de procurar os amigos ou de participar em atividades de que gostava?',
          ],
        },
        {
          t: 'p',
          texto:
            'Uma mudança brusca ou um episódio que ponha alguém em risco merece atenção mesmo que só tenha acontecido uma vez.',
        },
      ],
    },
    {
      titulo: 'O que aconteceu antes?',
      blocos: [
        {
          t: 'p',
          texto:
            'O Tomás rasgou a ficha e saiu do lugar. Ao ouvir a professora, o pai soube que a turma se preparava para ler em voz alta. Mais tarde, o Tomás contou que, da última vez, dois colegas se tinham rido dele.',
        },
        {
          t: 'p',
          texto:
            'Agora há duas coisas a fazer. Ajudar o Tomás a encontrar outra forma de pedir ajuda e perceber com a escola o que se passa na turma.',
        },
        {
          t: 'p',
          texto:
            'O comportamento pode ser uma forma de expressar aquilo que a criança ainda não consegue dizer por palavras. O cansaço, uma mudança familiar, dificuldades de aprendizagem, ansiedade ou impulsividade podem ter um papel diferente em cada situação.',
        },
        {
          t: 'p',
          texto:
            'Experimente recordar o que aconteceu **antes**, o que a criança fez **naquele momento** e o que a ajudou **depois**. Procure também uma ocasião em que tudo correu melhor. O que foi diferente?',
        },
      ],
    },
    {
      titulo: 'Nem todas as dificuldades fazem barulho',
      blocos: [
        {
          t: 'p',
          texto: 'Há crianças que interrompem uma aula inteira. Outras passam o dia a tentar que ninguém repare nelas.',
        },
        {
          t: 'p',
          texto:
            'Um adolescente pode continuar a ter boas notas e, ainda assim, passar o intervalo sozinho, com medo de voltar a ouvir uma piada sobre si.',
        },
        { t: 'quadro', texto: 'Também o silêncio merece ser escutado.' },
        {
          t: 'p',
          texto:
            '«Tenho reparado que já não vais jogar à bola depois das aulas. Aconteceu alguma coisa? Se preferires, podemos falar mais tarde ou podes escrever-me.»',
        },
      ],
    },
    {
      titulo: 'Quando a escola se torna um lugar difícil',
      blocos: [
        {
          t: 'p',
          texto:
            'Se o seu filho diz que não quer voltar à escola, procure perceber qual é a parte mais difícil do dia. A entrada? A leitura em voz alta? O recreio? A viagem de autocarro?',
        },
        {
          t: 'p',
          texto:
            'Se contar que está a ser intimidado, leve o relato a sério. Agradeça-lhe ter contado, registe o que aconteceu e contacte o professor ou o diretor de turma para combinarem medidas de proteção.',
        },
        { t: 'subtitulo', texto: 'Três perguntas para levar à escola' },
        {
          t: 'pontos',
          itens: [
            'Em que momentos é mais difícil e em quais se sente à vontade?',
            'A que adulto pode recorrer se voltar a acontecer?',
            'Que medida vamos experimentar e quando voltamos a falar?',
          ],
        },
        {
          t: 'p',
          texto:
            'Inclua a criança ou o jovem na conversa sobre os próximos passos, de acordo com a sua idade. É importante que saiba quem vai ajudá-lo e como.',
        },
      ],
    },
    {
      titulo: 'Compreender também é saber colocar limites',
      blocos: [
        { t: 'p', texto: 'É possível acolher a raiva de uma criança e, ao mesmo tempo, impedir que magoe alguém.' },
        {
          t: 'quadro',
          texto: '«Vejo que estás zangado. Não vou deixar que batas no teu irmão. Vamos afastar-nos um pouco.»',
        },
        {
          t: 'p',
          texto:
            'Enquanto a tensão estiver alta, dê prioridade à segurança, use poucas palavras e deixe a explicação para depois. Quando a calma regressar, ajude a criança a pensar no que pode fazer para reparar o que aconteceu e no que poderá tentar da próxima vez.',
        },
        {
          t: 'destaqueCaixa',
          blocos: [
            { t: 'subtitulo', texto: 'Há outras formas de dizer…' },
            {
              t: 'p',
              texto:
                'Escolha uma frase que lhe soe natural. Primeiro vem o que às vezes nos sai no calor do momento. A seguir, uma alternativa.',
            },
            {
              t: 'pares',
              pares: [
                { de: '«És impossível!»', para: '«Hoje está a ser difícil entendermo-nos.»' },
                { de: '«Para de chorar!»', para: '«Estou aqui. Podemos conversar quando estiveres preparado.»' },
                { de: '«Portas-te sempre mal!»', para: '«O que aconteceu hoje? Quero perceber.»' },
                { de: '«Já devias saber fazer isso!»', para: '«Em que parte precisas de ajuda?»' },
                {
                  de: '«Não tens razão para estar zangado!»',
                  para: '«Percebo que estás zangado. Vamos encontrar uma forma segura de lidar com isso.»',
                },
                {
                  de: '«Não quero ouvir mais nada!»',
                  para: '«Preciso de uns minutos para me acalmar. Depois voltamos a conversar.»',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      titulo: 'Como podemos ajudar no Lugar Seguro?',
      blocos: [
        {
          t: 'p',
          texto:
            'Podemos começar por ouvir os pais e reconstruir uma situação concreta. Se as discussões surgem quando é preciso desligar o jogo, por exemplo, podemos combinar um aviso prévio, uma regra simples e uma forma de reagir quando o tempo termina. Depois, revemos juntos o que funcionou.',
        },
        {
          t: 'p',
          texto:
            '**Orientação parental.** Procuramos estratégias que a família consiga manter, tendo em conta o cansaço dos adultos e a idade dos filhos. Com autorização da família, podemos articular com a escola.',
        },
        {
          t: 'p',
          texto:
            '**Psicologia.** Escutamos a criança ou o adolescente e exploramos as suas emoções, relações e dificuldades em casa e na escola. Quando necessário, orientamos para uma avaliação especializada.',
        },
        {
          t: 'p',
          texto:
            '**Terapia cognitivo-comportamental.** Podemos ensaiar formas de reconhecer a tensão, fazer uma pausa, pedir ajuda e resolver conflitos.',
        },
        {
          t: 'p',
          texto:
            '**Hipnose clínica.** Quando indicada, pode ser considerada como recurso complementar e opcional no trabalho emocional, com consentimento dos responsáveis e a vontade da criança ou do jovem.',
        },
        {
          t: 'p',
          texto:
            '**Desenvolvimento pessoal.** Ajudamos o jovem a reconhecer capacidades, assumir responsabilidades e tomar decisões com autonomia.',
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
      pergunta: 'Como saber se é apenas uma fase?',
      resposta:
        'Observe se os episódios estão a diminuir ou se, pelo contrário, começam a condicionar as rotinas, as amizades ou a vida escolar. Se tem dúvidas, pode pedir orientação desde já.',
    },
    {
      pergunta: 'Porque se comporta de forma diferente em casa e na escola?',
      resposta:
        'As exigências, as relações e o cansaço variam ao longo do dia. Compare situações concretas com o professor, incluindo aquelas em que a criança se sente tranquila.',
    },
    {
      pergunta: 'Uma criança agitada tem necessariamente PHDA?',
      resposta:
        'Não. A agitação, por si só, não permite diagnosticar uma perturbação de hiperatividade e défice de atenção. A avaliação considera o desenvolvimento, a persistência dos sinais e o seu impacto em diferentes contextos.',
    },
    {
      pergunta: 'Como lidar com uma explosão de raiva?',
      resposta:
        'Procure tornar o espaço seguro, diminua os estímulos e fale com calma. Espere que a tensão baixe antes de discutir regras ou consequências.',
    },
    {
      pergunta: 'O que fazer se recusar ir à escola?',
      resposta:
        'Escute o que receia, procure perceber se está em segurança e contacte a escola para combinarem um plano. Se houver queixas físicas recorrentes, fale também com o médico assistente.',
    },
    {
      pergunta: 'Os pais participam nas consultas?',
      resposta:
        'A participação é ajustada à idade e às necessidades. Combinamos com a família e com o jovem os momentos em conjunto, o espaço individual e os limites da confidencialidade.',
    },
    {
      pergunta: 'E se o meu filho não quiser vir?',
      resposta:
        'Pergunte-lhe o que o preocupa na ideia de vir à consulta. Evite apresentá-la como castigo. Pode começar por uma conversa de orientação parental.',
    },
    {
      pergunta: 'Posso pedir ajuda só para mim?',
      resposta:
        'Sim. Pode trazer o seu cansaço, as suas dúvidas e aquilo que já tentou. Ter um espaço para si também é uma forma de cuidar da relação com o seu filho.',
    },
    {
      pergunta: 'Quando procurar ajuda especializada?',
      resposta:
        'Se o sofrimento é intenso, se os conflitos se repetem ou se a família já não consegue gerir a situação em segurança, procure apoio. Em caso de perigo imediato, <<ligue 112|tel:112>>.',
    },
  ],
  nota: 'Esta informação não substitui uma avaliação individual. Os resultados do acompanhamento variam de pessoa para pessoa. Não altere nem interrompa a medicação sem falar com o médico que a prescreveu.',
  encerramento: {
    sobreImagem: true,
    italico: [
      'Haverá dias em que o seu filho vai precisar da sua orientação.\nOutros em que vai precisar dos seus limites.',
      'Dias em que vai precisar das suas palavras.\nE outros em que vai precisar apenas da sua presença.',
      'Nem sempre saberá o que fazer.\nNem sempre encontrará as palavras certas.',
      'Também aprendemos a ser pais enquanto os nossos filhos aprendem a crescer.',
      'Que, mesmo nos dias mais difíceis, os nossos filhos possam sentir…',
    ],
    destaque: '«Posso não concordar com aquilo que fizeste.\nMas nunca deixarei de te amar por seres quem és.»',
    fecho: 'Com carinho,',
  },
  relacionadas: ['stress', 'depressao', 'transtorno-de-panico-e-ataques-de-panico'],
  relacionadasRecolhidas: true,
})
