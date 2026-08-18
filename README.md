# Stelus Bordados — Frontend

Site institucional da Stelus Bordados Computadorizados, em Next.js (App Router), React e TypeScript.

## Stack

- Next.js (App Router)
- React
- TypeScript
- CSS (sem Tailwind)

Backend, autenticação e banco de dados **não** fazem parte desta versão.

## Estrutura

```
app/                 # rotas e CSS global
components/          # UI por pasta (Header, Hero, etc.)
hooks/               # hooks de cliente
lib/                 # dados do site, serviços e JSON-LD
public/assets/       # logos, ícones e imagens em uso
```

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Servidor de produção |
| `npm run lint` | ESLint |

## Páginas

- `/` — página inicial
- `/servicos` — todos os serviços
- `/contato` — formulário e canais
- `/contato/sucesso` — confirmação (noindex)

URLs antigas (`/pages/services.html`, `/pages/contato.html`, etc.) redirecionam para as rotas novas.
