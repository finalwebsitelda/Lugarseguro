import { useEffect } from 'react'
import { tr } from '../i18n/tr'

const SITE = 'Lugar Seguro'

// Define o título da aba e a descrição para motores de busca em cada página
export function useMeta(titulo: string, descricao?: string) {
  useEffect(() => {
    document.title = titulo
      ? `${tr(titulo)} | ${SITE}`
      : `${SITE} | ${tr('Psicologia e Hipnose Clínica no Porto, em Paredes e online')}`
    if (descricao) {
      let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
      if (!meta) {
        meta = document.createElement('meta')
        meta.name = 'description'
        document.head.appendChild(meta)
      }
      meta.content = tr(descricao)
    }
  }, [titulo, descricao])
}
