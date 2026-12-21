# Pynexia Store

A responsive e-commerce frontend built with React, designed to showcase technology products and provide a simple shopping experience.

## Project Overview

Pynexia Store is a frontend project focused on building a modern and user-friendly online store.

The application includes a responsive homepage, reusable product components, and a product catalog with search, category filtering, price sorting and individual product detail pages.

## Technologies

- React
- JavaScript (ES6+)
- Vite
- React Router
- Context API
- useReducer
- Bootstrap 5
- CSS3
- HTML5

## Current Features

## Homepage and Navigation

- Responsive navigation bar with mobile menu.
- Homepage with hero section.
- Featured products section.
- Product categories section.
- About section.
- Responsive layout and reusable components.

## Product Catalog

- Reusable ProductCard and ProductList components.
- Search by product name.
- Filter by category.
- Sort by price (low to high and high to low).
- Product data managed through a JavaScript module.

## Product Details

- Individual product detail pages with dynamic routing.
- Product information including description and features.
- Product not found handling for invalid product IDs.

## Shopping Cart

- Global cart state managed through Context API and useReducer.
- Add products to the cart from product cards.
- Automatic quantity increment when adding an existing product.
- Shopping cart displayed through a Bootstrap Offcanvas panel.
- Dynamic cart item counter in the navigation bar.
- Increase and decrease product quantities.
- Remove individual products.
- Clear the entire cart.
- Automatic subtotal calculation.
- Reactive interface that updates when cart state changes.

## Testing

- Unit tests for cart reducer actions using Vitest.
- Tests covering product addition, removal, quantity management, cart clearing, unknown actions, and state immutability.

## Project Structure

```text
src/
├── components/
│   ├── Header/
│   ├── Footer/
│   ├── HeroSection/
│   ├── FeaturedProducts/
│   ├── CategoriesSection/
│   ├── CatalogSection/
│   ├── AboutSection/
│   ├── ProductCard/
│   └── ProductList/
├── context/
│   └── CartContext.jsx
├── reducers/
│   ├── cartReducer.js
│   └── cartReducer.test.js
├── pages/
│   └── ProductDetail/
├── data/
│   └── products.js
├── styles/
│   ├── variables.css
│   ├── components.css
│   └── global.css
├── App.jsx
└── main.jsx
```

## Getting Started

Clone the repository:

```bash
git clone https://github.com/jonathangalimberti/Pynexia-store.git
```

Navigate to the project directory:

```bash
cd Pynexia-store
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Future Improvements

- Shopping cart persistence using localStorage.
- Checkout form with validation.
- Order confirmation page.
- Improved shopping experience and additional product features.

## Project Status

Currently under development.
