// Leva até um elemento da página, com movimento suave (a menos que a pessoa prefira menos movimento)
export function rolarPara(id: string): void {
  const el = document.getElementById(id)
  if (!el) return
  const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduzir ? 'auto' : 'smooth', block: 'start' })
}
