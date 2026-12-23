# 2BS – Bacbook Solution, Lda · Site institucional

Site de página única em Next.js (App Router) + Tailwind CSS v4, com animações em `motion`.
Toda a conversão é feita por WhatsApp.

## Começar

```bash
cp .env.example .env.local   # definir NEXT_PUBLIC_WHATSAPP_NUMBER (formato 258XXXXXXXXX)
npm install
npm run dev                  # http://localhost:3000
npm run build                # build de produção
npm run lint
```

## Onde mudar o quê

| Quero mudar… | Ficheiro |
|---|---|
| Nome, contactos, número do WhatsApp, redes sociais, menu | `src/config/site.ts` |
| Produtos do catálogo (máquinas e peças) | `src/data/products.ts` |
| Serviços (e esconder os empresariais) | `src/data/services.ts` |
| Depoimentos | `src/data/testimonials.ts` |
| Textos das secções (títulos, subtítulos, botões) | `src/data/content.ts` |
| Mensagens enviadas para o WhatsApp | `src/lib/whatsapp.ts` |
| Cores, fontes e animações (tokens) | `src/app/globals.css` (`@theme`) |
| SEO (título, descrição, Open Graph) | `src/app/layout.tsx` + `src/config/site.ts` |

### Acrescentar um produto

Adicionar um objecto ao array `products` em `src/data/products.ts`:

```ts
{
  ref: "MAQ-012",                       // referência única, aparece na mensagem do WhatsApp
  name: "Escavadora XYZ",
  category: "escavadoras",              // ver productCategories
  image: "/assets/images/maquinas/escavadora-xyz.jpg",
  imageAlt: "Escavadora de rastos XYZ amarela",
  shortDescription: "1 a 2 linhas para o card.",
  description: "Texto completo, mostrado no modal.",
  specs: ["Rastos", "Lança e balde"],   // só informação genérica e verdadeira
  price: 150000,                        // opcional; sem preço mostra "Preço sob consulta"
}
```

As imagens ficam em `public/assets/images/` (`maquinas/`, `pecas/`, `servicos/`).

## Estrutura

```
src/
  app/                 layout (fontes, metadata, botão WhatsApp), página, robots e sitemap
  config/site.ts       configuração central
  data/                conteúdos tipados (produtos, serviços, depoimentos, textos)
  @types/              tipos Product, Service, Testimonial
  lib/                 whatsapp.ts, format.ts (preços), motion.ts (variantes de animação), utils.ts
  components/
    layout/            Header, Footer
    sections/          Hero, ServicesStrip, Services, Catalog, About, WhyUs, Testimonials, FinalCta
    ui/                componentes reutilizáveis (Button, QuickRequestForm, ProductCard, ProductModal…)
```

## Notas

- **Animações:** a entrada do hero é feita em CSS (keyframes em `globals.css`) para não atrasar o LCP;
  o resto usa `motion`. Tudo respeita `prefers-reduced-motion`.
- **Acessibilidade:** usar o amarelo só em fundos escuros ou como fundo com texto navy (contraste AA).
- **Desenvolvimento no Windows:** com `next dev`, algumas imagens podem não carregar quando são pedidas
  muitas em simultâneo (optimizador de imagens). Em produção (`npm run build && npm start`) carregam todas.
