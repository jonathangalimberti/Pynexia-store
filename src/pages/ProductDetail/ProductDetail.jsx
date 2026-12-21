import { useParams, Link } from "react-router-dom";
import products from "../../data/products.js";
import "./ProductDetail.css";
import { useCart } from "../../context/CartContext";

function ProductDetail() {
  const { productId } = useParams();
  const { addItem } = useCart();

  const product = products.find((item) => item.id === Number(productId));

  if (!product) {
    return (
      <section className="product-detail-not-found">
        <div className="container">
          <h2>Product not found</h2>
          <Link to="/">Back to store</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="product-detail-section">
      <div className="container">
        <Link to="/" className="product-detail-back">
          &larr; Back to store
        </Link>

        <div className="product-detail-content">
          <div className="product-detail-image">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="product-detail-info">
            <p className="product-detail-category">{product.category}</p>

            <h1 className="product-detail-title">{product.name}</h1>

            <p className="product-detail-price">${product.price}</p>

            <p className="product-detail-description">{product.description}</p>

            <div className="product-detail-features">
              <h2>Product features</h2>

              <ul>
                {product.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              className="product-detail-button"
              onClick={() => addItem(product)}
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;
