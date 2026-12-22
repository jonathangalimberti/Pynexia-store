import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import products from "../../data/products.js";
import ProductList from "../ProductList/ProductList.jsx";
import "./CatalogSection.css";

function CatalogSection() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("default");

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];
  const requestedCategory = new URLSearchParams(location.search).get("category");
  const selectedCategory = categories.includes(requestedCategory)
    ? requestedCategory
    : "All";

  function handleCategoryChange(event) {
    const searchParams = new URLSearchParams(location.search);
    const category = event.target.value;

    if (category === "All") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", category);
    }

    const search = searchParams.toString();
    navigate({
      pathname: location.pathname,
      search: search ? `?${search}` : "",
      hash: location.hash,
    });
  }

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortOrder === "price-asc") return a.price - b.price;
      if (sortOrder === "price-desc") return b.price - a.price;
      return 0;
    });

  return (
    <section className="catalog-section" id="catalog">
      <div className="container">
        <div className="catalog-header">
          <p className="catalog-eyebrow">DISCOVER OUR COLLECTION</p>
          <h2 className="catalog-title">All Products</h2>
        </div>

        <div className="catalog-controls">
          <input
            type="search"
            className="catalog-search"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            aria-label="Search products"
          />

          <select
            className="catalog-filter"
            value={selectedCategory}
            onChange={handleCategoryChange}
            aria-label="Filter by category"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <select
            className="catalog-sort"
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
            aria-label="Sort products"
          >
            <option value="default">Default order</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </div>

        <p className="catalog-results">
          {filteredProducts.length} products found
        </p>

        {filteredProducts.length > 0 ? (
          <ProductList products={filteredProducts} />
        ) : (
          <p className="catalog-empty">No products found.</p>
        )}
      </div>
    </section>
  );
}

export default CatalogSection;
