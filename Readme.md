# Pynexia Store

A responsive, frontend-only storefront built with React. Browse a small technology catalog, view product details, manage a shopping cart, and follow a simulated checkout flow.

- **Live demo:** [jonathangalimberti.github.io/Pynexia-store](https://jonathangalimberti.github.io/Pynexia-store/)
- **Repository:** [github.com/jonathangalimberti/Pynexia-store](https://github.com/jonathangalimberti/Pynexia-store)

## Features

- Responsive navigation, storefront, featured products, and category cards with local background images.
- A responsive Hero using a horizontal desktop image and a portrait mobile image, selected with a native `<picture>` element.
- Product catalog search, category filtering, and ascending or descending price sorting. Category selection is reflected in the URL.
- Product detail routes with descriptions, prices, and product features, plus a product not-found state.
- Local product images with 640 × 640 and 1000 × 1000 WebP variants. Product cards and detail pages use `srcSet` and layout-specific `sizes`; the browser chooses a candidate based on the rendered size and device pixel ratio.
- A custom 404 page with a CSS geometric illustration and a link back to the store.
- Bootstrap Offcanvas shopping cart with item count, quantity controls, item removal, and clear-cart action.
- Cart state managed by React Context and `useReducer`, restored from and saved to `localStorage` under the `pynexia-cart` key.
- Checkout summary and a validated payment form. The first valid submission is simulated as declined; the next is simulated as accepted and clears the cart.

## Technologies

- React 19 and React DOM
- Vite 8
- React Router 7 with `HashRouter`
- Bootstrap 5.3.9 (CSS, Collapse, and Offcanvas)
- JavaScript (ES modules) and CSS
- Vitest 5, jsdom, and React Testing Library

## Architecture

`src/main.jsx` loads the application, Bootstrap CSS, and the Collapse and Offcanvas JavaScript modules. `src/App.jsx` defines the home, product detail, checkout, and fallback 404 routes. `HashRouter` supports client-side navigation on GitHub Pages.

Store sections are composed from components under `src/components/`. Product data is maintained in `src/data/products.js`; local public image paths use Vite's `BASE_URL` so they work under the `/Pynexia-store/` deployment path. The same data feeds featured products, catalog cards, product details, cart, and checkout. Product card and detail image `sizes` values follow their respective CSS layouts.

Cart state and persistence are handled in `src/context/CartContext.jsx`, with transitions in `src/reducers/cartReducer.js`. Checkout pages live under `src/pages/Checkout/`; date validation is in `src/utils/paymentValidation.js`. The 404 page has its own stylesheet at `src/pages/NotFound.css`.

```text
public/images/       Local product, category, and Hero images
src/components/      Store sections, navigation, cards, and shared UI
src/context/         Cart provider and persistence
src/data/            Local product catalog
src/pages/           Product, checkout, and 404 pages
src/reducers/        Cart state transitions and reducer tests
src/styles/          Shared design variables
src/test/            Vitest setup
src/utils/           Payment date validation and tests
```

## Project limitations

This project is frontend-only. Products come from local data; there is no backend, real payment processing, authentication, or inventory administration. The checkout is a simulation: no payment is sent to a provider and no real order is created. Use fictional information only.

Possible future work could include a product API, user accounts, inventory administration, and payment processing through a secure backend. These features are not implemented.

## Getting started

Requirements: Node.js and npm. From the repository root, install the locked dependencies and start the Vite development server:

```bash
npm ci
npm run dev
```

Vite prints the local development URL in the terminal.

## Build and preview

Create a production build:

```bash
npm run build
```

Preview the generated `dist/` build locally:

```bash
npm run preview
```

## Tests

Run the full Vitest suite once:

```bash
npm test -- --run
```

The suite uses jsdom and React Testing Library for component and integration coverage, including routing, catalog behavior, cart persistence, Offcanvas interactions, and checkout flows. The latest validation completed with 8 test files and 86 passing tests. Automated tests do not replace visual checks in a real browser.

## Deployment

The GitHub Actions workflow at `.github/workflows/deploy.yml` installs dependencies with `npm ci`, builds the project, and deploys the `dist/` artifact to GitHub Pages on pushes to `main` or manual workflow dispatch. Vite's base path is `/Pynexia-store/` in `vite.config.js`.
