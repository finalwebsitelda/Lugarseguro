// Dados de contacto e navegação, retirados do site antigo
import type { Clinica } from './tipos'

import { T } from '../i18n/tr'
export const contacto = T({
  telemovel: '915 100 103',
  telemovelLink: 'tel:+351915100103',
  email: 'geral@lugarseguro.pt',
  horario: 'Segunda a sexta-feira, das 10h às 20h',
  // Abre a conversa no WhatsApp já com a mensagem pedida pela clínica, que a pessoa pode alterar
  whatsappLink: `https://wa.me/351915100103?text=${encodeURIComponent(
    'Olá! Gostaria de obter mais informações sobre as consultas no Lugar Seguro. Obrigado.',
  )}`,
})

export const clinicas: Clinica[] = T([
  {
    nome: 'Porto',
    titulo: 'Clínica do Porto',
    morada: ['Rua Júlio Dinis, 748, 3.º andar, sala 311', 'Parque Itália, 4050-012 Porto'],
    mapa: 'https://www.google.com/maps/search/?api=1&query=Rua+J%C3%BAlio+Dinis+748+4050-012+Porto',
  },
  {
    nome: 'Paredes',
    titulo: 'Clínica de Paredes',
    morada: [
      'Rua do Calvário, n.º 11, 2.º andar, consultório 9 (traseiras do tribunal)',
      '4580-057 Castelões de Cepêda, Paredes',
    ],
    mapa: 'https://www.google.com/maps/search/?api=1&query=Rua+do+Calv%C3%A1rio+11+4580-057+Paredes',
  },
])

export const redesSociais = T([
  { nome: 'Facebook', url: 'https://www.facebook.com/lugarseguro.pt' },
  { nome: 'Instagram', url: 'https://www.instagram.com/clinica_lugar_seguro/' },
])

export const navegacao = T([
  {
    label: 'Quem somos',
    to: '/quem-somos',
    submenu: [
      { label: 'O Lugar Seguro', to: '/quem-somos' },
      { label: 'Carlos Castro', to: '/carlos-castro' },
    ],
  },
  { label: 'Áreas de intervenção', to: '/areas-de-intervencao' },
  { label: 'Testemunhos', to: '/testemunhos' },
  {
    label: 'Eventos e Revistas',
    to: '/eventos',
    submenu: [
      { label: 'Percurso com propósito', to: '/eventos' },
      { label: 'Revistas', to: '/revistas' },
    ],
  },
  { label: 'Contactos', to: '/contactos' },
])

// Ligações do rodapé: a secção das quatro abordagens fica na página principal
export const navegacaoRodape = T([
  { label: 'Quem somos', to: '/quem-somos' },
  { label: 'As nossas abordagens', to: '/#abordagens' },
  { label: 'Áreas de intervenção', to: '/areas-de-intervencao' },
  { label: 'Testemunhos', to: '/testemunhos' },
  { label: 'Percurso com propósito', to: '/eventos' },
  { label: 'Revistas', to: '/revistas' },
  { label: 'Contactos', to: '/contactos' },
])

// Resumos das especialidades, com os textos enviados pela clínica (dezembro de 2026)
export const resumoEspecialidade: Record<string, string> = T({
  psicologia:
    'Um espaço onde pode falar livremente sobre aquilo que sente, compreender as suas emoções e descobrir novas formas de lidar com os desafios da vida.\n\nAs consultas de Psicologia são realizadas por psicólogos independentes, devidamente habilitados, que desenvolvem a sua atividade nas instalações do Lugar Seguro, acompanhando crianças, adolescentes e adultos, com respeito pela história e pelo ritmo de cada pessoa.',
  'hipnose-clinica':
    'Através da atenção focada, da imaginação e da sugestão terapêutica, ajudamos a explorar recursos e capacidades interiores, favorecendo novas formas de pensar, sentir e agir, sempre com respeito pela sua vontade e autonomia.',
  espiritualidade:
    'Um espaço de reflexão e descoberta interior, onde pode explorar o sentido da vida, reconhecer os seus valores e aprofundar a ligação consigo e com os outros.\n\nUm convite a olhar para dentro de si, a escutar a sua essência e a viver com mais consciência, liberdade e amor, respeitando sempre as suas crenças e convicções.',
  'desenvolvimento-pessoal':
    'Conhecer-se melhor, reconhecer as suas capacidades, desenvolver competências e fortalecer a confiança em si. Um convite a descobrir novas possibilidades e a construir uma vida mais alinhada com aquilo que verdadeiramente deseja.',
})

