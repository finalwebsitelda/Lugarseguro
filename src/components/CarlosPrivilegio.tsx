import { tr } from '../i18n/tr'
// 05: o farol ao anoitecer. No computador o texto assenta sobre a imagem; antes disso, a imagem aparece inteira.
// Os espaços em cima e em baixo são 40% menores do que na primeira versão; o corte da imagem favorece o céu, para não perder o reflexo
function CarlosPrivilegio() {
  return (
    <section className="relative isolate bg-abrigo">
      <div className="flex flex-col gap-8 py-10 lg:py-[clamp(3.6rem,calc(11.875vw-94px),9rem)]">
        <div className="site-container">
          <h2 className="max-w-[16ch] font-serif text-[2.25rem] leading-[1.1] font-normal text-white md:text-[3.5rem]">
            {tr('O privilégio de acompanhar pessoas')}
          </h2>
        </div>

        {/* Imagem decorativa: inteira entre o título e o texto, ou como fundo da secção no computador */}
        <div className="lg:absolute lg:inset-0 lg:-z-10">
          <img
            src="/imagens/carlos/farol-anoitecer.webp"
            alt=""
            width={1774}
            height={887}
            loading="lazy"
            className="h-auto w-full lg:h-full lg:object-cover lg:object-[78%_70%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden bg-linear-to-r from-abrigo/80 via-abrigo/40 to-transparent lg:block"
          />
        </div>

        <div className="site-container">
          <span aria-hidden="true" className="block w-24 border-t-2 border-luz" />
          <div className="mt-6 max-w-lg space-y-4 text-lg text-white xl:max-w-xl">
            <p>
              {tr(
                'Há momentos que guardo comigo. Um sorriso que regressa. A alegria de alguém que me conta que voltou a fazer planos para o futuro.',
              )}
            </p>
            <p>
              {tr(
                'Quando vejo uma pessoa recuperar a alegria de viver, fico muito feliz por ela. E sinto que a escolha que fiz há mais de vinte anos continua a fazer sentido para mim.',
              )}
            </p>
            <p>{tr('A quem me confiou uma parte da sua história, quero dizer que tenho muito orgulho em si.')}</p>
          </div>
          <blockquote className="mt-8 max-w-lg font-serif text-[1.375rem] leading-snug text-luz italic md:text-[1.625rem] xl:max-w-xl">
            {tr('«Ao acompanhar tantas pessoas ao longo destes anos, também eu cresci.»')}
          </blockquote>
        </div>
      </div>
    </section>
  )
}

export default CarlosPrivilegio
