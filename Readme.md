# Pynexia Store

Pynexia Store is a responsive frontend demo for browsing technology products, managing a shopping cart, and completing a simulated checkout flow. It is built with React and Vite.

## Features

### Storefront and catalog

- Responsive navigation, hero, featured products, categories, and about sections.
- Product catalog with name search, category filtering, and price sorting.
- Product detail pages at `/products/:productId`, with product descriptions and features.
- Product-specific not-found messaging for invalid product IDs.
- A 404 page for URLs that do not match an application route.

### Shopping cart

- Bootstrap Offcanvas cart with item count, quantity controls, item removal, and clear-cart action.
- Cart state managed by React Context API and `useReducer`.
- Cart state restored from and persisted to `localStorage` under the `pynexia-cart` key.
- Checkout navigation closes the Offcanvas before moving to the checkout route. Bootstrap's ESM entry is loaded once from `main.jsx` and is also used by the Offcanvas API in the header.

### Checkout demo

- Order summary showing item quantities, unit prices, line totals, and order total.
- Payment form validates a 16-digit card number, a valid and unexpired `MM/YY` date, a 3- or 4-digit CVV, and non-empty first and last names.
- The first valid submission is simulated as declined. The cart is retained, and returning to the form starts with empty fields.
- The next valid submission is simulated as accepted and clears the cart.
- Payment result routes redirect when their required in-memory checkout state is missing.
- Payment is only a frontend simulation. There is no backend, payment provider, order processing, or real payment handling. Use fictional data only.

## Technologies

- React 19 and JavaScript (ES modules)
- Vite 8
- React Router 7
- Bootstrap 5.3 (CSS and ESM JavaScript)
- CSS3
- Vitest 5

## Project structure

```text
.
├── index.html
├── package.json
├── vite.config.js
├── Readme.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── components/
    │   ├── AboutSection/
    │   ├── CatalogSection/
    │   ├── CategoriesSection/
    │   ├── FeaturedProducts/
    │   ├── Footer/
    │   ├── Header/
    │   ├── HeroSection/
    │   ├── ProductCard/
    │   └── ProductList/
    ├── context/
    │   └── CartContext.jsx
    ├── data/
    │   └── products.js
    ├── pages/
    │   ├── Checkout/
    │   ├── NotFound.jsx
    │   └── ProductDetail/
    ├── reducers/
    │   ├── cartReducer.js
    │   └── cartReducer.test.js
    ├── styles/
    │   ├── components.css
    │   ├── global.css
    │   └── variables.css
    └── utils/
        ├── paymentValidation.js
        └── paymentValidation.test.js
```

## Local development

Install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

Run the tests once with:

```bash
npm run test -- --run
```

The current unit tests cover cart reducer behavior and payment expiration-date validation. The checkout and Offcanvas interaction have also been manually exercised; the unit suite does not automate browser interactions.

## Project status

The storefront, cart, local persistence, and simulated checkout flow are implemented. This is an in-progress frontend project and does not provide backend services or real payment processing.
