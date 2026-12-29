// Linha curta em maiúsculas por cima de um título, com o traço dourado das maquetes
interface SobretituloProps {
  children: string
  centrado?: boolean
  // Nos fundos escuros as letras passam para a cor da luz do farol
  claro?: boolean
}

function Sobretitulo({ children, centrado = false, claro = false }: SobretituloProps) {
  return (
    <p
      className={`flex items-center gap-4 text-sm font-semibold tracking-[0.18em] uppercase ${centrado ? 'justify-center text-center' : ''} ${claro ? 'text-luz' : 'text-mare'}`}
    >
      <span aria-hidden="true" className="w-8 shrink-0 border-t-2 border-luz md:w-12" />
      {children}
      {centrado && <span aria-hidden="true" className="w-8 shrink-0 border-t-2 border-luz md:w-12" />}
    </p>
  )
}

export default Sobretitulo
