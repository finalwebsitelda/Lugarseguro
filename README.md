# Lugar Seguro

Site da Clínica de Psicologia e Hipnose Clínica.

## Stack

React, TypeScript, Tailwind CSS e Vite.

## Comandos

```bash
npm install      # instala as dependências
npm run dev      # servidor de desenvolvimento
npm run build    # checagem de tipos e build de produção
npm run preview  # visualiza o build
npm run lint     # lint com Oxlint
```

## Padrões

- Componentes em `src/components/`, um por arquivo.
- Layout no padrão **container**: usar `.site-container` no wrapper interno de cada seção.

## Formulário de contacto

Os pedidos são enviados pelo [Web3Forms](https://web3forms.com). Copie `.env.example` para `.env.local` e preencha:

- `VITE_WEB3FORMS_KEY`: chave do primeiro email que recebe os pedidos.
- `VITE_WEB3FORMS_KEY_2`: chave do segundo email (opcional).

As chaves são lidas durante o build: depois de as alterar, é preciso publicar de novo.

## Publicação (Cloudflare Pages)

- Comando de build: `npm run build`
- Pasta de saída: `dist`
- Variáveis: as duas chaves do formulário, em Settings > Variables and Secrets

## Idiomas

O site está em português, espanhol, inglês e francês. O texto português está no código e as traduções em
`src/i18n/es.json`, `en.json` e `fr.json`. Ao alterar um texto português, atualize também a respetiva chave nos três ficheiros.
As páginas legais estão em `src/content/paginas/`, com um ficheiro por idioma.
