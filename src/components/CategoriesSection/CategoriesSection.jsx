import { Link } from "react-router-dom";
import "./CategoriesSection.css";

const categories = [
  { id: 1, name: "Smartphones" },
  { id: 2, name: "Laptops" },
  { id: 3, name: "Accessories" },
  { id: 4, name: "Audio" },
];

function CategoriesSection() {
  return (
    <section className="categories-section" id="categories">
      <div className="container">
        <div className="categories-header">
          <p className="categories-eyebrow">EXPLORE OUR STORE</p>
          <h2 className="categories-title">Shop by category</h2>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <Link
              to={{
                pathname: "/",
                search: `?category=${encodeURIComponent(category.name)}`,
                hash: "#catalog",
              }}
              className="category-item"
              key={category.id}
            >
              <span className="category-name">{category.name}</span>
              <span className="category-arrow" aria-hidden="true">
                &rarr;
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategoriesSection;