// Especialidades em destaque na página inicial, por esta ordem, cada uma com a sua frase
export const especialidadesDoInicio = T([
  { slug: 'psicologia', frase: 'Compreender o que sente.' },
  { slug: 'hipnose-clinica', frase: 'Descobrir os recursos que existem em si.' },
  { slug: 'desenvolvimento-pessoal', frase: 'Despertar o seu potencial.' },
  { slug: 'espiritualidade', frase: 'Encontrar sentido e propósito.' },
])

// Percurso: os quatro cartões da página inicial, com os textos enviados pela clínica (dezembro de 2026)
export interface Percurso {
  titulo: string
  paragrafos: string[]
  // Anos em destaque e frase que os acompanha
  anos?: string[]
  frase?: string
  imagem: string
  alt: string
  // As composições com fotografias de acontecimentos podem ser ampliadas
  ampliavel?: boolean
  paises?: boolean
  // Texto da ligação; o destino é a ligação indicada em «to»
  ligacao: string
  to: string
}

export const percurso: Percurso[] = T([
  {
    titulo: 'Portugal entre os Líderes Mundiais de Hipnose',
    paragrafos: [
      'Carlos Castro foi o único palestrante português convidado a participar no Congresso Internacional de Líderes Mundiais de Hipnose e o único português reconhecido como Líder Mundial de Hipnose nessas três edições.',
    ],
    anos: ['2022', '2024', '2025'],
    frase: 'Três edições. Um reconhecimento internacional.',
    imagem: '/imagens/percurso-congressos.webp',
    alt: 'Carlos Castro a intervir num congresso, ao lado do cartaz dos oradores do Congresso de Líderes Mundiais de Hipnose',
    ampliavel: true,
    ligacao: 'Conhecer estas participações',
    to: '/eventos',
  },
  {
    titulo: 'Ensinar, aprender e partilhar além-fronteiras',
    paragrafos: [
      'Docente convidado do Mestrado Internacional do Centro Ericksoniano do México, Carlos Castro lecionou e ministrou formação em diversas universidades e instituições, em diferentes cidades do México, tendo igualmente desenvolvido atividade formativa na Colômbia e em Manchester, Inglaterra.',
      'Ao longo do seu percurso internacional, tem partilhado conhecimentos, experiências e abordagens terapêuticas nas áreas da Hipnose Clínica e do desenvolvimento humano, contribuindo para a formação de estudantes e profissionais.',
    ],
    imagem: '/imagens/percurso-docencia.webp',
    alt: 'Carlos Castro na Universidad Veracruzana, no México: retrato, sala de formação e entrada da faculdade',
    ampliavel: true,
    paises: true,
    ligacao: 'Conhecer o percurso internacional',
    to: '/carlos-castro',
  },
  {
    titulo: 'Conhecer o cérebro para compreender melhor a pessoa',
    paragrafos: [
      'A formação realizada através da Amen University, nos Estados Unidos da América, permitiu aprofundar o conhecimento sobre a relação entre o funcionamento cerebral, as emoções e o comportamento humano.',
      'O Lugar Seguro possui acreditação atribuída pela Amen University para ministrar formação na área da saúde e do desempenho cerebral.',
    ],
    imagem: '/imagens/percurso-saude-cerebral.webp',
    alt: 'Modelo anatómico de um cérebro sobre uma secretária',
    ligacao: 'Conhecer a nossa formação',
    to: '/carlos-castro',
  },
  {
    titulo: 'Partilhar conhecimento para chegar mais longe',
    paragrafos: [
      'Autor de um livro sobre a superação da depressão, publicado no México e adotado como material de estudo em contexto de mestrado, Carlos Castro é igualmente autor de artigos publicados em revistas internacionais especializadas, nomeadamente na revista francesa Hypnose & Thérapies Brèves, e coautor de uma obra com um capítulo dedicado à Hipnose Clínica e à Terapia Sistémica.',
    ],
    imagem: '/imagens/percurso-publicacoes.webp',
    alt: 'Livros empilhados, um deles aberto, com uns óculos pousados',
    ligacao: 'Conhecer as publicações',
    to: '/carlos-castro',
  },
])
