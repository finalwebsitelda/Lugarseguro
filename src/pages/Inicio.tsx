import Distincoes from '../components/Distincoes'
import Hero from '../components/Hero'
import Locais from '../components/Locais'
import SecaoAmanhecer from '../components/SecaoAmanhecer'
import SecaoAreas from '../components/SecaoAreas'
import SecaoComoMarcar from '../components/SecaoComoMarcar'
import SecaoDiretor from '../components/SecaoDiretor'
import SecaoEspecialidades from '../components/SecaoEspecialidades'
import SecaoTestemunho from '../components/SecaoTestemunho'
import { useMeta } from '../hooks/useMeta'

import { tr } from '../i18n/tr'
function Inicio() {
  useMeta(
    '',
    tr(
      'Psicologia, hipnose clínica e desenvolvimento pessoal no Porto, em Paredes e online. Mais de 20 anos de experiência. Marque a sua consulta.',
    ),
  )
  // Ordem definida com a clínica (dezembro de 2026); depois de «Como marcar» e «Onde estamos», a despedida com o farol ao amanhecer
  return (
    <>
      <Hero />
      <SecaoAreas />
      <SecaoDiretor />
      <SecaoEspecialidades />
      <SecaoTestemunho />
      <Distincoes />
      <SecaoComoMarcar />
      <section className="bg-papel">
        <div className="site-container py-14 md:py-16">
          <h2 className="mb-10 font-serif text-[2.5rem] leading-[1.05] font-light text-abrigo md:text-[4rem]">
            {tr('Onde estamos')}
          </h2>
          <Locais />
        </div>
      </section>
      <SecaoAmanhecer />
    </>
  )
}

export default Inicio
