# Explorador da Europa

```bash
cp .env.example .env   # ajuste VITE_API_URL (e VITE_API_KEY, se usar a v5)
npm install
npm run dev
```

Build: `npm install && npm run build` (pasta `dist`). No Render (Static Site), adicione as variáveis `VITE_API_URL`/`VITE_API_KEY` e um rewrite `/*` → `/index.html`.
