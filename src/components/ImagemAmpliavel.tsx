import { useRef } from 'react'

import { tr } from '../i18n/tr'
// Fotografia que abre em tamanho grande por cima da página; fecha com Esc, no botão ou fora da imagem
interface ImagemAmpliavelProps {
  src: string
  alt: string
}

function ImagemAmpliavel({ src, alt }: ImagemAmpliavelProps) {
  const janela = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button
        type="button"
        onClick={() => janela.current?.showModal()}
        aria-label={tr('Ampliar: {alt}').replace('{alt}', alt)}
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-sm"
      >
        <img
          src={src}
          alt=""
          width={1200}
          height={900}
          loading="lazy"
          className="aspect-[4/3] h-auto w-full object-cover"
        />
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 rounded-full bg-abrigo/85 px-3 py-1.5 text-sm font-medium text-white transition-colors group-hover:bg-abrigo"
        >
          {tr('Ampliar')}
        </span>
      </button>
      <dialog
        ref={janela}
        aria-label={alt}
        onClick={(e) => e.target === e.currentTarget && janela.current?.close()}
        className="m-auto max-h-[92svh] w-[min(92vw,1200px,120svh)] overflow-visible bg-transparent p-0 backdrop:bg-black/85"
      >
        <img src={src} alt={alt} width={1200} height={900} loading="lazy" className="h-auto w-full rounded-sm" />
        <form method="dialog" className="mt-3 text-center">
          <button className="min-h-11 rounded-full border border-white/50 px-6 font-medium text-white hover:bg-white/10">
            {tr('Fechar')}
          </button>
        </form>
      </dialog>
    </>
  )
}

export default ImagemAmpliavel
