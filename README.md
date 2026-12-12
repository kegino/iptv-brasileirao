# IPTV Brasileirão

Site oficial **IPTV Brasileirão** (`https://iptvbrasileirao.site`), construído com TanStack Start, React 19, Tailwind CSS v4 e Nitro (`node-server`), pronto para deploy em Easypanel (Dockerfile) e indexação no Google.

## Identidade & Recursos
- **Tema:** Light Sports Magazine — Verde Gramado (`#15803D`), Ouro Troféu (`#EAB308`) e Azul Marinho Real (`#0B2545`) sobre papel editorial (`#FAFAF7`).
- **SEO & GEO:** Meta tags únicas, canonical por rota, JSON-LD completo (`Organization`, `WebSite`, `WebPage` com `SpeakableSpecification`, `Product`/`AggregateOffer`/`AggregateRating`, `FAQPage`, `BreadcrumbList`, `BlogPosting`, `ItemList`, `HowTo`), `sitemap.xml`, `rss.xml`, `robots.txt`, `llms.txt` e `llms-full.txt`.
- **Performance:** Imagens WebP com `width`/`height` explícitos e favicons completos.

## Scripts
```powershell
npm install
npm run dev
$env:NITRO_PRESET='node-server'; npx vite build
```
