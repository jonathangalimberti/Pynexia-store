import { Link } from "react-router-dom";
import ProductList from "../ProductList/ProductList.jsx";
import products from "../../data/products.js";
import "./FeaturedProducts.css";

function FeaturedProducts() {
  return (
    <section className="featured-products-section" id="products">
      <div className="container">
        <div className="featured-products-header">
          <div>
            <p className="featured-products-eyebrow">OUR COLLECTION</p>
            <h2 className="featured-products-title">Featured Products</h2>
          </div>

          <Link to="/#catalog" className="featured-products-link">
            View all products
          </Link>
        </div>

        <ProductList products={products} highPriorityProductId={1} />
      </div>
    </section>
  );
}

export default FeaturedProducts;
