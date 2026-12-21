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

          <a href="#products" className="featured-products-link">
            View all products
          </a>
        </div>

        <ProductList products={products} />
      </div>
    </section>
  );
}

export default FeaturedProducts;
