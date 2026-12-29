import QuemSomosAbertura from '../components/QuemSomosAbertura'
import QuemSomosAreas from '../components/QuemSomosAreas'
import QuemSomosEspacos from '../components/QuemSomosEspacos'
import QuemSomosFilosofia from '../components/QuemSomosFilosofia'
import QuemSomosFundador from '../components/QuemSomosFundador'
import QuemSomosHistoria from '../components/QuemSomosHistoria'
import QuemSomosMensagem from '../components/QuemSomosMensagem'
import QuemSomosMissao from '../components/QuemSomosMissao'
import { useMeta } from '../hooks/useMeta'

import { tr } from '../i18n/tr'
// «Quem somos», nas oito secções propostas pelo cliente
function QuemSomos() {
  useMeta(
    'Quem somos',
    tr(
      'No Lugar Seguro, cada pessoa merece um espaço onde possa sentir-se acolhida, escutada e compreendida. Porto, Paredes e online.',
    ),
  )
  return (
    <>
      <QuemSomosAbertura />
      <QuemSomosHistoria />
      <QuemSomosFilosofia />
      <QuemSomosMissao />
      <QuemSomosAreas />
      <QuemSomosFundador />
      <QuemSomosEspacos />
      <QuemSomosMensagem />
    </>
  )
}

export default QuemSomos
