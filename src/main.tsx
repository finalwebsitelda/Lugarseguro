import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { iniciarIdioma } from './i18n/tr'

// A tradução carrega primeiro; só depois o site (e os seus textos) é importado e desenhado
iniciarIdioma().then(async () => {
  const [{ default: App }, { default: ProvedorIdioma }] = await Promise.all([
    import('./App.tsx'),
    import('./components/ProvedorIdioma.tsx'),
  ])
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <ProvedorIdioma>
        <App />
      </ProvedorIdioma>
    </StrictMode>,
  )
})
