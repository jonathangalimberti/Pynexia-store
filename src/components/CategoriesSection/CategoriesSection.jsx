import { Link } from "react-router-dom";
import "./CategoriesSection.css";

const baseUrl = import.meta.env.BASE_URL;

const categories = [
  {
    id: 1,
    name: "Smartphones",
    image: `${baseUrl}images/categories/category-smartphones.webp`,
  },
  {
    id: 2,
    name: "Laptops",
    image: `${baseUrl}images/categories/category-laptops.webp`,
  },
  {
    id: 3,
    name: "Accessories",
    image: `${baseUrl}images/categories/category-accessories.webp`,
  },
  {
    id: 4,
    name: "Audio",
    image: `${baseUrl}images/categories/category-audio.webp`,
  },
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
              style={{ "--category-image": `url("${category.image}")` }}
            >
              <span className="category-name">{category.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategoriesSection;
