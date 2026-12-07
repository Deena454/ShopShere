# ShopSphere

Responsive product discovery built with Next.js App Router, TypeScript, Tailwind CSS, Axios, and TanStack Query.

## Run locally

```powershell
cd shopsphere
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Product API

The project did not include an existing backend, so this app provides a small Next.js API. The product catalog is held once in `src/data/products.ts`; the API routes and product pages read from that shared source.

- `GET /api/products` returns the complete collection and available categories.
- `GET /api/products?search=headphones&category=Audio&minPrice=20&maxPrice=100&sort=price-asc` applies optional filters.
- `GET /api/products/{id}` returns one product, or `404` when it does not exist.

The list response is `{ "products": [...], "total": 1, "categories": [...] }`. Supported categories are `Accessories`, `Audio`, `Home`, `Kitchen`, and `Wellness`. Price bounds are inclusive. Invalid filters return `400` with an `error` message.

The included catalog is sample data for local use. For production deployment, replace the data source in `src/data/products.ts` with the client's persistent product database while preserving the API response contract.

## Implementation notes

- Search and price inputs are debounced to avoid a request on every keystroke.
- TanStack Query caches API responses; Axios is the shared HTTP client.
- Filter inputs remain local to the listing because they are not shared across routes. Product data is not copied into a second client-side catalog.
- Images are served from Unsplash and allowed through `next.config.ts`.
- Product cards navigate to `/products/{id}`. Availability and price are also shown on the details page.

## Checks

```powershell
npm test
npm run lint
npm run build
```
