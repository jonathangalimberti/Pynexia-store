# Pynexia Store

A responsive, frontend-only storefront built as a portfolio project. Browse a small technology catalog, view product details, manage a cart, and follow a simulated checkout flow.

- **Live demo:** [jonathangalimberti.github.io/Pynexia-store](https://jonathangalimberti.github.io/Pynexia-store/)
- **Repository:** [github.com/jonathangalimberti/Pynexia-store](https://github.com/jonathangalimberti/Pynexia-store)

## Features

- Responsive storefront with navigation, featured products, category links, and a searchable catalog.
- Catalog search, category filtering, and ascending or descending price sorting. Category choices are reflected in the URL.
- Product detail routes with descriptions, prices, and product features, plus not-found states for invalid products and routes.
- Shopping cart in a Bootstrap Offcanvas, with quantity controls, item removal, and clear-cart action.
- Cart state managed with React Context and `useReducer`, restored from and saved to `localStorage` under `pynexia-cart`.
- Checkout summary and a validated payment form. The demo declines the first valid submission and accepts the next; an accepted result clears the cart.
- The featured iPhone 16 Pro image is marked with high fetch priority to support its role as the leading content image.

## Technologies

- React 19 and React DOM
- Vite 8
- React Router 7 (`HashRouter`)
- Bootstrap 5.3.9 (CSS, Collapse, and Offcanvas)
- JavaScript (ES modules) and CSS
- Vitest 5, jsdom, and React Testing Library

## Application structure

`src/main.jsx` loads the app, global styles, and the Bootstrap JavaScript modules used by the navbar and cart. `src/App.jsx` defines the storefront, product, checkout, and not-found routes. `HashRouter` keeps route navigation compatible with the GitHub Pages deployment.

The storefront is composed from section components. Product information is held in `src/data/products.js`; catalog and product detail views read from that local data. Cart state and persistence live in `src/context/CartContext.jsx`, with state transitions handled by `src/reducers/cartReducer.js`. Checkout pages and payment-date validation are kept under `src/pages/Checkout/` and `src/utils/`.

## Checkout and project limitations

This project is frontend-only. Product data is local and there is no backend, real payment processing, authentication, or inventory administration. The checkout is a demonstration: its decline and acceptance results are simulated, no order is created, and no payment is sent to a provider. Use fictional information only.

Possible future work includes connecting a product API, adding user accounts and inventory management, and integrating a payment provider through a secure backend. These features are not implemented.

## Getting started

Requirements: Node.js and npm. From the repository root, install the locked dependencies and start the development server:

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

Serve the generated `dist/` build locally:

```bash
npm run preview
```

## Tests

Run the full Vitest suite once:

```bash
npm test -- --run
```

The suite uses jsdom and React Testing Library for component and integration coverage, including routing, catalog behavior, cart persistence, Offcanvas interactions, and checkout flows. The latest validation completed with 8 test files and 86 passing tests. These automated tests do not replace visual checks in a real browser.

## Deployment

The repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`. It builds the project and deploys the `dist/` artifact to GitHub Pages when changes are pushed to `main`, or when the workflow is run manually. Vite's base path is configured for `/Pynexia-store/` in `vite.config.js`.
