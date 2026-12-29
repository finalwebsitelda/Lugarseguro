import CarlosAbertura from '../components/CarlosAbertura'
import CarlosAprender from '../components/CarlosAprender'
import CarlosEncerramento from '../components/CarlosEncerramento'
import CarlosEspiritualidade from '../components/CarlosEspiritualidade'
import CarlosPercurso from '../components/CarlosPercurso'
import CarlosPorqueNasceu from '../components/CarlosPorqueNasceu'
import CarlosPrivilegio from '../components/CarlosPrivilegio'
import CarlosSerHumano from '../components/CarlosSerHumano'
import CarlosSobreMim from '../components/CarlosSobreMim'
import { useMeta } from '../hooks/useMeta'

import { tr } from '../i18n/tr'
// Página pessoal de Carlos Castro, nas nove secções definidas por ele
function CarlosCastro() {
  useMeta(
    'Carlos Castro',
    tr(
      'Carlos Castro, hipnoterapeuta, formador e autor. Licenciado e Mestre em Psicologia Clínica pela Universidade Lusíada.',
    ),
  )
  return (
    <>
      <CarlosAbertura />
      <CarlosSobreMim />
      <CarlosPorqueNasceu />
      <CarlosSerHumano />
      <CarlosPrivilegio />
      <CarlosEspiritualidade />
      <CarlosAprender />
      <CarlosPercurso />
      <CarlosEncerramento />
    </>
  )
}

export default CarlosCastro
