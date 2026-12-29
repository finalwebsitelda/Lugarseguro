import { T } from '../i18n/tr'
// Contactos de apoio imediato em Portugal (1411 confirmado em novembro de 2026)
export interface ContactoCrise {
  nome: string
  numero: string
  link: string
  nota: string
}

export const contactosCrise: ContactoCrise[] = T([
  { nome: 'Emergência', numero: '112', link: 'tel:112', nota: 'Perigo de vida imediato' },
  { nome: 'Prevenção do suicídio', numero: '1411', link: 'tel:1411', nota: 'Gratuita, 24 horas' },
  {
    nome: 'SNS 24',
    numero: '808 24 24 24',
    link: 'tel:+351808242424',
    nota: 'Aconselhamento psicológico, 24 horas',
  },
])
