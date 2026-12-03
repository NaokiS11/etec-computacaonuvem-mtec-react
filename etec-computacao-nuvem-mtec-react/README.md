# Explorador da Europa

Aplicação em React (Vite) em tema escuro que lista 19 países europeus com dados da API [REST Countries](https://restcountries.com). Cada card mostra bandeira, nome e região histórica; ao clicar, abre um popup com nome oficial, região, sub-região, capital, população, área, idiomas e moeda. Há busca por nome (aceita português e inglês, sem diferenciar acentos) e filtro por região.

## Como rodar localmente

Requer Node.js 18 ou superior.

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal (normalmente http://localhost:5173).

Para testar o build de produção:

```bash
npm run build
npm run preview
```

## Estrutura

```
src/
  components/   Header, SearchBar, RegionFilter, CountryGrid, CountryCard,
                CountryModal, StatusMessages
  hooks/        useCountries (carregamento, erro e nova tentativa)
  services/     countriesApi (chamada à API e normalização dos dados)
  data/         regions (agrupamento por região histórica)
  utils/        format (números, busca sem acento, tradução de regiões)
```

## De onde vêm os dados

Nome, nome oficial (em português quando a API oferece), bandeira, capital, população, área, idiomas, moedas, região e sub-região vêm da API em tempo de execução, em uma única requisição (`/alpha?codes=...&fields=...`). Nenhum dado de país está escrito no código.

A API não informa regiões históricas como "Península Ibérica". Por isso, `src/data/regions.js` guarda apenas a ligação entre o código do país e esse rótulo. Para incluir outro país, adicione o código dele (3 letras, ex.: `FIN`) em `COUNTRY_REGION`.

## Variável de ambiente (opcional)

| Variável | Finalidade | Padrão |
| --- | --- | --- |
| `VITE_API_BASE_URL` | URL base da API REST Countries. Útil se quiser apontar para um espelho ou proxy. | `https://restcountries.com/v3.1` |

- Local: copie `.env.example` para `.env` e edite.
- Render: em **Environment**, adicione `VITE_API_BASE_URL`. O valor é embutido no build, então faça um novo deploy depois de alterá-lo.
- Não é necessária para o app funcionar.

## Publicar no GitHub

Crie um repositório **público** chamado `etec-computacao-nuvem-mtec-react` em github.com/new (sem README, .gitignore ou licença), depois:

```bash
git init
git add .
git commit -m "Explorador da Europa com React e Vite"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/etec-computacao-nuvem-mtec-react.git
git push -u origin main
```

## Deploy no Render (Static Site)

1. No Render, clique em **New > Static Site** e conecte o repositório.
2. Preencha:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
3. Em **Redirects/Rewrites**, adicione:
   - **Source:** `/*`
   - **Destination:** `/index.html`
   - **Action:** `Rewrite`
4. Clique em **Create Static Site**.

O arquivo `render.yaml` na raiz já traz essa configuração, caso prefira criar o serviço por Blueprint (**New > Blueprint**).

Como o app tem uma única página, o rewrite não é obrigatório para funcionar, mas evita erro 404 caso você adicione rotas no futuro.
