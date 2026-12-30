# SAVIA Care: landing page

Frontend estático (React, TypeScript, Tailwind, componentes no padrão shadcn/ui), pronto para a Vercel.

```bash
npm install
npm run dev       # desenvolvimento
npm run build     # gera dist/ com um HTML por página
npm run preview
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Produtos e categorias | `src/config/catalog.ts` |
| WhatsApp, menu, perguntas frequentes | `src/config/site.ts` |
| Textos das seções | `src/sections/` |
| Marca (derivados do logo) | `brand/` + `node scripts/brand-assets.mjs` |

## Antes de publicar

- Substituir as ilustrações por fotos reais (`photos` em cada produto).
- Confirmar as características e preencher as medidas hoje marcadas como "Sob consulta".
- Definir `SITE_URL` (ex.: `https://www.seudominio.com.br`) na Vercel para canonical, imagem de compartilhamento e sitemap.
- Trocar os arquivos de logo pelo vetorial original, se houver.
