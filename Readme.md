
# Pynexia Store

A responsive e-commerce frontend built with React, designed to showcase technology products and provide a simple shopping experience.

## Project Overview

Pynexia Store is a frontend project focused on building a modern and user-friendly online store.

The application includes a responsive homepage, reusable product components, and a product catalog with search, category filtering, and price sorting.

## Technologies

- React
- JavaScript (ES6+)
- Vite
- Bootstrap 5
- CSS3
- HTML5

## Current Features

- Responsive navigation bar with mobile menu.
- Homepage with hero section.
- Featured products section.
- Product categories section.
- About section.
- Reusable ProductCard and ProductList components.
- Product catalog with:
  - Search by product name.
  - Filter by category.
  - Sort by price (low to high and high to low).
- Product data managed through a JavaScript module.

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

- Complete product catalog and product details.
- Shopping cart with quantity management.
- Global state management using Context API and useReducer.
- Checkout form and order confirmation.
- Local storage persistence.

## Project Status

Currently under development.
