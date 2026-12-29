import { tr } from '../i18n/tr'
// Nota no fim dos artigos de saúde: o texto não substitui o médico
// "larga" ocupa a largura da coluna de conteúdo e fica mais perto das perguntas frequentes
function NotaClinica({ larga = false }: { larga?: boolean }) {
  return (
    <p
      className={`rounded-sm border border-contorno p-5 text-[0.9375rem] text-tinta ${
        larga ? 'mt-24 md:mt-26' : 'mt-12 max-w-[36rem]'
      }`}
    >
      {tr(
        'Este texto é informativo e não substitui uma avaliação. Os resultados do acompanhamento variam de pessoa para pessoa. Não interrompa nem altere qualquer medicação sem falar com o médico que a receitou.',
      )}
    </p>
  )
}

export default NotaClinica
