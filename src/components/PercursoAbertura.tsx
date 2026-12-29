import { tr } from '../i18n/tr'
// Abertura da página «Um percurso com propósito»: a aguarela com Portugal, o farol e o México,
// com o título no espaço claro de cima
function PercursoAbertura() {
  return (
    <header className="relative isolate overflow-hidden bg-[#fdf4e3] text-center">
      <img
        src="/imagens/percurso/aguarela-portugal-mexico.webp"
        alt=""
        width={1536}
        height={1024}
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[45%_30%]"
      />
      {/* Véu claro por cima, para o título se ler bem sobre as nuvens e o farol */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-3/5 bg-linear-to-b from-[#fdf4e3] via-[#fdf4e3]/80 to-transparent"
      />
      <div className="site-container flex min-h-[22rem] flex-col items-center pt-10 pb-24 md:min-h-[26rem] md:pt-14 md:pb-28 lg:min-h-[27rem]">
        <p className="text-xs font-semibold tracking-[0.13em] text-[#8a5a2b] uppercase">
          {tr('Lugar Seguro / Carlos Castro')}
        </p>
        <h1 className="mt-4 max-w-[16ch] font-serif text-[2.75rem] leading-[1.05] font-light text-balance text-abrigo md:text-[4.5rem]">
          {tr('Um percurso com propósito')}
        </h1>
        {/* No telemóvel o texto cai sobre a aguarela: um véu claro e suave por trás dá-lhe contraste */}
        <p className="relative isolate mt-5 max-w-[24em] font-serif text-xl leading-snug text-abrigo italic before:absolute before:-inset-x-10 before:-inset-y-7 before:-z-10 before:bg-[radial-gradient(closest-side,rgb(253_244_227/0.96),rgb(253_244_227/0.85)_55%,transparent)] md:text-2xl md:before:hidden">
          {tr('Conhecimento, partilha e humanidade além-fronteiras.')}
        </p>
      </div>
    </header>
  )
}

export default PercursoAbertura
