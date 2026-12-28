# Souk Al Hiraf × AI Connect

An Arabic, right-to-left artisan-market demo built with
[AI Connect](https://github.com/tensorpass/aiconnect). A visitor can browse and filter a fictional
Egyptian craft catalog, or ask the embedded assistant for a gift within a budget. The assistant must
use read-only MCP tools before it recommends a product, quotes a price, or estimates delivery.

![Desktop preview](docs/preview-desktop.png)

## Why this demo

Most AI shopping demos start from an English catalog and translate the interface at the end. This one
starts from the Arabic shopping conversation:

- Egyptian Arabic suggestions such as “عايز هدية بيت جديد أقل من 800 جنيه”.
- Arabic category and occasion enums, so the model does not invent a near-synonym that returns nothing.
- A browsable catalog beside the chat, so the page remains useful before a visitor connects an AI account.
- Prices, stock, materials, maker, city, and lead time in every product record.
- Explicit demo boundaries: no checkout, no payment, and no claim that fictional prices are live offers.

## Run it

Requirements: Node.js 20 or newer.

```bash
npm install
npm start
```

Open <http://localhost:7108>.

The page loads the installed `@tensorpass/aiconnect-elements` bundle from the same origin and points
`<aiconnect-chat>` at the local MCP server. Serving the bundle locally keeps the demo reproducible
without a CDN dependency:

```html
<script src="/vendor/aiconnect-elements.js" defer></script>

<aiconnect-chat
  variant="inline"
  locale="ar"
  mcp="/api/mcp"
  heading="مساعد سوق الحرف"
  suggestions='["عايز هدية بيت جديد أقل من 800 جنيه"]'
  tool-labels='{"search_products":"البحث في المنتجات"}'
></aiconnect-chat>
```

No site key is committed. For a production domain, create a TensorPass site key for that domain and
add it according to the AI Connect documentation. Do not reuse another site's key.

## MCP tools

| Tool | Purpose | Safety |
| --- | --- | --- |
| `search_products` | Filter by Arabic category, occasion, free-text query, maximum EGP price, and stock; optional price/lead-time sort | Read-only |
| `get_product` | Read maker, city, materials, description, price, stock, and lead time | Read-only |
| `estimate_delivery` | Estimate a demo fee and delivery window by governorate | Read-only, not a checkout quote |

The server also publishes:

- MCP Server Card at `/mcp/server-card`
- AI Catalog at `/.well-known/ai-catalog.json`
- Demo product JSON for the page at `/api/products`

For a chat hosted on another origin, allow that exact origin:

```bash
ALLOWED_ORIGIN=https://shop.example npm start
```

## Test

```bash
npm test
```

The nine tests cover combined filters, numeric-string budgets from a model, Arabic free-text
normalization and aliases, sorting, empty-result guidance, invalid-input corrections, unknown product
ids, delivery estimates, unknown-tool guidance, and the HTTP health/products/MCP endpoints including
`structuredContent`.

Tools return both text JSON and MCP `structuredContent`, declare an `outputSchema`, and are annotated
read-only, non-destructive, idempotent, and closed-world.

## Deploy

The repository includes a Vercel function adapter (`api/index.mjs`) and `vercel.json`, so the same
handler serves the page, `/api/products`, `/api/health`, discovery documents, and `/api/mcp` in
production. A TensorPass site key is still required for the full production AI Connect experience on
a public domain; no key is committed.

## Design notes

See [docs/DESIGN-NOTES.md](docs/DESIGN-NOTES.md) for the product-design decisions, accessibility
checks, and known limits.

## Data and licence

All products, makers, prices, stock states, and delivery estimates are fictional demo data. The code
in this repository is MIT licensed. AI Connect remains under its own licence.
