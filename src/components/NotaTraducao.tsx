import { idiomaAtual, tr } from '../i18n/tr'

// Nota discreta nos testemunhos: só aparece nas versões traduzidas
function NotaTraducao({ className = '' }: { className?: string }) {
  if (idiomaAtual() === 'pt') return null
  return <p className={`text-sm italic ${className}`}>{tr('Testemunhos traduzidos do português.')}</p>
}

export default NotaTraducao
