import type { PaginaDedicada } from './paginaDedicada'

import { T } from '../i18n/tr'
// Textos da página «Insónia e dificuldades em dormir» (/areas-de-intervencao/disturbios-do-sono), versão 2 enviada pelo Dr. Carlos Castro em dezembro de 2026
export const insonia: PaginaDedicada = T({
  slug: 'disturbios-do-sono',
  titulo: 'Insónia e dificuldades em dormir',
  imagemAbertura: '/imagens/insonia/abertura-janela-luar.webp',
  posicaoImagem: '60% 50%',
  imagemEncerramento: '/imagens/insonia/encerramento-amanhecer-farol.webp',
  abertura: {
    frase: 'Já deu por si a fazer contas às horas que ainda pode dormir?',
    paragrafos: [
      '«Se adormecer agora, ainda consigo dormir cinco horas.»',
      'Vira a almofada. Tenta encontrar uma posição confortável. E quando volta a olhar para o relógio, já está a refazer as contas.',
      'Se está a ler isto a meio da noite, pode ir diretamente ao que lhe interessa.',
    ],
    botao: 'O que posso fazer esta noite?',
    destinoBotao: 'O que posso fazer esta noite?',
  },
  resumo: [
    {
      texto:
        'A insónia pode aparecer ao deitar, a meio da noite ou ao acordar demasiado cedo. Mesmo com tempo e condições para dormir, o sono custa a chegar ou a voltar.',
    },
    {
      texto:
        'Se isto se repete e afeta o seu dia, há formas de procurar ajuda. Pode começar por contar como foi a última noite.',
    },
  ],
  seccoes: [
    {
      titulo: 'O que posso fazer esta noite?',
      blocos: [
        {
          t: 'p',
          texto: 'Se acabou de acordar e ainda sente sono, dê-se tempo. Não precisa de verificar as horas.',
        },
        {
          t: 'lista',
          itens: [
            '**Deixe o relógio fora de vista.** Se já pôs o despertador, pode virar o mostrador para o outro lado.',
            '**Se continuar sem sono e começar a ficar impaciente,** levante-se, se for seguro para si. Com luz suave, sente-se num lugar confortável e leia algumas páginas de um livro tranquilo.',
            '**Volte para a cama quando sentir sono.** Talvez dê por si a fechar os olhos ou a perder o fio à leitura. Pode guiar-se por esses sinais, sem contar minutos.',
          ],
        },
        {
          t: 'p',
          texto:
            'Se veio à procura de uma ideia para agora, pode ficar por aqui. O resto da página pode esperar até amanhã.',
        },
      ],
    },
    {
      titulo: 'Porque é que o sono desaparece quando me deito?',
      blocos: [
        {
          t: 'p',
          texto:
            'No sofá, mal consegue manter os olhos abertos. Chega à cama e começa a pensar na reunião da manhã ou em como vai aguentar o dia se voltar a dormir mal.',
        },
        {
          t: 'p',
          texto:
            'Depois de várias noites difíceis, a própria preocupação com o sono pode manter a pessoa alerta. A cama, antes associada ao descanso, passa a ser o lugar onde se tenta perceber se já se está a adormecer.',
        },
        {
          t: 'p',
          texto:
            'Também vale a pena perceber o que mudou entretanto. Dores, horários por turnos, alguns medicamentos ou uma fase de maior preocupação podem interferir com o sono.',
        },
      ],
    },
    {
      titulo: 'E no dia seguinte?',
      blocos: [
        {
          t: 'p',
          texto:
            'Na medida do possível, levante-se à hora habitual. Se costuma tomar café ao fim da tarde, experimente antecipá-lo. À noite, procure deitar-se quando sentir sono.',
        },
        {
          t: 'p',
          texto:
            'Se quiser perceber melhor o que se repete, anote de manhã, por alguns dias, a hora aproximada a que se deitou e se levantou, como dormiu e como se sentiu ao acordar. Basta uma estimativa.',
        },
        { t: 'p', texto: '**Se sentir sono ao volante, pare num local seguro. Não conduza enquanto tiver sono.**' },
      ],
    },
    {
      titulo: 'Quando devo procurar avaliação médica?',
      blocos: [
        {
          t: 'p',
          texto:
            'Se as noites mal dormidas se repetem e já lhe custa concentrar-se, trabalhar ou ter paciência com quem está perto de si, fale com o seu médico de família.',
        },
        {
          t: 'p',
          texto:
            'Se alguém reparar que ressona alto e faz pausas na respiração, se acorda com sensação de sufoco ou se adormece involuntariamente durante o dia, procure avaliação médica. Estes sinais podem estar associados à apneia do sono ou a outras perturbações que precisam de cuidados específicos.',
        },
        { t: 'p', texto: 'Em caso de dificuldade respiratória grave ou perigo imediato, peça [[ajuda urgente]].' },
      ],
    },
    {
      titulo: 'Como podemos ajudar no Lugar Seguro?',
      blocos: [
        {
          t: 'p',
          texto: '_«Já fui ao psicólogo e continuo sem dormir. O que poderá ser diferente desta vez?»_',
        },
        {
          t: 'p',
          texto:
            'Se esta pergunta também é sua, podemos começar por aí. O que já experimentou? Houve alguma coisa que ajudou, mesmo que só um pouco? O que sentiu que ficou por compreender?',
        },
        {
          t: 'p',
          texto:
            'Gostávamos também de saber como é o seu dia. A que horas termina o trabalho? Quando chega a casa, quem precisa de si? E quando finalmente se deita, que preocupações leva consigo?',
        },
        { t: 'subtitulo', texto: 'Que caminhos podemos explorar em conjunto?' },
        {
          t: 'p',
          texto:
            '**Psicologia.** Podemos perceber consigo o que mudou quando começou a dormir pior e trabalhar o receio de passar mais uma noite em claro.',
        },
        {
          t: 'p',
          texto:
            '**Terapia cognitivo-comportamental para a insónia (TCC-I).** É uma intervenção psicológica específica para o sono, recomendada como primeira opção para adultos com insónia crónica. Trabalha, por exemplo, a preocupação com as horas que faltam para acordar e ajuda a voltar a associar a cama ao sono. Mesmo que já tenha tido acompanhamento psicológico, pode nunca ter experimentado esta abordagem.',
        },
        {
          t: 'p',
          texto:
            '**Hipnose clínica.** Se tiver interesse e fizer sentido no seu caso, podemos explorar a hipnose como complemento ao acompanhamento, por exemplo, para trabalhar a tensão que sente ao deitar. Antes de decidir, pode esclarecer como decorre uma sessão e o que esperar dela.',
        },
        {
          t: 'p',
          texto:
            '**Desenvolvimento pessoal.** Se a única altura que tem para si começa quando todos em casa já dormem, talvez lhe custe abdicar desse tempo. Podemos pensar em formas de proteger um momento seu durante o dia, partilhar responsabilidades ou estabelecer limites.',
        },
        {
          t: 'p',
          texto:
            '**Não precisa de escolher uma abordagem antes de vir.** Decidimos consigo por onde começar e vamos revendo o que está a ajudar. Se houver sinais de outro problema de saúde, podemos orientar a procura de avaliação médica.',
        },
        { t: 'p', texto: 'Consultas no Porto, em Paredes ou online.' },
        { t: 'botao', texto: 'Marcar consulta' },
      ],
    },
  ],
  perguntas: [
    {
      pergunta: 'Acordar durante a noite significa que tenho insónia?',
      resposta:
        'Um despertar breve, por si só, não basta para concluir que tem insónia. Importa perceber se lhe custa voltar a dormir, com que frequência isso acontece e como se sente durante o dia.',
    },
    {
      pergunta: 'Tenho de dormir oito horas certas?',
      resposta:
        'As necessidades de sono variam. Em vez de avaliar cada noite por um número, repare também na energia e na atenção que tem ao longo do dia.',
    },
    {
      pergunta: 'E se trabalhar por turnos?',
      resposta:
        'Um horário fixo pode ser inviável. Se trouxer a sua escala para a consulta, será mais fácil perceber em que mudanças de turno surgem as maiores dificuldades.',
    },
    {
      pergunta: 'Já tomo medicação para dormir. Posso pedir apoio?',
      resposta:
        'Sim. Pode procurar acompanhamento enquanto toma a medicação prescrita. Fale com o médico que a receitou antes de alterar a dose ou interromper o tratamento.',
    },
  ],
  nota: 'Esta informação não substitui uma avaliação individual. Os resultados do acompanhamento variam de pessoa para pessoa. Não altere nem interrompa a medicação sem falar com o médico que a prescreveu.',
  encerramento: {
    italico: ['Por hoje, pode pousar o dia.'],
    destaque: 'O que ficou por resolver pode esperar pela manhã.',
  },
  relacionadas: ['stress', 'depressao', 'transtorno-de-panico-e-ataques-de-panico'],
  relacionadasRecolhidas: true,
})
