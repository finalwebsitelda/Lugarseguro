import { Link, useLocation } from 'react-router-dom'
import { clinicas, contacto, navegacaoRodape, redesSociais } from '../data/clinica'
import { contactosCrise } from '../data/crise'
import { caminhosComDespedidaPropria, despedida } from '../data/despedida'
import Logo from './Logo'

import { tr } from '../i18n/tr'
// Ano do copyright, calculado uma vez ao carregar o site
const ano = new Date().getFullYear()

// Autor do site, com ligação para o portfólio
const desenvolvedor = { nome: 'William Lima Jr', url: 'https://www.williamlimajr.com/' }

// Rodapé: contactos, moradas, horário, redes, páginas legais e linhas de apoio
function Footer() {
  const { pathname } = useLocation()
  const mostrarDespedida = !caminhosComDespedidaPropria.includes(pathname.replace(/\/$/, ''))
  return (
    <footer className="bg-abrigo text-white/80">
      <div className="site-container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo claro className="w-44" />
          {mostrarDespedida && <p className="mt-6 max-w-xs font-serif text-xl leading-snug text-white">{despedida}</p>}
          <ul className="mt-6 flex gap-5 text-[0.9375rem]">
            {redesSociais.map((r) => (
              <li key={r.nome}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:text-white hover:underline"
                >
                  {r.nome}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-sm font-semibold text-mare-claro">{tr('Contactos')}</h2>
          <ul className="mt-4 space-y-2 text-[0.9375rem]">
            <li>
              <a href={contacto.telemovelLink} className="text-lg text-white hover:underline">
                {contacto.telemovel}
              </a>
              <span className="block text-sm text-white/60">{tr('Chamada para a rede móvel nacional')}</span>
            </li>
            <li>
              <a href={`mailto:${contacto.email}`} className="hover:text-white hover:underline">
                {contacto.email}
              </a>
            </li>
            <li>{contacto.horario}</li>
          </ul>
        </div>

        <div className="space-y-6 text-[0.9375rem] lg:col-span-3">
          {clinicas.map((c) => (
            <div key={c.nome}>
              <h2 className="font-sans text-sm font-semibold text-mare-claro">{c.titulo}</h2>
              <address className="mt-2 not-italic">
                {c.morada.map((linha) => (
                  <span key={linha} className="block">
                    {linha}
                  </span>
                ))}
              </address>
            </div>
          ))}
        </div>

        <nav aria-label={tr('Rodapé')} className="lg:col-span-2">
          <ul className="space-y-2 text-[0.9375rem]">
            {navegacaoRodape.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="site-container py-6 text-sm text-white/70">
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {contactosCrise.map((c) => (
              <li key={c.numero}>
                {c.nome}:{' '}
                <a
                  href={c.link}
                  className="font-semibold whitespace-nowrap text-white underline-offset-4 hover:underline"
                >
                  {c.numero}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        {/* No computador são três colunas; as laterais têm a mesma largura para o crédito ficar mesmo ao centro */}
        <div className="site-container grid gap-4 pt-6 pb-24 text-[0.8125rem] text-white/60 md:justify-items-center xl:grid-cols-[1fr_auto_1fr] xl:items-center">
          {/* Dados de identificação da entidade (empresa e NIF) a acrescentar quando a clínica os confirmar */}
          <p className="xl:justify-self-start">
            © {ano} {tr('Lugar Seguro, Clínica de Psicologia e Hipnose Clínica.')}
          </p>
          <p>
            {tr('Site desenvolvido por')}{' '}
            <a
              href={desenvolvedor.url}
              target="_blank"
              rel="noopener"
              className="whitespace-nowrap text-white/80 underline underline-offset-4 hover:text-white"
            >
              {desenvolvedor.nome}
            </a>
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 xl:gap-x-4 xl:justify-self-end">
            <li>
              <Link to="/termos-e-condicoes" className="hover:text-white hover:underline">
                {tr('Termos e condições')}
              </Link>
            </li>
            <li>
              <Link to="/politica-de-privacidade" className="hover:text-white hover:underline">
                {tr('Política de privacidade')}
              </Link>
            </li>
            <li>
              <a
                href="https://www.livroreclamacoes.pt/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:underline"
              >
                {tr('Livro de reclamações')}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer
