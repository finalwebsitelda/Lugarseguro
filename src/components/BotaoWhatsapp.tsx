import { contacto } from '../data/clinica'

import { tr } from '../i18n/tr'
// Botão flutuante e discreto, no canto inferior direito de todas as páginas, para quem prefere escrever.
// A partir do tablet encolhe e encosta ao canto, para caber na margem lateral do site (48px) e não tapar o texto;
// acima de 1544px a margem é maior e o botão volta ao tamanho normal
function BotaoWhatsapp() {
  return (
    <a
      href={contacto.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={tr('Falar connosco pelo WhatsApp')}
      className="fixed right-2 bottom-4 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-mare text-white shadow-lg shadow-abrigo/25 transition-colors hover:bg-abrigo md:right-1 md:bottom-6 md:h-11 md:w-11 min-[1544px]:right-6 min-[1544px]:h-14 min-[1544px]:w-14"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-7 w-7 md:h-6 md:w-6 min-[1544px]:h-8 min-[1544px]:w-8"
        fill="none"
      >
        {/* Balão de conversa com auscultador */}
        <path
          d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M9.3 7.9c.25 0 .5 0 .7.4l.8 1.9c.1.2 0 .4-.1.6l-.55.65c.8 1.5 1.9 2.5 3.4 3.2l.6-.75c.2-.2.4-.25.65-.15l1.8.85c.25.1.35.25.35.45 0 .95-.85 1.95-1.9 2.05-1.3.15-3-.45-4.45-1.7-1.65-1.45-2.75-3.2-2.8-4.45 0-1.1.55-1.9 1-2.2.2-.15.35-.15.5-.15Z"
          fill="currentColor"
        />
      </svg>
    </a>
  )
}

export default BotaoWhatsapp
