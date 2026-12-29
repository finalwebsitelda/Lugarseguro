import { tr } from '../i18n/tr'
// Vídeo do YouTube em modo de privacidade reforçada (sem cookies até tocar)
interface VideoProps {
  url: string
  titulo?: string
}

function idYoutube(url: string) {
  return url.match(/(?:v=|embed\/|youtu\.be\/)([\w-]+)/)?.[1] ?? null
}

function Video({ url, titulo = tr('Vídeo do Lugar Seguro no YouTube') }: VideoProps) {
  const id = idYoutube(url)
  if (!id) return null
  return (
    <span className="my-8 block aspect-video w-full overflow-hidden rounded-sm bg-abrigo">
      <iframe
        className="h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={titulo}
        loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </span>
  )
}

export default Video
