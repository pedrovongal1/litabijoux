# Lita Bijoux

Vitrine de bijuterias — Next.js + Tailwind. Compra via WhatsApp. Catálogo na Google Sheets.

## Local

```bash
npm install
npm run dev
```

## Planilha (cadastro diário)

Guia completo: [`docs/PLANILHA.md`](docs/PLANILHA.md)

Planilha da loja: https://docs.google.com/spreadsheets/d/1p1hGgHx7qRb5DYCwg_QDBpQIMX_IIJTVmGR95o4P618/edit

Se a planilha estiver vazia, o site usa o fallback `src/data/products.json`.

## WhatsApp

Em `src/lib/types.ts`, altere `WHATSAPP_NUMBER`.

## Deploy Netlify

1. Importe o repo `pedrovongal1/litabijoux`
2. O `netlify.toml` já configura o plugin Next.js
3. Deploy automático a cada push

Peças novas **não** precisam de novo deploy — só editar a planilha.
